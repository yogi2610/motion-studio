import argparse
import json
import math
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_AUDIO_OUT_DIR = ROOT_DIR / "public" / "audio"
DEFAULT_TIMING_OUT_FILE = ROOT_DIR / "src" / "scenes" / "timing.ts"

SRT_TIME_RE = re.compile(
    r"(\d{1,2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{3})"
)
HTML_TAG_RE = re.compile(r"<[^>]+>")
WATERMARK_RE = re.compile(r"\(Transcribed by TurboScribe\.[^)]*\)\s*", re.IGNORECASE)
# Mendukung format tag pembicara di awal cue: [PRIA] ..., [WANITA] ..., [NARATOR] ..., atau PRIA: ...
SPEAKER_TAG_RE = re.compile(
    r"^(?:\[([A-Za-z0-9_-]{2,20})\]|([A-Za-z0-9_-]{2,20})\s*:)\s*"
)

SPEAKER_ALIASES: dict[str, str] = {
    "narator": "narrator",
    "narrator": "narrator",
    "host": "narrator",
    "vo": "narrator",
    "ogi": "pria",
    "pria": "pria",
    "cowok": "pria",
    "laki": "pria",
    "suami": "pria",
    "man": "pria",
    "male": "pria",
    "lia": "wanita",
    "wanita": "wanita",
    "cewek": "wanita",
    "perempuan": "wanita",
    "istri": "wanita",
    "hijab": "wanita",
    "woman": "wanita",
    "female": "wanita",
}


@dataclass
class SrtCue:
    index: int
    start_sec: float
    end_sec: float
    text: str
    speaker: str | None = None


def normalize_speaker(raw_tag: str) -> str:
    cleaned = raw_tag.strip().lower()
    return SPEAKER_ALIASES.get(cleaned, cleaned)


def parse_timestamp(h: str, m: str, s: str, ms: str) -> float:
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0


def parse_srt(srt_path: Path) -> list[SrtCue]:
    """Membaca file .srt menjadi daftar SrtCue terurut, termasuk deteksi opsional tag pembicara."""
    raw = srt_path.read_text(encoding="utf-8-sig")
    blocks = re.split(r"\r?\n\s*\r?\n", raw.strip())
    cues: list[SrtCue] = []
    last_speaker: str | None = None

    for block in blocks:
        lines = [line.strip() for line in block.splitlines() if line.strip()]
        if not lines:
            continue

        time_match = None
        time_line_idx = -1
        for i, line in enumerate(lines[:2]):
            m = SRT_TIME_RE.search(line)
            if m:
                time_match = m
                time_line_idx = i
                break

        if not time_match:
            continue

        start_sec = parse_timestamp(*time_match.groups()[:4])
        end_sec = parse_timestamp(*time_match.groups()[4:])
        end_sec = max(start_sec + 0.05, end_sec)

        text_lines = lines[time_line_idx + 1 :]
        text = " ".join(text_lines)
        text = HTML_TAG_RE.sub("", text)
        text = WATERMARK_RE.sub("", text)
        text = re.sub(r"\s+", " ", text).strip()

        speaker: str | None = None
        tag_match = SPEAKER_TAG_RE.match(text)
        if tag_match:
            raw_tag = tag_match.group(1) or tag_match.group(2)
            # Hindari false-positive untuk format seperti "1:" atau kata biasa jika pakai colon
            if tag_match.group(1) or raw_tag.lower() in SPEAKER_ALIASES:
                speaker = normalize_speaker(raw_tag)
                last_speaker = speaker
                text = text[tag_match.end() :].strip()
        elif last_speaker is not None:
            # Jika file SRT menggunakan tag pembicara, warisi pembicara terakhir untuk cue lanjutan
            speaker = last_speaker

        if not text:
            continue

        cues.append(
            SrtCue(
                index=len(cues) + 1,
                start_sec=start_sec,
                end_sec=end_sec,
                text=text,
                speaker=speaker,
            )
        )

    cues.sort(key=lambda c: c.start_sec)
    return cues


def get_audio_duration(audio_path: Path) -> float:
    """Mengukur durasi presisi file audio (.wav/.mp3) menggunakan ffprobe."""
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(audio_path),
    ]
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        return float(result.stdout.strip())
    except FileNotFoundError:
        print("Error: ffprobe tidak ditemukan. Pastikan FFmpeg sudah terpasang di PATH.")
        sys.exit(1)
    except Exception as exc:
        print(f"Error membaca durasi {audio_path.name}: {exc}")
        sys.exit(1)


def slice_audio_to_mp3(
    src_audio: Path,
    dst_mp3: Path,
    start_sec: float,
    end_sec: float,
) -> None:
    """Memotong segmen audio ke format MP3 192kbps menggunakan ffmpeg."""
    cmd = [
        "ffmpeg",
        "-y",
        "-loglevel",
        "error",
        "-ss",
        f"{max(0.0, start_sec):.3f}",
        "-to",
        f"{max(start_sec + 0.05, end_sec):.3f}",
        "-i",
        str(src_audio),
        "-vn",
        "-codec:a",
        "libmp3lame",
        "-b:a",
        "192k",
        str(dst_mp3),
    ]
    try:
        subprocess.run(cmd, check=True)
    except FileNotFoundError:
        print("Error: ffmpeg tidak ditemukan. Pastikan FFmpeg sudah terpasang di PATH.")
        sys.exit(1)
    except subprocess.CalledProcessError as exc:
        print(f"Error memotong audio ke {dst_mp3.name}: {exc}")
        sys.exit(1)


def _cue_mode(speaker: str | None) -> str:
    if speaker in ("pria", "wanita"):
        return "dialogue"
    return "narration"


def group_cues_into_scenes(
    cues: list[SrtCue],
    min_scene_sec: float,
    max_scene_sec: float,
    max_gap_sec: float,
    split_on_speaker: bool = False,
) -> list[list[SrtCue]]:
    """Menggabungkan cue SRT menjadi segmen adegan yang rapi dan alami."""
    if not cues:
        return []

    has_speaker_tags = any(c.speaker is not None for c in cues)

    groups: list[list[SrtCue]] = []
    current: list[SrtCue] = [cues[0]]

    for cue in cues[1:]:
        group_start = current[0].start_sec
        prev_cue = current[-1]
        gap = cue.start_sec - prev_cue.end_sec
        cur_dur = prev_cue.end_sec - group_start
        projected_dur = cue.end_sec - group_start

        ends_sentence = bool(re.search(r"[.!?][\"')\]]*$", prev_cue.text))

        should_split = False
        if has_speaker_tags:
            # Selalu pisahkan transisi antara narasi <-> dialog 2 karakter agar layout bersih
            if _cue_mode(cue.speaker) != _cue_mode(prev_cue.speaker):
                should_split = True
            elif split_on_speaker and cue.speaker != prev_cue.speaker:
                should_split = True

        if not should_split:
            if projected_dur > max_scene_sec and cur_dur >= 1.5:
                should_split = True
            elif cur_dur >= min_scene_sec and (ends_sentence or gap > max_gap_sec):
                should_split = True
            elif gap > max_gap_sec * 1.8 and cur_dur >= 1.5:
                should_split = True

        if should_split:
            groups.append(current)
            current = [cue]
        else:
            current.append(cue)

    if current:
        groups.append(current)

    return groups


def build_word_timings(
    group: list[SrtCue],
    slice_start_sec: float,
    fps: int,
) -> list[dict[str, Any]]:
    """Menghitung timestamp per kata relatif terhadap awal potongan audio adegan."""
    timings: list[dict[str, Any]] = []

    for cue in group:
        words = cue.text.split()
        if not words:
            continue

        rel_start = max(0.0, cue.start_sec - slice_start_sec)
        rel_end = max(rel_start + 0.05, cue.end_sec - slice_start_sec)
        cue_dur = rel_end - rel_start

        total_chars = sum(max(len(w), 1) for w in words)
        cursor = rel_start

        for word in words:
            weight = max(len(word), 1) / total_chars
            word_dur = cue_dur * weight
            start_frame = math.floor(cursor * fps)
            end_frame = max(start_frame + 1, math.ceil((cursor + word_dur) * fps))
            entry: dict[str, Any] = {
                "word": word,
                "startFrame": start_frame,
                "endFrame": end_frame,
            }
            if cue.speaker:
                entry["speaker"] = cue.speaker
            timings.append(entry)
            cursor += word_dur

    return timings


def write_timing_ts(
    timing_out_file: Path,
    project_title: str,
    fps: int,
    scenes_data: list[dict[str, Any]],
) -> None:
    """Menulis file src/scenes/timing.ts siap import di Remotion."""
    timing_out_file.parent.mkdir(parents=True, exist_ok=True)

    cursor = 0
    for item in scenes_data:
        item["startFrame"] = cursor
        item["endFrame"] = cursor + item["durationInFrames"]
        cursor = item["endFrame"]

    total_frames = cursor
    scenes_json = json.dumps(scenes_data, indent=2, ensure_ascii=False)

    ts_content = f"""// File ini digenerate otomatis oleh scripts/import_srt.py
// Jangan edit manual—jalankan ulang skrip jika audio/SRT berubah.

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

    timing_out_file.write_text(ts_content, encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Import audio Google AI Studio TTS (.wav/.mp3) + .srt menjadi segmen adegan & src/scenes/timing.ts"
    )
    parser.add_argument("--audio", required=True, help="Path ke file audio (.wav atau .mp3)")
    parser.add_argument("--srt", required=True, help="Path ke file transkrip (.srt)")
    parser.add_argument("--title", default=None, help="Judul proyek (opsional)")
    parser.add_argument("--fps", type=int, default=30, help="Frame rate video (default: 30)")
    parser.add_argument(
        "--min-scene-sec",
        type=float,
        default=3.0,
        help="Durasi minimal target per adegan dalam detik (default: 3.0)",
    )
    parser.add_argument(
        "--max-scene-sec",
        type=float,
        default=7.5,
        help="Durasi maksimal target per adegan dalam detik (default: 7.5)",
    )
    parser.add_argument(
        "--max-gap-sec",
        type=float,
        default=0.45,
        help="Jeda antar-cue untuk memicu pemisahan adegan (default: 0.45)",
    )
    parser.add_argument(
        "--default-mascot",
        default="idle",
        help="Ekspresi maskot default tiap adegan (default: idle)",
    )
    parser.add_argument(
        "--split-on-speaker",
        action="store_true",
        help="Pisahkan adegan baru setiap kali pembicara berganti (mis. [PRIA] -> [WANITA])",
    )
    parser.add_argument(
        "--auto-sfx",
        action="store_true",
        help="Otomatis isi sfx ('pop' di adegan 1, 'bubble_chat' di dialog, 'whoosh' di narasi)",
    )
    parser.add_argument(
        "--out-dir",
        default=str(DEFAULT_AUDIO_OUT_DIR),
        help="Folder output potongan MP3 (default: public/audio)",
    )
    parser.add_argument(
        "--timing-out",
        default=str(DEFAULT_TIMING_OUT_FILE),
        help="Path output timing.ts (default: src/scenes/timing.ts)",
    )
    args = parser.parse_args()

    audio_path = Path(args.audio).resolve()
    srt_path = Path(args.srt).resolve()
    out_dir = Path(args.out_dir).resolve()
    timing_out = Path(args.timing_out).resolve()

    if not audio_path.exists():
        print(f"Error: File audio tidak ditemukan: {audio_path}")
        sys.exit(1)
    if not srt_path.exists():
        print(f"Error: File SRT tidak ditemukan: {srt_path}")
        sys.exit(1)

    cues = parse_srt(srt_path)
    if not cues:
        print(f"Error: Tidak ada segmen valid di {srt_path}")
        sys.exit(1)

    total_audio_sec = get_audio_duration(audio_path)
    groups = group_cues_into_scenes(
        cues=cues,
        min_scene_sec=args.min_scene_sec,
        max_scene_sec=args.max_scene_sec,
        max_gap_sec=args.max_gap_sec,
        split_on_speaker=args.split_on_speaker,
    )

    project_title = args.title or audio_path.stem.replace("_", " ").replace("-", " ").title()

    out_dir.mkdir(parents=True, exist_ok=True)
    for old_mp3 in out_dir.glob("*.mp3"):
        old_mp3.unlink()

    print(f"\nMengimpor SRT untuk: {project_title} ({len(groups)} adegan, {args.fps} FPS)")
    print("-" * 88)

    scenes_data: list[dict[str, Any]] = []
    for idx, group in enumerate(groups):
        scene_id = f"scene_{idx + 1:02d}"
        slice_start = 0.0 if idx == 0 else (groups[idx - 1][-1].end_sec + group[0].start_sec) / 2.0
        slice_end = (
            total_audio_sec
            if idx == len(groups) - 1
            else (group[-1].end_sec + groups[idx + 1][0].start_sec) / 2.0
        )
        slice_start = max(0.0, min(slice_start, total_audio_sec))
        slice_end = max(slice_start + 0.1, min(slice_end, total_audio_sec))

        mp3_filename = f"{scene_id}.mp3"
        mp3_path = out_dir / mp3_filename
        slice_audio_to_mp3(audio_path, mp3_path, slice_start, slice_end)

        actual_sec = get_audio_duration(mp3_path)
        duration_in_frames = math.ceil(actual_sec * args.fps)
        words = build_word_timings(group, slice_start, args.fps)
        full_text = " ".join(c.text for c in group)

        speakers_in_group = [c.speaker for c in group if c.speaker]
        scene_speaker = speakers_in_group[0] if speakers_in_group else None
        scene_mode = (
            "dialogue"
            if any(s in ("pria", "wanita") for s in speakers_in_group)
            else "narration"
        )

        sfx_val: str | None = None
        if args.auto_sfx:
            if idx == 0:
                sfx_val = "pop"
            elif scene_mode == "dialogue":
                sfx_val = "bubble_chat"
            else:
                sfx_val = "whoosh"

        speaker_disp = scene_speaker or "default"
        print(
            f"  [OK] {scene_id:<10} | {scene_mode:<9} ({speaker_disp:<8}) | "
            f"{slice_start:5.2f}s - {slice_end:5.2f}s ({actual_sec:5.2f} dtk) -> "
            f"{duration_in_frames:4d} frame | {len(words)} kata"
        )

        scene_entry: dict[str, Any] = {
            "id": scene_id,
            "text": full_text,
            "audioFile": f"audio/{mp3_filename}",
            "mascot": args.default_mascot,
            "sfx": sfx_val,
            "audioDurationSec": round(actual_sec, 3),
            "durationInSeconds": round(actual_sec, 3),
            "durationInFrames": duration_in_frames,
            "words": words,
        }
        if scene_speaker:
            scene_entry["speaker"] = scene_speaker
            scene_entry["mode"] = scene_mode

        scenes_data.append(scene_entry)

    write_timing_ts(timing_out, project_title, args.fps, scenes_data)

    total_frames = sum(s["durationInFrames"] for s in scenes_data)
    print("-" * 88)
    print(f"Selesai! Total durasi: {total_frames / args.fps:.2f} detik ({total_frames} frame)")
    print(f"Output audio  : {out_dir}")
    print(f"Output timing : {timing_out}\n")


if __name__ == "__main__":
    main()
