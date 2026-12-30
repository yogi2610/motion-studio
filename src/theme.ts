import { loadFont as loadHeadingFont } from '@remotion/google-fonts/Fredoka';
import { loadFont as loadBodyFont } from '@remotion/google-fonts/PlusJakartaSans';

const { fontFamily: headingFont } = loadHeadingFont();
const { fontFamily: bodyFont } = loadBodyFont();

export const THEME = {
    // Palet pastel earthy yang bersih & nyaman di mata (anti-neon generik)
    colors: {
        bgCream: '#F6F1E7',       // Latar utama terang hangat
        bgSage: '#DCE5D8',        // Latar edukasi / sains ringan
        bgSky: '#D8E6EE',         // Latar atmosfer / narasi santai
        bgDusk: '#2B262D',        // Latar kontras untuk hook / fakta mengejutkan
        surface: '#FFFDF8',       // Kartu info / panel penjelasan

        // Garis luar & teks utama (cokelat tua hangat, lebih ramah dari hitam #000)
        ink: '#3E2B22',
        inkMuted: '#6E5A4F',
        textLight: '#FFFDF8',

        // Aksen visual untuk sorotan kata kunci, grafik, dan penekanan parodi
        accentCoral: '#E07A5F',   // Aksen utama / peringatan / punchline
        accentMustard: '#E9B949', // Highlight kata kunci subtitle & fakta penting
        accentTeal: '#5B9A8B',    // Positif / solusi / sains
        accentBlue: '#6C91BF',    // Data / pendukung

        // Bayangan cel-shading halus (tanpa blur berlebihan)
        celShadow: 'rgba(62, 43, 34, 0.16)',
        celShadowStrong: 'rgba(62, 43, 34, 0.28)',
    },

    // Aturan garis & bentuk agar semua SVG buatan AI seragam dengan maskotmu
    stroke: {
        width: 6,
        thin: 4,
        thick: 8,
        radius: 28,
        color: '#3E2B22',
    },

    fonts: {
        heading: headingFont,
        body: bodyFont,
    },

    // Preset fisika spring ala motion profesional (kenyal tapi cepat stabil)
    spring: {
        snappy: { damping: 14, stiffness: 180, mass: 0.8 },
        bouncy: { damping: 11, stiffness: 150, mass: 0.9 },
        smooth: { damping: 20, stiffness: 110, mass: 1.0 },
    },

    // Safe zone khusus TikTok / Reels / Shorts (1080x1920)
    safeZone: {
        top: 190,
        bottom: 330,
        left: 64,
        right: 140, // Ruang aman agar tidak tertutup tombol Like/Comment/Share
    },
} as const;

/**
 * 3 Preset Palet Tema Channel agar suasana visual cepat disesuaikan per topik.
 */
export const THEME_PRESETS = {
    /** Hangat & akrab: hubungan, self-improvement, keuangan, tips harian */
    cozyWarm: {
        bgPrimary: '#FAF4E6',
        bgSecondary: '#F9ECE2',
        bgAlt: '#F4EDE0',
        ink: '#4A3228',
        accent: '#E07A5F',
        highlight: '#F4B942',
        positive: '#5B9A8B',
        darkCaption: false,
    },
    /** Segar & organik: biologi, alam, kesehatan, lingkungan */
    freshNature: {
        bgPrimary: '#E9F2E1',
        bgSecondary: '#E6F1F5',
        bgAlt: '#FAF4E6',
        ink: '#3E2B22',
        accent: '#74A55B',
        highlight: '#F4B942',
        positive: '#5B9BD5',
        darkCaption: false,
    },
    /** Kosmik & misterius: astronomi, fisika, sejarah gelap, teknologi */
    cosmicDark: {
        bgPrimary: '#121028',
        bgSecondary: '#1B1642',
        bgAlt: '#231A4F',
        ink: '#FFFDF8',
        accent: '#F97316',
        highlight: '#FBBF24',
        positive: '#2DD4BF',
        darkCaption: true,
    },
} as const;

export type ThemePresetName = keyof typeof THEME_PRESETS;
