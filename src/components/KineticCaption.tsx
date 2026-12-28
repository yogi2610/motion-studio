import React, { useMemo } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { WordTiming } from '../scenes/timing';
import { THEME } from '../theme';

interface WordChunk {
    words: WordTiming[];
    startFrame: number;
    endFrame: number;
}

export interface KineticCaptionProps {
    words: WordTiming[];
    /** Jumlah kata maksimal per tampilan (default 3 untuk ritme cepat TikTok) */
    maxWordsPerChunk?: number;
    /** Jarak dari sisi bawah layar (default mengikuti safeZone TikTok) */
    bottomOffset?: number;
    /** Gunakan mode teks terang jika latar adegan gelap */
    darkBackground?: boolean;
}

/** Mengelompokkan kata menjadi potongan pendek & anti-kedip antar kata */
function buildChunks(words: WordTiming[], maxWords: number): WordChunk[] {
    const chunks: WordChunk[] = [];
    let current: WordTiming[] = [];
    let charCount = 0;

    for (const w of words) {
        const cleanLen = w.word.length;
        const hitLimit =
            current.length >= maxWords ||
            (current.length > 0 && charCount + cleanLen > 20);

        if (hitLimit) {
            chunks.push({
                words: current,
                startFrame: current[0].startFrame,
                endFrame: current[current.length - 1].endFrame,
            });
            current = [];
            charCount = 0;
        }

        current.push(w);
        charCount += cleanLen + 1;

        // Pecah chunk juga jika kata berakhir tanda baca kuat
        if (/[.!?]$/.test(w.word)) {
            chunks.push({
                words: current,
                startFrame: current[0].startFrame,
                endFrame: current[current.length - 1].endFrame,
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
        });
    }

    // Sambungkan batas antar chunk agar subtitle tidak berkedip kosong di sela jeda singkat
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

    // Pop halus setiap kali berganti potongan kalimat
    const chunkPop = spring({
        fps,
        frame: Math.max(0, frame - activeChunk.startFrame),
        config: THEME.spring.snappy,
    });

    return (
        <div
            style={{
                position: 'absolute',
                left: THEME.safeZone.left,
                right: THEME.safeZone.right,
                bottom: bottomOffset,
                display: 'flex',
                justifyContent: 'center',
                pointerEvents: 'none',
                zIndex: 50,
            }}
        >
            <div
                style={{
                    display: 'inline-flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px 14px',
                    padding: '18px 28px',
                    borderRadius: THEME.stroke.radius,
                    backgroundColor: darkBackground
                        ? 'rgba(43, 38, 45, 0.92)'
                        : 'rgba(255, 253, 248, 0.94)',
                    border: `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                    boxShadow: `0 8px 0 ${THEME.colors.celShadowStrong}`,
                    transform: `scale(${0.88 + chunkPop * 0.12})`,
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

                    const scale = isCurrent ? 1 + wordPop * 0.12 : 1;
                    const textColor = isCurrent
                        ? THEME.colors.ink
                        : darkBackground
                            ? isSpoken
                                ? 'rgba(255, 253, 248, 0.72)'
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
                                fontSize: 52,
                                fontWeight: 700,
                                lineHeight: 1.15,
                                padding: isCurrent ? '4px 16px' : '4px 4px',
                                borderRadius: 16,
                                backgroundColor: isCurrent
                                    ? THEME.colors.accentMustard
                                    : 'transparent',
                                color: textColor,
                                transform: `scale(${scale})`,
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