// File ini digenerate presisi dari lamaran_v2_full.wav & .srt (30 FPS)
// Total efektif dengan TRANSITION_FRAMES = 8 adalah tepat 2578 frame (85.93 detik).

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

export const PROJECT_TITLE = "5 Obrolan 'Nggak Romantis' yang Wajib Kelar Sebelum Lamaran";
export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 2634;

export const SCENES: SceneTiming[] = [
  {
    "id": "scene_01",
    "text": "Cinta doang nggak cukup bayar katering, kalau lima topik ini belum dibahas, tunda dulu lamarannya.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "shock",
    "speaker": "pria",
    "mascotLeft": "shock",
    "mascotRight": "shock",
    "mode": "narration",
    "sfx": "pop",
    "audioDurationSec": 5.5,
    "durationInSeconds": 5.5,
    "durationInFrames": 173,
    "startFrame": 0,
    "endFrame": 165,
    "words": [
      {
        "word": "Cinta",
        "startFrame": 2,
        "endFrame": 10,
        "speaker": "pria"
      },
      {
        "word": "doang",
        "startFrame": 10,
        "endFrame": 18,
        "speaker": "pria"
      },
      {
        "word": "nggak",
        "startFrame": 18,
        "endFrame": 26,
        "speaker": "pria"
      },
      {
        "word": "cukup",
        "startFrame": 26,
        "endFrame": 35,
        "speaker": "pria"
      },
      {
        "word": "bayar",
        "startFrame": 35,
        "endFrame": 43,
        "speaker": "pria"
      },
      {
        "word": "katering,",
        "startFrame": 43,
        "endFrame": 55,
        "speaker": "pria"
      },
      {
        "word": "kalau",
        "startFrame": 62,
        "endFrame": 71,
        "speaker": "pria"
      },
      {
        "word": "lima",
        "startFrame": 71,
        "endFrame": 78,
        "speaker": "pria"
      },
      {
        "word": "topik",
        "startFrame": 78,
        "endFrame": 86,
        "speaker": "pria"
      },
      {
        "word": "ini",
        "startFrame": 86,
        "endFrame": 92,
        "speaker": "pria"
      },
      {
        "word": "belum",
        "startFrame": 92,
        "endFrame": 100,
        "speaker": "pria"
      },
      {
        "word": "dibahas,",
        "startFrame": 100,
        "endFrame": 111,
        "speaker": "pria"
      },
      {
        "word": "tunda",
        "startFrame": 117,
        "endFrame": 127,
        "speaker": "pria"
      },
      {
        "word": "dulu",
        "startFrame": 127,
        "endFrame": 136,
        "speaker": "pria"
      },
      {
        "word": "lamarannya.",
        "startFrame": 136,
        "endFrame": 154,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_02",
    "text": "Banyak pasangan sibuk ngurusin warna seragam, tapi lupa ngobrolin hal yang justru paling sering bikin ribut setelah sah.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "think",
    "speaker": "wanita",
    "mascotLeft": "think",
    "mascotRight": "think",
    "mode": "narration",
    "sfx": "whoosh",
    "audioDurationSec": 7.2,
    "durationInSeconds": 7.2,
    "durationInFrames": 224,
    "startFrame": 165,
    "endFrame": 381,
    "words": [
      {
        "word": "Banyak",
        "startFrame": 10,
        "endFrame": 21,
        "speaker": "wanita"
      },
      {
        "word": "pasangan",
        "startFrame": 21,
        "endFrame": 35,
        "speaker": "wanita"
      },
      {
        "word": "sibuk",
        "startFrame": 35,
        "endFrame": 45,
        "speaker": "wanita"
      },
      {
        "word": "ngurusin",
        "startFrame": 45,
        "endFrame": 59,
        "speaker": "wanita"
      },
      {
        "word": "warna",
        "startFrame": 59,
        "endFrame": 68,
        "speaker": "wanita"
      },
      {
        "word": "seragam,",
        "startFrame": 68,
        "endFrame": 81,
        "speaker": "wanita"
      },
      {
        "word": "tapi",
        "startFrame": 81,
        "endFrame": 89,
        "speaker": "wanita"
      },
      {
        "word": "lupa",
        "startFrame": 89,
        "endFrame": 98,
        "speaker": "wanita"
      },
      {
        "word": "ngobrolin",
        "startFrame": 98,
        "endFrame": 114,
        "speaker": "wanita"
      },
      {
        "word": "hal",
        "startFrame": 114,
        "endFrame": 121,
        "speaker": "wanita"
      },
      {
        "word": "yang",
        "startFrame": 121,
        "endFrame": 129,
        "speaker": "wanita"
      },
      {
        "word": "justru",
        "startFrame": 129,
        "endFrame": 141,
        "speaker": "wanita"
      },
      {
        "word": "paling",
        "startFrame": 141,
        "endFrame": 152,
        "speaker": "wanita"
      },
      {
        "word": "sering",
        "startFrame": 152,
        "endFrame": 164,
        "speaker": "wanita"
      },
      {
        "word": "bikin",
        "startFrame": 164,
        "endFrame": 174,
        "speaker": "wanita"
      },
      {
        "word": "ribut",
        "startFrame": 174,
        "endFrame": 184,
        "speaker": "wanita"
      },
      {
        "word": "setelah",
        "startFrame": 184,
        "endFrame": 197,
        "speaker": "wanita"
      },
      {
        "word": "sah.",
        "startFrame": 197,
        "endFrame": 204,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_03",
    "text": "Pertama, tempat tinggal setelah menikah. Mau ngontrak sendiri, atau tinggal dulu di rumah orang tua? Kalau nggak jelas dari awal, baru sebulan nikah bisa langsung drama canggung di dapur mertua, gara-gara beda kebiasaan kecil tiap pagi.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "point",
    "speaker": "pria",
    "mascotLeft": "point",
    "mascotRight": "point",
    "mode": "narration",
    "sfx": "ding",
    "audioDurationSec": 12.267,
    "durationInSeconds": 12.267,
    "durationInFrames": 376,
    "startFrame": 381,
    "endFrame": 749,
    "words": [
      {
        "word": "Pertama,",
        "startFrame": 13,
        "endFrame": 23,
        "speaker": "pria"
      },
      {
        "word": "tempat",
        "startFrame": 23,
        "endFrame": 33,
        "speaker": "pria"
      },
      {
        "word": "tinggal",
        "startFrame": 33,
        "endFrame": 44,
        "speaker": "pria"
      },
      {
        "word": "setelah",
        "startFrame": 44,
        "endFrame": 55,
        "speaker": "pria"
      },
      {
        "word": "menikah.",
        "startFrame": 55,
        "endFrame": 65,
        "speaker": "pria"
      },
      {
        "word": "Mau",
        "startFrame": 74,
        "endFrame": 80,
        "speaker": "pria"
      },
      {
        "word": "ngontrak",
        "startFrame": 80,
        "endFrame": 91,
        "speaker": "pria"
      },
      {
        "word": "sendiri,",
        "startFrame": 91,
        "endFrame": 101,
        "speaker": "pria"
      },
      {
        "word": "atau",
        "startFrame": 110,
        "endFrame": 116,
        "speaker": "pria"
      },
      {
        "word": "tinggal",
        "startFrame": 116,
        "endFrame": 124,
        "speaker": "pria"
      },
      {
        "word": "dulu",
        "startFrame": 124,
        "endFrame": 130,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 130,
        "endFrame": 133,
        "speaker": "pria"
      },
      {
        "word": "rumah",
        "startFrame": 133,
        "endFrame": 140,
        "speaker": "pria"
      },
      {
        "word": "orang",
        "startFrame": 140,
        "endFrame": 146,
        "speaker": "pria"
      },
      {
        "word": "tua?",
        "startFrame": 146,
        "endFrame": 151,
        "speaker": "pria"
      },
      {
        "word": "Kalau",
        "startFrame": 161,
        "endFrame": 169,
        "speaker": "pria"
      },
      {
        "word": "nggak",
        "startFrame": 169,
        "endFrame": 178,
        "speaker": "pria"
      },
      {
        "word": "jelas",
        "startFrame": 178,
        "endFrame": 187,
        "speaker": "pria"
      },
      {
        "word": "dari",
        "startFrame": 187,
        "endFrame": 194,
        "speaker": "pria"
      },
      {
        "word": "awal,",
        "startFrame": 194,
        "endFrame": 201,
        "speaker": "pria"
      },
      {
        "word": "baru",
        "startFrame": 201,
        "endFrame": 209,
        "speaker": "pria"
      },
      {
        "word": "sebulan",
        "startFrame": 209,
        "endFrame": 220,
        "speaker": "pria"
      },
      {
        "word": "nikah",
        "startFrame": 220,
        "endFrame": 229,
        "speaker": "pria"
      },
      {
        "word": "bisa",
        "startFrame": 229,
        "endFrame": 236,
        "speaker": "pria"
      },
      {
        "word": "langsung",
        "startFrame": 236,
        "endFrame": 249,
        "speaker": "pria"
      },
      {
        "word": "drama",
        "startFrame": 249,
        "endFrame": 258,
        "speaker": "pria"
      },
      {
        "word": "canggung",
        "startFrame": 258,
        "endFrame": 271,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 271,
        "endFrame": 275,
        "speaker": "pria"
      },
      {
        "word": "dapur",
        "startFrame": 275,
        "endFrame": 284,
        "speaker": "pria"
      },
      {
        "word": "mertua,",
        "startFrame": 284,
        "endFrame": 294,
        "speaker": "pria"
      },
      {
        "word": "gara-gara",
        "startFrame": 301,
        "endFrame": 314,
        "speaker": "pria"
      },
      {
        "word": "beda",
        "startFrame": 314,
        "endFrame": 321,
        "speaker": "pria"
      },
      {
        "word": "kebiasaan",
        "startFrame": 321,
        "endFrame": 334,
        "speaker": "pria"
      },
      {
        "word": "kecil",
        "startFrame": 334,
        "endFrame": 342,
        "speaker": "pria"
      },
      {
        "word": "tiap",
        "startFrame": 342,
        "endFrame": 349,
        "speaker": "pria"
      },
      {
        "word": "pagi.",
        "startFrame": 349,
        "endFrame": 356,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_04",
    "text": "Kedua, manajemen gaji dan pengeluaran. Penghasilan mau digabung jadi satu rekening, atau patungan per pos? Tanpa kesepakatan, hal sepele kayak jatah nongkrong atau transfer ke orang tua bisa berubah jadi saling curiga tiap akhir bulan.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "think",
    "speaker": "wanita",
    "mascotLeft": "think",
    "mascotRight": "think",
    "mode": "narration",
    "sfx": "coin",
    "audioDurationSec": 14.3,
    "durationInSeconds": 14.3,
    "durationInFrames": 437,
    "startFrame": 749,
    "endFrame": 1178,
    "words": [
      {
        "word": "Kedua,",
        "startFrame": 11,
        "endFrame": 23,
        "speaker": "wanita"
      },
      {
        "word": "manajemen",
        "startFrame": 23,
        "endFrame": 41,
        "speaker": "wanita"
      },
      {
        "word": "gaji",
        "startFrame": 41,
        "endFrame": 51,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 51,
        "endFrame": 59,
        "speaker": "wanita"
      },
      {
        "word": "pengeluaran.",
        "startFrame": 59,
        "endFrame": 81,
        "speaker": "wanita"
      },
      {
        "word": "Penghasilan",
        "startFrame": 96,
        "endFrame": 114,
        "speaker": "wanita"
      },
      {
        "word": "mau",
        "startFrame": 114,
        "endFrame": 120,
        "speaker": "wanita"
      },
      {
        "word": "digabung",
        "startFrame": 120,
        "endFrame": 134,
        "speaker": "wanita"
      },
      {
        "word": "jadi",
        "startFrame": 134,
        "endFrame": 142,
        "speaker": "wanita"
      },
      {
        "word": "satu",
        "startFrame": 142,
        "endFrame": 150,
        "speaker": "wanita"
      },
      {
        "word": "rekening,",
        "startFrame": 150,
        "endFrame": 163,
        "speaker": "wanita"
      },
      {
        "word": "atau",
        "startFrame": 167,
        "endFrame": 176,
        "speaker": "wanita"
      },
      {
        "word": "patungan",
        "startFrame": 176,
        "endFrame": 190,
        "speaker": "wanita"
      },
      {
        "word": "per",
        "startFrame": 190,
        "endFrame": 196,
        "speaker": "wanita"
      },
      {
        "word": "pos?",
        "startFrame": 196,
        "endFrame": 203,
        "speaker": "wanita"
      },
      {
        "word": "Tanpa",
        "startFrame": 215,
        "endFrame": 224,
        "speaker": "wanita"
      },
      {
        "word": "kesepakatan,",
        "startFrame": 224,
        "endFrame": 243,
        "speaker": "wanita"
      },
      {
        "word": "hal",
        "startFrame": 243,
        "endFrame": 250,
        "speaker": "wanita"
      },
      {
        "word": "sepele",
        "startFrame": 250,
        "endFrame": 261,
        "speaker": "wanita"
      },
      {
        "word": "kayak",
        "startFrame": 261,
        "endFrame": 271,
        "speaker": "wanita"
      },
      {
        "word": "jatah",
        "startFrame": 271,
        "endFrame": 280,
        "speaker": "wanita"
      },
      {
        "word": "nongkrong",
        "startFrame": 280,
        "endFrame": 296,
        "speaker": "wanita"
      },
      {
        "word": "atau",
        "startFrame": 296,
        "endFrame": 304,
        "speaker": "wanita"
      },
      {
        "word": "transfer",
        "startFrame": 304,
        "endFrame": 319,
        "speaker": "wanita"
      },
      {
        "word": "ke",
        "startFrame": 319,
        "endFrame": 324,
        "speaker": "wanita"
      },
      {
        "word": "orang",
        "startFrame": 324,
        "endFrame": 334,
        "speaker": "wanita"
      },
      {
        "word": "tua",
        "startFrame": 334,
        "endFrame": 340,
        "speaker": "wanita"
      },
      {
        "word": "bisa",
        "startFrame": 340,
        "endFrame": 348,
        "speaker": "wanita"
      },
      {
        "word": "berubah",
        "startFrame": 348,
        "endFrame": 361,
        "speaker": "wanita"
      },
      {
        "word": "jadi",
        "startFrame": 361,
        "endFrame": 369,
        "speaker": "wanita"
      },
      {
        "word": "saling",
        "startFrame": 369,
        "endFrame": 381,
        "speaker": "wanita"
      },
      {
        "word": "curiga",
        "startFrame": 381,
        "endFrame": 392,
        "speaker": "wanita"
      },
      {
        "word": "tiap",
        "startFrame": 392,
        "endFrame": 400,
        "speaker": "wanita"
      },
      {
        "word": "akhir",
        "startFrame": 400,
        "endFrame": 410,
        "speaker": "wanita"
      },
      {
        "word": "bulan.",
        "startFrame": 410,
        "endFrame": 420,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_05",
    "text": "Ketiga, utang lama dan cicilan. Cicilan kartu kredit, paylater, atau tanggungan sebelum nikah wajib dibuka transparan. Jangan sampai pasanganmu baru kaget setelah akad, pas tahu setengah gajimu langsung habis buat bayar tagihan masa lalu.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "shock",
    "speaker": "pria",
    "mascotLeft": "shock",
    "mascotRight": "shock",
    "mode": "narration",
    "sfx": "stamp",
    "audioDurationSec": 13.2,
    "durationInSeconds": 13.2,
    "durationInFrames": 404,
    "startFrame": 1178,
    "endFrame": 1574,
    "words": [
      {
        "word": "Ketiga,",
        "startFrame": 9,
        "endFrame": 22,
        "speaker": "pria"
      },
      {
        "word": "utang",
        "startFrame": 22,
        "endFrame": 33,
        "speaker": "pria"
      },
      {
        "word": "lama",
        "startFrame": 33,
        "endFrame": 42,
        "speaker": "pria"
      },
      {
        "word": "dan",
        "startFrame": 42,
        "endFrame": 50,
        "speaker": "pria"
      },
      {
        "word": "cicilan.",
        "startFrame": 50,
        "endFrame": 64,
        "speaker": "pria"
      },
      {
        "word": "Cicilan",
        "startFrame": 71,
        "endFrame": 82,
        "speaker": "pria"
      },
      {
        "word": "kartu",
        "startFrame": 82,
        "endFrame": 91,
        "speaker": "pria"
      },
      {
        "word": "kredit,",
        "startFrame": 91,
        "endFrame": 101,
        "speaker": "pria"
      },
      {
        "word": "paylater,",
        "startFrame": 110,
        "endFrame": 124,
        "speaker": "pria"
      },
      {
        "word": "atau",
        "startFrame": 124,
        "endFrame": 132,
        "speaker": "pria"
      },
      {
        "word": "tanggungan",
        "startFrame": 132,
        "endFrame": 148,
        "speaker": "pria"
      },
      {
        "word": "sebelum",
        "startFrame": 148,
        "endFrame": 160,
        "speaker": "pria"
      },
      {
        "word": "nikah",
        "startFrame": 160,
        "endFrame": 170,
        "speaker": "pria"
      },
      {
        "word": "wajib",
        "startFrame": 170,
        "endFrame": 179,
        "speaker": "pria"
      },
      {
        "word": "dibuka",
        "startFrame": 179,
        "endFrame": 190,
        "speaker": "pria"
      },
      {
        "word": "transparan.",
        "startFrame": 190,
        "endFrame": 206,
        "speaker": "pria"
      },
      {
        "word": "Jangan",
        "startFrame": 218,
        "endFrame": 228,
        "speaker": "pria"
      },
      {
        "word": "sampai",
        "startFrame": 228,
        "endFrame": 237,
        "speaker": "pria"
      },
      {
        "word": "pasanganmu",
        "startFrame": 237,
        "endFrame": 252,
        "speaker": "pria"
      },
      {
        "word": "baru",
        "startFrame": 252,
        "endFrame": 259,
        "speaker": "pria"
      },
      {
        "word": "kaget",
        "startFrame": 259,
        "endFrame": 267,
        "speaker": "pria"
      },
      {
        "word": "setelah",
        "startFrame": 267,
        "endFrame": 278,
        "speaker": "pria"
      },
      {
        "word": "akad,",
        "startFrame": 278,
        "endFrame": 285,
        "speaker": "pria"
      },
      {
        "word": "pas",
        "startFrame": 290,
        "endFrame": 296,
        "speaker": "pria"
      },
      {
        "word": "tahu",
        "startFrame": 296,
        "endFrame": 303,
        "speaker": "pria"
      },
      {
        "word": "setengah",
        "startFrame": 303,
        "endFrame": 315,
        "speaker": "pria"
      },
      {
        "word": "gajimu",
        "startFrame": 315,
        "endFrame": 324,
        "speaker": "pria"
      },
      {
        "word": "langsung",
        "startFrame": 324,
        "endFrame": 336,
        "speaker": "pria"
      },
      {
        "word": "habis",
        "startFrame": 336,
        "endFrame": 344,
        "speaker": "pria"
      },
      {
        "word": "buat",
        "startFrame": 344,
        "endFrame": 351,
        "speaker": "pria"
      },
      {
        "word": "bayar",
        "startFrame": 351,
        "endFrame": 360,
        "speaker": "pria"
      },
      {
        "word": "tagihan",
        "startFrame": 360,
        "endFrame": 370,
        "speaker": "pria"
      },
      {
        "word": "masa",
        "startFrame": 370,
        "endFrame": 377,
        "speaker": "pria"
      },
      {
        "word": "lalu.",
        "startFrame": 377,
        "endFrame": 384,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_06",
    "text": "Keempat, batas campur tangan keluarga. Sejauh mana orang tua atau saudara boleh ikut campur urusan rumah tangga kalian? Kalau batas ini kabur, ribut kecil antara suami istri bisa langsung melebar jadi perang dingin dua keluarga besar.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "smug",
    "speaker": "wanita",
    "mascotLeft": "smug",
    "mascotRight": "smug",
    "mode": "narration",
    "sfx": "whoosh",
    "audioDurationSec": 13.567,
    "durationInSeconds": 13.567,
    "durationInFrames": 415,
    "startFrame": 1574,
    "endFrame": 1981,
    "words": [
      {
        "word": "Keempat,",
        "startFrame": 10,
        "endFrame": 24,
        "speaker": "wanita"
      },
      {
        "word": "batas",
        "startFrame": 24,
        "endFrame": 35,
        "speaker": "wanita"
      },
      {
        "word": "campur",
        "startFrame": 35,
        "endFrame": 48,
        "speaker": "wanita"
      },
      {
        "word": "tangan",
        "startFrame": 48,
        "endFrame": 60,
        "speaker": "wanita"
      },
      {
        "word": "keluarga.",
        "startFrame": 60,
        "endFrame": 76,
        "speaker": "wanita"
      },
      {
        "word": "Sejauh",
        "startFrame": 90,
        "endFrame": 100,
        "speaker": "wanita"
      },
      {
        "word": "mana",
        "startFrame": 100,
        "endFrame": 107,
        "speaker": "wanita"
      },
      {
        "word": "orang",
        "startFrame": 107,
        "endFrame": 116,
        "speaker": "wanita"
      },
      {
        "word": "tua",
        "startFrame": 116,
        "endFrame": 122,
        "speaker": "wanita"
      },
      {
        "word": "atau",
        "startFrame": 122,
        "endFrame": 129,
        "speaker": "wanita"
      },
      {
        "word": "saudara",
        "startFrame": 129,
        "endFrame": 141,
        "speaker": "wanita"
      },
      {
        "word": "boleh",
        "startFrame": 141,
        "endFrame": 150,
        "speaker": "wanita"
      },
      {
        "word": "ikut",
        "startFrame": 150,
        "endFrame": 157,
        "speaker": "wanita"
      },
      {
        "word": "campur",
        "startFrame": 157,
        "endFrame": 167,
        "speaker": "wanita"
      },
      {
        "word": "urusan",
        "startFrame": 167,
        "endFrame": 177,
        "speaker": "wanita"
      },
      {
        "word": "rumah",
        "startFrame": 177,
        "endFrame": 186,
        "speaker": "wanita"
      },
      {
        "word": "tangga",
        "startFrame": 186,
        "endFrame": 196,
        "speaker": "wanita"
      },
      {
        "word": "kalian?",
        "startFrame": 196,
        "endFrame": 206,
        "speaker": "wanita"
      },
      {
        "word": "Kalau",
        "startFrame": 220,
        "endFrame": 229,
        "speaker": "wanita"
      },
      {
        "word": "batas",
        "startFrame": 229,
        "endFrame": 239,
        "speaker": "wanita"
      },
      {
        "word": "ini",
        "startFrame": 239,
        "endFrame": 245,
        "speaker": "wanita"
      },
      {
        "word": "kabur,",
        "startFrame": 245,
        "endFrame": 255,
        "speaker": "wanita"
      },
      {
        "word": "ribut",
        "startFrame": 255,
        "endFrame": 264,
        "speaker": "wanita"
      },
      {
        "word": "kecil",
        "startFrame": 264,
        "endFrame": 273,
        "speaker": "wanita"
      },
      {
        "word": "antara",
        "startFrame": 273,
        "endFrame": 284,
        "speaker": "wanita"
      },
      {
        "word": "suami",
        "startFrame": 284,
        "endFrame": 293,
        "speaker": "wanita"
      },
      {
        "word": "istri",
        "startFrame": 293,
        "endFrame": 303,
        "speaker": "wanita"
      },
      {
        "word": "bisa",
        "startFrame": 303,
        "endFrame": 311,
        "speaker": "wanita"
      },
      {
        "word": "langsung",
        "startFrame": 311,
        "endFrame": 324,
        "speaker": "wanita"
      },
      {
        "word": "melebar",
        "startFrame": 324,
        "endFrame": 337,
        "speaker": "wanita"
      },
      {
        "word": "jadi",
        "startFrame": 337,
        "endFrame": 344,
        "speaker": "wanita"
      },
      {
        "word": "perang",
        "startFrame": 344,
        "endFrame": 355,
        "speaker": "wanita"
      },
      {
        "word": "dingin",
        "startFrame": 355,
        "endFrame": 366,
        "speaker": "wanita"
      },
      {
        "word": "dua",
        "startFrame": 366,
        "endFrame": 372,
        "speaker": "wanita"
      },
      {
        "word": "keluarga",
        "startFrame": 372,
        "endFrame": 386,
        "speaker": "wanita"
      },
      {
        "word": "besar.",
        "startFrame": 386,
        "endFrame": 396,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_07",
    "text": "Kelima, rencana punya anak. Kapan siap punya anak? Berapa jumlahnya? Dan siapa yang ambil peran pengasuhan? Beda ekspektasi di sini sering diam-diam jadi tekanan batin bertahun-tahun setelah menikah.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "think",
    "speaker": "pria",
    "mascotLeft": "think",
    "mascotRight": "think",
    "mode": "narration",
    "sfx": "ding",
    "audioDurationSec": 11.033,
    "durationInSeconds": 11.033,
    "durationInFrames": 339,
    "startFrame": 1981,
    "endFrame": 2312,
    "words": [
      {
        "word": "Kelima,",
        "startFrame": 12,
        "endFrame": 23,
        "speaker": "pria"
      },
      {
        "word": "rencana",
        "startFrame": 23,
        "endFrame": 37,
        "speaker": "pria"
      },
      {
        "word": "punya",
        "startFrame": 37,
        "endFrame": 47,
        "speaker": "pria"
      },
      {
        "word": "anak.",
        "startFrame": 47,
        "endFrame": 56,
        "speaker": "pria"
      },
      {
        "word": "Kapan",
        "startFrame": 67,
        "endFrame": 74,
        "speaker": "pria"
      },
      {
        "word": "siap",
        "startFrame": 74,
        "endFrame": 80,
        "speaker": "pria"
      },
      {
        "word": "punya",
        "startFrame": 80,
        "endFrame": 88,
        "speaker": "pria"
      },
      {
        "word": "anak?",
        "startFrame": 88,
        "endFrame": 93,
        "speaker": "pria"
      },
      {
        "word": "Berapa",
        "startFrame": 103,
        "endFrame": 112,
        "speaker": "pria"
      },
      {
        "word": "jumlahnya?",
        "startFrame": 112,
        "endFrame": 125,
        "speaker": "pria"
      },
      {
        "word": "Dan",
        "startFrame": 130,
        "endFrame": 136,
        "speaker": "pria"
      },
      {
        "word": "siapa",
        "startFrame": 136,
        "endFrame": 144,
        "speaker": "pria"
      },
      {
        "word": "yang",
        "startFrame": 144,
        "endFrame": 151,
        "speaker": "pria"
      },
      {
        "word": "ambil",
        "startFrame": 151,
        "endFrame": 159,
        "speaker": "pria"
      },
      {
        "word": "peran",
        "startFrame": 159,
        "endFrame": 166,
        "speaker": "pria"
      },
      {
        "word": "pengasuhan?",
        "startFrame": 166,
        "endFrame": 181,
        "speaker": "pria"
      },
      {
        "word": "Beda",
        "startFrame": 194,
        "endFrame": 201,
        "speaker": "pria"
      },
      {
        "word": "ekspektasi",
        "startFrame": 201,
        "endFrame": 217,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 217,
        "endFrame": 221,
        "speaker": "pria"
      },
      {
        "word": "sini",
        "startFrame": 221,
        "endFrame": 229,
        "speaker": "pria"
      },
      {
        "word": "sering",
        "startFrame": 229,
        "endFrame": 239,
        "speaker": "pria"
      },
      {
        "word": "diam-diam",
        "startFrame": 239,
        "endFrame": 251,
        "speaker": "pria"
      },
      {
        "word": "jadi",
        "startFrame": 251,
        "endFrame": 259,
        "speaker": "pria"
      },
      {
        "word": "tekanan",
        "startFrame": 259,
        "endFrame": 270,
        "speaker": "pria"
      },
      {
        "word": "batin",
        "startFrame": 270,
        "endFrame": 279,
        "speaker": "pria"
      },
      {
        "word": "bertahun-tahun",
        "startFrame": 279,
        "endFrame": 298,
        "speaker": "pria"
      },
      {
        "word": "setelah",
        "startFrame": 298,
        "endFrame": 310,
        "speaker": "pria"
      },
      {
        "word": "menikah.",
        "startFrame": 310,
        "endFrame": 321,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_08",
    "text": "Obrolannya memang nggak romantis, tapi justru ini yang bikin rumah tangga tetap tenang. Simpan video ini dan kirim ke pasanganmu buat bahan obrolan akhir pekan ini.",
    "audioFile": "audio/lamaran_v2_full.wav",
    "mascot": "happy",
    "speaker": "wanita",
    "mascotLeft": "happy",
    "mascotRight": "happy",
    "mode": "narration",
    "sfx": "chime_cta",
    "audioDurationSec": 8.867,
    "durationInSeconds": 8.867,
    "durationInFrames": 266,
    "startFrame": 2312,
    "endFrame": 2578,
    "words": [
      {
        "word": "Obrolannya",
        "startFrame": 11,
        "endFrame": 29,
        "speaker": "wanita"
      },
      {
        "word": "memang",
        "startFrame": 29,
        "endFrame": 41,
        "speaker": "wanita"
      },
      {
        "word": "nggak",
        "startFrame": 41,
        "endFrame": 51,
        "speaker": "wanita"
      },
      {
        "word": "romantis,",
        "startFrame": 51,
        "endFrame": 66,
        "speaker": "wanita"
      },
      {
        "word": "tapi",
        "startFrame": 70,
        "endFrame": 77,
        "speaker": "wanita"
      },
      {
        "word": "justru",
        "startFrame": 77,
        "endFrame": 86,
        "speaker": "wanita"
      },
      {
        "word": "ini",
        "startFrame": 86,
        "endFrame": 92,
        "speaker": "wanita"
      },
      {
        "word": "yang",
        "startFrame": 92,
        "endFrame": 99,
        "speaker": "wanita"
      },
      {
        "word": "bikin",
        "startFrame": 99,
        "endFrame": 107,
        "speaker": "wanita"
      },
      {
        "word": "rumah",
        "startFrame": 107,
        "endFrame": 115,
        "speaker": "wanita"
      },
      {
        "word": "tangga",
        "startFrame": 115,
        "endFrame": 124,
        "speaker": "wanita"
      },
      {
        "word": "tetap",
        "startFrame": 124,
        "endFrame": 133,
        "speaker": "wanita"
      },
      {
        "word": "tenang.",
        "startFrame": 133,
        "endFrame": 142,
        "speaker": "wanita"
      },
      {
        "word": "Simpan",
        "startFrame": 153,
        "endFrame": 163,
        "speaker": "wanita"
      },
      {
        "word": "video",
        "startFrame": 163,
        "endFrame": 172,
        "speaker": "wanita"
      },
      {
        "word": "ini",
        "startFrame": 172,
        "endFrame": 178,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 178,
        "endFrame": 184,
        "speaker": "wanita"
      },
      {
        "word": "kirim",
        "startFrame": 184,
        "endFrame": 192,
        "speaker": "wanita"
      },
      {
        "word": "ke",
        "startFrame": 192,
        "endFrame": 197,
        "speaker": "wanita"
      },
      {
        "word": "pasanganmu",
        "startFrame": 197,
        "endFrame": 212,
        "speaker": "wanita"
      },
      {
        "word": "buat",
        "startFrame": 212,
        "endFrame": 219,
        "speaker": "wanita"
      },
      {
        "word": "bahan",
        "startFrame": 219,
        "endFrame": 227,
        "speaker": "wanita"
      },
      {
        "word": "obrolan",
        "startFrame": 227,
        "endFrame": 238,
        "speaker": "wanita"
      },
      {
        "word": "akhir",
        "startFrame": 238,
        "endFrame": 247,
        "speaker": "wanita"
      },
      {
        "word": "pekan",
        "startFrame": 247,
        "endFrame": 256,
        "speaker": "wanita"
      },
      {
        "word": "ini.",
        "startFrame": 256,
        "endFrame": 261,
        "speaker": "wanita"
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
