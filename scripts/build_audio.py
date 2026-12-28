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


def estimate_word_timings(text: str, duration_sec: float, fps: int) -> list[dict[str, Any]]:
    """Fallback estimasi timing per kata jika Edge-TTS tidak mengirim WordBoundary."""
    words = text.split()
    if not words:
        return []

    total_chars = sum(max(len(w), 1) for w in words)
    cursor_sec = 0.0
    timings = []

    for word in words:
        weight = max(len(word), 1) / total_chars
        word_dur = duration_sec * weight
        start_frame = math.floor(cursor_sec * fps)
        end_frame = max(start_frame + 1, math.ceil((cursor_sec + word_dur) * fps))
        timings.append({
            "word": word,
            "startFrame": start_frame,
            "endFrame": end_frame,
        })
        cursor_sec += word_dur

    return timings


async def generate_scene_audio(
    scene: dict[str, Any],
    fps: int,
    default_voice: str,
    default_rate: str,
    default_pitch: str,
) -> dict[str, Any]:
    """Generate satu file MP3 + daftar timestamp per kata untuk satu adegan."""
    scene_id = scene["id"]
    text = scene["text"].strip()
    voice = scene.get("voice", default_voice)
    rate = scene.get("rate", default_rate)
    pitch = scene.get("pitch", default_pitch)
    pause_after = float(scene.get("pauseAfter", DEFAULT_PAUSE_SEC))

    mp3_filename = f"{scene_id}.mp3"
    mp3_path = AUDIO_OUT_DIR / mp3_filename

    # Deteksi apakah versi edge-tts mendukung parameter boundary="WordBoundary"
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

    with open(mp3_path, "wb") as audio_file:
        async for chunk in communicate.stream():
            chunk_type = chunk.get("type")
            if chunk_type == "audio":
                audio_file.write(chunk["data"])
            elif chunk_type == "WordBoundary":
                # Offset & duration dari Edge-TTS dalam satuan 100-nanodetik (1e7 = 1 detik)
                start_sec = chunk["offset"] / 10_000_000
                dur_sec = chunk["duration"] / 10_000_000
                start_frame = math.floor(start_sec * fps)
                end_frame = max(start_frame + 1, math.ceil((start_sec + dur_sec) * fps))
                raw_words.append({
                    "word": chunk["text"],
                    "startFrame": start_frame,
                    "endFrame": end_frame,
                })

    audio_duration_sec = get_audio_duration(mp3_path)
    total_scene_sec = audio_duration_sec + pause_after
    duration_in_frames = math.ceil(total_scene_sec * fps)

    words = raw_words if raw_words else estimate_word_timings(text, audio_duration_sec, fps)

    print(
        f"  [OK] {scene_id:<18} | {audio_duration_sec:5.2f} dtk (+{pause_after:.2f}s) "
        f"-> {duration_in_frames:4d} frame | {len(words)} kata"
    )

    return {
        "id": scene_id,
        "text": text,
        "audioFile": f"audio/{mp3_filename}",
        "mascot": scene.get("mascot", "idle"),
        "sfx": scene.get("sfx", None),
        "audioDurationSec": round(audio_duration_sec, 3),
        "durationInSeconds": round(total_scene_sec, 3),
        "durationInFrames": duration_in_frames,
        "words": words,
    }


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

export interface WordTiming {{
  word: string;
  startFrame: number;
  endFrame: number;
}}

export interface SceneTiming {{
  id: string;
  text: string;
  audioFile: string;
  mascot: string;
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

    if not scenes:
        print("Error: Daftar 'scenes' di script.json kosong.")
        sys.exit(1)

    # Bersihkan folder audio lama agar tidak tercampur dengan proyek sebelumnya
    AUDIO_OUT_DIR.mkdir(parents=True, exist_ok=True)
    for old_mp3 in AUDIO_OUT_DIR.glob("*.mp3"):
        old_mp3.unlink()

    print(f"\nMembangun audio untuk: {project_title} ({len(scenes)} adegan, {fps} FPS)")
    print("-" * 72)

    results = []
    for scene in scenes:
        scene_result = await generate_scene_audio(
            scene=scene,
            fps=fps,
            default_voice=default_voice,
            default_rate=default_rate,
            default_pitch=default_pitch,
        )
        results.append(scene_result)

    write_timing_ts(project_title, fps, results)

    total_frames = sum(r["durationInFrames"] for r in results)
    total_sec = total_frames / fps
    print("-" * 72)
    print(f"Selesai! Total durasi: {total_sec:.2f} detik ({total_frames} frame)")
    print(f"Output audio  : {AUDIO_OUT_DIR}")
    print(f"Output timing : {TIMING_OUT_FILE}\n")


if __name__ == "__main__":
    asyncio.run(main())