// File ini digenerate presisi dari Alasan Budget Nikah Jebol.wav & .srt (30 FPS)
// Total efektif dengan TRANSITION_FRAMES = 8 adalah tepat 3723 frame (124.10 detik).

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

export const PROJECT_TITLE = "Bedah Realita Biaya Nikah: 50 Juta Bengkak Jadi 90 Juta";
export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 3811;

export const SCENES: SceneTiming[] = [
  {
    "id": "scene_01",
    "text": "Bukan karena dekornya mahal, tapi 3 biaya siluman ini yang diam-diam bikin tabungan nikah 50 juta bengkak jadi 90 juta.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "shock",
    "speaker": "narrator",
    "mascotLeft": "shock",
    "mascotRight": "shock",
    "mode": "narration",
    "sfx": "pop",
    "audioDurationSec": 8.667,
    "durationInSeconds": 8.667,
    "durationInFrames": 268,
    "startFrame": 0,
    "endFrame": 260,
    "words": [
      {
        "word": "Bukan",
        "startFrame": 8,
        "endFrame": 18,
        "speaker": "narrator"
      },
      {
        "word": "karena",
        "startFrame": 18,
        "endFrame": 31,
        "speaker": "narrator"
      },
      {
        "word": "dekornya",
        "startFrame": 31,
        "endFrame": 47,
        "speaker": "narrator"
      },
      {
        "word": "mahal,",
        "startFrame": 47,
        "endFrame": 60,
        "speaker": "narrator"
      },
      {
        "word": "tapi",
        "startFrame": 60,
        "endFrame": 68,
        "speaker": "narrator"
      },
      {
        "word": "3",
        "startFrame": 68,
        "endFrame": 70,
        "speaker": "narrator"
      },
      {
        "word": "biaya",
        "startFrame": 70,
        "endFrame": 80,
        "speaker": "narrator"
      },
      {
        "word": "siluman",
        "startFrame": 80,
        "endFrame": 95,
        "speaker": "narrator"
      },
      {
        "word": "ini",
        "startFrame": 95,
        "endFrame": 102,
        "speaker": "narrator"
      },
      {
        "word": "yang",
        "startFrame": 102,
        "endFrame": 111,
        "speaker": "narrator"
      },
      {
        "word": "diam-diam",
        "startFrame": 111,
        "endFrame": 132,
        "speaker": "narrator"
      },
      {
        "word": "bikin",
        "startFrame": 132,
        "endFrame": 144,
        "speaker": "narrator"
      },
      {
        "word": "tabungan",
        "startFrame": 144,
        "endFrame": 162,
        "speaker": "narrator"
      },
      {
        "word": "nikah",
        "startFrame": 162,
        "endFrame": 174,
        "speaker": "narrator"
      },
      {
        "word": "50",
        "startFrame": 174,
        "endFrame": 179,
        "speaker": "narrator"
      },
      {
        "word": "juta",
        "startFrame": 179,
        "endFrame": 192,
        "speaker": "narrator"
      },
      {
        "word": "bengkak",
        "startFrame": 192,
        "endFrame": 215,
        "speaker": "narrator"
      },
      {
        "word": "jadi",
        "startFrame": 215,
        "endFrame": 228,
        "speaker": "narrator"
      },
      {
        "word": "90",
        "startFrame": 228,
        "endFrame": 235,
        "speaker": "narrator"
      },
      {
        "word": "juta.",
        "startFrame": 235,
        "endFrame": 251,
        "speaker": "narrator"
      }
    ]
  },
  {
    "id": "scene_02",
    "text": "Padahal pas awal bikin rencana 50 juta, hitung-hitungan kita di atas kertas udah aman banget loh, Li.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "smug",
    "speaker": "pria",
    "mascotLeft": "smug",
    "mascotRight": "think",
    "mode": "dialogue",
    "sfx": "bubble_chat",
    "audioDurationSec": 6.6,
    "durationInSeconds": 6.6,
    "durationInFrames": 206,
    "startFrame": 260,
    "endFrame": 458,
    "words": [
      {
        "word": "Padahal",
        "startFrame": 9,
        "endFrame": 24,
        "speaker": "pria"
      },
      {
        "word": "pas",
        "startFrame": 24,
        "endFrame": 31,
        "speaker": "pria"
      },
      {
        "word": "awal",
        "startFrame": 31,
        "endFrame": 39,
        "speaker": "pria"
      },
      {
        "word": "bikin",
        "startFrame": 39,
        "endFrame": 50,
        "speaker": "pria"
      },
      {
        "word": "rencana",
        "startFrame": 50,
        "endFrame": 65,
        "speaker": "pria"
      },
      {
        "word": "50",
        "startFrame": 65,
        "endFrame": 70,
        "speaker": "pria"
      },
      {
        "word": "juta,",
        "startFrame": 70,
        "endFrame": 81,
        "speaker": "pria"
      },
      {
        "word": "hitung-hitungan",
        "startFrame": 81,
        "endFrame": 113,
        "speaker": "pria"
      },
      {
        "word": "kita",
        "startFrame": 113,
        "endFrame": 121,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 121,
        "endFrame": 125,
        "speaker": "pria"
      },
      {
        "word": "atas",
        "startFrame": 125,
        "endFrame": 133,
        "speaker": "pria"
      },
      {
        "word": "kertas",
        "startFrame": 133,
        "endFrame": 145,
        "speaker": "pria"
      },
      {
        "word": "udah",
        "startFrame": 145,
        "endFrame": 153,
        "speaker": "pria"
      },
      {
        "word": "aman",
        "startFrame": 153,
        "endFrame": 161,
        "speaker": "pria"
      },
      {
        "word": "banget",
        "startFrame": 161,
        "endFrame": 173,
        "speaker": "pria"
      },
      {
        "word": "loh,",
        "startFrame": 173,
        "endFrame": 181,
        "speaker": "pria"
      },
      {
        "word": "Li.",
        "startFrame": 181,
        "endFrame": 187,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_03",
    "text": "Secara umum, patokan alokasi budget nikah yang sehat biasanya dibagi seperti ini. Katering sekitar 45% karena ini pos terbesar, venue dan dekorasi 25%, rias, MUA dan busana 12%, dokumentasi 8% dan wajib sisakan 10% untuk dana cadangan.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "idle",
    "speaker": "narrator",
    "mascotLeft": "idle",
    "mascotRight": "idle",
    "mode": "narration",
    "sfx": "whoosh",
    "audioDurationSec": 20.867,
    "durationInSeconds": 20.867,
    "durationInFrames": 634,
    "startFrame": 458,
    "endFrame": 1084,
    "words": [
      {
        "word": "Secara",
        "startFrame": 11,
        "endFrame": 24,
        "speaker": "narrator"
      },
      {
        "word": "umum,",
        "startFrame": 24,
        "endFrame": 35,
        "speaker": "narrator"
      },
      {
        "word": "patokan",
        "startFrame": 35,
        "endFrame": 50,
        "speaker": "narrator"
      },
      {
        "word": "alokasi",
        "startFrame": 50,
        "endFrame": 65,
        "speaker": "narrator"
      },
      {
        "word": "budget",
        "startFrame": 65,
        "endFrame": 78,
        "speaker": "narrator"
      },
      {
        "word": "nikah",
        "startFrame": 78,
        "endFrame": 88,
        "speaker": "narrator"
      },
      {
        "word": "yang",
        "startFrame": 88,
        "endFrame": 97,
        "speaker": "narrator"
      },
      {
        "word": "sehat",
        "startFrame": 97,
        "endFrame": 108,
        "speaker": "narrator"
      },
      {
        "word": "biasanya",
        "startFrame": 108,
        "endFrame": 122,
        "speaker": "narrator"
      },
      {
        "word": "dibagi",
        "startFrame": 122,
        "endFrame": 132,
        "speaker": "narrator"
      },
      {
        "word": "seperti",
        "startFrame": 132,
        "endFrame": 144,
        "speaker": "narrator"
      },
      {
        "word": "ini.",
        "startFrame": 144,
        "endFrame": 151,
        "speaker": "narrator"
      },
      {
        "word": "Katering",
        "startFrame": 151,
        "endFrame": 180,
        "speaker": "narrator"
      },
      {
        "word": "sekitar",
        "startFrame": 180,
        "endFrame": 206,
        "speaker": "narrator"
      },
      {
        "word": "45%",
        "startFrame": 206,
        "endFrame": 217,
        "speaker": "narrator"
      },
      {
        "word": "karena",
        "startFrame": 217,
        "endFrame": 238,
        "speaker": "narrator"
      },
      {
        "word": "ini",
        "startFrame": 238,
        "endFrame": 249,
        "speaker": "narrator"
      },
      {
        "word": "pos",
        "startFrame": 249,
        "endFrame": 260,
        "speaker": "narrator"
      },
      {
        "word": "terbesar,",
        "startFrame": 260,
        "endFrame": 295,
        "speaker": "narrator"
      },
      {
        "word": "venue",
        "startFrame": 295,
        "endFrame": 314,
        "speaker": "narrator"
      },
      {
        "word": "dan",
        "startFrame": 314,
        "endFrame": 326,
        "speaker": "narrator"
      },
      {
        "word": "dekorasi",
        "startFrame": 326,
        "endFrame": 357,
        "speaker": "narrator"
      },
      {
        "word": "25%,",
        "startFrame": 357,
        "endFrame": 372,
        "speaker": "narrator"
      },
      {
        "word": "rias,",
        "startFrame": 372,
        "endFrame": 391,
        "speaker": "narrator"
      },
      {
        "word": "MUA",
        "startFrame": 391,
        "endFrame": 403,
        "speaker": "narrator"
      },
      {
        "word": "dan",
        "startFrame": 403,
        "endFrame": 414,
        "speaker": "narrator"
      },
      {
        "word": "busana",
        "startFrame": 414,
        "endFrame": 438,
        "speaker": "narrator"
      },
      {
        "word": "12%,",
        "startFrame": 438,
        "endFrame": 454,
        "speaker": "narrator"
      },
      {
        "word": "dokumentasi",
        "startFrame": 454,
        "endFrame": 497,
        "speaker": "narrator"
      },
      {
        "word": "8%",
        "startFrame": 497,
        "endFrame": 504,
        "speaker": "narrator"
      },
      {
        "word": "dan",
        "startFrame": 504,
        "endFrame": 516,
        "speaker": "narrator"
      },
      {
        "word": "wajib",
        "startFrame": 516,
        "endFrame": 536,
        "speaker": "narrator"
      },
      {
        "word": "sisakan",
        "startFrame": 536,
        "endFrame": 563,
        "speaker": "narrator"
      },
      {
        "word": "10%",
        "startFrame": 563,
        "endFrame": 571,
        "speaker": "narrator"
      },
      {
        "word": "untuk",
        "startFrame": 571,
        "endFrame": 584,
        "speaker": "narrator"
      },
      {
        "word": "dana",
        "startFrame": 584,
        "endFrame": 594,
        "speaker": "narrator"
      },
      {
        "word": "cadangan.",
        "startFrame": 594,
        "endFrame": 617,
        "speaker": "narrator"
      }
    ]
  },
  {
    "id": "scene_04",
    "text": "Kelihatannya rapi ya? Nah masalahnya angka di brosur vendor itu baru harga dasar. Begitu masuk H-1 bulan, barulah 3 biaya siluman ini mulai muncul.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "smug",
    "speaker": "wanita",
    "mascotLeft": "worried",
    "mascotRight": "smug",
    "mode": "dialogue",
    "sfx": "bubble_chat",
    "audioDurationSec": 10.9,
    "durationInSeconds": 10.9,
    "durationInFrames": 335,
    "startFrame": 1084,
    "endFrame": 1411,
    "words": [
      {
        "word": "Kelihatannya",
        "startFrame": 12,
        "endFrame": 34,
        "speaker": "wanita"
      },
      {
        "word": "rapi",
        "startFrame": 34,
        "endFrame": 42,
        "speaker": "wanita"
      },
      {
        "word": "ya?",
        "startFrame": 42,
        "endFrame": 48,
        "speaker": "wanita"
      },
      {
        "word": "Nah",
        "startFrame": 61,
        "endFrame": 68,
        "speaker": "wanita"
      },
      {
        "word": "masalahnya",
        "startFrame": 68,
        "endFrame": 91,
        "speaker": "wanita"
      },
      {
        "word": "angka",
        "startFrame": 91,
        "endFrame": 103,
        "speaker": "wanita"
      },
      {
        "word": "di",
        "startFrame": 103,
        "endFrame": 108,
        "speaker": "wanita"
      },
      {
        "word": "brosur",
        "startFrame": 108,
        "endFrame": 122,
        "speaker": "wanita"
      },
      {
        "word": "vendor",
        "startFrame": 122,
        "endFrame": 136,
        "speaker": "wanita"
      },
      {
        "word": "itu",
        "startFrame": 136,
        "endFrame": 143,
        "speaker": "wanita"
      },
      {
        "word": "baru",
        "startFrame": 143,
        "endFrame": 153,
        "speaker": "wanita"
      },
      {
        "word": "harga",
        "startFrame": 153,
        "endFrame": 163,
        "speaker": "wanita"
      },
      {
        "word": "dasar.",
        "startFrame": 163,
        "endFrame": 176,
        "speaker": "wanita"
      },
      {
        "word": "Begitu",
        "startFrame": 188,
        "endFrame": 206,
        "speaker": "wanita"
      },
      {
        "word": "masuk",
        "startFrame": 206,
        "endFrame": 220,
        "speaker": "wanita"
      },
      {
        "word": "H-1",
        "startFrame": 220,
        "endFrame": 229,
        "speaker": "wanita"
      },
      {
        "word": "bulan,",
        "startFrame": 229,
        "endFrame": 247,
        "speaker": "wanita"
      },
      {
        "word": "barulah",
        "startFrame": 247,
        "endFrame": 267,
        "speaker": "wanita"
      },
      {
        "word": "3",
        "startFrame": 267,
        "endFrame": 270,
        "speaker": "wanita"
      },
      {
        "word": "biaya",
        "startFrame": 270,
        "endFrame": 285,
        "speaker": "wanita"
      },
      {
        "word": "siluman",
        "startFrame": 285,
        "endFrame": 298,
        "speaker": "wanita"
      },
      {
        "word": "ini",
        "startFrame": 298,
        "endFrame": 304,
        "speaker": "wanita"
      },
      {
        "word": "mulai",
        "startFrame": 304,
        "endFrame": 313,
        "speaker": "wanita"
      },
      {
        "word": "muncul.",
        "startFrame": 313,
        "endFrame": 327,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_05",
    "text": "Pertama, tambahan porsi katering. Awalnya sepakat 300 tamu. Eh pas mau cetak undangan, daftar rekan orang tua nambah 100 orang lagi.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "shock",
    "speaker": "pria",
    "mascotLeft": "shock",
    "mascotRight": "shock",
    "mode": "dialogue",
    "sfx": "whoosh",
    "audioDurationSec": 10.033,
    "durationInSeconds": 10.033,
    "durationInFrames": 309,
    "startFrame": 1411,
    "endFrame": 1712,
    "words": [
      {
        "word": "Pertama,",
        "startFrame": 0,
        "endFrame": 19,
        "speaker": "narrator"
      },
      {
        "word": "tambahan",
        "startFrame": 19,
        "endFrame": 38,
        "speaker": "narrator"
      },
      {
        "word": "porsi",
        "startFrame": 38,
        "endFrame": 50,
        "speaker": "narrator"
      },
      {
        "word": "katering.",
        "startFrame": 50,
        "endFrame": 71,
        "speaker": "narrator"
      },
      {
        "word": "Awalnya",
        "startFrame": 71,
        "endFrame": 97,
        "speaker": "pria"
      },
      {
        "word": "sepakat",
        "startFrame": 97,
        "endFrame": 123,
        "speaker": "pria"
      },
      {
        "word": "300",
        "startFrame": 123,
        "endFrame": 135,
        "speaker": "pria"
      },
      {
        "word": "tamu.",
        "startFrame": 135,
        "endFrame": 153,
        "speaker": "pria"
      },
      {
        "word": "Eh",
        "startFrame": 162,
        "endFrame": 166,
        "speaker": "pria"
      },
      {
        "word": "pas",
        "startFrame": 166,
        "endFrame": 172,
        "speaker": "pria"
      },
      {
        "word": "mau",
        "startFrame": 172,
        "endFrame": 178,
        "speaker": "pria"
      },
      {
        "word": "cetak",
        "startFrame": 178,
        "endFrame": 189,
        "speaker": "pria"
      },
      {
        "word": "undangan,",
        "startFrame": 189,
        "endFrame": 207,
        "speaker": "pria"
      },
      {
        "word": "daftar",
        "startFrame": 207,
        "endFrame": 220,
        "speaker": "pria"
      },
      {
        "word": "rekan",
        "startFrame": 220,
        "endFrame": 230,
        "speaker": "pria"
      },
      {
        "word": "orang",
        "startFrame": 230,
        "endFrame": 241,
        "speaker": "pria"
      },
      {
        "word": "tua",
        "startFrame": 241,
        "endFrame": 247,
        "speaker": "pria"
      },
      {
        "word": "nambah",
        "startFrame": 247,
        "endFrame": 261,
        "speaker": "pria"
      },
      {
        "word": "100",
        "startFrame": 261,
        "endFrame": 268,
        "speaker": "pria"
      },
      {
        "word": "orang",
        "startFrame": 268,
        "endFrame": 279,
        "speaker": "pria"
      },
      {
        "word": "lagi.",
        "startFrame": 279,
        "endFrame": 291,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_06",
    "text": "Akhirnya harus tambah porsi cadangan plus pondokan ekstra. Sekali nambah, puluhan juta langsung kepotong.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "worried",
    "speaker": "wanita",
    "mascotLeft": "shock",
    "mascotRight": "worried",
    "mode": "dialogue",
    "sfx": "bubble_chat",
    "audioDurationSec": 7.033,
    "durationInSeconds": 7.033,
    "durationInFrames": 219,
    "startFrame": 1712,
    "endFrame": 1923,
    "words": [
      {
        "word": "Akhirnya",
        "startFrame": 11,
        "endFrame": 26,
        "speaker": "wanita"
      },
      {
        "word": "harus",
        "startFrame": 26,
        "endFrame": 35,
        "speaker": "wanita"
      },
      {
        "word": "tambah",
        "startFrame": 35,
        "endFrame": 46,
        "speaker": "wanita"
      },
      {
        "word": "porsi",
        "startFrame": 46,
        "endFrame": 55,
        "speaker": "wanita"
      },
      {
        "word": "cadangan",
        "startFrame": 55,
        "endFrame": 70,
        "speaker": "wanita"
      },
      {
        "word": "plus",
        "startFrame": 70,
        "endFrame": 77,
        "speaker": "wanita"
      },
      {
        "word": "pondokan",
        "startFrame": 77,
        "endFrame": 91,
        "speaker": "wanita"
      },
      {
        "word": "ekstra.",
        "startFrame": 91,
        "endFrame": 104,
        "speaker": "wanita"
      },
      {
        "word": "Sekali",
        "startFrame": 117,
        "endFrame": 130,
        "speaker": "wanita"
      },
      {
        "word": "nambah,",
        "startFrame": 130,
        "endFrame": 144,
        "speaker": "wanita"
      },
      {
        "word": "puluhan",
        "startFrame": 144,
        "endFrame": 158,
        "speaker": "wanita"
      },
      {
        "word": "juta",
        "startFrame": 158,
        "endFrame": 166,
        "speaker": "wanita"
      },
      {
        "word": "langsung",
        "startFrame": 166,
        "endFrame": 182,
        "speaker": "wanita"
      },
      {
        "word": "kepotong.",
        "startFrame": 182,
        "endFrame": 200,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_07",
    "text": "Kedua, transport keluarga dan seragam dadakan. Tiba-tiba ada keluarga luar kota yang butuh sewa mobil dan penginapan. Belum lagi, kain seragam keluarga besar yang awalnya nggak masuk daftar.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "think",
    "speaker": "wanita",
    "mascotLeft": "worried",
    "mascotRight": "think",
    "mode": "dialogue",
    "sfx": "whoosh",
    "audioDurationSec": 10.967,
    "durationInSeconds": 10.967,
    "durationInFrames": 337,
    "startFrame": 1923,
    "endFrame": 2252,
    "words": [
      {
        "word": "Kedua,",
        "startFrame": 11,
        "endFrame": 22,
        "speaker": "narrator"
      },
      {
        "word": "transport",
        "startFrame": 22,
        "endFrame": 39,
        "speaker": "narrator"
      },
      {
        "word": "keluarga",
        "startFrame": 39,
        "endFrame": 54,
        "speaker": "narrator"
      },
      {
        "word": "dan",
        "startFrame": 54,
        "endFrame": 60,
        "speaker": "narrator"
      },
      {
        "word": "seragam",
        "startFrame": 60,
        "endFrame": 73,
        "speaker": "narrator"
      },
      {
        "word": "dadakan.",
        "startFrame": 73,
        "endFrame": 88,
        "speaker": "narrator"
      },
      {
        "word": "Tiba-tiba",
        "startFrame": 107,
        "endFrame": 123,
        "speaker": "wanita"
      },
      {
        "word": "ada",
        "startFrame": 123,
        "endFrame": 128,
        "speaker": "wanita"
      },
      {
        "word": "keluarga",
        "startFrame": 128,
        "endFrame": 143,
        "speaker": "wanita"
      },
      {
        "word": "luar",
        "startFrame": 143,
        "endFrame": 150,
        "speaker": "wanita"
      },
      {
        "word": "kota",
        "startFrame": 150,
        "endFrame": 157,
        "speaker": "wanita"
      },
      {
        "word": "yang",
        "startFrame": 157,
        "endFrame": 164,
        "speaker": "wanita"
      },
      {
        "word": "butuh",
        "startFrame": 164,
        "endFrame": 173,
        "speaker": "wanita"
      },
      {
        "word": "sewa",
        "startFrame": 173,
        "endFrame": 180,
        "speaker": "wanita"
      },
      {
        "word": "mobil",
        "startFrame": 180,
        "endFrame": 188,
        "speaker": "wanita"
      },
      {
        "word": "dan",
        "startFrame": 188,
        "endFrame": 193,
        "speaker": "wanita"
      },
      {
        "word": "penginapan.",
        "startFrame": 193,
        "endFrame": 212,
        "speaker": "wanita"
      },
      {
        "word": "Belum",
        "startFrame": 227,
        "endFrame": 235,
        "speaker": "wanita"
      },
      {
        "word": "lagi,",
        "startFrame": 235,
        "endFrame": 244,
        "speaker": "wanita"
      },
      {
        "word": "kain",
        "startFrame": 244,
        "endFrame": 250,
        "speaker": "wanita"
      },
      {
        "word": "seragam",
        "startFrame": 250,
        "endFrame": 262,
        "speaker": "wanita"
      },
      {
        "word": "keluarga",
        "startFrame": 262,
        "endFrame": 276,
        "speaker": "wanita"
      },
      {
        "word": "besar",
        "startFrame": 276,
        "endFrame": 284,
        "speaker": "wanita"
      },
      {
        "word": "yang",
        "startFrame": 284,
        "endFrame": 291,
        "speaker": "wanita"
      },
      {
        "word": "awalnya",
        "startFrame": 291,
        "endFrame": 302,
        "speaker": "wanita"
      },
      {
        "word": "nggak",
        "startFrame": 302,
        "endFrame": 310,
        "speaker": "wanita"
      },
      {
        "word": "masuk",
        "startFrame": 310,
        "endFrame": 318,
        "speaker": "wanita"
      },
      {
        "word": "daftar.",
        "startFrame": 318,
        "endFrame": 329,
        "speaker": "wanita"
      }
    ]
  },
  {
    "id": "scene_08",
    "text": "Kelihatannya cuma 1 juta-2 juta per item, tapi pas ditotal, bikin kaget.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "shock",
    "speaker": "pria",
    "mascotLeft": "shock",
    "mascotRight": "worried",
    "mode": "dialogue",
    "sfx": "stamp",
    "audioDurationSec": 5.8,
    "durationInSeconds": 5.8,
    "durationInFrames": 182,
    "startFrame": 2252,
    "endFrame": 2426,
    "words": [
      {
        "word": "Kelihatannya",
        "startFrame": 0,
        "endFrame": 30,
        "speaker": "pria"
      },
      {
        "word": "cuma",
        "startFrame": 30,
        "endFrame": 40,
        "speaker": "pria"
      },
      {
        "word": "1",
        "startFrame": 40,
        "endFrame": 42,
        "speaker": "pria"
      },
      {
        "word": "juta-2",
        "startFrame": 42,
        "endFrame": 57,
        "speaker": "pria"
      },
      {
        "word": "juta",
        "startFrame": 57,
        "endFrame": 67,
        "speaker": "pria"
      },
      {
        "word": "per",
        "startFrame": 67,
        "endFrame": 74,
        "speaker": "pria"
      },
      {
        "word": "item,",
        "startFrame": 74,
        "endFrame": 87,
        "speaker": "pria"
      },
      {
        "word": "tapi",
        "startFrame": 94,
        "endFrame": 105,
        "speaker": "pria"
      },
      {
        "word": "pas",
        "startFrame": 105,
        "endFrame": 113,
        "speaker": "pria"
      },
      {
        "word": "ditotal,",
        "startFrame": 113,
        "endFrame": 134,
        "speaker": "pria"
      },
      {
        "word": "bikin",
        "startFrame": 134,
        "endFrame": 148,
        "speaker": "pria"
      },
      {
        "word": "kaget.",
        "startFrame": 148,
        "endFrame": 164,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_09",
    "text": "Ketiga, biaya operasional kecil dan tip kru lapangan. Uang makan kru, tip WO, keamanan parkir sampai revisi printilan mendadak di hari-H. Nilainya receh per amplop, tapi keluarnya serentak di akhir.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "worried",
    "speaker": "pria",
    "mascotLeft": "worried",
    "mascotRight": "shock",
    "mode": "dialogue",
    "sfx": "whoosh",
    "audioDurationSec": 13.333,
    "durationInSeconds": 13.333,
    "durationInFrames": 408,
    "startFrame": 2426,
    "endFrame": 2826,
    "words": [
      {
        "word": "Ketiga,",
        "startFrame": 10,
        "endFrame": 24,
        "speaker": "narrator"
      },
      {
        "word": "biaya",
        "startFrame": 24,
        "endFrame": 34,
        "speaker": "narrator"
      },
      {
        "word": "operasional",
        "startFrame": 34,
        "endFrame": 56,
        "speaker": "narrator"
      },
      {
        "word": "kecil",
        "startFrame": 56,
        "endFrame": 66,
        "speaker": "narrator"
      },
      {
        "word": "dan",
        "startFrame": 66,
        "endFrame": 71,
        "speaker": "narrator"
      },
      {
        "word": "tip",
        "startFrame": 71,
        "endFrame": 77,
        "speaker": "narrator"
      },
      {
        "word": "kru",
        "startFrame": 77,
        "endFrame": 83,
        "speaker": "narrator"
      },
      {
        "word": "lapangan.",
        "startFrame": 83,
        "endFrame": 101,
        "speaker": "narrator"
      },
      {
        "word": "Uang",
        "startFrame": 121,
        "endFrame": 132,
        "speaker": "pria"
      },
      {
        "word": "makan",
        "startFrame": 132,
        "endFrame": 146,
        "speaker": "pria"
      },
      {
        "word": "kru,",
        "startFrame": 146,
        "endFrame": 157,
        "speaker": "pria"
      },
      {
        "word": "tip",
        "startFrame": 157,
        "endFrame": 165,
        "speaker": "pria"
      },
      {
        "word": "WO,",
        "startFrame": 165,
        "endFrame": 173,
        "speaker": "pria"
      },
      {
        "word": "keamanan",
        "startFrame": 173,
        "endFrame": 195,
        "speaker": "pria"
      },
      {
        "word": "parkir",
        "startFrame": 195,
        "endFrame": 211,
        "speaker": "pria"
      },
      {
        "word": "sampai",
        "startFrame": 211,
        "endFrame": 228,
        "speaker": "pria"
      },
      {
        "word": "revisi",
        "startFrame": 228,
        "endFrame": 238,
        "speaker": "pria"
      },
      {
        "word": "printilan",
        "startFrame": 238,
        "endFrame": 255,
        "speaker": "pria"
      },
      {
        "word": "mendadak",
        "startFrame": 255,
        "endFrame": 269,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 269,
        "endFrame": 272,
        "speaker": "pria"
      },
      {
        "word": "hari-H.",
        "startFrame": 272,
        "endFrame": 285,
        "speaker": "pria"
      },
      {
        "word": "Nilainya",
        "startFrame": 294,
        "endFrame": 309,
        "speaker": "pria"
      },
      {
        "word": "receh",
        "startFrame": 309,
        "endFrame": 318,
        "speaker": "pria"
      },
      {
        "word": "per",
        "startFrame": 318,
        "endFrame": 324,
        "speaker": "pria"
      },
      {
        "word": "amplop,",
        "startFrame": 324,
        "endFrame": 337,
        "speaker": "pria"
      },
      {
        "word": "tapi",
        "startFrame": 337,
        "endFrame": 344,
        "speaker": "pria"
      },
      {
        "word": "keluarnya",
        "startFrame": 344,
        "endFrame": 361,
        "speaker": "pria"
      },
      {
        "word": "serentak",
        "startFrame": 361,
        "endFrame": 376,
        "speaker": "pria"
      },
      {
        "word": "di",
        "startFrame": 376,
        "endFrame": 379,
        "speaker": "pria"
      },
      {
        "word": "akhir.",
        "startFrame": 379,
        "endFrame": 390,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_10",
    "text": "Dan kesalahan paling sering, semua pengeluaran cuma dicatat di chat WhatsApp. Harga DP tenggelam di ratusan pesan, revisi angka tercecer, sampai kamu nggak sadar total pengeluaran sudah lewat jauh dari rencana awal.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "worried",
    "speaker": "wanita",
    "mascotLeft": "think",
    "mascotRight": "worried",
    "mode": "dialogue",
    "sfx": "bubble_chat",
    "audioDurationSec": 12.967,
    "durationInSeconds": 12.967,
    "durationInFrames": 397,
    "startFrame": 2826,
    "endFrame": 3215,
    "words": [
      {
        "word": "Dan",
        "startFrame": 11,
        "endFrame": 17,
        "speaker": "wanita"
      },
      {
        "word": "kesalahan",
        "startFrame": 17,
        "endFrame": 34,
        "speaker": "wanita"
      },
      {
        "word": "paling",
        "startFrame": 34,
        "endFrame": 46,
        "speaker": "wanita"
      },
      {
        "word": "sering,",
        "startFrame": 46,
        "endFrame": 59,
        "speaker": "wanita"
      },
      {
        "word": "semua",
        "startFrame": 59,
        "endFrame": 69,
        "speaker": "wanita"
      },
      {
        "word": "pengeluaran",
        "startFrame": 69,
        "endFrame": 89,
        "speaker": "wanita"
      },
      {
        "word": "cuma",
        "startFrame": 89,
        "endFrame": 97,
        "speaker": "wanita"
      },
      {
        "word": "dicatat",
        "startFrame": 97,
        "endFrame": 110,
        "speaker": "wanita"
      },
      {
        "word": "di",
        "startFrame": 110,
        "endFrame": 114,
        "speaker": "wanita"
      },
      {
        "word": "chat",
        "startFrame": 114,
        "endFrame": 120,
        "speaker": "wanita"
      },
      {
        "word": "WhatsApp.",
        "startFrame": 120,
        "endFrame": 135,
        "speaker": "wanita"
      },
      {
        "word": "Harga",
        "startFrame": 151,
        "endFrame": 162,
        "speaker": "narrator"
      },
      {
        "word": "DP",
        "startFrame": 162,
        "endFrame": 166,
        "speaker": "narrator"
      },
      {
        "word": "tenggelam",
        "startFrame": 166,
        "endFrame": 184,
        "speaker": "narrator"
      },
      {
        "word": "di",
        "startFrame": 184,
        "endFrame": 188,
        "speaker": "narrator"
      },
      {
        "word": "ratusan",
        "startFrame": 188,
        "endFrame": 203,
        "speaker": "narrator"
      },
      {
        "word": "pesan,",
        "startFrame": 203,
        "endFrame": 215,
        "speaker": "narrator"
      },
      {
        "word": "revisi",
        "startFrame": 215,
        "endFrame": 228,
        "speaker": "narrator"
      },
      {
        "word": "angka",
        "startFrame": 228,
        "endFrame": 238,
        "speaker": "narrator"
      },
      {
        "word": "tercecer,",
        "startFrame": 238,
        "endFrame": 255,
        "speaker": "narrator"
      },
      {
        "word": "sampai",
        "startFrame": 255,
        "endFrame": 266,
        "speaker": "narrator"
      },
      {
        "word": "kamu",
        "startFrame": 266,
        "endFrame": 273,
        "speaker": "narrator"
      },
      {
        "word": "nggak",
        "startFrame": 273,
        "endFrame": 283,
        "speaker": "narrator"
      },
      {
        "word": "sadar",
        "startFrame": 283,
        "endFrame": 292,
        "speaker": "narrator"
      },
      {
        "word": "total",
        "startFrame": 292,
        "endFrame": 301,
        "speaker": "narrator"
      },
      {
        "word": "pengeluaran",
        "startFrame": 301,
        "endFrame": 321,
        "speaker": "narrator"
      },
      {
        "word": "sudah",
        "startFrame": 321,
        "endFrame": 331,
        "speaker": "narrator"
      },
      {
        "word": "lewat",
        "startFrame": 331,
        "endFrame": 341,
        "speaker": "narrator"
      },
      {
        "word": "jauh",
        "startFrame": 341,
        "endFrame": 349,
        "speaker": "narrator"
      },
      {
        "word": "dari",
        "startFrame": 349,
        "endFrame": 358,
        "speaker": "narrator"
      },
      {
        "word": "rencana",
        "startFrame": 358,
        "endFrame": 372,
        "speaker": "narrator"
      },
      {
        "word": "awal.",
        "startFrame": 372,
        "endFrame": 383,
        "speaker": "narrator"
      }
    ]
  },
  {
    "id": "scene_11",
    "text": "Makanya, seberapa pun budgetnya wajib punya sistem tracking anggaran yang rapi. Biar setiap rupiah yang keluar langsung kelihatan sisanya.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "happy",
    "speaker": "pria",
    "mascotLeft": "happy",
    "mascotRight": "happy",
    "mode": "dialogue",
    "sfx": "ding",
    "audioDurationSec": 8.367,
    "durationInSeconds": 8.367,
    "durationInFrames": 259,
    "startFrame": 3215,
    "endFrame": 3466,
    "words": [
      {
        "word": "Makanya,",
        "startFrame": 7,
        "endFrame": 24,
        "speaker": "pria"
      },
      {
        "word": "seberapa",
        "startFrame": 24,
        "endFrame": 41,
        "speaker": "pria"
      },
      {
        "word": "pun",
        "startFrame": 41,
        "endFrame": 48,
        "speaker": "pria"
      },
      {
        "word": "budgetnya",
        "startFrame": 48,
        "endFrame": 67,
        "speaker": "pria"
      },
      {
        "word": "wajib",
        "startFrame": 67,
        "endFrame": 77,
        "speaker": "pria"
      },
      {
        "word": "punya",
        "startFrame": 77,
        "endFrame": 88,
        "speaker": "pria"
      },
      {
        "word": "sistem",
        "startFrame": 88,
        "endFrame": 101,
        "speaker": "pria"
      },
      {
        "word": "tracking",
        "startFrame": 101,
        "endFrame": 118,
        "speaker": "pria"
      },
      {
        "word": "anggaran",
        "startFrame": 118,
        "endFrame": 132,
        "speaker": "pria"
      },
      {
        "word": "yang",
        "startFrame": 132,
        "endFrame": 140,
        "speaker": "pria"
      },
      {
        "word": "rapi.",
        "startFrame": 140,
        "endFrame": 149,
        "speaker": "pria"
      },
      {
        "word": "Biar",
        "startFrame": 156,
        "endFrame": 163,
        "speaker": "pria"
      },
      {
        "word": "setiap",
        "startFrame": 163,
        "endFrame": 173,
        "speaker": "pria"
      },
      {
        "word": "rupiah",
        "startFrame": 173,
        "endFrame": 184,
        "speaker": "pria"
      },
      {
        "word": "yang",
        "startFrame": 184,
        "endFrame": 191,
        "speaker": "pria"
      },
      {
        "word": "keluar",
        "startFrame": 191,
        "endFrame": 201,
        "speaker": "pria"
      },
      {
        "word": "langsung",
        "startFrame": 201,
        "endFrame": 215,
        "speaker": "pria"
      },
      {
        "word": "kelihatan",
        "startFrame": 215,
        "endFrame": 231,
        "speaker": "pria"
      },
      {
        "word": "sisanya.",
        "startFrame": 231,
        "endFrame": 245,
        "speaker": "pria"
      }
    ]
  },
  {
    "id": "scene_12",
    "text": "Jangan tunggu tabungan jebol baru panik hitung ulang. Save video ini buat patokan budget nikahmu dan kirim ke pasanganmu sebelum mulai DP vendor.",
    "audioFile": "audio/budget_nikah_full.wav",
    "mascot": "happy",
    "speaker": "wanita",
    "mascotLeft": "happy",
    "mascotRight": "happy",
    "mode": "dialogue",
    "sfx": "chime_cta",
    "audioDurationSec": 8.567,
    "durationInSeconds": 8.567,
    "durationInFrames": 257,
    "startFrame": 3466,
    "endFrame": 3723,
    "words": [
      {
        "word": "Jangan",
        "startFrame": 9,
        "endFrame": 19,
        "speaker": "wanita"
      },
      {
        "word": "tunggu",
        "startFrame": 19,
        "endFrame": 29,
        "speaker": "wanita"
      },
      {
        "word": "tabungan",
        "startFrame": 29,
        "endFrame": 42,
        "speaker": "wanita"
      },
      {
        "word": "jebol",
        "startFrame": 42,
        "endFrame": 50,
        "speaker": "wanita"
      },
      {
        "word": "baru",
        "startFrame": 50,
        "endFrame": 57,
        "speaker": "wanita"
      },
      {
        "word": "panik",
        "startFrame": 57,
        "endFrame": 65,
        "speaker": "wanita"
      },
      {
        "word": "hitung",
        "startFrame": 65,
        "endFrame": 75,
        "speaker": "wanita"
      },
      {
        "word": "ulang.",
        "startFrame": 75,
        "endFrame": 85,
        "speaker": "wanita"
      },
      {
        "word": "Save",
        "startFrame": 101,
        "endFrame": 108,
        "speaker": "narrator"
      },
      {
        "word": "video",
        "startFrame": 108,
        "endFrame": 117,
        "speaker": "narrator"
      },
      {
        "word": "ini",
        "startFrame": 117,
        "endFrame": 123,
        "speaker": "narrator"
      },
      {
        "word": "buat",
        "startFrame": 123,
        "endFrame": 130,
        "speaker": "narrator"
      },
      {
        "word": "patokan",
        "startFrame": 130,
        "endFrame": 143,
        "speaker": "narrator"
      },
      {
        "word": "budget",
        "startFrame": 143,
        "endFrame": 154,
        "speaker": "narrator"
      },
      {
        "word": "nikahmu",
        "startFrame": 154,
        "endFrame": 166,
        "speaker": "narrator"
      },
      {
        "word": "dan",
        "startFrame": 166,
        "endFrame": 172,
        "speaker": "narrator"
      },
      {
        "word": "kirim",
        "startFrame": 172,
        "endFrame": 182,
        "speaker": "narrator"
      },
      {
        "word": "ke",
        "startFrame": 182,
        "endFrame": 186,
        "speaker": "narrator"
      },
      {
        "word": "pasanganmu",
        "startFrame": 186,
        "endFrame": 206,
        "speaker": "narrator"
      },
      {
        "word": "sebelum",
        "startFrame": 206,
        "endFrame": 220,
        "speaker": "narrator"
      },
      {
        "word": "mulai",
        "startFrame": 220,
        "endFrame": 230,
        "speaker": "narrator"
      },
      {
        "word": "DP",
        "startFrame": 230,
        "endFrame": 234,
        "speaker": "narrator"
      },
      {
        "word": "vendor.",
        "startFrame": 234,
        "endFrame": 248,
        "speaker": "narrator"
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
