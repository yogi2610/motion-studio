import asyncio
import inspect
import json
import math
import subprocess
import sys
from pathlib import Path
from typing import Any

import edge_tts

# === KONFIGURASI DEFAULT ===
ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_SCRIPT_PATH = ROOT_DIR / "script.json"
AUDIO_OUT_DIR = ROOT_DIR / "public" / "audio"
TIMING_OUT_FILE = ROOT_DIR / "src" / "scenes" / "timing.ts"

DEFAULT_FPS = 30
DEFAULT_VOICE = "id-ID-ArdiNeural"  # Alternatif wanita: "id-ID-GadisNeural"
DEFAULT_RATE = "+10%"               # Sedikit cepat agar ritme TikTok tidak membosankan
DEFAULT_PITCH = "+0Hz"
DEFAULT_PAUSE_SEC = 0.25            # Jeda napas singkat setelah tiap adegan
DEFAULT_TURN_GAP_SEC = 0.16         # Jeda natural antar giliran bicara dalam 1 adegan dialog

DEFAULT_VOICES: dict[str, dict[str, str]] = {
    "narrator": {"voice": "id-ID-ArdiNeural", "rate": "+10%", "pitch": "+0Hz"},
    "pria": {"voice": "id-ID-ArdiNeural", "rate": "+10%", "pitch": "-2Hz"},
    "ogi": {"voice": "id-ID-ArdiNeural", "rate": "+10%", "pitch": "-2Hz"},
    "wanita": {"voice": "id-ID-GadisNeural", "rate": "+10%", "pitch": "+2Hz"},
    "lia": {"voice": "id-ID-GadisNeural", "rate": "+10%", "pitch": "+2Hz"},
}


def get_audio_duration(mp3_path: Path) -> float:
    """Mengukur durasi presisi file MP3 (dalam detik) menggunakan ffprobe."""
    cmd = [
        "ffprobe",
        "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(mp3_path),
    ]
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        return float(result.stdout.strip())
    except FileNotFoundError:
        print("Error: ffprobe tidak ditemukan. Pastikan FFmpeg sudah terpasang di PATH.")
        sys.exit(1)
    except Exception as exc:
        print(f"Error membaca durasi {mp3_path.name}: {exc}")
        sys.exit(1)


def estimate_word_timings(
    text: str,
    duration_sec: float,
    fps: int,
    offset_sec: float = 0.0,
    speaker: str | None = None,
) -> list[dict[str, Any]]:
    """Fallback estimasi timing per kata jika Edge-TTS tidak mengirim WordBoundary."""
    words = text.split()
    if not words:
        return []

    total_chars = sum(max(len(w), 1) for w in words)
    cursor_sec = offset_sec
    timings: list[dict[str, Any]] = []

    for word in words:
        weight = max(len(word), 1) / total_chars
        word_dur = duration_sec * weight
        start_frame = math.floor(cursor_sec * fps)
        end_frame = max(start_frame + 1, math.ceil((cursor_sec + word_dur) * fps))
        entry: dict[str, Any] = {
            "word": word,
            "startFrame": start_frame,
            "endFrame": end_frame,
        }
        if speaker:
            entry["speaker"] = speaker
        timings.append(entry)
        cursor_sec += word_dur

    return timings


def resolve_voice_config(
    speaker: str,
    voices_map: dict[str, dict[str, str]],
    item: dict[str, Any],
    default_voice: str,
    default_rate: str,
    default_pitch: str,
) -> tuple[str, str, str]:
    """Menentukan voice, rate, dan pitch berdasarkan override item -> peta speaker -> default."""
    profile = voices_map.get(speaker, {})
    voice = item.get("voice") or profile.get("voice") or default_voice
    rate = item.get("rate") or profile.get("rate") or default_rate
    pitch = item.get("pitch") or profile.get("pitch") or default_pitch
    return voice, rate, pitch


async def synthesize_utterance(
    text: str,
    out_mp3: Path,
    voice: str,
    rate: str,
    pitch: str,
    fps: int,
    offset_sec: float = 0.0,
    speaker: str | None = None,
) -> tuple[float, list[dict[str, Any]]]:
    """Generate satu segmen audio Edge-TTS dan kembalikan (durasi_detik, daftar_word_timing)."""
    init_params = inspect.signature(edge_tts.Communicate.__init__).parameters
    kwargs: dict[str, Any] = {
        "text": text,
        "voice": voice,
        "rate": rate,
        "pitch": pitch,
    }
    if "boundary" in init_params:
        kwargs["boundary"] = "WordBoundary"

    communicate = edge_tts.Communicate(**kwargs)
    raw_words: list[dict[str, Any]] = []

    with open(out_mp3, "wb") as audio_file:
        async for chunk in communicate.stream():
            chunk_type = chunk.get("type")
            if chunk_type == "audio":
                audio_file.write(chunk["data"])
            elif chunk_type == "WordBoundary":
                start_sec = offset_sec + (chunk["offset"] / 10_000_000)
                dur_sec = chunk["duration"] / 10_000_000
                start_frame = math.floor(start_sec * fps)
                end_frame = max(start_frame + 1, math.ceil((start_sec + dur_sec) * fps))
                entry: dict[str, Any] = {
                    "word": chunk["text"],
                    "startFrame": start_frame,
                    "endFrame": end_frame,
                }
                if speaker:
                    entry["speaker"] = speaker
                raw_words.append(entry)

    dur_sec = get_audio_duration(out_mp3)
    words = (
        raw_words
        if raw_words
        else estimate_word_timings(text, dur_sec, fps, offset_sec=offset_sec, speaker=speaker)
    )
    return dur_sec, words


def concat_mp3_with_gaps(
    segment_paths: list[Path],
    out_mp3: Path,
    gap_sec: float,
) -> None:
    """Menggabungkan beberapa potongan MP3 dengan jeda sunyi presisi memakai ffmpeg."""
    if len(segment_paths) == 1:
        segment_paths[0].replace(out_mp3)
        return

    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    for seg in segment_paths:
        cmd.extend(["-i", str(seg)])

    filter_parts: list[str] = []
    concat_inputs: list[str] = []

    for idx in range(len(segment_paths)):
        # Normalisasi sample rate & channel agar concat selalu mulus
        filter_parts.append(f"[{idx}:a]aformat=sample_rates=24000:channel_layouts=mono[a{idx}]")
        concat_inputs.append(f"[a{idx}]")
        if idx < len(segment_paths) - 1 and gap_sec > 0:
            filter_parts.append(
                f"anullsrc=r=24000:cl=mono:d={gap_sec:.3f}[g{idx}]"
            )
            concat_inputs.append(f"[g{idx}]")

    total_streams = len(concat_inputs)
    filter_complex = ";".join(filter_parts) + f";{''.join(concat_inputs)}concat=n={total_streams}:v=0:a=1[outa]"

    cmd.extend([
        "-filter_complex", filter_complex,
        "-map", "[outa]",
        "-codec:a", "libmp3lame",
        "-b:a", "192k",
        str(out_mp3),
    ])

    try:
        subprocess.run(cmd, check=True)
    except FileNotFoundError:
        print("Error: ffmpeg tidak ditemukan. Pastikan FFmpeg sudah terpasang di PATH.")
        sys.exit(1)
    except subprocess.CalledProcessError as exc:
        print(f"Error menggabungkan audio dialog ke {out_mp3.name}: {exc}")
        sys.exit(1)


async def generate_scene_audio(
    scene: dict[str, Any],
    fps: int,
    voices_map: dict[str, dict[str, str]],
    default_voice: str,
    default_rate: str,
    default_pitch: str,
) -> dict[str, Any]:
    """Generate satu file MP3 + daftar timestamp per kata untuk adegan (narasi atau dialog multi-turn)."""
    scene_id = scene["id"]
    pause_after = float(scene.get("pauseAfter", DEFAULT_PAUSE_SEC))
    turns = scene.get("turns")

    mp3_filename = f"{scene_id}.mp3"
    mp3_path = AUDIO_OUT_DIR / mp3_filename

    if isinstance(turns, list) and len(turns) > 0:
        # Mode dialog multi-turn di dalam 1 adegan
        turn_gap = float(scene.get("turnGap", DEFAULT_TURN_GAP_SEC))
        temp_segments: list[Path] = []
        all_words: list[dict[str, Any]] = []
        all_texts: list[str] = []
        cursor_sec = 0.0
        first_speaker = turns[0].get("speaker", "pria")

        for idx, turn in enumerate(turns):
            turn_text = turn["text"].strip()
            turn_speaker = str(turn.get("speaker", "pria")).strip().lower()
            voice, rate, pitch = resolve_voice_config(
                turn_speaker, voices_map, turn, default_voice, default_rate, default_pitch
            )
            seg_path = AUDIO_OUT_DIR / f"_tmp_{scene_id}_t{idx:02d}.mp3"
            seg_dur, seg_words = await synthesize_utterance(
                text=turn_text,
                out_mp3=seg_path,
                voice=voice,
                rate=rate,
                pitch=pitch,
                fps=fps,
                offset_sec=cursor_sec,
                speaker=turn_speaker,
            )
            temp_segments.append(seg_path)
            all_words.extend(seg_words)
            all_texts.append(turn_text)
            cursor_sec += seg_dur + (turn_gap if idx < len(turns) - 1 else 0.0)

        concat_mp3_with_gaps(temp_segments, mp3_path, turn_gap)
        for tmp in temp_segments:
            if tmp.exists():
                tmp.unlink()

        audio_duration_sec = get_audio_duration(mp3_path)
        full_text = " ".join(all_texts)
        speaker_role = scene.get("speaker", first_speaker)
        mode = scene.get("mode", "dialogue")
        words = all_words
    else:
        # Mode tunggal (narasi atau 1 giliran karakter)
        full_text = scene["text"].strip()
        speaker_role = str(scene.get("speaker", "narrator")).strip().lower()
        mode = scene.get(
            "mode",
            "dialogue" if speaker_role in ("pria", "wanita", "ogi", "lia") else "narration",
        )
        voice, rate, pitch = resolve_voice_config(
            speaker_role, voices_map, scene, default_voice, default_rate, default_pitch
        )
        audio_duration_sec, words = await synthesize_utterance(
            text=full_text,
            out_mp3=mp3_path,
            voice=voice,
            rate=rate,
            pitch=pitch,
            fps=fps,
            offset_sec=0.0,
            speaker=speaker_role,
        )

    total_scene_sec = audio_duration_sec + pause_after
    duration_in_frames = math.ceil(total_scene_sec * fps)

    print(
        f"  [OK] {scene_id:<18} | {mode:<9} ({speaker_role:<8}) | "
        f"{audio_duration_sec:5.2f} dtk (+{pause_after:.2f}s) -> {duration_in_frames:4d} frame | {len(words)} kata"
    )

    result: dict[str, Any] = {
        "id": scene_id,
        "text": full_text,
        "audioFile": f"audio/{mp3_filename}",
        "mascot": scene.get("mascot", "idle"),
        "speaker": speaker_role,
        "mode": mode,
        "sfx": scene.get("sfx", None),
        "audioDurationSec": round(audio_duration_sec, 3),
        "durationInSeconds": round(total_scene_sec, 3),
        "durationInFrames": duration_in_frames,
        "words": words,
    }
    if "mascotLeft" in scene:
        result["mascotLeft"] = scene["mascotLeft"]
    if "mascotRight" in scene:
        result["mascotRight"] = scene["mascotRight"]

    return result


def write_timing_ts(project_title: str, fps: int, scenes_data: list[dict[str, Any]]) -> None:
    """Menulis file src/scenes/timing.ts siap import di Remotion."""
    TIMING_OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

    # Hitung startFrame & endFrame kumulatif (asumsi tanpa overlap transisi)
    cursor = 0
    for item in scenes_data:
        item["startFrame"] = cursor
        item["endFrame"] = cursor + item["durationInFrames"]
        cursor = item["endFrame"]

    total_frames = cursor
    scenes_json = json.dumps(scenes_data, indent=2, ensure_ascii=False)

    ts_content = f"""// File ini digenerate otomatis oleh scripts/build_audio.py
// Jangan edit manual—ubah script.json lalu jalankan ulang skripnya.

export type SpeakerRole = 'narrator' | 'pria' | 'wanita' | (string & {{}});

export interface WordTiming {{
  word: string;
  startFrame: number;
  endFrame: number;
  speaker?: SpeakerRole;
}}

export interface SceneTiming {{
  id: string;
  text: string;
  audioFile: string;
  mascot: string;
  speaker?: SpeakerRole;
  mascotLeft?: string;
  mascotRight?: string;
  mode?: 'narration' | 'dialogue';
  sfx: string | null;
  audioDurationSec: number;
  durationInSeconds: number;
  durationInFrames: number;
  startFrame: number;
  endFrame: number;
  words: WordTiming[];
}}

export const PROJECT_TITLE = {json.dumps(project_title, ensure_ascii=False)};
export const FPS = {fps};
export const TOTAL_DURATION_FRAMES = {total_frames};

export const SCENES: SceneTiming[] = {scenes_json};

/**
 * Hitung total frame komposisi jika memakai TransitionSeries dengan overlap.
 */
export const getTotalFrames = (transitionFrames: number = 0): number => {{
  const overlap = Math.max(0, SCENES.length - 1) * transitionFrames;
  return Math.max(1, TOTAL_DURATION_FRAMES - overlap);
}};
"""

    TIMING_OUT_FILE.write_text(ts_content, encoding="utf-8")


async def main() -> None:
    script_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SCRIPT_PATH
    if not script_path.exists():
        print(f"Error: File naskah tidak ditemukan di {script_path}")
        sys.exit(1)

    with open(script_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    project_title = data.get("projectTitle", "Untitled Motion")
    fps = int(data.get("fps", DEFAULT_FPS))
    default_voice = data.get("defaultVoice", DEFAULT_VOICE)
    default_rate = data.get("defaultRate", DEFAULT_RATE)
    default_pitch = data.get("defaultPitch", DEFAULT_PITCH)
    scenes = data.get("scenes", [])

    # Gabungkan profil suara default dengan kustomisasi dari script.json
    voices_map: dict[str, dict[str, str]] = {
        k: dict(v) for k, v in DEFAULT_VOICES.items()
    }
    custom_voices = data.get("voices", {})
    if isinstance(custom_voices, dict):
        for role, cfg in custom_voices.items():
            if isinstance(cfg, dict):
                voices_map[role.lower()] = {**voices_map.get(role.lower(), {}), **cfg}

    if not scenes:
        print("Error: Daftar 'scenes' di script.json kosong.")
        sys.exit(1)

    # Bersihkan folder audio lama agar tidak tercampur dengan proyek sebelumnya
    AUDIO_OUT_DIR.mkdir(parents=True, exist_ok=True)
    for old_mp3 in AUDIO_OUT_DIR.glob("*.mp3"):
        old_mp3.unlink()

    print(f"\nMembangun audio untuk: {project_title} ({len(scenes)} adegan, {fps} FPS)")
    print("-" * 88)

    results = []
    for scene in scenes:
        scene_result = await generate_scene_audio(
            scene=scene,
            fps=fps,
            voices_map=voices_map,
            default_voice=default_voice,
            default_rate=default_rate,
            default_pitch=default_pitch,
        )
        results.append(scene_result)

    write_timing_ts(project_title, fps, results)

    total_frames = sum(r["durationInFrames"] for r in results)
    total_sec = total_frames / fps
    print("-" * 88)
    print(f"Selesai! Total durasi: {total_sec:.2f} detik ({total_frames} frame)")
    print(f"Output audio  : {AUDIO_OUT_DIR}")
    print(f"Output timing : {TIMING_OUT_FILE}\n")


if __name__ == "__main__":
    asyncio.run(main())
