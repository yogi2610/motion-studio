// File ini digenerate presisi dari nafkah_prioritas_full.wav & .srt (30 FPS)
// Total efektif dengan TRANSITION_FRAMES = 8 adalah tepat 2140 frame (71.33 detik).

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

export const PROJECT_TITLE = "Nafkah Istri vs Uang untuk Orang Tua: Mana yang Wajib Didahulukan Suami?";
export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 2196;

export const SCENES: SceneTiming[] = [
  {
    "id": "scene_01",
    "text": "Banyak rumah tangga retak bukan karena rezekinya seret, tapi karena suami salah urutan prioritas nafkah.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "shock",
    "speaker": "pria",
    "mascotLeft": "shock",
    "mascotRight": "shock",
    "mode": "narration",
    "sfx": "pop",
    "audioDurationSec": 6.667,
    "durationInSeconds": 6.667,
    "durationInFrames": 208,
    "startFrame": 0,
    "endFrame": 200,
    "words": [
      {
        "word": "Banyak",
        "startFrame": 2,
        "endFrame": 13,
        "speaker": "pria"
      },
      {
        "word": "rumah",
        "startFrame": 13,
        "endFrame": 22,
        "speaker": "pria"
      },
      {
        "word": "tangga",
        "startFrame": 22,
        "endFrame": 34,
        "speaker": "pria"
      },
      {
        "word": "retak",
        "startFrame": 34,
        "endFrame": 44,
        "speaker": "pria"
      },
      {
        "word": "bukan",
        "startFrame": 52,
        "endFrame": 61,
        "speaker": "pria"
      },
      {
        "word": "karena",
        "startFrame": 61,
        "endFrame": 72,
        "speaker": "pria"
      },
      {
        "word": "rezekinya",
        "startFrame": 72,
        "endFrame": 88,
        "speaker": "pria"
      },
      {
        "word": "seret,",
        "startFrame": 88,
        "endFrame": 98,
        "speaker": "pria"
      },
      {
        "word": "tapi",
        "startFrame": 108,
        "endFrame": 117,
        "speaker": "pria"
      },
      {
        "word": "karena",
        "startFrame": 117,
        "endFrame": 128,
        "speaker": "pria"
      },
      {
        "word": "suami",
        "startFrame": 128,
        "endFrame": 139,
        "speaker": "pria"
      },
      {
        "word": "salah",
        "startFrame": 139,
        "endFrame": 149,
        "speaker": "pria"
      },
      {
        "word": "urutan",
        "startFrame": 149,
        "endFrame": 161,
        "speaker": "pria"
      },
      {
        "word": "prioritas",
        "startFrame": 161,
        "endFrame": 177,
        "speaker": "pria"
      },
      {
        "word": "nafkah.",
        "startFrame": 177,
        "endFrame": 189,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_02",
    "text": "Sering banget muncul kalimat, \"suami tetap milik ibunya.\" Akibat salah paham soal ini, nggak sedikit menantu dan mertua jadi saling tarik-menarik, padahal keduanya sama-sama punya kedudukan mulia.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "worried",
    "speaker": "wanita",
    "mascotLeft": "worried",
    "mascotRight": "worried",
    "mode": "narration",
    "sfx": "whoosh",
    "audioDurationSec": 12.5,
    "durationInSeconds": 12.5,
    "durationInFrames": 383,
    "startFrame": 200,
    "endFrame": 575,
    "words": [
      {
        "word": "Sering",
        "startFrame": 11,
        "endFrame": 21,
        "speaker": "wanita"
      },
      {
        "word": "banget",
        "startFrame": 21,
        "endFrame": 31,
        "speaker": "wanita"
      },
      {
        "word": "muncul",
        "startFrame": 31,
        "endFrame": 41,
        "speaker": "wanita"
      },
      {
        "word": "kalimat,",
        "startFrame": 41,
        "endFrame": 53,
        "speaker": "wanita"
      },
      {
        "word": "\"suami",
        "startFrame": 63,
        "endFrame": 76,
        "speaker": "wanita"
      },
      {
        "word": "tetap",
        "startFrame": 76,
        "endFrame": 89,
        "speaker": "wanita"
      },
      {
        "word": "milik",
        "startFrame": 89,
        "endFrame": 102,
        "speaker": "wanita"
      },
      {
        "word": "ibunya.\"",
        "startFrame": 102,
        "endFrame": 117,
        "speaker": "wanita"
      },
      {
        "word": "Akibat",
        "startFrame": 132,
        "endFrame": 143,
        "speaker": "wanita"
      },
      {
        "word": "salah",
        "startFrame": 143,
        "endFrame": 152,
        "speaker": "wanita"
      },
      {
        "word": "paham",
        "startFrame": 152,
        "endFrame": 162,
        "speaker": "wanita"
      },
      {
        "word": "soal",
        "startFrame": 162,
        "endFrame": 169,
        "speaker": "wanita"
      },
      {
        "word": "ini,",
        "startFrame": 169,
        "endFrame": 176,
        "speaker": "wanita"
      },
      {
        "word": "nggak",
        "startFrame": 186,
        "endFrame": 196,
        "speaker": "wanita"
      },
      {
        "word": "sedikit",
        "startFrame": 196,
        "endFrame": 208,
        "speaker": "wanita"
      },
      {
        "word": "menantu",
        "startFrame": 208,
        "endFrame": 221,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 221,
        "endFrame": 227,
        "speaker": "wanita"
      },
      {
        "word": "mertua",
        "startFrame": 227,
        "endFrame": 238,
        "speaker": "wanita"
      },
      {
        "word": "jadi",
        "startFrame": 238,
        "endFrame": 246,
        "speaker": "wanita"
      },
      {
        "word": "saling",
        "startFrame": 246,
        "endFrame": 257,
        "speaker": "wanita"
      },
      {
        "word": "tarik-menarik,",
        "startFrame": 257,
        "endFrame": 276,
        "speaker": "wanita"
      },
      {
        "word": "padahal",
        "startFrame": 293,
        "endFrame": 305,
        "speaker": "wanita"
      },
      {
        "word": "keduanya",
        "startFrame": 305,
        "endFrame": 319,
        "speaker": "wanita"
      },
      {
        "word": "sama-sama",
        "startFrame": 319,
        "endFrame": 333,
        "speaker": "wanita"
      },
      {
        "word": "punya",
        "startFrame": 333,
        "endFrame": 342,
        "speaker": "wanita"
      },
      {
        "word": "kedudukan",
        "startFrame": 342,
        "endFrame": 357,
        "speaker": "wanita"
      },
      {
        "word": "mulia.",
        "startFrame": 357,
        "endFrame": 366,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_03",
    "text": "Dalam prinsip fiqih, urutan prioritas nafkah itu sebenarnya jelas banget. Pertama, kebutuhan pokok diri sendiri, supaya suami kuat bekerja dan menanggung keluarga.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "smug",
    "speaker": "pria",
    "mascotLeft": "smug",
    "mascotRight": "smug",
    "mode": "narration",
    "sfx": "ding",
    "audioDurationSec": 10.133,
    "durationInSeconds": 10.133,
    "durationInFrames": 312,
    "startFrame": 575,
    "endFrame": 879,
    "words": [
      {
        "word": "Dalam",
        "startFrame": 8,
        "endFrame": 18,
        "speaker": "pria"
      },
      {
        "word": "prinsip",
        "startFrame": 18,
        "endFrame": 30,
        "speaker": "pria"
      },
      {
        "word": "fiqih,",
        "startFrame": 30,
        "endFrame": 40,
        "speaker": "pria"
      },
      {
        "word": "urutan",
        "startFrame": 48,
        "endFrame": 59,
        "speaker": "pria"
      },
      {
        "word": "prioritas",
        "startFrame": 59,
        "endFrame": 74,
        "speaker": "pria"
      },
      {
        "word": "nafkah",
        "startFrame": 74,
        "endFrame": 85,
        "speaker": "pria"
      },
      {
        "word": "itu",
        "startFrame": 85,
        "endFrame": 92,
        "speaker": "pria"
      },
      {
        "word": "sebenarnya",
        "startFrame": 92,
        "endFrame": 108,
        "speaker": "pria"
      },
      {
        "word": "jelas",
        "startFrame": 108,
        "endFrame": 118,
        "speaker": "pria"
      },
      {
        "word": "banget.",
        "startFrame": 118,
        "endFrame": 129,
        "speaker": "pria"
      },
      {
        "word": "Pertama,",
        "startFrame": 147,
        "endFrame": 162,
        "speaker": "pria"
      },
      {
        "word": "kebutuhan",
        "startFrame": 169,
        "endFrame": 184,
        "speaker": "pria"
      },
      {
        "word": "pokok",
        "startFrame": 184,
        "endFrame": 194,
        "speaker": "pria"
      },
      {
        "word": "diri",
        "startFrame": 194,
        "endFrame": 202,
        "speaker": "pria"
      },
      {
        "word": "sendiri,",
        "startFrame": 202,
        "endFrame": 214,
        "speaker": "pria"
      },
      {
        "word": "supaya",
        "startFrame": 223,
        "endFrame": 233,
        "speaker": "pria"
      },
      {
        "word": "suami",
        "startFrame": 233,
        "endFrame": 242,
        "speaker": "pria"
      },
      {
        "word": "kuat",
        "startFrame": 242,
        "endFrame": 249,
        "speaker": "pria"
      },
      {
        "word": "bekerja",
        "startFrame": 249,
        "endFrame": 261,
        "speaker": "pria"
      },
      {
        "word": "dan",
        "startFrame": 261,
        "endFrame": 267,
        "speaker": "pria"
      },
      {
        "word": "menanggung",
        "startFrame": 267,
        "endFrame": 282,
        "speaker": "pria"
      },
      {
        "word": "keluarga.",
        "startFrame": 282,
        "endFrame": 295,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_04",
    "text": "Kedua, nafkah wajib untuk istri dan anak, seperti pangan, sandang, dan tempat tinggal yang layak.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "happy",
    "speaker": "wanita",
    "mascotLeft": "happy",
    "mascotRight": "happy",
    "mode": "narration",
    "sfx": "ding",
    "audioDurationSec": 7.033,
    "durationInSeconds": 7.033,
    "durationInFrames": 219,
    "startFrame": 879,
    "endFrame": 1090,
    "words": [
      {
        "word": "Kedua,",
        "startFrame": 9,
        "endFrame": 28,
        "speaker": "wanita"
      },
      {
        "word": "nafkah",
        "startFrame": 32,
        "endFrame": 44,
        "speaker": "wanita"
      },
      {
        "word": "wajib",
        "startFrame": 44,
        "endFrame": 54,
        "speaker": "wanita"
      },
      {
        "word": "untuk",
        "startFrame": 54,
        "endFrame": 64,
        "speaker": "wanita"
      },
      {
        "word": "istri",
        "startFrame": 64,
        "endFrame": 74,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 74,
        "endFrame": 81,
        "speaker": "wanita"
      },
      {
        "word": "anak,",
        "startFrame": 81,
        "endFrame": 90,
        "speaker": "wanita"
      },
      {
        "word": "seperti",
        "startFrame": 103,
        "endFrame": 118,
        "speaker": "wanita"
      },
      {
        "word": "pangan,",
        "startFrame": 118,
        "endFrame": 130,
        "speaker": "wanita"
      },
      {
        "word": "sandang,",
        "startFrame": 130,
        "endFrame": 145,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 145,
        "endFrame": 152,
        "speaker": "wanita"
      },
      {
        "word": "tempat",
        "startFrame": 152,
        "endFrame": 165,
        "speaker": "wanita"
      },
      {
        "word": "tinggal",
        "startFrame": 165,
        "endFrame": 179,
        "speaker": "wanita"
      },
      {
        "word": "yang",
        "startFrame": 179,
        "endFrame": 189,
        "speaker": "wanita"
      },
      {
        "word": "layak.",
        "startFrame": 189,
        "endFrame": 199,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_05",
    "text": "Ketiga, baru membantu orang tua. Ini juga wajib dipenuhi kalau orang tua memang tidak mampu atau sedang berkekurangan, diambil dari kelebihan setelah kebutuhan pokok rumah tangga terpenuhi.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "think",
    "speaker": "pria",
    "mascotLeft": "think",
    "mascotRight": "think",
    "mode": "narration",
    "sfx": "coin",
    "audioDurationSec": 10.667,
    "durationInSeconds": 10.667,
    "durationInFrames": 328,
    "startFrame": 1090,
    "endFrame": 1410,
    "words": [
      {
        "word": "Ketiga,",
        "startFrame": 11,
        "endFrame": 28,
        "speaker": "pria"
      },
      {
        "word": "baru",
        "startFrame": 33,
        "endFrame": 41,
        "speaker": "pria"
      },
      {
        "word": "membantu",
        "startFrame": 41,
        "endFrame": 55,
        "speaker": "pria"
      },
      {
        "word": "orang",
        "startFrame": 55,
        "endFrame": 64,
        "speaker": "pria"
      },
      {
        "word": "tua.",
        "startFrame": 64,
        "endFrame": 71,
        "speaker": "pria"
      },
      {
        "word": "Ini",
        "startFrame": 82,
        "endFrame": 88,
        "speaker": "pria"
      },
      {
        "word": "juga",
        "startFrame": 88,
        "endFrame": 96,
        "speaker": "pria"
      },
      {
        "word": "wajib",
        "startFrame": 96,
        "endFrame": 104,
        "speaker": "pria"
      },
      {
        "word": "dipenuhi",
        "startFrame": 104,
        "endFrame": 116,
        "speaker": "pria"
      },
      {
        "word": "kalau",
        "startFrame": 116,
        "endFrame": 125,
        "speaker": "pria"
      },
      {
        "word": "orang",
        "startFrame": 125,
        "endFrame": 134,
        "speaker": "pria"
      },
      {
        "word": "tua",
        "startFrame": 134,
        "endFrame": 139,
        "speaker": "pria"
      },
      {
        "word": "memang",
        "startFrame": 139,
        "endFrame": 149,
        "speaker": "pria"
      },
      {
        "word": "tidak",
        "startFrame": 149,
        "endFrame": 158,
        "speaker": "pria"
      },
      {
        "word": "mampu",
        "startFrame": 158,
        "endFrame": 166,
        "speaker": "pria"
      },
      {
        "word": "atau",
        "startFrame": 166,
        "endFrame": 174,
        "speaker": "pria"
      },
      {
        "word": "sedang",
        "startFrame": 174,
        "endFrame": 183,
        "speaker": "pria"
      },
      {
        "word": "berkekurangan,",
        "startFrame": 183,
        "endFrame": 202,
        "speaker": "pria"
      },
      {
        "word": "diambil",
        "startFrame": 211,
        "endFrame": 223,
        "speaker": "pria"
      },
      {
        "word": "dari",
        "startFrame": 223,
        "endFrame": 230,
        "speaker": "pria"
      },
      {
        "word": "kelebihan",
        "startFrame": 230,
        "endFrame": 244,
        "speaker": "pria"
      },
      {
        "word": "setelah",
        "startFrame": 244,
        "endFrame": 255,
        "speaker": "pria"
      },
      {
        "word": "kebutuhan",
        "startFrame": 255,
        "endFrame": 269,
        "speaker": "pria"
      },
      {
        "word": "pokok",
        "startFrame": 269,
        "endFrame": 278,
        "speaker": "pria"
      },
      {
        "word": "rumah",
        "startFrame": 278,
        "endFrame": 286,
        "speaker": "pria"
      },
      {
        "word": "tangga",
        "startFrame": 286,
        "endFrame": 296,
        "speaker": "pria"
      },
      {
        "word": "terpenuhi.",
        "startFrame": 296,
        "endFrame": 310,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_06",
    "text": "Ingat, berbakti kepada ibu tetap wajib sepanjang hayat. Tapi bentuk bakti itu bukan berarti mengorbankan hak dasar istri, sampai dapur sendiri terabaikan.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "worried",
    "speaker": "wanita",
    "mascotLeft": "worried",
    "mascotRight": "worried",
    "mode": "narration",
    "sfx": "whoosh",
    "audioDurationSec": 9.3,
    "durationInSeconds": 9.3,
    "durationInFrames": 287,
    "startFrame": 1410,
    "endFrame": 1689,
    "words": [
      {
        "word": "Ingat,",
        "startFrame": 9,
        "endFrame": 16,
        "speaker": "wanita"
      },
      {
        "word": "berbakti",
        "startFrame": 24,
        "endFrame": 37,
        "speaker": "wanita"
      },
      {
        "word": "kepada",
        "startFrame": 37,
        "endFrame": 48,
        "speaker": "wanita"
      },
      {
        "word": "ibu",
        "startFrame": 48,
        "endFrame": 54,
        "speaker": "wanita"
      },
      {
        "word": "tetap",
        "startFrame": 54,
        "endFrame": 63,
        "speaker": "wanita"
      },
      {
        "word": "wajib",
        "startFrame": 63,
        "endFrame": 72,
        "speaker": "wanita"
      },
      {
        "word": "sepanjang",
        "startFrame": 72,
        "endFrame": 87,
        "speaker": "wanita"
      },
      {
        "word": "hayat.",
        "startFrame": 87,
        "endFrame": 96,
        "speaker": "wanita"
      },
      {
        "word": "Tapi",
        "startFrame": 112,
        "endFrame": 121,
        "speaker": "wanita"
      },
      {
        "word": "bentuk",
        "startFrame": 121,
        "endFrame": 132,
        "speaker": "wanita"
      },
      {
        "word": "bakti",
        "startFrame": 132,
        "endFrame": 142,
        "speaker": "wanita"
      },
      {
        "word": "itu",
        "startFrame": 142,
        "endFrame": 149,
        "speaker": "wanita"
      },
      {
        "word": "bukan",
        "startFrame": 149,
        "endFrame": 159,
        "speaker": "wanita"
      },
      {
        "word": "berarti",
        "startFrame": 159,
        "endFrame": 172,
        "speaker": "wanita"
      },
      {
        "word": "mengorbankan",
        "startFrame": 172,
        "endFrame": 192,
        "speaker": "wanita"
      },
      {
        "word": "hak",
        "startFrame": 192,
        "endFrame": 199,
        "speaker": "wanita"
      },
      {
        "word": "dasar",
        "startFrame": 199,
        "endFrame": 209,
        "speaker": "wanita"
      },
      {
        "word": "istri,",
        "startFrame": 209,
        "endFrame": 218,
        "speaker": "wanita"
      },
      {
        "word": "sampai",
        "startFrame": 223,
        "endFrame": 234,
        "speaker": "wanita"
      },
      {
        "word": "dapur",
        "startFrame": 234,
        "endFrame": 243,
        "speaker": "wanita"
      },
      {
        "word": "sendiri",
        "startFrame": 243,
        "endFrame": 255,
        "speaker": "wanita"
      },
      {
        "word": "terabaikan.",
        "startFrame": 255,
        "endFrame": 272,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_07",
    "text": "Kuncinya cuma dua: transparansi keuangan sejak awal, dan musyawarah terbuka sebelum akad. Berapa pos rumah tangga, berapa pos bantu orang tua.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "happy",
    "speaker": "pria",
    "mascotLeft": "happy",
    "mascotRight": "happy",
    "mode": "narration",
    "sfx": "pop",
    "audioDurationSec": 8.433,
    "durationInSeconds": 8.433,
    "durationInFrames": 261,
    "startFrame": 1689,
    "endFrame": 1942,
    "words": [
      {
        "word": "Kuncinya",
        "startFrame": 7,
        "endFrame": 21,
        "speaker": "pria"
      },
      {
        "word": "cuma",
        "startFrame": 21,
        "endFrame": 29,
        "speaker": "pria"
      },
      {
        "word": "dua:",
        "startFrame": 29,
        "endFrame": 35,
        "speaker": "pria"
      },
      {
        "word": "transparansi",
        "startFrame": 43,
        "endFrame": 64,
        "speaker": "pria"
      },
      {
        "word": "keuangan",
        "startFrame": 64,
        "endFrame": 78,
        "speaker": "pria"
      },
      {
        "word": "sejak",
        "startFrame": 78,
        "endFrame": 88,
        "speaker": "pria"
      },
      {
        "word": "awal,",
        "startFrame": 88,
        "endFrame": 96,
        "speaker": "pria"
      },
      {
        "word": "dan",
        "startFrame": 96,
        "endFrame": 103,
        "speaker": "pria"
      },
      {
        "word": "musyawarah",
        "startFrame": 103,
        "endFrame": 121,
        "speaker": "pria"
      },
      {
        "word": "terbuka",
        "startFrame": 121,
        "endFrame": 133,
        "speaker": "pria"
      },
      {
        "word": "sebelum",
        "startFrame": 133,
        "endFrame": 146,
        "speaker": "pria"
      },
      {
        "word": "akad.",
        "startFrame": 146,
        "endFrame": 154,
        "speaker": "pria"
      },
      {
        "word": "Berapa",
        "startFrame": 165,
        "endFrame": 176,
        "speaker": "pria"
      },
      {
        "word": "pos",
        "startFrame": 176,
        "endFrame": 182,
        "speaker": "pria"
      },
      {
        "word": "rumah",
        "startFrame": 182,
        "endFrame": 192,
        "speaker": "pria"
      },
      {
        "word": "tangga,",
        "startFrame": 192,
        "endFrame": 203,
        "speaker": "pria"
      },
      {
        "word": "berapa",
        "startFrame": 203,
        "endFrame": 214,
        "speaker": "pria"
      },
      {
        "word": "pos",
        "startFrame": 214,
        "endFrame": 220,
        "speaker": "pria"
      },
      {
        "word": "bantu",
        "startFrame": 220,
        "endFrame": 229,
        "speaker": "pria"
      },
      {
        "word": "orang",
        "startFrame": 229,
        "endFrame": 239,
        "speaker": "pria"
      },
      {
        "word": "tua.",
        "startFrame": 239,
        "endFrame": 245,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_08",
    "text": "Setuju nggak kalau urutan nafkah ini wajib disepakati sebelum lamaran? Kirim ke pasanganmu biar satu frekuensi.",
    "audioFile": "audio/nafkah_prioritas_full.wav",
    "mascot": "happy",
    "speaker": "wanita",
    "mascotLeft": "happy",
    "mascotRight": "happy",
    "mode": "narration",
    "sfx": "chime_cta",
    "audioDurationSec": 6.6,
    "durationInSeconds": 6.6,
    "durationInFrames": 198,
    "startFrame": 1942,
    "endFrame": 2140,
    "words": [
      {
        "word": "Setuju",
        "startFrame": 8,
        "endFrame": 19,
        "speaker": "wanita"
      },
      {
        "word": "nggak",
        "startFrame": 19,
        "endFrame": 29,
        "speaker": "wanita"
      },
      {
        "word": "kalau",
        "startFrame": 29,
        "endFrame": 39,
        "speaker": "wanita"
      },
      {
        "word": "urutan",
        "startFrame": 39,
        "endFrame": 51,
        "speaker": "wanita"
      },
      {
        "word": "nafkah",
        "startFrame": 51,
        "endFrame": 62,
        "speaker": "wanita"
      },
      {
        "word": "ini",
        "startFrame": 62,
        "endFrame": 69,
        "speaker": "wanita"
      },
      {
        "word": "wajib",
        "startFrame": 69,
        "endFrame": 79,
        "speaker": "wanita"
      },
      {
        "word": "disepakati",
        "startFrame": 79,
        "endFrame": 96,
        "speaker": "wanita"
      },
      {
        "word": "sebelum",
        "startFrame": 96,
        "endFrame": 109,
        "speaker": "wanita"
      },
      {
        "word": "lamaran?",
        "startFrame": 109,
        "endFrame": 122,
        "speaker": "wanita"
      },
      {
        "word": "Kirim",
        "startFrame": 136,
        "endFrame": 145,
        "speaker": "wanita"
      },
      {
        "word": "ke",
        "startFrame": 145,
        "endFrame": 149,
        "speaker": "wanita"
      },
      {
        "word": "pasanganmu",
        "startFrame": 149,
        "endFrame": 166,
        "speaker": "wanita"
      },
      {
        "word": "biar",
        "startFrame": 166,
        "endFrame": 173,
        "speaker": "wanita"
      },
      {
        "word": "satu",
        "startFrame": 173,
        "endFrame": 181,
        "speaker": "wanita"
      },
      {
        "word": "frekuensi.",
        "startFrame": 181,
        "endFrame": 196,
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
