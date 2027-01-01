import React, { useMemo } from 'react';
import {
    AbsoluteFill,
    Audio,
    interpolate,
    staticFile,
    useVideoConfig,
} from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { zoomThrough } from './components/FXEngine';
import { CozyStageBg, PaperGrainOverlay } from './components/ReelsKit';
import { PromoConceptA, PromoConceptB, PromoConceptC } from './components/promo';
import { PROMO_DURATION_FRAMES } from './library/promoTiming';
import { PROMO_B_DURATION_FRAMES } from './library/promoBTiming';
import { PROMO_C_DURATION_FRAMES } from './library/promoCTiming';
// Ganti ke './scenes/VideoScenes' saat mulai produksi video baru via SKILL.md
import { SCENE_COMPONENTS, Scene01 } from './scenes/VideoScenes';
import { SCENES, SceneTiming } from './scenes/timing';
import { THEME, THEME_PRESETS } from './theme';

/** Durasi overlap transisi antaradegan (8 frame ≈ 0,26 detik pada 30 fps) */
export const TRANSITION_FRAMES = 8;

/** Jeda wajib 0,3 detik (9 frame @ 30 fps) antara CTA akhir & video promosi lanjutan */
export const PROMO_GAP_FRAMES = 9;

export type PromoConceptType = 'A' | 'B' | 'C' | 'none';

// === SAKLAR ASET STUDIO ===
const USE_MASCOT_PLACEHOLDER = false; // Ubah ke false setelah PNG ada di public/mascot/
const ENABLE_SFX = true;            // Ubah ke true setelah MP3 ada di public/sfx/
const ENABLE_BGM = false;           // Ubah ke true setelah file ada di public/bgm/main.mp3
/**
 * Pilih template promo MenikahBersama yang ditempel di akhir video:
 * - 'A'    : Anti-Drama Setelah Sepakat (27,1 detik)
 * - 'B'    : 2-in-1 Launch Showcase (29,1 detik)
 * - 'C'    : POV Pasangan Santai + Maskot Bebek (24,1 detik)
 * - 'none' : Tanpa promo outro
 */
export const PROMO_CONCEPT: PromoConceptType = 'A' as PromoConceptType;

export function getRawPromoFrames(): number {
    switch (PROMO_CONCEPT) {
        case 'A':
            return PROMO_DURATION_FRAMES;
        case 'B':
            return PROMO_B_DURATION_FRAMES;
        case 'C':
            return PROMO_C_DURATION_FRAMES;
        default:
            return 0;
    }
}

/** Total tambahan durasi untuk Root.tsx (sudah termasuk jeda wajib 0,3 detik sebelum promo) */
export function getPromoDurationFrames(): number {
    const raw = getRawPromoFrames();
    return raw > 0 ? PROMO_GAP_FRAMES + raw : 0;
}

// === PENGATURAN MIXING AUDIO (GAYA KURZGESAGT) ===
const BGM_FILE = 'bgm/main.mp3';
const BGM_BASE_VOLUME = 0.22;  // Volume musik saat jeda / intro / outro
const BGM_DUCK_VOLUME = 0.09;  // Volume musik saat narator berbicara
const BGM_RAMP_FRAMES = 8;     // Kehalusan naik-turun volume (~0,26 detik)
const BGM_FADE_IN_FRAMES = 18; // Fade-in di awal video
const BGM_FADE_OUT_FRAMES = 30;// Fade-out di akhir video
const SFX_VOLUME = 0.28;       // Volume efek suara (cukup terasa, tidak kaget)

const SLIDE_DIRECTIONS: Array<'from-right' | 'from-bottom' | 'from-left'> = [
    'from-right',
    'from-bottom',
    'from-left',
];

interface FrameWindow {
    start: number;
    end: number;
}

/**
 * Menggabungkan seluruh timestamp kata menjadi rentang bicara global
 * (sudah memperhitungkan overlap TransitionSeries dan menggabungkan jeda < 0,5 detik
 * agar volume musik tidak naik-turun terlalu cepat di sela kata).
 */
function buildSpeechWindows(
    scenes: SceneTiming[],
    transitionFrames: number,
    fps: number,
    mergeGapFrames = 15
): FrameWindow[] {
    const raw: FrameWindow[] = [];
    let cursor = 0;

    scenes.forEach((scene, index) => {
        const sceneStart = index === 0 ? cursor : cursor - transitionFrames;

        if (scene.words.length > 0) {
            for (const w of scene.words) {
                raw.push({
                    start: sceneStart + w.startFrame,
                    end: sceneStart + w.endFrame,
                });
            }
        } else {
            raw.push({
                start: sceneStart,
                end: sceneStart + Math.round(scene.audioDurationSec * fps),
            });
        }

        cursor = sceneStart + scene.durationInFrames;
    });

    if (raw.length === 0) return [];

    raw.sort((a, b) => a.start - b.start);
    const merged: FrameWindow[] = [{ ...raw[0] }];

    for (let i = 1; i < raw.length; i++) {
        const last = merged[merged.length - 1];
        if (raw[i].start <= last.end + mergeGapFrames) {
            last.end = Math.max(last.end, raw[i].end);
        } else {
            merged.push({ ...raw[i] });
        }
    }

    return merged;
}

/** Menghitung level ducking (0 = volume penuh, 1 = volume diturunkan) pada frame ke-f */
function getDuckFactor(
    frame: number,
    windows: FrameWindow[],
    rampFrames: number
): number {
    let maxDuck = 0;

    for (const w of windows) {
        if (frame < w.start - rampFrames || frame > w.end + rampFrames) {
            continue;
        }

        if (frame >= w.start && frame <= w.end) {
            return 1;
        }

        if (frame < w.start) {
            const rampIn = interpolate(frame, [w.start - rampFrames, w.start], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
            maxDuck = Math.max(maxDuck, rampIn);
        } else {
            const rampOut = interpolate(frame, [w.end, w.end + rampFrames], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
            maxDuck = Math.max(maxDuck, rampOut);
        }
    }

    return maxDuck;
}

export const MainVideo: React.FC = () => {
    const { durationInFrames, fps } = useVideoConfig();

    const speechWindows = useMemo(
        () => buildSpeechWindows(SCENES, TRANSITION_FRAMES, fps),
        [fps]
    );

    const getBgmVolume = (frame: number): number => {
        const duckFactor = getDuckFactor(frame, speechWindows, BGM_RAMP_FRAMES);
        const dynamicVol = interpolate(
            duckFactor,
            [0, 1],
            [BGM_BASE_VOLUME, BGM_DUCK_VOLUME]
        );

        const fadeIn = interpolate(frame, [0, BGM_FADE_IN_FRAMES], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        });

        const safeTotal = Math.max(2, durationInFrames);
        const fadeOutStart = Math.max(0, safeTotal - BGM_FADE_OUT_FRAMES);
        const fadeOut =
            fadeOutStart < safeTotal
                ? interpolate(frame, [fadeOutStart, safeTotal], [1, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                })
                : 1;

        return dynamicVol * fadeIn * fadeOut;
    };

    const sequenceItems: React.ReactNode[] = [];

    SCENES.forEach((scene, index) => {
        const SceneComponent = SCENE_COMPONENTS[scene.id] ?? Scene01;

        sequenceItems.push(
            <TransitionSeries.Sequence
                key={scene.id}
                durationInFrames={scene.durationInFrames}
            >
                <AbsoluteFill>
                    <SceneComponent
                        scene={scene}
                        usePlaceholder={USE_MASCOT_PLACEHOLDER}
                    />
                    {/* Efek suara opsional di awal adegan */}
                    {ENABLE_SFX && scene.sfx && (
                        <Audio src={staticFile(`sfx/${scene.sfx}.mp3`)} volume={SFX_VOLUME} />
                    )}
                </AbsoluteFill>
            </TransitionSeries.Sequence>
        );

        if (index < SCENES.length - 1) {
            const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES });
            if (index === 0) {
                sequenceItems.push(
                    <TransitionSeries.Transition
                        key={`transition-${scene.id}`}
                        presentation={zoomThrough({ direction: 'in', maxScale: 2.8 })}
                        timing={timing}
                    />
                );
            } else if (index % 2 === 1) {
                sequenceItems.push(
                    <TransitionSeries.Transition
                        key={`transition-${scene.id}`}
                        presentation={slide({ direction: 'from-right' })}
                        timing={timing}
                    />
                );
            } else {
                sequenceItems.push(
                    <TransitionSeries.Transition
                        key={`transition-${scene.id}`}
                        presentation={zoomThrough({ direction: 'out', maxScale: 2.4 })}
                        timing={timing}
                    />
                );
            }
        }
    });

    const selectedPromo: PromoConceptType = PROMO_CONCEPT;
    const rawPromoDuration = getRawPromoFrames();
    if (selectedPromo !== 'none' && rawPromoDuration > 0) {
        // Jeda tepat 0,3 detik (9 frame) antara berakhirnya CTA utama dan mulainya Promo:
        // gapSeq = PROMO_GAP_FRAMES + 2 * TRANSITION_FRAMES agar setelah 2 overlap transisi (8 + 8),
        // PromoConcept mulai tepat 9 frame (0,30s) setelah akhir video utama & selesai tanpa terpotong!
        const gapSequenceDuration = PROMO_GAP_FRAMES + TRANSITION_FRAMES * 2;
        sequenceItems.push(
            <TransitionSeries.Transition
                key="transition-cta-to-gap"
                presentation={fade()}
                timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
            />
        );
        sequenceItems.push(
            <TransitionSeries.Sequence
                key="scene-promo-gap-300ms"
                durationInFrames={gapSequenceDuration}
            >
                <AbsoluteFill
                    style={{
                        backgroundColor: THEME_PRESETS.cozyWarm.bgPrimary,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 20,
                    }}
                >
                    <CozyStageBg />
                    <div
                        style={{
                            display: 'flex',
                            gap: 16,
                            zIndex: 10,
                        }}
                    >
                        <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: THEME.colors.accentTeal, border: `4px solid ${THEME.stroke.color}` }} />
                        <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: THEME.colors.accentCoral, border: `4px solid ${THEME.stroke.color}` }} />
                        <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: THEME.colors.accentMustard, border: `4px solid ${THEME.stroke.color}` }} />
                    </div>
                    <PaperGrainOverlay />
                </AbsoluteFill>
            </TransitionSeries.Sequence>
        );
        sequenceItems.push(
            <TransitionSeries.Transition
                key="transition-gap-to-promo"
                presentation={fade()}
                timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
            />
        );
        sequenceItems.push(
            <TransitionSeries.Sequence
                key={`scene-promo-${selectedPromo}`}
                durationInFrames={rawPromoDuration}
            >
                {selectedPromo === 'A' ? (
                    <PromoConceptA durationInFrames={rawPromoDuration} />
                ) : selectedPromo === 'B' ? (
                    <PromoConceptB durationInFrames={rawPromoDuration} />
                ) : (
                    <PromoConceptC durationInFrames={rawPromoDuration} />
                )}
            </TransitionSeries.Sequence>
        );
    }

    return (
        <AbsoluteFill>
            {/* Voiceover utama utuh tanpa dipotong/dipercepat */}
            <Audio src={staticFile('audio/evaluasi_mingguan_full.wav')} volume={1} />
            {/* Musik latar global dengan auto-ducking, fade-in/out, dan loop */}
            {ENABLE_BGM && (
                <Audio src={staticFile(BGM_FILE)} loop volume={getBgmVolume} />
            )}
            <TransitionSeries>{sequenceItems}</TransitionSeries>
        </AbsoluteFill>
    );
};