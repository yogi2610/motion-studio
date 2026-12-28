// File ini digenerate otomatis oleh scripts/build_audio.py
// Jangan edit manual—ubah script.json lalu jalankan ulang skripnya.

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

export const PROJECT_TITLE = "Kenapa Langit Berwarna Oranye Saat Pagi Datang";
export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 1152;

export const SCENES: SceneTiming[] = [
  {
    "id": "scene_01_hook",
    "text": "Sebenarnya matahari tidak pernah berubah warna. Langit kita saja yang lagi pasang filter alami setiap pagi!",
    "audioFile": "audio/scene_01_hook.mp3",
    "mascot": "shock",
    "sfx": "pop",
    "audioDurationSec": 6.264,
    "durationInSeconds": 6.464,
    "durationInFrames": 194,
    "words": [
      {
        "word": "Sebenarnya",
        "startFrame": 2,
        "endFrame": 18
      },
      {
        "word": "matahari",
        "startFrame": 17,
        "endFrame": 31
      },
      {
        "word": "tidak",
        "startFrame": 30,
        "endFrame": 38
      },
      {
        "word": "pernah",
        "startFrame": 37,
        "endFrame": 44
      },
      {
        "word": "berubah",
        "startFrame": 43,
        "endFrame": 53
      },
      {
        "word": "warna",
        "startFrame": 52,
        "endFrame": 67
      },
      {
        "word": "Langit",
        "startFrame": 89,
        "endFrame": 98
      },
      {
        "word": "kita",
        "startFrame": 97,
        "endFrame": 103
      },
      {
        "word": "saja",
        "startFrame": 102,
        "endFrame": 112
      },
      {
        "word": "yang",
        "startFrame": 111,
        "endFrame": 115
      },
      {
        "word": "lagi",
        "startFrame": 114,
        "endFrame": 121
      },
      {
        "word": "pasang",
        "startFrame": 120,
        "endFrame": 128
      },
      {
        "word": "filter",
        "startFrame": 127,
        "endFrame": 136
      },
      {
        "word": "alami",
        "startFrame": 135,
        "endFrame": 144
      },
      {
        "word": "setiap",
        "startFrame": 143,
        "endFrame": 152
      },
      {
        "word": "pagi",
        "startFrame": 151,
        "endFrame": 165
      }
    ],
    "startFrame": 0,
    "endFrame": 194
  },
  {
    "id": "scene_02_spectrum",
    "text": "Cahaya matahari aslinya berwarna putih, gabungan dari berbagai warna pelangi dengan panjang gelombang berbeda.",
    "audioFile": "audio/scene_02_spectrum.mp3",
    "mascot": "think",
    "sfx": "whoosh",
    "audioDurationSec": 5.952,
    "durationInSeconds": 6.202,
    "durationInFrames": 187,
    "words": [
      {
        "word": "Cahaya",
        "startFrame": 3,
        "endFrame": 13
      },
      {
        "word": "matahari",
        "startFrame": 12,
        "endFrame": 23
      },
      {
        "word": "aslinya",
        "startFrame": 22,
        "endFrame": 35
      },
      {
        "word": "berwarna",
        "startFrame": 34,
        "endFrame": 46
      },
      {
        "word": "putih",
        "startFrame": 45,
        "endFrame": 61
      },
      {
        "word": "gabungan",
        "startFrame": 67,
        "endFrame": 81
      },
      {
        "word": "dari",
        "startFrame": 80,
        "endFrame": 85
      },
      {
        "word": "berbagai",
        "startFrame": 84,
        "endFrame": 96
      },
      {
        "word": "warna",
        "startFrame": 95,
        "endFrame": 102
      },
      {
        "word": "pelangi",
        "startFrame": 101,
        "endFrame": 112
      },
      {
        "word": "dengan",
        "startFrame": 111,
        "endFrame": 119
      },
      {
        "word": "panjang",
        "startFrame": 118,
        "endFrame": 129
      },
      {
        "word": "gelombang",
        "startFrame": 128,
        "endFrame": 139
      },
      {
        "word": "berbeda",
        "startFrame": 138,
        "endFrame": 156
      }
    ],
    "startFrame": 194,
    "endFrame": 381
  },
  {
    "id": "scene_03_filter",
    "text": "Saat pagi hari, posisi matahari masih rendah sehingga sinarnya menembus lapisan atmosfer yang jauh lebih tebal.",
    "audioFile": "audio/scene_03_filter.mp3",
    "mascot": "point",
    "sfx": "ding",
    "audioDurationSec": 6.144,
    "durationInSeconds": 6.394,
    "durationInFrames": 192,
    "words": [
      {
        "word": "Saat",
        "startFrame": 2,
        "endFrame": 12
      },
      {
        "word": "pagi",
        "startFrame": 11,
        "endFrame": 17
      },
      {
        "word": "hari",
        "startFrame": 16,
        "endFrame": 31
      },
      {
        "word": "posisi",
        "startFrame": 38,
        "endFrame": 49
      },
      {
        "word": "matahari",
        "startFrame": 48,
        "endFrame": 61
      },
      {
        "word": "masih",
        "startFrame": 60,
        "endFrame": 68
      },
      {
        "word": "rendah",
        "startFrame": 67,
        "endFrame": 75
      },
      {
        "word": "sehingga",
        "startFrame": 74,
        "endFrame": 84
      },
      {
        "word": "sinarnya",
        "startFrame": 83,
        "endFrame": 95
      },
      {
        "word": "menembus",
        "startFrame": 94,
        "endFrame": 106
      },
      {
        "word": "lapisan",
        "startFrame": 105,
        "endFrame": 116
      },
      {
        "word": "atmosfer",
        "startFrame": 115,
        "endFrame": 130
      },
      {
        "word": "yang",
        "startFrame": 129,
        "endFrame": 135
      },
      {
        "word": "jauh",
        "startFrame": 134,
        "endFrame": 143
      },
      {
        "word": "lebih",
        "startFrame": 142,
        "endFrame": 149
      },
      {
        "word": "tebal",
        "startFrame": 148,
        "endFrame": 162
      }
    ],
    "startFrame": 381,
    "endFrame": 573
  },
  {
    "id": "scene_04_scatter",
    "text": "Filter udara ini menyaring dan memantulkan gelombang biru yang pendek, sementara gelombang oranye lolos lurus ke mata kita.",
    "audioFile": "audio/scene_04_scatter.mp3",
    "mascot": "smug",
    "sfx": "stamp",
    "audioDurationSec": 6.096,
    "durationInSeconds": 6.346,
    "durationInFrames": 191,
    "words": [
      {
        "word": "Filter",
        "startFrame": 3,
        "endFrame": 12
      },
      {
        "word": "udara",
        "startFrame": 11,
        "endFrame": 19
      },
      {
        "word": "ini",
        "startFrame": 18,
        "endFrame": 24
      },
      {
        "word": "menyaring",
        "startFrame": 24,
        "endFrame": 36
      },
      {
        "word": "dan",
        "startFrame": 35,
        "endFrame": 39
      },
      {
        "word": "memantulkan",
        "startFrame": 39,
        "endFrame": 54
      },
      {
        "word": "gelombang",
        "startFrame": 53,
        "endFrame": 63
      },
      {
        "word": "biru",
        "startFrame": 62,
        "endFrame": 69
      },
      {
        "word": "yang",
        "startFrame": 68,
        "endFrame": 74
      },
      {
        "word": "pendek",
        "startFrame": 73,
        "endFrame": 87
      },
      {
        "word": "sementara",
        "startFrame": 93,
        "endFrame": 106
      },
      {
        "word": "gelombang",
        "startFrame": 105,
        "endFrame": 115
      },
      {
        "word": "oranye",
        "startFrame": 114,
        "endFrame": 124
      },
      {
        "word": "lolos",
        "startFrame": 123,
        "endFrame": 132
      },
      {
        "word": "lurus",
        "startFrame": 131,
        "endFrame": 140
      },
      {
        "word": "ke",
        "startFrame": 139,
        "endFrame": 142
      },
      {
        "word": "mata",
        "startFrame": 141,
        "endFrame": 148
      },
      {
        "word": "kita",
        "startFrame": 147,
        "endFrame": 161
      }
    ],
    "startFrame": 573,
    "endFrame": 764
  },
  {
    "id": "scene_05_noon",
    "text": "Begitu siang tiba dan matahari tepat di atas kepala, lapisan filternya menipis, jadi langit kembali biru cerah.",
    "audioFile": "audio/scene_05_noon.mp3",
    "mascot": "point",
    "sfx": "click",
    "audioDurationSec": 6.408,
    "durationInSeconds": 6.658,
    "durationInFrames": 200,
    "words": [
      {
        "word": "Begitu",
        "startFrame": 3,
        "endFrame": 12
      },
      {
        "word": "siang",
        "startFrame": 11,
        "endFrame": 18
      },
      {
        "word": "tiba",
        "startFrame": 17,
        "endFrame": 27
      },
      {
        "word": "dan",
        "startFrame": 26,
        "endFrame": 31
      },
      {
        "word": "matahari",
        "startFrame": 30,
        "endFrame": 42
      },
      {
        "word": "tepat",
        "startFrame": 41,
        "endFrame": 50
      },
      {
        "word": "di",
        "startFrame": 49,
        "endFrame": 52
      },
      {
        "word": "atas",
        "startFrame": 51,
        "endFrame": 59
      },
      {
        "word": "kepala",
        "startFrame": 58,
        "endFrame": 74
      },
      {
        "word": "lapisan",
        "startFrame": 81,
        "endFrame": 93
      },
      {
        "word": "filternya",
        "startFrame": 92,
        "endFrame": 104
      },
      {
        "word": "menipis",
        "startFrame": 103,
        "endFrame": 120
      },
      {
        "word": "jadi",
        "startFrame": 125,
        "endFrame": 135
      },
      {
        "word": "langit",
        "startFrame": 134,
        "endFrame": 142
      },
      {
        "word": "kembali",
        "startFrame": 141,
        "endFrame": 151
      },
      {
        "word": "biru",
        "startFrame": 150,
        "endFrame": 156
      },
      {
        "word": "cerah",
        "startFrame": 155,
        "endFrame": 170
      }
    ],
    "startFrame": 764,
    "endFrame": 964
  },
  {
    "id": "scene_06_outro",
    "text": "Jadi pemandangan jingga di pagi hari itu bukan editan alam, melainkan efek filter optik atmosfer bumi.",
    "audioFile": "audio/scene_06_outro.mp3",
    "mascot": "happy",
    "sfx": "ding",
    "audioDurationSec": 5.856,
    "durationInSeconds": 6.256,
    "durationInFrames": 188,
    "words": [
      {
        "word": "Jadi",
        "startFrame": 3,
        "endFrame": 12
      },
      {
        "word": "pemandangan",
        "startFrame": 11,
        "endFrame": 24
      },
      {
        "word": "jingga",
        "startFrame": 23,
        "endFrame": 33
      },
      {
        "word": "di",
        "startFrame": 32,
        "endFrame": 35
      },
      {
        "word": "pagi",
        "startFrame": 34,
        "endFrame": 42
      },
      {
        "word": "hari",
        "startFrame": 41,
        "endFrame": 46
      },
      {
        "word": "itu",
        "startFrame": 45,
        "endFrame": 53
      },
      {
        "word": "bukan",
        "startFrame": 52,
        "endFrame": 60
      },
      {
        "word": "editan",
        "startFrame": 59,
        "endFrame": 69
      },
      {
        "word": "alam",
        "startFrame": 68,
        "endFrame": 82
      },
      {
        "word": "melainkan",
        "startFrame": 90,
        "endFrame": 104
      },
      {
        "word": "efek",
        "startFrame": 103,
        "endFrame": 111
      },
      {
        "word": "filter",
        "startFrame": 110,
        "endFrame": 118
      },
      {
        "word": "optik",
        "startFrame": 117,
        "endFrame": 127
      },
      {
        "word": "atmosfer",
        "startFrame": 126,
        "endFrame": 140
      },
      {
        "word": "bumi",
        "startFrame": 139,
        "endFrame": 153
      }
    ],
    "startFrame": 964,
    "endFrame": 1152
  }
];

/**
 * Hitung total frame komposisi jika memakai TransitionSeries dengan overlap.
 */
export const getTotalFrames = (transitionFrames: number = 0): number => {
  const overlap = Math.max(0, SCENES.length - 1) * transitionFrames;
  return Math.max(1, TOTAL_DURATION_FRAMES - overlap);
};
