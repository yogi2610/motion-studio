// File ini digenerate presisi dari evaluasi mingguan.wav (59.53s = 1786 frame @ 30 FPS)
// Jeda 0,3 detik (9 frame) + PromoConceptA ditangani otomatis oleh src/MainVideo.tsx.

export type SpeakerRole = 'narrator' | 'pria' | 'wanita' | (string & {});

export interface WordTiming {
  word: string;
  startFrame: number;
  endFrame: number;
  speaker?: SpeakerRole;
}

export interface SceneTiming {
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
}

export const PROJECT_TITLE = "Rahasia Rapat Mingguan 15 Menit yang Bikin Rumah Tangga Anti Meledak";
export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 1850;

export const SCENES: SceneTiming[] = [
  {
    "id": "scene_01",
    "text": "Kalau punya bisnis aja butuh dievaluasi rutin biar nggak bangkrut, masa rumah tangga cuma ngandelin kode-kodean aja ya, Li?",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "think",
    "speaker": "pria",
    "mode": "dialogue",
    "sfx": "pop",
    "audioDurationSec": 5.933,
    "durationInSeconds": 5.933,
    "durationInFrames": 186,
    "startFrame": 0,
    "endFrame": 178,
    "words": [
      {
        "word": "Kalau",
        "startFrame": 2,
        "endFrame": 9,
        "speaker": "pria"
      },
      {
        "word": "punya",
        "startFrame": 9,
        "endFrame": 17,
        "speaker": "pria"
      },
      {
        "word": "bisnis",
        "startFrame": 17,
        "endFrame": 26,
        "speaker": "pria"
      },
      {
        "word": "aja",
        "startFrame": 26,
        "endFrame": 31,
        "speaker": "pria"
      },
      {
        "word": "butuh",
        "startFrame": 31,
        "endFrame": 38,
        "speaker": "pria"
      },
      {
        "word": "dievaluasi",
        "startFrame": 38,
        "endFrame": 53,
        "speaker": "pria"
      },
      {
        "word": "rutin",
        "startFrame": 53,
        "endFrame": 61,
        "speaker": "pria"
      },
      {
        "word": "biar",
        "startFrame": 61,
        "endFrame": 67,
        "speaker": "pria"
      },
      {
        "word": "nggak",
        "startFrame": 67,
        "endFrame": 75,
        "speaker": "pria"
      },
      {
        "word": "bangkrut,",
        "startFrame": 75,
        "endFrame": 88,
        "speaker": "pria"
      },
      {
        "word": "masa",
        "startFrame": 100,
        "endFrame": 106,
        "speaker": "pria"
      },
      {
        "word": "rumah",
        "startFrame": 106,
        "endFrame": 113,
        "speaker": "pria"
      },
      {
        "word": "tangga",
        "startFrame": 113,
        "endFrame": 122,
        "speaker": "pria"
      },
      {
        "word": "cuma",
        "startFrame": 122,
        "endFrame": 128,
        "speaker": "pria"
      },
      {
        "word": "ngandelin",
        "startFrame": 128,
        "endFrame": 141,
        "speaker": "pria"
      },
      {
        "word": "kode-kodean",
        "startFrame": 141,
        "endFrame": 157,
        "speaker": "pria"
      },
      {
        "word": "aja",
        "startFrame": 157,
        "endFrame": 162,
        "speaker": "pria"
      },
      {
        "word": "ya,",
        "startFrame": 162,
        "endFrame": 166,
        "speaker": "pria"
      },
      {
        "word": "Li?",
        "startFrame": 166,
        "endFrame": 170,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_02",
    "text": "Bener banget, Gi. Ayo guys, cobain deh kebiasaan Weekly Marriage Check-In. Ngobrol santai kira-kira 15 menit setiap weekend sambil minum kopi.",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "happy",
    "speaker": "wanita",
    "mode": "dialogue",
    "sfx": "whoosh",
    "audioDurationSec": 10.333,
    "durationInSeconds": 10.333,
    "durationInFrames": 318,
    "startFrame": 178,
    "endFrame": 488,
    "words": [
      {
        "word": "Bener",
        "startFrame": 9,
        "endFrame": 22,
        "speaker": "wanita"
      },
      {
        "word": "banget,",
        "startFrame": 22,
        "endFrame": 40,
        "speaker": "wanita"
      },
      {
        "word": "Gi.",
        "startFrame": 40,
        "endFrame": 48,
        "speaker": "wanita"
      },
      {
        "word": "Ayo",
        "startFrame": 63,
        "endFrame": 69,
        "speaker": "wanita"
      },
      {
        "word": "guys,",
        "startFrame": 69,
        "endFrame": 81,
        "speaker": "wanita"
      },
      {
        "word": "cobain",
        "startFrame": 81,
        "endFrame": 94,
        "speaker": "wanita"
      },
      {
        "word": "deh",
        "startFrame": 94,
        "endFrame": 101,
        "speaker": "wanita"
      },
      {
        "word": "kebiasaan",
        "startFrame": 101,
        "endFrame": 121,
        "speaker": "wanita"
      },
      {
        "word": "Weekly",
        "startFrame": 121,
        "endFrame": 135,
        "speaker": "wanita"
      },
      {
        "word": "Marriage",
        "startFrame": 135,
        "endFrame": 153,
        "speaker": "wanita"
      },
      {
        "word": "Check-In.",
        "startFrame": 153,
        "endFrame": 173,
        "speaker": "wanita"
      },
      {
        "word": "Ngobrol",
        "startFrame": 187,
        "endFrame": 200,
        "speaker": "wanita"
      },
      {
        "word": "santai",
        "startFrame": 200,
        "endFrame": 212,
        "speaker": "wanita"
      },
      {
        "word": "kira-kira",
        "startFrame": 212,
        "endFrame": 229,
        "speaker": "wanita"
      },
      {
        "word": "15",
        "startFrame": 229,
        "endFrame": 233,
        "speaker": "wanita"
      },
      {
        "word": "menit",
        "startFrame": 233,
        "endFrame": 243,
        "speaker": "wanita"
      },
      {
        "word": "setiap",
        "startFrame": 243,
        "endFrame": 255,
        "speaker": "wanita"
      },
      {
        "word": "weekend",
        "startFrame": 255,
        "endFrame": 268,
        "speaker": "wanita"
      },
      {
        "word": "sambil",
        "startFrame": 268,
        "endFrame": 280,
        "speaker": "wanita"
      },
      {
        "word": "minum",
        "startFrame": 280,
        "endFrame": 289,
        "speaker": "wanita"
      },
      {
        "word": "kopi.",
        "startFrame": 289,
        "endFrame": 299,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_03",
    "text": "Aturannya cuma dua: tanpa megang HP dan tanpa saling salah-salahan.",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "smug",
    "speaker": "pria",
    "mode": "dialogue",
    "sfx": "stamp",
    "audioDurationSec": 5.067,
    "durationInSeconds": 5.067,
    "durationInFrames": 160,
    "startFrame": 488,
    "endFrame": 640,
    "words": [
      {
        "word": "Aturannya",
        "startFrame": 11,
        "endFrame": 27,
        "speaker": "pria"
      },
      {
        "word": "cuma",
        "startFrame": 27,
        "endFrame": 34,
        "speaker": "pria"
      },
      {
        "word": "dua:",
        "startFrame": 34,
        "endFrame": 41,
        "speaker": "pria"
      },
      {
        "word": "tanpa",
        "startFrame": 53,
        "endFrame": 64,
        "speaker": "pria"
      },
      {
        "word": "megang",
        "startFrame": 64,
        "endFrame": 78,
        "speaker": "pria"
      },
      {
        "word": "HP",
        "startFrame": 78,
        "endFrame": 82,
        "speaker": "pria"
      },
      {
        "word": "dan",
        "startFrame": 82,
        "endFrame": 89,
        "speaker": "pria"
      },
      {
        "word": "tanpa",
        "startFrame": 89,
        "endFrame": 100,
        "speaker": "pria"
      },
      {
        "word": "saling",
        "startFrame": 100,
        "endFrame": 113,
        "speaker": "pria"
      },
      {
        "word": "salah-salahan.",
        "startFrame": 113,
        "endFrame": 144,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_04",
    "text": "Kalau bingung mulainya dari mana, cukup pakai aja 3 pertanyaan berikut ini.",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "idle",
    "speaker": "wanita",
    "mode": "narration",
    "sfx": "pop",
    "audioDurationSec": 4.867,
    "durationInSeconds": 4.867,
    "durationInFrames": 154,
    "startFrame": 640,
    "endFrame": 786,
    "words": [
      {
        "word": "Kalau",
        "startFrame": 9,
        "endFrame": 19,
        "speaker": "wanita"
      },
      {
        "word": "bingung",
        "startFrame": 19,
        "endFrame": 33,
        "speaker": "wanita"
      },
      {
        "word": "mulainya",
        "startFrame": 33,
        "endFrame": 49,
        "speaker": "wanita"
      },
      {
        "word": "dari",
        "startFrame": 49,
        "endFrame": 57,
        "speaker": "wanita"
      },
      {
        "word": "mana,",
        "startFrame": 57,
        "endFrame": 67,
        "speaker": "wanita"
      },
      {
        "word": "cukup",
        "startFrame": 67,
        "endFrame": 77,
        "speaker": "wanita"
      },
      {
        "word": "pakai",
        "startFrame": 77,
        "endFrame": 87,
        "speaker": "wanita"
      },
      {
        "word": "aja",
        "startFrame": 87,
        "endFrame": 93,
        "speaker": "wanita"
      },
      {
        "word": "3",
        "startFrame": 93,
        "endFrame": 95,
        "speaker": "wanita"
      },
      {
        "word": "pertanyaan",
        "startFrame": 95,
        "endFrame": 115,
        "speaker": "wanita"
      },
      {
        "word": "berikut",
        "startFrame": 115,
        "endFrame": 130,
        "speaker": "wanita"
      },
      {
        "word": "ini.",
        "startFrame": 130,
        "endFrame": 138,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_05",
    "text": "Pertama, apresiasi pasangan. Hal kecil apa di minggu ini yang bikin kamu merasa disayang oleh aku?",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "happy",
    "speaker": "pria",
    "mode": "dialogue",
    "sfx": "ding",
    "audioDurationSec": 5.733,
    "durationInSeconds": 5.733,
    "durationInFrames": 180,
    "startFrame": 786,
    "endFrame": 958,
    "words": [
      {
        "word": "Pertama,",
        "startFrame": 10,
        "endFrame": 24,
        "speaker": "pria"
      },
      {
        "word": "apresiasi",
        "startFrame": 24,
        "endFrame": 40,
        "speaker": "pria"
      },
      {
        "word": "pasangan.",
        "startFrame": 40,
        "endFrame": 56,
        "speaker": "pria"
      },
      {
        "word": "Hal",
        "startFrame": 71,
        "endFrame": 76,
        "speaker": "pria"
      },
      {
        "word": "kecil",
        "startFrame": 76,
        "endFrame": 84,
        "speaker": "pria"
      },
      {
        "word": "apa",
        "startFrame": 84,
        "endFrame": 89,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 89,
        "endFrame": 92,
        "speaker": "pria"
      },
      {
        "word": "minggu",
        "startFrame": 92,
        "endFrame": 102,
        "speaker": "pria"
      },
      {
        "word": "ini",
        "startFrame": 102,
        "endFrame": 107,
        "speaker": "pria"
      },
      {
        "word": "yang",
        "startFrame": 107,
        "endFrame": 113,
        "speaker": "pria"
      },
      {
        "word": "bikin",
        "startFrame": 113,
        "endFrame": 121,
        "speaker": "pria"
      },
      {
        "word": "kamu",
        "startFrame": 121,
        "endFrame": 127,
        "speaker": "pria"
      },
      {
        "word": "merasa",
        "startFrame": 127,
        "endFrame": 137,
        "speaker": "pria"
      },
      {
        "word": "disayang",
        "startFrame": 137,
        "endFrame": 150,
        "speaker": "pria"
      },
      {
        "word": "oleh",
        "startFrame": 150,
        "endFrame": 156,
        "speaker": "pria"
      },
      {
        "word": "aku?",
        "startFrame": 156,
        "endFrame": 163,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_06",
    "text": "Kedua, soal logistik dan uang. Apa jadwal atau pengeluaran minggu depan yang perlu kita omongin dari sekarang?",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "think",
    "speaker": "wanita",
    "mode": "dialogue",
    "sfx": "pop",
    "audioDurationSec": 6.8,
    "durationInSeconds": 6.8,
    "durationInFrames": 212,
    "startFrame": 958,
    "endFrame": 1162,
    "words": [
      {
        "word": "Kedua,",
        "startFrame": 9,
        "endFrame": 23,
        "speaker": "wanita"
      },
      {
        "word": "soal",
        "startFrame": 23,
        "endFrame": 33,
        "speaker": "wanita"
      },
      {
        "word": "logistik",
        "startFrame": 33,
        "endFrame": 51,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 51,
        "endFrame": 58,
        "speaker": "wanita"
      },
      {
        "word": "uang.",
        "startFrame": 58,
        "endFrame": 70,
        "speaker": "wanita"
      },
      {
        "word": "Apa",
        "startFrame": 88,
        "endFrame": 93,
        "speaker": "wanita"
      },
      {
        "word": "jadwal",
        "startFrame": 93,
        "endFrame": 102,
        "speaker": "wanita"
      },
      {
        "word": "atau",
        "startFrame": 102,
        "endFrame": 108,
        "speaker": "wanita"
      },
      {
        "word": "pengeluaran",
        "startFrame": 108,
        "endFrame": 126,
        "speaker": "wanita"
      },
      {
        "word": "minggu",
        "startFrame": 126,
        "endFrame": 135,
        "speaker": "wanita"
      },
      {
        "word": "depan",
        "startFrame": 135,
        "endFrame": 143,
        "speaker": "wanita"
      },
      {
        "word": "yang",
        "startFrame": 143,
        "endFrame": 150,
        "speaker": "wanita"
      },
      {
        "word": "perlu",
        "startFrame": 150,
        "endFrame": 157,
        "speaker": "wanita"
      },
      {
        "word": "kita",
        "startFrame": 157,
        "endFrame": 164,
        "speaker": "wanita"
      },
      {
        "word": "omongin",
        "startFrame": 164,
        "endFrame": 175,
        "speaker": "wanita"
      },
      {
        "word": "dari",
        "startFrame": 175,
        "endFrame": 181,
        "speaker": "wanita"
      },
      {
        "word": "sekarang?",
        "startFrame": 181,
        "endFrame": 196,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_07",
    "text": "Dan ketiga, melakukan evaluasi ringan. Ada hal kecil yang bikin kamu capek atau kurang nyaman nggak minggu ini?",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "worried",
    "speaker": "pria",
    "mode": "dialogue",
    "sfx": "pop",
    "audioDurationSec": 6.533,
    "durationInSeconds": 6.533,
    "durationInFrames": 204,
    "startFrame": 1162,
    "endFrame": 1358,
    "words": [
      {
        "word": "Dan",
        "startFrame": 9,
        "endFrame": 13,
        "speaker": "pria"
      },
      {
        "word": "ketiga,",
        "startFrame": 13,
        "endFrame": 25,
        "speaker": "pria"
      },
      {
        "word": "melakukan",
        "startFrame": 25,
        "endFrame": 39,
        "speaker": "pria"
      },
      {
        "word": "evaluasi",
        "startFrame": 39,
        "endFrame": 52,
        "speaker": "pria"
      },
      {
        "word": "ringan.",
        "startFrame": 52,
        "endFrame": 64,
        "speaker": "pria"
      },
      {
        "word": "Ada",
        "startFrame": 78,
        "endFrame": 84,
        "speaker": "pria"
      },
      {
        "word": "hal",
        "startFrame": 84,
        "endFrame": 89,
        "speaker": "pria"
      },
      {
        "word": "kecil",
        "startFrame": 89,
        "endFrame": 98,
        "speaker": "pria"
      },
      {
        "word": "yang",
        "startFrame": 98,
        "endFrame": 106,
        "speaker": "pria"
      },
      {
        "word": "bikin",
        "startFrame": 106,
        "endFrame": 115,
        "speaker": "pria"
      },
      {
        "word": "kamu",
        "startFrame": 115,
        "endFrame": 122,
        "speaker": "pria"
      },
      {
        "word": "capek",
        "startFrame": 122,
        "endFrame": 131,
        "speaker": "pria"
      },
      {
        "word": "atau",
        "startFrame": 131,
        "endFrame": 138,
        "speaker": "pria"
      },
      {
        "word": "kurang",
        "startFrame": 138,
        "endFrame": 149,
        "speaker": "pria"
      },
      {
        "word": "nyaman",
        "startFrame": 149,
        "endFrame": 160,
        "speaker": "pria"
      },
      {
        "word": "nggak",
        "startFrame": 160,
        "endFrame": 169,
        "speaker": "pria"
      },
      {
        "word": "minggu",
        "startFrame": 169,
        "endFrame": 180,
        "speaker": "pria"
      },
      {
        "word": "ini?",
        "startFrame": 180,
        "endFrame": 187,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_08",
    "text": "Dengan cara ini, unek-unek bisa selalu diselesaikan selagi ukurannya masih kecil— supaya nggak pernah menumpuk dan jadi ledakan emosi yang besar di kemudian hari.",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "shock",
    "speaker": "wanita",
    "mode": "dialogue",
    "sfx": "nope",
    "audioDurationSec": 9.267,
    "durationInSeconds": 9.267,
    "durationInFrames": 286,
    "startFrame": 1358,
    "endFrame": 1636,
    "words": [
      {
        "word": "Dengan",
        "startFrame": 8,
        "endFrame": 20,
        "speaker": "wanita"
      },
      {
        "word": "cara",
        "startFrame": 20,
        "endFrame": 28,
        "speaker": "wanita"
      },
      {
        "word": "ini,",
        "startFrame": 28,
        "endFrame": 36,
        "speaker": "wanita"
      },
      {
        "word": "unek-unek",
        "startFrame": 36,
        "endFrame": 53,
        "speaker": "wanita"
      },
      {
        "word": "bisa",
        "startFrame": 53,
        "endFrame": 61,
        "speaker": "wanita"
      },
      {
        "word": "selalu",
        "startFrame": 61,
        "endFrame": 73,
        "speaker": "wanita"
      },
      {
        "word": "diselesaikan",
        "startFrame": 73,
        "endFrame": 96,
        "speaker": "wanita"
      },
      {
        "word": "selagi",
        "startFrame": 96,
        "endFrame": 108,
        "speaker": "wanita"
      },
      {
        "word": "ukurannya",
        "startFrame": 108,
        "endFrame": 125,
        "speaker": "wanita"
      },
      {
        "word": "masih",
        "startFrame": 125,
        "endFrame": 135,
        "speaker": "wanita"
      },
      {
        "word": "kecil—",
        "startFrame": 135,
        "endFrame": 147,
        "speaker": "wanita"
      },
      {
        "word": "supaya",
        "startFrame": 156,
        "endFrame": 166,
        "speaker": "wanita"
      },
      {
        "word": "nggak",
        "startFrame": 166,
        "endFrame": 174,
        "speaker": "wanita"
      },
      {
        "word": "pernah",
        "startFrame": 174,
        "endFrame": 184,
        "speaker": "wanita"
      },
      {
        "word": "menumpuk",
        "startFrame": 184,
        "endFrame": 198,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 198,
        "endFrame": 203,
        "speaker": "wanita"
      },
      {
        "word": "jadi",
        "startFrame": 203,
        "endFrame": 209,
        "speaker": "wanita"
      },
      {
        "word": "ledakan",
        "startFrame": 209,
        "endFrame": 221,
        "speaker": "wanita"
      },
      {
        "word": "emosi",
        "startFrame": 221,
        "endFrame": 229,
        "speaker": "wanita"
      },
      {
        "word": "yang",
        "startFrame": 229,
        "endFrame": 236,
        "speaker": "wanita"
      },
      {
        "word": "besar",
        "startFrame": 236,
        "endFrame": 245,
        "speaker": "wanita"
      },
      {
        "word": "di",
        "startFrame": 245,
        "endFrame": 248,
        "speaker": "wanita"
      },
      {
        "word": "kemudian",
        "startFrame": 248,
        "endFrame": 261,
        "speaker": "wanita"
      },
      {
        "word": "hari.",
        "startFrame": 261,
        "endFrame": 270,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_09",
    "text": "Tag pasangan kamu sekarang! Berani nggak mulai bikin jadwal ngobrol santai 15 menit di weekend nanti?",
    "audioFile": "audio/evaluasi_mingguan_full.wav",
    "mascot": "happy",
    "speaker": "pria",
    "mode": "dialogue",
    "sfx": "chime_cta",
    "audioDurationSec": 5.0,
    "durationInSeconds": 5.0,
    "durationInFrames": 150,
    "startFrame": 1636,
    "endFrame": 1786,
    "words": [
      {
        "word": "Tag",
        "startFrame": 8,
        "endFrame": 13,
        "speaker": "pria"
      },
      {
        "word": "pasangan",
        "startFrame": 13,
        "endFrame": 26,
        "speaker": "pria"
      },
      {
        "word": "kamu",
        "startFrame": 26,
        "endFrame": 32,
        "speaker": "pria"
      },
      {
        "word": "sekarang!",
        "startFrame": 32,
        "endFrame": 47,
        "speaker": "pria"
      },
      {
        "word": "Berani",
        "startFrame": 47,
        "endFrame": 57,
        "speaker": "pria"
      },
      {
        "word": "nggak",
        "startFrame": 57,
        "endFrame": 65,
        "speaker": "pria"
      },
      {
        "word": "mulai",
        "startFrame": 65,
        "endFrame": 73,
        "speaker": "pria"
      },
      {
        "word": "bikin",
        "startFrame": 73,
        "endFrame": 81,
        "speaker": "pria"
      },
      {
        "word": "jadwal",
        "startFrame": 81,
        "endFrame": 91,
        "speaker": "pria"
      },
      {
        "word": "ngobrol",
        "startFrame": 91,
        "endFrame": 102,
        "speaker": "pria"
      },
      {
        "word": "santai",
        "startFrame": 102,
        "endFrame": 112,
        "speaker": "pria"
      },
      {
        "word": "15",
        "startFrame": 112,
        "endFrame": 115,
        "speaker": "pria"
      },
      {
        "word": "menit",
        "startFrame": 115,
        "endFrame": 123,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 123,
        "endFrame": 126,
        "speaker": "pria"
      },
      {
        "word": "weekend",
        "startFrame": 126,
        "endFrame": 138,
        "speaker": "pria"
      },
      {
        "word": "nanti?",
        "startFrame": 138,
        "endFrame": 148,
        "speaker": "pria"
      }
    ]
  }
];

/**
 * Hitung total frame komposisi jika memakai TransitionSeries dengan overlap.
 */
export const getTotalFrames = (transitionFrames: number = 0): number => {
  const overlap = Math.max(0, SCENES.length - 1) * transitionFrames;
  return Math.max(1, TOTAL_DURATION_FRAMES - overlap);
};
