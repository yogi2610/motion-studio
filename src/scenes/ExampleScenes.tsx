import React from 'react';
import {
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { MascotRig } from '../components/MascotRig';
import { ParallaxLayer, SceneCamera } from '../components/SceneCamera';
import { THEME } from '../theme';
import { SceneTiming } from './timing';

export interface SceneComponentProps {
    scene: SceneTiming;
    usePlaceholder: boolean;
}

/**
 * ADEGAN 1 — HOOK (Latar gelap kontras, jam 13:00 bergetar + baterai sekarat)
 */
export const Scene01Hook: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const cardPop = spring({ fps, frame, config: THEME.spring.bouncy });
    const batteryPop = spring({
        fps,
        frame: Math.max(0, frame - 12),
        config: THEME.spring.snappy,
    });

    // Persentase baterai turun drastis dari 95% ke 12%
    const batteryPct = Math.round(
        interpolate(frame, [10, 55], [95, 12], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        })
    );
    const batteryBarWidth = interpolate(batteryPct, [0, 100], [0, 196]);
    const batteryColor =
        batteryPct > 35 ? THEME.colors.accentTeal : THEME.colors.accentCoral;

    // Jarum menit berputar cepat lalu berhenti di jam 13:00
    const minuteAngle = interpolate(frame, [0, 28], [-160, 0], {
        extrapolateRight: 'clamp',
    });
    const floatZ = Math.sin(frame / 10) * 14;

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgDusk}
            fromZoom={1}
            toZoom={1.08}
            fromY={10}
            toY={-12}
            durationFrames={scene.durationInFrames}
        >
            {/* Lapisan Belakang (Parallax lambat) */}
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="200" cy="360" r="190" fill="rgba(233, 185, 73, 0.08)" />
                    <circle cx="880" cy="760" r="240" fill="rgba(224, 122, 95, 0.1)" />
                    <text
                        x="780"
                        y={370 + floatZ}
                        fill={THEME.colors.accentMustard}
                        fontFamily={THEME.fonts.heading}
                        fontSize="74"
                        fontWeight="700"
                        opacity="0.7"
                    >
                        Zzz
                    </text>
                    <text
                        x="160"
                        y={680 - floatZ}
                        fill={THEME.colors.accentCoral}
                        fontFamily={THEME.fonts.heading}
                        fontSize="54"
                        fontWeight="700"
                        opacity="0.6"
                    >
                        Zzz
                    </text>
                </svg>
            </ParallaxLayer>

            {/* Lapisan Tengah (Jam 13:00 + Baterai Anjlok) */}
            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 230,
                        left: 0,
                        right: 40,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 36,
                    }}
                >
                    {/* Jam Dinding Kartun */}
                    <div style={{ transform: `scale(${cardPop})` }}>
                        <svg width="360" height="360" viewBox="0 0 360 360">
                            <circle
                                cx="188"
                                cy="192"
                                r="142"
                                fill="rgba(0, 0, 0, 0.25)"
                            />
                            <circle
                                cx="180"
                                cy="180"
                                r="142"
                                fill={THEME.colors.surface}
                                stroke={THEME.stroke.color}
                                strokeWidth="10"
                            />
                            {/* Cel-shading lengkung dalam */}
                            <path
                                d="M 272 78 A 136 136 0 0 1 112 298 A 126 126 0 0 0 272 78 Z"
                                fill={THEME.colors.celShadow}
                            />
                            {/* Angka penanda 12, 3, 6, 9 */}
                            <rect x="174" y="58" width="12" height="24" rx="6" fill={THEME.colors.ink} />
                            <rect x="278" y="174" width="24" height="12" rx="6" fill={THEME.colors.ink} />
                            <rect x="174" y="278" width="12" height="24" rx="6" fill={THEME.colors.ink} />
                            <rect x="58" y="174" width="24" height="12" rx="6" fill={THEME.colors.ink} />
                            {/* Jarum Jam (arah pukul 1) */}
                            <line
                                x1="180"
                                y1="180"
                                x2="220"
                                y2="112"
                                stroke={THEME.colors.ink}
                                strokeWidth="12"
                                strokeLinecap="round"
                            />
                            {/* Jarum Menit (berputar ke 12) */}
                            <g transform={`rotate(${minuteAngle} 180 180)`}>
                                <line
                                    x1="180"
                                    y1="180"
                                    x2="180"
                                    y2="86"
                                    stroke={THEME.colors.accentCoral}
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                />
                            </g>
                            <circle cx="180" cy="180" r="13" fill={THEME.colors.ink} />
                            {/* Badge 13:00 */}
                            <rect
                                x="110"
                                y="264"
                                width="140"
                                height="48"
                                rx="16"
                                fill={THEME.colors.accentMustard}
                                stroke={THEME.stroke.color}
                                strokeWidth="6"
                            />
                            <text
                                x="180"
                                y="298"
                                textAnchor="middle"
                                fill={THEME.colors.ink}
                                fontFamily={THEME.fonts.heading}
                                fontSize="30"
                                fontWeight="700"
                            >
                                13:00
                            </text>
                        </svg>
                    </div>

                    {/* Indikator Baterai Tubuh */}
                    <div
                        style={{
                            transform: `scale(${batteryPop})`,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 24,
                            backgroundColor: THEME.colors.surface,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: THEME.stroke.radius,
                            padding: '20px 32px',
                            boxShadow: `0 10px 0 rgba(0,0,0,0.3)`,
                        }}
                    >
                        <svg width="240" height="84" viewBox="0 0 240 84">
                            <rect
                                x="6"
                                y="10"
                                width="212"
                                height="64"
                                rx="16"
                                fill={THEME.colors.bgCream}
                                stroke={THEME.stroke.color}
                                strokeWidth="7"
                            />
                            <rect
                                x="220"
                                y="28"
                                width="14"
                                height="28"
                                rx="5"
                                fill={THEME.stroke.color}
                            />
                            <rect
                                x="14"
                                y="18"
                                width={batteryBarWidth}
                                height="48"
                                rx="10"
                                fill={batteryColor}
                            />
                        </svg>
                        <span
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 54,
                                fontWeight: 700,
                                color: batteryColor,
                                minWidth: 120,
                            }}
                        >
                            {batteryPct}%
                        </span>
                    </div>
                </div>
            </ParallaxLayer>

            {/* Lapisan Depan: Maskot & Subtitle */}
            <MascotRig
                expression={scene.mascot}
                words={scene.words}
                size={360}
                x={-20}
                y={210}
                usePlaceholder={usePlaceholder}
            />
            <KineticCaption words={scene.words} darkBackground />
        </SceneCamera>
    );
};

/**
 * ADEGAN 2 — MITOS (Diagram Otak vs Perut lalu dicap MITOS besar)
 */
export const Scene02Myth: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const diagramPop = spring({ fps, frame, config: THEME.spring.snappy });
    const stampStart = Math.floor(scene.durationInFrames * 0.45);
    const stampPop = spring({
        fps,
        frame: Math.max(0, frame - stampStart),
        config: THEME.spring.bouncy,
    });

    // Animasi titik aliran darah turun
    const flowDashOffset = -(frame * 4);

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgSky}
            fromX={20}
            toX={-20}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.35}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="880" cy="300" r="210" fill="rgba(255, 253, 248, 0.45)" />
                    <circle cx="150" cy="820" r="160" fill="rgba(255, 253, 248, 0.35)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 230,
                        left: 0,
                        right: 40,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${diagramPop})`,
                    }}
                >
                    <div
                        style={{
                            position: 'relative',
                            width: 760,
                            padding: '44px 40px',
                            borderRadius: 36,
                            backgroundColor: THEME.colors.surface,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            boxShadow: `0 14px 0 ${THEME.colors.celShadow}`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 18,
                        }}
                    >
                        {/* Kartu Otak */}
                        <div
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '22px 32px',
                                borderRadius: 24,
                                backgroundColor: THEME.colors.bgCream,
                                border: `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 44,
                                    fontWeight: 700,
                                    color: THEME.colors.ink,
                                }}
                            >
                                OTAK
                            </span>
                            <span
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 30,
                                    fontWeight: 700,
                                    color: THEME.colors.accentTeal,
                                }}
                            >
                                Aliran Stabil ✓
                            </span>
                        </div>

                        {/* Garis Panah Aliran Putus-putus */}
                        <svg width="160" height="120" viewBox="0 0 160 120">
                            <line
                                x1="80"
                                y1="10"
                                x2="80"
                                y2="98"
                                stroke={THEME.colors.accentCoral}
                                strokeWidth="12"
                                strokeDasharray="16 14"
                                strokeDashoffset={flowDashOffset}
                                strokeLinecap="round"
                            />
                            <path
                                d="M 58 84 L 80 108 L 102 84"
                                fill="none"
                                stroke={THEME.colors.accentCoral}
                                strokeWidth="10"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>

                        {/* Kartu Perut */}
                        <div
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '22px 32px',
                                borderRadius: 24,
                                backgroundColor: THEME.colors.bgCream,
                                border: `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 44,
                                    fontWeight: 700,
                                    color: THEME.colors.ink,
                                }}
                            >
                                PERUT
                            </span>
                            <span
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 30,
                                    fontWeight: 700,
                                    color: THEME.colors.inkMuted,
                                }}
                            >
                                Sedang Mencerna
                            </span>
                        </div>

                        {/* Stempel MITOS masuk di tengah adegan */}
                        {frame >= stampStart && (
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: `translate(-50%, -50%) scale(${interpolate(
                                        stampPop,
                                        [0, 1],
                                        [2.2, 1]
                                    )}) rotate(-12deg)`,
                                    opacity: stampPop,
                                    backgroundColor: THEME.colors.accentCoral,
                                    color: THEME.colors.textLight,
                                    border: `${THEME.stroke.thick}px solid ${THEME.stroke.color}`,
                                    borderRadius: 24,
                                    padding: '16px 48px',
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 64,
                                    fontWeight: 700,
                                    boxShadow: `0 12px 0 ${THEME.colors.celShadowStrong}`,
                                }}
                            >
                                MITOS!
                            </div>
                        )}
                    </div>
                </div>
            </ParallaxLayer>

            <MascotRig
                expression={scene.mascot}
                words={scene.words}
                size={360}
                x={-20}
                y={210}
                usePlaceholder={usePlaceholder}
            />
            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 3 — FAKTA (Grafik Lonjakan & Anjloknya Gula Darah Live-Draw)
 */
export const Scene03Fact: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const panelPop = spring({ fps, frame, config: THEME.spring.snappy });

    // Animasi garis grafik digambar bertahap (panjang kurva ~760)
    const curveLength = 760;
    const drawProgress = interpolate(frame, [10, 75], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const dashOffset = curveLength * (1 - drawProgress);

    const crashBadgePop = spring({
        fps,
        frame: Math.max(0, frame - 65),
        config: THEME.spring.bouncy,
    });

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgCream}
            fromZoom={1}
            toZoom={1.06}
            fromRotate={-0.6}
            toRotate={0.6}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.25}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="220" cy="400" r="220" fill="rgba(233, 185, 73, 0.16)" />
                    <circle cx="860" cy="840" r="180" fill="rgba(224, 122, 95, 0.14)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 230,
                        left: 0,
                        right: 40,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${panelPop})`,
                    }}
                >
                    <div
                        style={{
                            width: 780,
                            backgroundColor: THEME.colors.surface,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: 36,
                            padding: '32px 36px 28px',
                            boxShadow: `0 14px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: 16,
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 38,
                                    fontWeight: 700,
                                    color: THEME.colors.ink,
                                }}
                            >
                                Grafik Gula Darah
                            </span>
                            <span
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 26,
                                    fontWeight: 700,
                                    padding: '8px 18px',
                                    borderRadius: 14,
                                    backgroundColor: THEME.colors.accentMustard,
                                    border: `4px solid ${THEME.stroke.color}`,
                                    color: THEME.colors.ink,
                                }}
                            >
                                Karbo Tinggi
                            </span>
                        </div>

                        <svg width="700" height="390" viewBox="0 0 700 390">
                            {/* Garis bantu horizontal */}
                            <line x1="40" y1="80" x2="660" y2="80" stroke={THEME.colors.celShadow} strokeWidth="3" strokeDasharray="10 10" />
                            <line x1="40" y1="200" x2="660" y2="200" stroke={THEME.colors.celShadow} strokeWidth="3" strokeDasharray="10 10" />
                            <line x1="40" y1="320" x2="660" y2="320" stroke={THEME.stroke.color} strokeWidth="6" strokeLinecap="round" />

                            {/* Kurva Lonjakan lalu Anjlok */}
                            <path
                                d="M 50 240 C 140 240, 210 60, 310 65 C 400 70, 460 300, 620 295"
                                fill="none"
                                stroke={THEME.colors.accentCoral}
                                strokeWidth="14"
                                strokeLinecap="round"
                                strokeDasharray={curveLength}
                                strokeDashoffset={dashOffset}
                            />

                            {/* Label Puncak */}
                            <g opacity={interpolate(drawProgress, [0.35, 0.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
                                <circle cx="310" cy="65" r="14" fill={THEME.colors.accentMustard} stroke={THEME.stroke.color} strokeWidth="5" />
                                <text x="310" y="38" textAnchor="middle" fill={THEME.colors.ink} fontFamily={THEME.fonts.heading} fontSize="28" fontWeight="700">
                                    LONJAKAN!
                                </text>
                            </g>

                            {/* Label Anjlok */}
                            <g
                                transform={`translate(565, 295) scale(${crashBadgePop})`}
                                opacity={crashBadgePop}
                            >
                                <rect
                                    x="-115"
                                    y="-76"
                                    width="210"
                                    height="54"
                                    rx="16"
                                    fill={THEME.colors.accentCoral}
                                    stroke={THEME.stroke.color}
                                    strokeWidth="5"
                                />
                                <text
                                    x="-10"
                                    y="-40"
                                    textAnchor="middle"
                                    fill={THEME.colors.textLight}
                                    fontFamily={THEME.fonts.heading}
                                    fontSize="28"
                                    fontWeight="700"
                                >
                                    ENERGI ANJLOK
                                </text>
                            </g>
                        </svg>
                    </div>
                </div>
            </ParallaxLayer>

            <MascotRig
                expression={scene.mascot}
                words={scene.words}
                size={360}
                x={-20}
                y={210}
                usePlaceholder={usePlaceholder}
            />
            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 4 — SOLUSI (3 Kartu Aksi Masuk Bergantian / Staggered)
 */
const TIPS = [
    { label: 'Kurangi Porsi Karbo', tag: '1', color: THEME.colors.accentMustard },
    { label: 'Tambah Protein & Serat', tag: '2', color: THEME.colors.accentTeal },
    { label: 'Jalan Kaki 5 Menit', tag: '3', color: THEME.colors.accentBlue },
];

export const Scene04Outro: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgSage}
            fromY={-16}
            toY={16}
            fromZoom={1.05}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="850" cy="360" r="220" fill="rgba(255, 253, 248, 0.4)" />
                    <circle cx="190" cy="780" r="180" fill="rgba(91, 154, 139, 0.18)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 250,
                        left: 72,
                        right: 132,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 28,
                    }}
                >
                    {TIPS.map((tip, index) => {
                        const delay = index * 22;
                        const pop = spring({
                            fps,
                            frame: Math.max(0, frame - delay),
                            config: THEME.spring.bouncy,
                        });
                        const slideX = interpolate(pop, [0, 1], [-80, 0]);

                        return (
                            <div
                                key={tip.tag}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 26,
                                    padding: '26px 32px',
                                    borderRadius: THEME.stroke.radius,
                                    backgroundColor: THEME.colors.surface,
                                    border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                                    boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                                    opacity: pop,
                                    transform: `translateX(${slideX}px) scale(${0.9 + pop * 0.1})`,
                                }}
                            >
                                <div
                                    style={{
                                        width: 72,
                                        height: 72,
                                        borderRadius: 20,
                                        backgroundColor: tip.color,
                                        border: `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 40,
                                        fontWeight: 700,
                                        color: THEME.colors.ink,
                                        flexShrink: 0,
                                    }}
                                >
                                    {tip.tag}
                                </div>
                                <span
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 42,
                                        fontWeight: 700,
                                        color: THEME.colors.ink,
                                    }}
                                >
                                    {tip.label}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </ParallaxLayer>

            <MascotRig
                expression={scene.mascot}
                words={scene.words}
                size={360}
                x={-20}
                y={210}
                usePlaceholder={usePlaceholder}
            />
            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/** Peta pencocokan ID adegan dari timing.ts ke komponen visualnya */
export const SCENE_COMPONENTS: Record<string, React.FC<SceneComponentProps>> = {
    scene_01_hook: Scene01Hook,
    scene_02_myth: Scene02Myth,
    scene_03_fact: Scene03Fact,
    scene_04_outro: Scene04Outro,
};