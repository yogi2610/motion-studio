export type SpeakerRole = 'ogi' | 'lia' | 'narrator';

export interface WordTiming {
    word: string;
    startFrame: number;
    endFrame: number;
    speaker?: SpeakerRole;
}

export interface SceneTiming {
    id: string;
    title: string;
    audioFile: string;
    audioDurationSec: number;
    durationInFrames: number;
    speaker?: SpeakerRole;
    mascot?: string;
    sfx?: string;
    words: WordTiming[];
}

export const FPS = 30;
export const VIDEO_FPS = 30;
export const MAIN_DURATION_FRAMES = 2652;

export const SCENES: SceneTiming[] = [
    {
        "id": "scene-01",
        "title": "Hook: Jam 10 Malam Banting Setir",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 8.9,
        "durationInFrames": 275,
        "speaker": "ogi",
        "sfx": "whoosh",
        "words": [
            {
                "word": "Waktu",
                "startFrame": 2,
                "endFrame": 12,
                "speaker": "ogi"
            },
            {
                "word": "belum",
                "startFrame": 12,
                "endFrame": 21,
                "speaker": "ogi"
            },
            {
                "word": "menikah,",
                "startFrame": 21,
                "endFrame": 38,
                "speaker": "ogi"
            },
            {
                "word": "jam",
                "startFrame": 38,
                "endFrame": 44,
                "speaker": "ogi"
            },
            {
                "word": "sepuluh",
                "startFrame": 44,
                "endFrame": 57,
                "speaker": "ogi"
            },
            {
                "word": "malam",
                "startFrame": 57,
                "endFrame": 67,
                "speaker": "ogi"
            },
            {
                "word": "tuh",
                "startFrame": 67,
                "endFrame": 73,
                "speaker": "ogi"
            },
            {
                "word": "waktunya",
                "startFrame": 73,
                "endFrame": 89,
                "speaker": "ogi"
            },
            {
                "word": "kita",
                "startFrame": 89,
                "endFrame": 96,
                "speaker": "ogi"
            },
            {
                "word": "deep",
                "startFrame": 96,
                "endFrame": 104,
                "speaker": "ogi"
            },
            {
                "word": "talk",
                "startFrame": 104,
                "endFrame": 112,
                "speaker": "ogi"
            },
            {
                "word": "romantis,",
                "startFrame": 112,
                "endFrame": 130,
                "speaker": "ogi"
            },
            {
                "word": "nggak",
                "startFrame": 130,
                "endFrame": 140,
                "speaker": "ogi"
            },
            {
                "word": "sih,",
                "startFrame": 140,
                "endFrame": 149,
                "speaker": "ogi"
            },
            {
                "word": "Li?",
                "startFrame": 149,
                "endFrame": 158,
                "speaker": "ogi"
            },
            {
                "word": "Tapi",
                "startFrame": 158,
                "endFrame": 166,
                "speaker": "ogi"
            },
            {
                "word": "setelah",
                "startFrame": 166,
                "endFrame": 179,
                "speaker": "ogi"
            },
            {
                "word": "nikah,",
                "startFrame": 179,
                "endFrame": 192,
                "speaker": "ogi"
            },
            {
                "word": "topiknya",
                "startFrame": 192,
                "endFrame": 207,
                "speaker": "ogi"
            },
            {
                "word": "malah",
                "startFrame": 207,
                "endFrame": 217,
                "speaker": "ogi"
            },
            {
                "word": "banting",
                "startFrame": 217,
                "endFrame": 231,
                "speaker": "ogi"
            },
            {
                "word": "setir",
                "startFrame": 231,
                "endFrame": 241,
                "speaker": "ogi"
            },
            {
                "word": "total,",
                "startFrame": 241,
                "endFrame": 253,
                "speaker": "ogi"
            },
            {
                "word": "ya.",
                "startFrame": 253,
                "endFrame": 262,
                "speaker": "ogi"
            }
        ]
    },
    {
        "id": "scene-02",
        "title": "Ekspektasi: Deep Talk Romantis",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 9.533,
        "durationInFrames": 294,
        "speaker": "lia",
        "sfx": "pop",
        "words": [
            {
                "word": "Iya,",
                "startFrame": 5,
                "endFrame": 15,
                "speaker": "lia"
            },
            {
                "word": "Gi.",
                "startFrame": 15,
                "endFrame": 27,
                "speaker": "lia"
            },
            {
                "word": "Ekspektasinya",
                "startFrame": 27,
                "endFrame": 58,
                "speaker": "lia"
            },
            {
                "word": "nih,",
                "startFrame": 58,
                "endFrame": 69,
                "speaker": "lia"
            },
            {
                "word": "kita",
                "startFrame": 69,
                "endFrame": 79,
                "speaker": "lia"
            },
            {
                "word": "bakal",
                "startFrame": 79,
                "endFrame": 91,
                "speaker": "lia"
            },
            {
                "word": "tatap-tatapan",
                "startFrame": 91,
                "endFrame": 123,
                "speaker": "lia"
            },
            {
                "word": "lembut",
                "startFrame": 123,
                "endFrame": 138,
                "speaker": "lia"
            },
            {
                "word": "di",
                "startFrame": 138,
                "endFrame": 142,
                "speaker": "lia"
            },
            {
                "word": "kasur,",
                "startFrame": 142,
                "endFrame": 158,
                "speaker": "lia"
            },
            {
                "word": "sambil",
                "startFrame": 158,
                "endFrame": 173,
                "speaker": "lia"
            },
            {
                "word": "ngomongin",
                "startFrame": 173,
                "endFrame": 195,
                "speaker": "lia"
            },
            {
                "word": "betapa",
                "startFrame": 195,
                "endFrame": 209,
                "speaker": "lia"
            },
            {
                "word": "bahagianya",
                "startFrame": 209,
                "endFrame": 234,
                "speaker": "lia"
            },
            {
                "word": "pernikahan",
                "startFrame": 234,
                "endFrame": 258,
                "speaker": "lia"
            },
            {
                "word": "kita.",
                "startFrame": 258,
                "endFrame": 275,
                "speaker": "lia"
            }
        ]
    },
    {
        "id": "scene-03",
        "title": "Plot Twist: Cuma di Drakor",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 3.2,
        "durationInFrames": 104,
        "speaker": "ogi",
        "sfx": "stamp",
        "words": [
            {
                "word": "Eits,",
                "startFrame": 11,
                "endFrame": 23,
                "speaker": "ogi"
            },
            {
                "word": "nggak",
                "startFrame": 23,
                "endFrame": 35,
                "speaker": "ogi"
            },
            {
                "word": "tahunya",
                "startFrame": 35,
                "endFrame": 50,
                "speaker": "ogi"
            },
            {
                "word": "itu",
                "startFrame": 50,
                "endFrame": 57,
                "speaker": "ogi"
            },
            {
                "word": "cuma",
                "startFrame": 57,
                "endFrame": 66,
                "speaker": "ogi"
            },
            {
                "word": "di",
                "startFrame": 66,
                "endFrame": 70,
                "speaker": "ogi"
            },
            {
                "word": "drakor.",
                "startFrame": 70,
                "endFrame": 90,
                "speaker": "ogi"
            }
        ]
    },
    {
        "id": "scene-04",
        "title": "Realita 1: Kompor & Gerbang",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 6.2,
        "durationInFrames": 194,
        "speaker": "lia",
        "sfx": "pop",
        "words": [
            {
                "word": "Ternyata",
                "startFrame": 7,
                "endFrame": 22,
                "speaker": "lia"
            },
            {
                "word": "yang",
                "startFrame": 22,
                "endFrame": 29,
                "speaker": "lia"
            },
            {
                "word": "diomongin",
                "startFrame": 29,
                "endFrame": 46,
                "speaker": "lia"
            },
            {
                "word": "malah,",
                "startFrame": 46,
                "endFrame": 58,
                "speaker": "lia"
            },
            {
                "word": "Yang,",
                "startFrame": 58,
                "endFrame": 68,
                "speaker": "lia"
            },
            {
                "word": "kompor",
                "startFrame": 68,
                "endFrame": 79,
                "speaker": "lia"
            },
            {
                "word": "udah",
                "startFrame": 79,
                "endFrame": 86,
                "speaker": "lia"
            },
            {
                "word": "dimatiin",
                "startFrame": 86,
                "endFrame": 101,
                "speaker": "lia"
            },
            {
                "word": "belum?",
                "startFrame": 101,
                "endFrame": 115,
                "speaker": "lia"
            },
            {
                "word": "Gerbang",
                "startFrame": 115,
                "endFrame": 128,
                "speaker": "lia"
            },
            {
                "word": "depan",
                "startFrame": 128,
                "endFrame": 137,
                "speaker": "lia"
            },
            {
                "word": "tadi",
                "startFrame": 137,
                "endFrame": 145,
                "speaker": "lia"
            },
            {
                "word": "udah",
                "startFrame": 145,
                "endFrame": 152,
                "speaker": "lia"
            },
            {
                "word": "dikunci,",
                "startFrame": 152,
                "endFrame": 167,
                "speaker": "lia"
            },
            {
                "word": "kan?",
                "startFrame": 167,
                "endFrame": 178,
                "speaker": "lia"
            }
        ]
    },
    {
        "id": "scene-05",
        "title": "Realita 2: Satpam & Rapat Makan",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 11.8,
        "durationInFrames": 362,
        "speaker": "ogi",
        "sfx": "ding",
        "words": [
            {
                "word": "Baru",
                "startFrame": 8,
                "endFrame": 16,
                "speaker": "ogi"
            },
            {
                "word": "aja",
                "startFrame": 16,
                "endFrame": 22,
                "speaker": "ogi"
            },
            {
                "word": "mau",
                "startFrame": 22,
                "endFrame": 28,
                "speaker": "ogi"
            },
            {
                "word": "merem,",
                "startFrame": 28,
                "endFrame": 41,
                "speaker": "ogi"
            },
            {
                "word": "langsung",
                "startFrame": 41,
                "endFrame": 57,
                "speaker": "ogi"
            },
            {
                "word": "jadi",
                "startFrame": 57,
                "endFrame": 66,
                "speaker": "ogi"
            },
            {
                "word": "satpam",
                "startFrame": 66,
                "endFrame": 78,
                "speaker": "ogi"
            },
            {
                "word": "rumah!",
                "startFrame": 78,
                "endFrame": 93,
                "speaker": "ogi"
            },
            {
                "word": "Atau",
                "startFrame": 93,
                "endFrame": 101,
                "speaker": "ogi"
            },
            {
                "word": "nggak,",
                "startFrame": 101,
                "endFrame": 114,
                "speaker": "ogi"
            },
            {
                "word": "kita",
                "startFrame": 114,
                "endFrame": 123,
                "speaker": "ogi"
            },
            {
                "word": "malah",
                "startFrame": 123,
                "endFrame": 133,
                "speaker": "ogi"
            },
            {
                "word": "rapat",
                "startFrame": 133,
                "endFrame": 143,
                "speaker": "ogi"
            },
            {
                "word": "darurat:",
                "startFrame": 143,
                "endFrame": 160,
                "speaker": "ogi"
            },
            {
                "word": "Besok",
                "startFrame": 160,
                "endFrame": 170,
                "speaker": "ogi"
            },
            {
                "word": "kita",
                "startFrame": 170,
                "endFrame": 178,
                "speaker": "ogi"
            },
            {
                "word": "mau",
                "startFrame": 178,
                "endFrame": 185,
                "speaker": "ogi"
            },
            {
                "word": "makan",
                "startFrame": 185,
                "endFrame": 195,
                "speaker": "ogi"
            },
            {
                "word": "apa?",
                "startFrame": 195,
                "endFrame": 206,
                "speaker": "ogi"
            },
            {
                "word": "Kamu",
                "startFrame": 206,
                "endFrame": 214,
                "speaker": "ogi"
            },
            {
                "word": "jawabnya",
                "startFrame": 214,
                "endFrame": 231,
                "speaker": "ogi"
            },
            {
                "word": "cuma",
                "startFrame": 231,
                "endFrame": 239,
                "speaker": "ogi"
            },
            {
                "word": "Terserah",
                "startFrame": 239,
                "endFrame": 255,
                "speaker": "ogi"
            },
            {
                "word": "sampai",
                "startFrame": 255,
                "endFrame": 267,
                "speaker": "ogi"
            },
            {
                "word": "tiga",
                "startFrame": 267,
                "endFrame": 275,
                "speaker": "ogi"
            },
            {
                "word": "kali",
                "startFrame": 275,
                "endFrame": 284,
                "speaker": "ogi"
            },
            {
                "word": "berturut-turut,",
                "startFrame": 284,
                "endFrame": 315,
                "speaker": "ogi"
            },
            {
                "word": "lho,",
                "startFrame": 315,
                "endFrame": 324,
                "speaker": "ogi"
            },
            {
                "word": "aku",
                "startFrame": 324,
                "endFrame": 330,
                "speaker": "ogi"
            },
            {
                "word": "nanya!",
                "startFrame": 330,
                "endFrame": 346,
                "speaker": "ogi"
            }
        ]
    },
    {
        "id": "scene-06",
        "title": "Semua Usulan Ditolak",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 11.267,
        "durationInFrames": 346,
        "speaker": "lia",
        "sfx": "nope",
        "words": [
            {
                "word": "Iya,",
                "startFrame": 7,
                "endFrame": 20,
                "speaker": "lia"
            },
            {
                "word": "ya.",
                "startFrame": 20,
                "endFrame": 32,
                "speaker": "lia"
            },
            {
                "word": "Tapi",
                "startFrame": 32,
                "endFrame": 44,
                "speaker": "lia"
            },
            {
                "word": "pas",
                "startFrame": 44,
                "endFrame": 52,
                "speaker": "lia"
            },
            {
                "word": "kamu",
                "startFrame": 52,
                "endFrame": 63,
                "speaker": "lia"
            },
            {
                "word": "usul",
                "startFrame": 63,
                "endFrame": 74,
                "speaker": "lia"
            },
            {
                "word": "soto,",
                "startFrame": 74,
                "endFrame": 89,
                "speaker": "lia"
            },
            {
                "word": "aku",
                "startFrame": 89,
                "endFrame": 98,
                "speaker": "lia"
            },
            {
                "word": "cuma",
                "startFrame": 98,
                "endFrame": 109,
                "speaker": "lia"
            },
            {
                "word": "jawab,",
                "startFrame": 109,
                "endFrame": 127,
                "speaker": "lia"
            },
            {
                "word": "Ah,",
                "startFrame": 127,
                "endFrame": 136,
                "speaker": "lia"
            },
            {
                "word": "bosen.",
                "startFrame": 136,
                "endFrame": 157,
                "speaker": "lia"
            },
            {
                "word": "Usul",
                "startFrame": 157,
                "endFrame": 168,
                "speaker": "lia"
            },
            {
                "word": "ayam",
                "startFrame": 168,
                "endFrame": 180,
                "speaker": "lia"
            },
            {
                "word": "geprek,",
                "startFrame": 180,
                "endFrame": 200,
                "speaker": "lia"
            },
            {
                "word": "Lagi",
                "startFrame": 200,
                "endFrame": 211,
                "speaker": "lia"
            },
            {
                "word": "nggak",
                "startFrame": 211,
                "endFrame": 225,
                "speaker": "lia"
            },
            {
                "word": "pengin",
                "startFrame": 225,
                "endFrame": 242,
                "speaker": "lia"
            },
            {
                "word": "pedes.",
                "startFrame": 242,
                "endFrame": 263,
                "speaker": "lia"
            },
            {
                "word": "Usul",
                "startFrame": 263,
                "endFrame": 274,
                "speaker": "lia"
            },
            {
                "word": "bakso,",
                "startFrame": 274,
                "endFrame": 292,
                "speaker": "lia"
            },
            {
                "word": "Kemarin",
                "startFrame": 292,
                "endFrame": 312,
                "speaker": "lia"
            },
            {
                "word": "udah.",
                "startFrame": 312,
                "endFrame": 330,
                "speaker": "lia"
            }
        ]
    },
    {
        "id": "scene-07",
        "title": "Realita 3: Interogasi Paket Online",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 9.8,
        "durationInFrames": 302,
        "speaker": "ogi",
        "sfx": "pop",
        "words": [
            {
                "word": "Kadang-kadang",
                "startFrame": 8,
                "endFrame": 33,
                "speaker": "ogi"
            },
            {
                "word": "kita",
                "startFrame": 33,
                "endFrame": 40,
                "speaker": "ogi"
            },
            {
                "word": "juga",
                "startFrame": 40,
                "endFrame": 48,
                "speaker": "ogi"
            },
            {
                "word": "malah",
                "startFrame": 48,
                "endFrame": 57,
                "speaker": "ogi"
            },
            {
                "word": "saling",
                "startFrame": 57,
                "endFrame": 69,
                "speaker": "ogi"
            },
            {
                "word": "interogasi",
                "startFrame": 69,
                "endFrame": 87,
                "speaker": "ogi"
            },
            {
                "word": "halus,",
                "startFrame": 87,
                "endFrame": 99,
                "speaker": "ogi"
            },
            {
                "word": "kayak:",
                "startFrame": 99,
                "endFrame": 111,
                "speaker": "ogi"
            },
            {
                "word": "Yang,",
                "startFrame": 111,
                "endFrame": 121,
                "speaker": "ogi"
            },
            {
                "word": "paket",
                "startFrame": 121,
                "endFrame": 131,
                "speaker": "ogi"
            },
            {
                "word": "belanja",
                "startFrame": 131,
                "endFrame": 144,
                "speaker": "ogi"
            },
            {
                "word": "online",
                "startFrame": 144,
                "endFrame": 155,
                "speaker": "ogi"
            },
            {
                "word": "yang",
                "startFrame": 155,
                "endFrame": 163,
                "speaker": "ogi"
            },
            {
                "word": "tadi",
                "startFrame": 163,
                "endFrame": 170,
                "speaker": "ogi"
            },
            {
                "word": "datang",
                "startFrame": 170,
                "endFrame": 182,
                "speaker": "ogi"
            },
            {
                "word": "pas",
                "startFrame": 182,
                "endFrame": 187,
                "speaker": "ogi"
            },
            {
                "word": "aku",
                "startFrame": 187,
                "endFrame": 193,
                "speaker": "ogi"
            },
            {
                "word": "libur...",
                "startFrame": 193,
                "endFrame": 207,
                "speaker": "ogi"
            },
            {
                "word": "isinya",
                "startFrame": 207,
                "endFrame": 218,
                "speaker": "ogi"
            },
            {
                "word": "apa",
                "startFrame": 218,
                "endFrame": 224,
                "speaker": "ogi"
            },
            {
                "word": "sih?",
                "startFrame": 224,
                "endFrame": 235,
                "speaker": "ogi"
            },
            {
                "word": "Kok",
                "startFrame": 235,
                "endFrame": 240,
                "speaker": "ogi"
            },
            {
                "word": "kardusnya",
                "startFrame": 240,
                "endFrame": 257,
                "speaker": "ogi"
            },
            {
                "word": "gede",
                "startFrame": 257,
                "endFrame": 265,
                "speaker": "ogi"
            },
            {
                "word": "banget?",
                "startFrame": 265,
                "endFrame": 281,
                "speaker": "ogi"
            }
        ]
    },
    {
        "id": "scene-08",
        "title": "Alibi Bonus Flash Sale",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 7.667,
        "durationInFrames": 238,
        "speaker": "lia",
        "sfx": "coin",
        "words": [
            {
                "word": "Terus",
                "startFrame": 13,
                "endFrame": 24,
                "speaker": "lia"
            },
            {
                "word": "aku",
                "startFrame": 24,
                "endFrame": 31,
                "speaker": "lia"
            },
            {
                "word": "cuma",
                "startFrame": 31,
                "endFrame": 40,
                "speaker": "lia"
            },
            {
                "word": "bisa",
                "startFrame": 40,
                "endFrame": 49,
                "speaker": "lia"
            },
            {
                "word": "jawab,",
                "startFrame": 49,
                "endFrame": 64,
                "speaker": "lia"
            },
            {
                "word": "Eh,",
                "startFrame": 64,
                "endFrame": 72,
                "speaker": "lia"
            },
            {
                "word": "itu",
                "startFrame": 72,
                "endFrame": 78,
                "speaker": "lia"
            },
            {
                "word": "mah",
                "startFrame": 78,
                "endFrame": 85,
                "speaker": "lia"
            },
            {
                "word": "kebutuhan",
                "startFrame": 85,
                "endFrame": 105,
                "speaker": "lia"
            },
            {
                "word": "rumah",
                "startFrame": 105,
                "endFrame": 117,
                "speaker": "lia"
            },
            {
                "word": "tangga",
                "startFrame": 117,
                "endFrame": 130,
                "speaker": "lia"
            },
            {
                "word": "kok,",
                "startFrame": 130,
                "endFrame": 140,
                "speaker": "lia"
            },
            {
                "word": "Gi.",
                "startFrame": 140,
                "endFrame": 151,
                "speaker": "lia"
            },
            {
                "word": "Plus",
                "startFrame": 151,
                "endFrame": 160,
                "speaker": "lia"
            },
            {
                "word": "bonus",
                "startFrame": 160,
                "endFrame": 171,
                "speaker": "lia"
            },
            {
                "word": "checkout",
                "startFrame": 171,
                "endFrame": 189,
                "speaker": "lia"
            },
            {
                "word": "pas",
                "startFrame": 189,
                "endFrame": 196,
                "speaker": "lia"
            },
            {
                "word": "flash",
                "startFrame": 196,
                "endFrame": 207,
                "speaker": "lia"
            },
            {
                "word": "sale!",
                "startFrame": 207,
                "endFrame": 222,
                "speaker": "lia"
            }
        ]
    },
    {
        "id": "scene-09",
        "title": "Punchline Hangat",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 8.333,
        "durationInFrames": 258,
        "speaker": "lia",
        "sfx": "chime_cta",
        "words": [
            {
                "word": "Tapi",
                "startFrame": 9,
                "endFrame": 17,
                "speaker": "lia"
            },
            {
                "word": "jujur",
                "startFrame": 17,
                "endFrame": 26,
                "speaker": "lia"
            },
            {
                "word": "ya,",
                "startFrame": 26,
                "endFrame": 32,
                "speaker": "lia"
            },
            {
                "word": "Gi,",
                "startFrame": 32,
                "endFrame": 39,
                "speaker": "lia"
            },
            {
                "word": "di",
                "startFrame": 39,
                "endFrame": 42,
                "speaker": "lia"
            },
            {
                "word": "balik",
                "startFrame": 42,
                "endFrame": 52,
                "speaker": "lia"
            },
            {
                "word": "obrolan",
                "startFrame": 52,
                "endFrame": 65,
                "speaker": "lia"
            },
            {
                "word": "receh",
                "startFrame": 65,
                "endFrame": 74,
                "speaker": "lia"
            },
            {
                "word": "menjelang",
                "startFrame": 74,
                "endFrame": 91,
                "speaker": "lia"
            },
            {
                "word": "tidur",
                "startFrame": 91,
                "endFrame": 100,
                "speaker": "lia"
            },
            {
                "word": "kayak",
                "startFrame": 100,
                "endFrame": 109,
                "speaker": "lia"
            },
            {
                "word": "itu,",
                "startFrame": 109,
                "endFrame": 117,
                "speaker": "lia"
            },
            {
                "word": "justru",
                "startFrame": 117,
                "endFrame": 129,
                "speaker": "lia"
            },
            {
                "word": "jadi",
                "startFrame": 129,
                "endFrame": 136,
                "speaker": "lia"
            },
            {
                "word": "bukti",
                "startFrame": 136,
                "endFrame": 145,
                "speaker": "lia"
            },
            {
                "word": "kalau",
                "startFrame": 145,
                "endFrame": 155,
                "speaker": "lia"
            },
            {
                "word": "rumah",
                "startFrame": 155,
                "endFrame": 164,
                "speaker": "lia"
            },
            {
                "word": "tangga",
                "startFrame": 164,
                "endFrame": 175,
                "speaker": "lia"
            },
            {
                "word": "kita",
                "startFrame": 175,
                "endFrame": 183,
                "speaker": "lia"
            },
            {
                "word": "lagi",
                "startFrame": 183,
                "endFrame": 190,
                "speaker": "lia"
            },
            {
                "word": "di",
                "startFrame": 190,
                "endFrame": 194,
                "speaker": "lia"
            },
            {
                "word": "titik",
                "startFrame": 194,
                "endFrame": 203,
                "speaker": "lia"
            },
            {
                "word": "yang",
                "startFrame": 203,
                "endFrame": 211,
                "speaker": "lia"
            },
            {
                "word": "paling",
                "startFrame": 211,
                "endFrame": 222,
                "speaker": "lia"
            },
            {
                "word": "nyaman.",
                "startFrame": 222,
                "endFrame": 238,
                "speaker": "lia"
            }
        ]
    },
    {
        "id": "scene-10",
        "title": "Cukup Jadi Diri Sendiri",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 5.733,
        "durationInFrames": 180,
        "speaker": "ogi",
        "sfx": "ding",
        "words": [
            {
                "word": "Bener",
                "startFrame": 11,
                "endFrame": 20,
                "speaker": "ogi"
            },
            {
                "word": "banget,",
                "startFrame": 20,
                "endFrame": 32,
                "speaker": "ogi"
            },
            {
                "word": "Li.",
                "startFrame": 32,
                "endFrame": 40,
                "speaker": "ogi"
            },
            {
                "word": "Nggak",
                "startFrame": 40,
                "endFrame": 48,
                "speaker": "ogi"
            },
            {
                "word": "perlu",
                "startFrame": 48,
                "endFrame": 57,
                "speaker": "ogi"
            },
            {
                "word": "jaim-jaim",
                "startFrame": 57,
                "endFrame": 72,
                "speaker": "ogi"
            },
            {
                "word": "pokoknya.",
                "startFrame": 72,
                "endFrame": 90,
                "speaker": "ogi"
            },
            {
                "word": "Cukup",
                "startFrame": 90,
                "endFrame": 98,
                "speaker": "ogi"
            },
            {
                "word": "jadi",
                "startFrame": 98,
                "endFrame": 105,
                "speaker": "ogi"
            },
            {
                "word": "diri",
                "startFrame": 105,
                "endFrame": 111,
                "speaker": "ogi"
            },
            {
                "word": "sendiri",
                "startFrame": 111,
                "endFrame": 123,
                "speaker": "ogi"
            },
            {
                "word": "aja",
                "startFrame": 123,
                "endFrame": 128,
                "speaker": "ogi"
            },
            {
                "word": "sama",
                "startFrame": 128,
                "endFrame": 135,
                "speaker": "ogi"
            },
            {
                "word": "orang",
                "startFrame": 135,
                "endFrame": 143,
                "speaker": "ogi"
            },
            {
                "word": "yang",
                "startFrame": 143,
                "endFrame": 150,
                "speaker": "ogi"
            },
            {
                "word": "tepat.",
                "startFrame": 150,
                "endFrame": 163,
                "speaker": "ogi"
            }
        ]
    },
    {
        "id": "scene-11",
        "title": "CTA: Kirim ke Pasanganmu",
        "audioFile": "audio/obrolan_malam_full.wav",
        "audioDurationSec": 5.967,
        "durationInFrames": 179,
        "speaker": "ogi",
        "sfx": "chime_cta",
        "words": [
            {
                "word": "Kirim",
                "startFrame": 10,
                "endFrame": 17,
                "speaker": "ogi"
            },
            {
                "word": "video",
                "startFrame": 17,
                "endFrame": 25,
                "speaker": "ogi"
            },
            {
                "word": "ini",
                "startFrame": 25,
                "endFrame": 29,
                "speaker": "ogi"
            },
            {
                "word": "ke",
                "startFrame": 29,
                "endFrame": 32,
                "speaker": "ogi"
            },
            {
                "word": "pasanganmu",
                "startFrame": 32,
                "endFrame": 47,
                "speaker": "ogi"
            },
            {
                "word": "sekarang.",
                "startFrame": 47,
                "endFrame": 63,
                "speaker": "ogi"
            },
            {
                "word": "Obrolan",
                "startFrame": 63,
                "endFrame": 74,
                "speaker": "ogi"
            },
            {
                "word": "kayak",
                "startFrame": 74,
                "endFrame": 81,
                "speaker": "ogi"
            },
            {
                "word": "apa",
                "startFrame": 81,
                "endFrame": 86,
                "speaker": "ogi"
            },
            {
                "word": "nih",
                "startFrame": 86,
                "endFrame": 90,
                "speaker": "ogi"
            },
            {
                "word": "yang",
                "startFrame": 90,
                "endFrame": 96,
                "speaker": "ogi"
            },
            {
                "word": "paling",
                "startFrame": 96,
                "endFrame": 105,
                "speaker": "ogi"
            },
            {
                "word": "sering",
                "startFrame": 105,
                "endFrame": 114,
                "speaker": "ogi"
            },
            {
                "word": "kejadian",
                "startFrame": 114,
                "endFrame": 126,
                "speaker": "ogi"
            },
            {
                "word": "di",
                "startFrame": 126,
                "endFrame": 129,
                "speaker": "ogi"
            },
            {
                "word": "kasur",
                "startFrame": 129,
                "endFrame": 137,
                "speaker": "ogi"
            },
            {
                "word": "kalian?",
                "startFrame": 137,
                "endFrame": 150,
                "speaker": "ogi"
            },
            {
                "word": "Tulis",
                "startFrame": 150,
                "endFrame": 157,
                "speaker": "ogi"
            },
            {
                "word": "di",
                "startFrame": 157,
                "endFrame": 160,
                "speaker": "ogi"
            },
            {
                "word": "komentar!",
                "startFrame": 160,
                "endFrame": 176,
                "speaker": "ogi"
            }
        ]
    }
];

export function getTotalFrames(transitionFrames = 0): number {
    const raw = SCENES.reduce((acc, s) => acc + s.durationInFrames, 0);
    return raw - Math.max(0, SCENES.length - 1) * transitionFrames;
}
