// File ini digenerate otomatis oleh scripts/import_srt.py
// Jangan edit manual—jalankan ulang skrip jika audio/SRT berubah.

export interface WordTiming {
  word: string;
  startFrame: number;
  endFrame: number;
}

export interface SceneTiming {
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
}

export const PROJECT_TITLE = "5 Obrolan Nggak Romantis Sebelum Lamaran";
export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 2702;

export const SCENES: SceneTiming[] = [
  {
    "id": "scene_01",
    "text": "Cinta doang nggak cukup bayar katering. Kalau 5 topik ini belum dibahas, tunda dulu lamarannya.",
    "audioFile": "audio/scene_01.mp3",
    "mascot": "idle",
    "sfx": "pop",
    "audioDurationSec": 7.222,
    "durationInSeconds": 7.222,
    "durationInFrames": 225,
    "words": [
      {
        "word": "Cinta",
        "startFrame": 53,
        "endFrame": 58
      },
      {
        "word": "doang",
        "startFrame": 57,
        "endFrame": 62
      },
      {
        "word": "nggak",
        "startFrame": 61,
        "endFrame": 66
      },
      {
        "word": "cukup",
        "startFrame": 65,
        "endFrame": 70
      },
      {
        "word": "bayar",
        "startFrame": 69,
        "endFrame": 74
      },
      {
        "word": "katering.",
        "startFrame": 73,
        "endFrame": 81
      },
      {
        "word": "Kalau",
        "startFrame": 87,
        "endFrame": 101
      },
      {
        "word": "5",
        "startFrame": 100,
        "endFrame": 103
      },
      {
        "word": "topik",
        "startFrame": 102,
        "endFrame": 116
      },
      {
        "word": "ini",
        "startFrame": 115,
        "endFrame": 123
      },
      {
        "word": "belum",
        "startFrame": 122,
        "endFrame": 136
      },
      {
        "word": "dibahas,",
        "startFrame": 135,
        "endFrame": 156
      },
      {
        "word": "tunda",
        "startFrame": 155,
        "endFrame": 168
      },
      {
        "word": "dulu",
        "startFrame": 167,
        "endFrame": 178
      },
      {
        "word": "lamarannya.",
        "startFrame": 177,
        "endFrame": 200
      }
    ],
    "startFrame": 0,
    "endFrame": 225
  },
  {
    "id": "scene_02",
    "text": "Satu, tempat tinggal setelah menikah. Mau ngontrak mandiri atau tinggal bareng orang tua.",
    "audioFile": "audio/scene_02.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 7.092,
    "durationInSeconds": 7.092,
    "durationInFrames": 221,
    "words": [
      {
        "word": "Satu,",
        "startFrame": 16,
        "endFrame": 28
      },
      {
        "word": "tempat",
        "startFrame": 27,
        "endFrame": 42
      },
      {
        "word": "tinggal",
        "startFrame": 41,
        "endFrame": 58
      },
      {
        "word": "setelah",
        "startFrame": 57,
        "endFrame": 74
      },
      {
        "word": "menikah.",
        "startFrame": 73,
        "endFrame": 92
      },
      {
        "word": "Mau",
        "startFrame": 115,
        "endFrame": 122
      },
      {
        "word": "ngontrak",
        "startFrame": 121,
        "endFrame": 138
      },
      {
        "word": "mandiri",
        "startFrame": 137,
        "endFrame": 152
      },
      {
        "word": "atau",
        "startFrame": 151,
        "endFrame": 159
      },
      {
        "word": "tinggal",
        "startFrame": 159,
        "endFrame": 173
      },
      {
        "word": "bareng",
        "startFrame": 172,
        "endFrame": 185
      },
      {
        "word": "orang",
        "startFrame": 184,
        "endFrame": 195
      },
      {
        "word": "tua.",
        "startFrame": 194,
        "endFrame": 203
      }
    ],
    "startFrame": 225,
    "endFrame": 446
  },
  {
    "id": "scene_03",
    "text": "Kalau nggak disepakati, baru sebulan menikah bisa langsung muncul drama canggung di rumah mertua.",
    "audioFile": "audio/scene_03.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 6.172,
    "durationInSeconds": 6.172,
    "durationInFrames": 194,
    "words": [
      {
        "word": "Kalau",
        "startFrame": 9,
        "endFrame": 21
      },
      {
        "word": "nggak",
        "startFrame": 20,
        "endFrame": 32
      },
      {
        "word": "disepakati,",
        "startFrame": 31,
        "endFrame": 55
      },
      {
        "word": "baru",
        "startFrame": 54,
        "endFrame": 64
      },
      {
        "word": "sebulan",
        "startFrame": 63,
        "endFrame": 79
      },
      {
        "word": "menikah",
        "startFrame": 78,
        "endFrame": 94
      },
      {
        "word": "bisa",
        "startFrame": 93,
        "endFrame": 102
      },
      {
        "word": "langsung",
        "startFrame": 101,
        "endFrame": 120
      },
      {
        "word": "muncul",
        "startFrame": 119,
        "endFrame": 130
      },
      {
        "word": "drama",
        "startFrame": 129,
        "endFrame": 139
      },
      {
        "word": "canggung",
        "startFrame": 138,
        "endFrame": 154
      },
      {
        "word": "di",
        "startFrame": 153,
        "endFrame": 157
      },
      {
        "word": "rumah",
        "startFrame": 156,
        "endFrame": 166
      },
      {
        "word": "mertua.",
        "startFrame": 165,
        "endFrame": 179
      }
    ],
    "startFrame": 446,
    "endFrame": 640
  },
  {
    "id": "scene_04",
    "text": "Karena beda kebiasaan sehari-hari.",
    "audioFile": "audio/scene_04.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 2.312,
    "durationInSeconds": 2.312,
    "durationInFrames": 78,
    "words": [
      {
        "word": "Karena",
        "startFrame": 5,
        "endFrame": 16
      },
      {
        "word": "beda",
        "startFrame": 15,
        "endFrame": 22
      },
      {
        "word": "kebiasaan",
        "startFrame": 21,
        "endFrame": 37
      },
      {
        "word": "sehari-hari.",
        "startFrame": 36,
        "endFrame": 56
      }
    ],
    "startFrame": 640,
    "endFrame": 718
  },
  {
    "id": "scene_05",
    "text": "Dua, manajemen gaji dan keuangan.",
    "audioFile": "audio/scene_05.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 3.782,
    "durationInSeconds": 3.782,
    "durationInFrames": 122,
    "words": [
      {
        "word": "Dua,",
        "startFrame": 13,
        "endFrame": 25
      },
      {
        "word": "manajemen",
        "startFrame": 24,
        "endFrame": 54
      },
      {
        "word": "gaji",
        "startFrame": 53,
        "endFrame": 65
      },
      {
        "word": "dan",
        "startFrame": 64,
        "endFrame": 74
      },
      {
        "word": "keuangan.",
        "startFrame": 73,
        "endFrame": 100
      }
    ],
    "startFrame": 718,
    "endFrame": 840
  },
  {
    "id": "scene_06",
    "text": "Apakah penghasilan digabung semua atau patungan per pos? Tanpa aturan jelas, hal sepele seperti jatah belanja atau nongkrong bisa berubah jadi saling curiga setiap akhir bulan.",
    "audioFile": "audio/scene_06.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 12.642,
    "durationInSeconds": 12.642,
    "durationInFrames": 388,
    "words": [
      {
        "word": "Apakah",
        "startFrame": 13,
        "endFrame": 27
      },
      {
        "word": "penghasilan",
        "startFrame": 26,
        "endFrame": 50
      },
      {
        "word": "digabung",
        "startFrame": 49,
        "endFrame": 67
      },
      {
        "word": "semua",
        "startFrame": 66,
        "endFrame": 78
      },
      {
        "word": "atau",
        "startFrame": 77,
        "endFrame": 86
      },
      {
        "word": "patungan",
        "startFrame": 85,
        "endFrame": 103
      },
      {
        "word": "per pos?",
        "startFrame": 102,
        "endFrame": 118
      },
      {
        "word": "Tanpa",
        "startFrame": 135,
        "endFrame": 148
      },
      {
        "word": "aturan",
        "startFrame": 147,
        "endFrame": 163
      },
      {
        "word": "jelas,",
        "startFrame": 162,
        "endFrame": 178
      },
      {
        "word": "hal",
        "startFrame": 177,
        "endFrame": 185
      },
      {
        "word": "sepele",
        "startFrame": 184,
        "endFrame": 200
      },
      {
        "word": "seperti",
        "startFrame": 199,
        "endFrame": 217
      },
      {
        "word": "jatah",
        "startFrame": 216,
        "endFrame": 229
      },
      {
        "word": "belanja",
        "startFrame": 228,
        "endFrame": 246
      },
      {
        "word": "atau",
        "startFrame": 245,
        "endFrame": 255
      },
      {
        "word": "nongkrong",
        "startFrame": 254,
        "endFrame": 276
      },
      {
        "word": "bisa",
        "startFrame": 275,
        "endFrame": 285
      },
      {
        "word": "berubah",
        "startFrame": 284,
        "endFrame": 301
      },
      {
        "word": "jadi",
        "startFrame": 300,
        "endFrame": 310
      },
      {
        "word": "saling",
        "startFrame": 309,
        "endFrame": 323
      },
      {
        "word": "curiga",
        "startFrame": 322,
        "endFrame": 337
      },
      {
        "word": "setiap",
        "startFrame": 336,
        "endFrame": 351
      },
      {
        "word": "akhir",
        "startFrame": 350,
        "endFrame": 359
      },
      {
        "word": "bulan.",
        "startFrame": 358,
        "endFrame": 369
      }
    ],
    "startFrame": 840,
    "endFrame": 1228
  },
  {
    "id": "scene_07",
    "text": "Tiga, utang lama dan cicilan. Cicilan kartu kredit, paylater atau tanggungan sebelum menikah, wajib dibuka di awal.",
    "audioFile": "audio/scene_07.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 9.722,
    "durationInSeconds": 9.722,
    "durationInFrames": 300,
    "words": [
      {
        "word": "Tiga,",
        "startFrame": 9,
        "endFrame": 27
      },
      {
        "word": "utang",
        "startFrame": 26,
        "endFrame": 43
      },
      {
        "word": "lama",
        "startFrame": 42,
        "endFrame": 56
      },
      {
        "word": "dan",
        "startFrame": 55,
        "endFrame": 66
      },
      {
        "word": "cicilan.",
        "startFrame": 65,
        "endFrame": 92
      },
      {
        "word": "Cicilan",
        "startFrame": 111,
        "endFrame": 129
      },
      {
        "word": "kartu",
        "startFrame": 128,
        "endFrame": 140
      },
      {
        "word": "kredit,",
        "startFrame": 139,
        "endFrame": 157
      },
      {
        "word": "paylater",
        "startFrame": 156,
        "endFrame": 178
      },
      {
        "word": "atau",
        "startFrame": 177,
        "endFrame": 187
      },
      {
        "word": "tanggungan",
        "startFrame": 186,
        "endFrame": 213
      },
      {
        "word": "sebelum",
        "startFrame": 212,
        "endFrame": 229
      },
      {
        "word": "menikah,",
        "startFrame": 228,
        "endFrame": 246
      },
      {
        "word": "wajib",
        "startFrame": 245,
        "endFrame": 257
      },
      {
        "word": "dibuka",
        "startFrame": 256,
        "endFrame": 270
      },
      {
        "word": "di",
        "startFrame": 269,
        "endFrame": 275
      },
      {
        "word": "awal.",
        "startFrame": 274,
        "endFrame": 286
      }
    ],
    "startFrame": 1228,
    "endFrame": 1528
  },
  {
    "id": "scene_08",
    "text": "Jangan sampai pasangan mu kaget saat tahu gaji bulanan langsung habis buat bayar tagihan masa lalu.",
    "audioFile": "audio/scene_08.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 5.932,
    "durationInSeconds": 5.932,
    "durationInFrames": 186,
    "words": [
      {
        "word": "Jangan",
        "startFrame": 5,
        "endFrame": 17
      },
      {
        "word": "sampai",
        "startFrame": 16,
        "endFrame": 28
      },
      {
        "word": "pasangan",
        "startFrame": 27,
        "endFrame": 43
      },
      {
        "word": "mu",
        "startFrame": 42,
        "endFrame": 50
      },
      {
        "word": "kaget",
        "startFrame": 49,
        "endFrame": 55
      },
      {
        "word": "saat",
        "startFrame": 54,
        "endFrame": 62
      },
      {
        "word": "tahu",
        "startFrame": 61,
        "endFrame": 70
      },
      {
        "word": "gaji",
        "startFrame": 69,
        "endFrame": 77
      },
      {
        "word": "bulanan",
        "startFrame": 76,
        "endFrame": 90
      },
      {
        "word": "langsung",
        "startFrame": 89,
        "endFrame": 106
      },
      {
        "word": "habis",
        "startFrame": 105,
        "endFrame": 115
      },
      {
        "word": "buat",
        "startFrame": 114,
        "endFrame": 123
      },
      {
        "word": "bayar",
        "startFrame": 122,
        "endFrame": 132
      },
      {
        "word": "tagihan",
        "startFrame": 131,
        "endFrame": 146
      },
      {
        "word": "masa",
        "startFrame": 145,
        "endFrame": 153
      },
      {
        "word": "lalu.",
        "startFrame": 152,
        "endFrame": 163
      }
    ],
    "startFrame": 1528,
    "endFrame": 1714
  },
  {
    "id": "scene_09",
    "text": "Empat, batas campur tangan keluarga. Seberapa jauh orang tua boleh ikut menentukan keputusan rumah tangga kalian.",
    "audioFile": "audio/scene_09.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 7.632,
    "durationInSeconds": 7.632,
    "durationInFrames": 237,
    "words": [
      {
        "word": "Empat,",
        "startFrame": 15,
        "endFrame": 30
      },
      {
        "word": "batas",
        "startFrame": 29,
        "endFrame": 43
      },
      {
        "word": "campur",
        "startFrame": 42,
        "endFrame": 57
      },
      {
        "word": "tangan",
        "startFrame": 56,
        "endFrame": 72
      },
      {
        "word": "keluarga.",
        "startFrame": 71,
        "endFrame": 94
      },
      {
        "word": "Seberapa",
        "startFrame": 110,
        "endFrame": 126
      },
      {
        "word": "jauh",
        "startFrame": 125,
        "endFrame": 133
      },
      {
        "word": "orang",
        "startFrame": 132,
        "endFrame": 141
      },
      {
        "word": "tua",
        "startFrame": 140,
        "endFrame": 147
      },
      {
        "word": "boleh",
        "startFrame": 146,
        "endFrame": 156
      },
      {
        "word": "ikut",
        "startFrame": 155,
        "endFrame": 163
      },
      {
        "word": "menentukan",
        "startFrame": 162,
        "endFrame": 180
      },
      {
        "word": "keputusan",
        "startFrame": 179,
        "endFrame": 196
      },
      {
        "word": "rumah",
        "startFrame": 195,
        "endFrame": 202
      },
      {
        "word": "tangga",
        "startFrame": 201,
        "endFrame": 210
      },
      {
        "word": "kalian.",
        "startFrame": 209,
        "endFrame": 219
      }
    ],
    "startFrame": 1714,
    "endFrame": 1951
  },
  {
    "id": "scene_10",
    "text": "Kalau batas ini kabur, konflik kecil suami istri bisa melebar jadi masalah dua keluarga besar.",
    "audioFile": "audio/scene_10.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 6.832,
    "durationInSeconds": 6.832,
    "durationInFrames": 213,
    "words": [
      {
        "word": "Kalau",
        "startFrame": 9,
        "endFrame": 22
      },
      {
        "word": "batas",
        "startFrame": 21,
        "endFrame": 34
      },
      {
        "word": "ini",
        "startFrame": 33,
        "endFrame": 41
      },
      {
        "word": "kabur,",
        "startFrame": 40,
        "endFrame": 55
      },
      {
        "word": "konflik",
        "startFrame": 54,
        "endFrame": 71
      },
      {
        "word": "kecil",
        "startFrame": 70,
        "endFrame": 83
      },
      {
        "word": "suami",
        "startFrame": 82,
        "endFrame": 94
      },
      {
        "word": "istri",
        "startFrame": 93,
        "endFrame": 106
      },
      {
        "word": "bisa",
        "startFrame": 105,
        "endFrame": 114
      },
      {
        "word": "melebar",
        "startFrame": 113,
        "endFrame": 129
      },
      {
        "word": "jadi",
        "startFrame": 128,
        "endFrame": 137
      },
      {
        "word": "masalah",
        "startFrame": 136,
        "endFrame": 152
      },
      {
        "word": "dua",
        "startFrame": 151,
        "endFrame": 158
      },
      {
        "word": "keluarga",
        "startFrame": 157,
        "endFrame": 175
      },
      {
        "word": "besar.",
        "startFrame": 174,
        "endFrame": 188
      }
    ],
    "startFrame": 1951,
    "endFrame": 2164
  },
  {
    "id": "scene_11",
    "text": "Lima, rencana anak.",
    "audioFile": "audio/scene_11.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 2.702,
    "durationInSeconds": 2.702,
    "durationInFrames": 90,
    "words": [
      {
        "word": "Lima,",
        "startFrame": 16,
        "endFrame": 32
      },
      {
        "word": "rencana",
        "startFrame": 31,
        "endFrame": 53
      },
      {
        "word": "anak.",
        "startFrame": 52,
        "endFrame": 68
      }
    ],
    "startFrame": 2164,
    "endFrame": 2254
  },
  {
    "id": "scene_12",
    "text": "Kapan siap punya anak, berapa jumlahnya, dan bagaimana pembagian pengasuhannya. Beda ekspektasi di sini sering memicu tekanan batin berkepanjangan setelah menikah.",
    "audioFile": "audio/scene_12.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 10.502,
    "durationInSeconds": 10.502,
    "durationInFrames": 324,
    "words": [
      {
        "word": "Kapan",
        "startFrame": 12,
        "endFrame": 25
      },
      {
        "word": "siap",
        "startFrame": 24,
        "endFrame": 34
      },
      {
        "word": "punya",
        "startFrame": 33,
        "endFrame": 46
      },
      {
        "word": "anak,",
        "startFrame": 45,
        "endFrame": 58
      },
      {
        "word": "berapa",
        "startFrame": 57,
        "endFrame": 72
      },
      {
        "word": "jumlahnya,",
        "startFrame": 71,
        "endFrame": 96
      },
      {
        "word": "dan",
        "startFrame": 95,
        "endFrame": 103
      },
      {
        "word": "bagaimana",
        "startFrame": 102,
        "endFrame": 124
      },
      {
        "word": "pembagian",
        "startFrame": 123,
        "endFrame": 137
      },
      {
        "word": "pengasuhannya.",
        "startFrame": 136,
        "endFrame": 156
      },
      {
        "word": "Beda",
        "startFrame": 177,
        "endFrame": 185
      },
      {
        "word": "ekspektasi",
        "startFrame": 184,
        "endFrame": 204
      },
      {
        "word": "di",
        "startFrame": 203,
        "endFrame": 207
      },
      {
        "word": "sini",
        "startFrame": 206,
        "endFrame": 215
      },
      {
        "word": "sering",
        "startFrame": 214,
        "endFrame": 226
      },
      {
        "word": "memicu",
        "startFrame": 225,
        "endFrame": 237
      },
      {
        "word": "tekanan",
        "startFrame": 236,
        "endFrame": 250
      },
      {
        "word": "batin",
        "startFrame": 249,
        "endFrame": 260
      },
      {
        "word": "berkepanjangan",
        "startFrame": 259,
        "endFrame": 281
      },
      {
        "word": "setelah",
        "startFrame": 280,
        "endFrame": 291
      },
      {
        "word": "menikah.",
        "startFrame": 290,
        "endFrame": 304
      }
    ],
    "startFrame": 2254,
    "endFrame": 2578
  },
  {
    "id": "scene_13",
    "text": "Simpan video ini dan kirim ke pasanganmu buat bahan obrolan akhir pekan ini.",
    "audioFile": "audio/scene_13.mp3",
    "mascot": "idle",
    "sfx": "whoosh",
    "audioDurationSec": 4.602,
    "durationInSeconds": 4.602,
    "durationInFrames": 124,
    "words": [
      {
        "word": "Simpan",
        "startFrame": 11,
        "endFrame": 24
      },
      {
        "word": "video",
        "startFrame": 23,
        "endFrame": 35
      },
      {
        "word": "ini",
        "startFrame": 34,
        "endFrame": 41
      },
      {
        "word": "dan",
        "startFrame": 40,
        "endFrame": 47
      },
      {
        "word": "kirim",
        "startFrame": 46,
        "endFrame": 58
      },
      {
        "word": "ke pasanganmu",
        "startFrame": 57,
        "endFrame": 83
      },
      {
        "word": "buat",
        "startFrame": 82,
        "endFrame": 91
      },
      {
        "word": "bahan",
        "startFrame": 90,
        "endFrame": 101
      },
      {
        "word": "obrolan",
        "startFrame": 100,
        "endFrame": 112
      },
      {
        "word": "akhir",
        "startFrame": 111,
        "endFrame": 119
      },
      {
        "word": "pekan",
        "startFrame": 118,
        "endFrame": 127
      },
      {
        "word": "ini.",
        "startFrame": 126,
        "endFrame": 133
      }
    ],
    "startFrame": 2578,
    "endFrame": 2702
  }
];

/**
 * Hitung total frame komposisi jika memakai TransitionSeries dengan overlap.
 */
export const getTotalFrames = (transitionFrames: number = 0): number => {
  const overlap = Math.max(0, SCENES.length - 1) * transitionFrames;
  return Math.max(1, TOTAL_DURATION_FRAMES - overlap);
};
