import React, { useMemo } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SpeakerRole, WordTiming } from '../scenes/timing';
import { THEME } from '../theme';
import { getCharacterProfile } from './MascotRig';

interface WordChunk {
    words: WordTiming[];
    startFrame: number;
    endFrame: number;
    speaker?: SpeakerRole;
}

export interface KineticCaptionProps {
    words: WordTiming[];
    /** Jumlah kata maksimal per tampilan (default 3 untuk ritme cepat TikTok) */
    maxWordsPerChunk?: number;
    /** Jarak dari sisi bawah layar (default mengikuti safeZone TikTok) */
    bottomOffset?: number;
    /** Gunakan mode teks terang jika latar adegan gelap */
    darkBackground?: boolean;
    /** Gaya subtitle: 'reels' (ringan dengan outline halus) atau 'box' (kartu berbingkai) */
    variant?: 'reels' | 'box';
    /** Tampilkan pill pembicara di atas subtitle saat dialog 2 karakter */
    showSpeakerBadge?: boolean;
    /** Pembicara fallback jika word tidak membawa tag speaker */
    speaker?: SpeakerRole;
    /** Kustomisasi label & warna pill pembicara */
    speakerLabels?: Record<string, { label: string; color: string }>;
}

const ALERT_WORDS = new Set([
    'drama',
    'canggung',
    'curiga',
    'utang',
    'cicilan',
    'paylater',
    'kaget',
    'habis',
    'tagihan',
    'konflik',
    'kabur',
    'tekanan',
    'tunda',
    'masalah',
    'katering',
    'nggak',
    'siluman',
    'bengkak',
    '90',
    'jebol',
    'bocor',
    'tercecer',
    'tenggelam',
    'dadakan',
    'panik',
    'kepotong',
    'mahal',
    'retak',
    'salah',
    'keteteran',
    'terzalimi',
    'menelantarkan',
    'seret',
    'kesalahpahaman',
    'pusing',
    'canggung',
    'kelupaan',
    'dobel',
    'kelewat',
    'tercecer',
    'tenggelam',
    'ribet',
    'drama',
    'mitos',
    'red',
    'flag',
    'toksik',
    'mati',
    'rasa',
    'pleaser',
    'mengungkit',
    'diemdieman',
    'purapura',
    'tersinggung',
    'terburuburu',
    'perih',
    'trauma',
    'luka',
    'akting',
    'akrobatik',
    'gengsi',
    'lelah',
    'stres',
    'bangkrut',
    'kodekodean',
    'salahsalahan',
    'capek',
    'unekunek',
    'menumpuk',
    'ledakan',
    'plot',
    'twistnya',
    'kuno',
    'mesir',
    'romawi',
    'belum',
    'pernah',
    'drakor',
    'kompor',
    'gerbang',
    'satpam',
    'terserah',
    'bosen',
    'pedes',
    'interogasi',
    'kardusnya',
    'jaimjaim',
]);

const POSITIVE_WORDS = new Set([
    'simpan',
    'save',
    'kirim',
    'mandiri',
    'disepakati',
    'pasanganmu',
    'akhir',
    'pekan',
    'solusi',
    'aman',
    'sehat',
    'cadangan',
    'tracking',
    'rapi',
    'sisanya',
    'patokan',
    'prioritas',
    'wajib',
    'fiqih',
    'berbakti',
    'transparansi',
    'musyawarah',
    'frekuensi',
    'menikahbersama',
    'dashboard',
    'romantis',
    'tenang',
    'beres',
    'bio',
    'metode',
    'ring',
    'personal',
    'rsvp',
    'akurat',
    'sopan',
    'cepat',
    'digital',
    'satuin',
    'daftar',
    'tamu',
    'sehat',
    'fakta',
    'tuntas',
    'komentar',
    'jalan',
    'tengah',
    'ngobrol',
    'pemanasan',
    'foreplay',
    'komunikasi',
    'jujur',
    'pelan',
    'pelumas',
    'nyaman',
    'air',
    'belajar',
    'halalmu',
    'malam',
    'bisnis',
    'evaluasi',
    'weekly',
    'checkin',
    'kopi',
    'weekend',
    'apresiasi',
    'disayang',
    'logistik',
    'uang',
    'ringan',
    'tag',
    'cincin',
    'nikah',
    'jari',
    'manis',
    'vena',
    'amoris',
    'pembuluh',
    'cinta',
    'jantung',
    'anatomi',
    'modern',
    'medis',
    'romantisnya',
    'indonesia',
    'kanan',
    'kiri',
    'kebaikan',
    'budaya',
    'cerita',
    'deep',
    'talk',
    'ekspektasinya',
    'kasur',
    'dikunci',
    'darurat',
    'soto',
    'geprek',
    'bakso',
    'paket',
    'online',
    'flash',
    'sale',
    'receh',
    'diri',
    'sendiri',
    'tepat',
    'berani',
]);

function getHighlightTheme(rawWord: string): { bg: string; color: string } {
    const clean = rawWord.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (ALERT_WORDS.has(clean)) {
        return { bg: THEME.colors.accentCoral, color: THEME.colors.textLight };
    }
    if (POSITIVE_WORDS.has(clean)) {
        return { bg: THEME.colors.accentTeal, color: THEME.colors.textLight };
    }
    return { bg: THEME.colors.accentMustard, color: THEME.colors.ink };
}

/** Mengelompokkan kata menjadi potongan pendek & anti-kedip antar kata */
function buildChunks(words: WordTiming[], maxWords: number): WordChunk[] {
    const chunks: WordChunk[] = [];
    let current: WordTiming[] = [];
    let charCount = 0;

    for (const w of words) {
        const cleanLen = w.word.length;
        const prevSpeaker = current.length > 0 ? current[current.length - 1].speaker : undefined;
        const speakerChanged = Boolean(
            current.length > 0 && w.speaker && prevSpeaker && w.speaker !== prevSpeaker
        );
        const hitLimit =
            speakerChanged ||
            current.length >= maxWords ||
            (current.length > 0 && charCount + cleanLen > 20);

        if (hitLimit) {
            chunks.push({
                words: current,
                startFrame: current[0].startFrame,
                endFrame: current[current.length - 1].endFrame,
                speaker: current[0].speaker,
            });
            current = [];
            charCount = 0;
        }

        current.push(w);
        charCount += cleanLen + 1;

        if (/[.!?]$/.test(w.word)) {
            chunks.push({
                words: current,
                startFrame: current[0].startFrame,
                endFrame: current[current.length - 1].endFrame,
                speaker: current[0].speaker,
            });
            current = [];
            charCount = 0;
        }
    }

    if (current.length > 0) {
        chunks.push({
            words: current,
            startFrame: current[0].startFrame,
            endFrame: current[current.length - 1].endFrame,
            speaker: current[0].speaker,
        });
    }

    for (let i = 0; i < chunks.length - 1; i++) {
        chunks[i].endFrame = Math.max(chunks[i].endFrame, chunks[i + 1].startFrame - 1);
    }
    if (chunks.length > 0) {
        chunks[chunks.length - 1].endFrame += 8;
    }

    return chunks;
}

export const KineticCaption: React.FC<KineticCaptionProps> = ({
    words,
    maxWordsPerChunk = 3,
    bottomOffset = THEME.safeZone.bottom,
    darkBackground = false,
    variant = 'reels',
    showSpeakerBadge = false,
    speaker,
    speakerLabels,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const chunks = useMemo(
        () => buildChunks(words, maxWordsPerChunk),
        [words, maxWordsPerChunk]
    );

    const activeChunk = chunks.find(
        (c) => frame >= c.startFrame && frame <= c.endFrame
    );

    if (!activeChunk) {
        return null;
    }

    const chunkPop = spring({
        fps,
        frame: Math.max(0, frame - activeChunk.startFrame),
        config: THEME.spring.snappy,
    });

    const isReels = variant === 'reels';
    const activeSpeaker = activeChunk.speaker ?? speaker;
    const shouldShowBadge =
        showSpeakerBadge && activeSpeaker && activeSpeaker !== 'narrator';
    const badgeInfo = shouldShowBadge
        ? speakerLabels?.[activeSpeaker] ?? {
            label: getCharacterProfile(activeSpeaker).label,
            color: getCharacterProfile(activeSpeaker).accentColor,
        }
        : null;

    return (
        <div
            style={{
                position: 'absolute',
                left: THEME.safeZone.left,
                right: THEME.safeZone.right,
                bottom: bottomOffset,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                pointerEvents: 'none',
                zIndex: 50,
            }}
        >
            {badgeInfo && (
                <div
                    style={{
                        padding: '4px 18px',
                        borderRadius: 999,
                        backgroundColor: badgeInfo.color,
                        border: `3px solid ${THEME.stroke.color}`,
                        boxShadow: `0 4px 0 ${THEME.colors.celShadow}`,
                        fontFamily: THEME.fonts.heading,
                        fontSize: 22,
                        fontWeight: 700,
                        color: THEME.colors.textLight,
                        transform: `scale(${0.88 + chunkPop * 0.12})`,
                    }}
                >
                    {badgeInfo.label}
                </div>
            )}
            <div
                style={{
                    display: 'inline-flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: isReels ? '8px 12px' : '10px 14px',
                    padding: isReels ? '12px 24px' : '18px 28px',
                    borderRadius: isReels ? 24 : THEME.stroke.radius,
                    backgroundColor: isReels
                        ? darkBackground
                            ? 'rgba(26, 22, 34, 0.72)'
                            : 'rgba(255, 253, 248, 0.82)'
                        : darkBackground
                            ? 'rgba(43, 38, 45, 0.92)'
                            : 'rgba(255, 253, 248, 0.94)',
                    border: isReels
                        ? `3px solid ${darkBackground ? 'rgba(255,253,248,0.22)' : 'rgba(62,43,34,0.28)'}`
                        : `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                    boxShadow: isReels
                        ? '0 10px 24px rgba(62, 43, 34, 0.14)'
                        : `0 8px 0 ${THEME.colors.celShadowStrong}`,
                    transform: `scale(${0.9 + chunkPop * 0.1})`,
                }}
            >
                {activeChunk.words.map((item, idx) => {
                    const isCurrent =
                        frame >= item.startFrame && frame <= item.endFrame + 2;
                    const isSpoken = frame > item.endFrame + 2;

                    const wordPop = isCurrent
                        ? spring({
                            fps,
                            frame: Math.max(0, frame - item.startFrame),
                            config: THEME.spring.bouncy,
                        })
                        : 0;

                    const scale = isCurrent ? 1 + wordPop * 0.14 : 1;
                    const hl = getHighlightTheme(item.word);
                    const textColor = isCurrent
                        ? hl.color
                        : darkBackground
                            ? isSpoken
                                ? 'rgba(255, 253, 248, 0.68)'
                                : THEME.colors.textLight
                            : isSpoken
                                ? THEME.colors.inkMuted
                                : THEME.colors.ink;

                    return (
                        <span
                            key={`${item.word}-${idx}`}
                            style={{
                                display: 'inline-block',
                                fontFamily: THEME.fonts.heading,
                                fontSize: isReels ? 50 : 52,
                                fontWeight: 700,
                                lineHeight: 1.12,
                                padding: isCurrent ? '4px 16px' : '4px 4px',
                                borderRadius: 16,
                                backgroundColor: isCurrent ? hl.bg : 'transparent',
                                color: textColor,
                                transform: `scale(${scale}) translateY(${isCurrent ? -2 * wordPop : 0}px)`,
                                boxShadow: isCurrent
                                    ? `0 4px 0 ${THEME.colors.celShadow}`
                                    : 'none',
                            }}
                        >
                            {item.word}
                        </span>
                    );
                })}
            </div>
        </div>
    );
};
