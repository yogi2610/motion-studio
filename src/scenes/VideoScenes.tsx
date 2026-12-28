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
 * ADEGAN 1 — HOOK (Matahari tetap sama, langit memasang lensa filter oranye)
 */
export const Scene01Hook: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const sunPop = spring({ fps, frame, config: THEME.spring.bouncy });
    const lensSlide = spring({
        fps,
        frame: Math.max(0, frame - 105), // "pasang filter alami"
        config: THEME.spring.bouncy,
    });
    const lensOffsetX = interpolate(lensSlide, [0, 1], [320, 0]);
    const floatY = Math.sin(frame / 14) * 8;

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgDusk}
            fromZoom={1}
            toZoom={1.07}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="240" cy="360" r="210" fill="rgba(233, 185, 73, 0.09)" />
                    <circle cx="800" cy="720" r="240" fill="rgba(224, 122, 95, 0.12)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 225,
                        left: 64,
                        right: 140,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 26,
                    }}
                >
                    <div style={{ transform: `scale(${sunPop}) translateY(${floatY}px)` }}>
                        <svg width="460" height="380" viewBox="0 0 460 380">
                            {/* Matahari Putih-Kuning Cerah */}
                            <circle
                                cx="230"
                                cy="190"
                                r="115"
                                fill={THEME.colors.surface}
                                stroke={THEME.stroke.color}
                                strokeWidth="9"
                            />
                            <circle
                                cx="230"
                                cy="190"
                                r="146"
                                fill="none"
                                stroke={THEME.colors.accentMustard}
                                strokeWidth="7"
                                strokeDasharray="16 14"
                            />

                            {/* Lensa Filter Alami (bergeser masuk menutupi matahari) */}
                            <g transform={`translate(${lensOffsetX}, 0)`} opacity={lensSlide}>
                                <circle
                                    cx="230"
                                    cy="190"
                                    r="128"
                                    fill="rgba(224, 122, 95, 0.55)"
                                    stroke={THEME.stroke.color}
                                    strokeWidth="10"
                                />
                                <path
                                    d="M 145 130 A 96 96 0 0 1 260 90"
                                    fill="none"
                                    stroke="rgba(255, 253, 248, 0.7)"
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                />
                                {/* Gagang Lensa */}
                                <line
                                    x1="322"
                                    y1="282"
                                    x2="395"
                                    y2="355"
                                    stroke={THEME.stroke.color}
                                    strokeWidth="18"
                                    strokeLinecap="round"
                                />
                            </g>
                        </svg>
                    </div>

                    <div
                        style={{
                            transform: `scale(${lensSlide}) rotate(-2deg)`,
                            backgroundColor: THEME.colors.accentCoral,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: 22,
                            padding: '14px 34px',
                            boxShadow: '0 8px 0 rgba(0,0,0,0.32)',
                        }}
                    >
                        <span
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 38,
                                fontWeight: 700,
                                color: THEME.colors.textLight,
                            }}
                        >
                            FILTER ALAMI LANGIT
                        </span>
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
            <KineticCaption words={scene.words} darkBackground />
        </SceneCamera>
    );
};

/**
 * ADEGAN 2 — SPEKTRUM CAHAYA (Cahaya putih = gabungan pelangi dengan panjang gelombang berbeda)
 */
export const Scene02Spectrum: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const prismPop = spring({ fps, frame, config: THEME.spring.snappy });
    const rainbowPop = spring({
        fps,
        frame: Math.max(0, frame - 84), // "berbagai warna pelangi"
        config: THEME.spring.bouncy,
    });
    const waveOffset = -frame * 3;

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgCream}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="820" cy="360" r="210" fill="rgba(108, 145, 191, 0.14)" />
                    <circle cx="200" cy="780" r="180" fill="rgba(233, 185, 73, 0.16)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 225,
                        left: 64,
                        right: 140,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    {/* Prisma Cahaya Putih -> Pelangi */}
                    <div
                        style={{
                            transform: `scale(${prismPop})`,
                            backgroundColor: THEME.colors.surface,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: THEME.stroke.radius,
                            padding: '22px 26px',
                            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        <svg width="660" height="310" viewBox="0 0 660 310">
                            {/* Sinar Putih Masuk */}
                            <line
                                x1="20"
                                y1="155"
                                x2="235"
                                y2="155"
                                stroke={THEME.colors.accentMustard}
                                strokeWidth="18"
                                strokeLinecap="round"
                            />
                            <text
                                x="115"
                                y="128"
                                textAnchor="middle"
                                fill={THEME.colors.ink}
                                fontFamily={THEME.fonts.heading}
                                fontSize="24"
                                fontWeight="700"
                            >
                                Cahaya Putih
                            </text>

                            {/* Prisma */}
                            <polygon
                                points="210,255 310,60 410,255"
                                fill={THEME.colors.bgSky}
                                stroke={THEME.stroke.color}
                                strokeWidth="8"
                                strokeLinejoin="round"
                            />

                            {/* Gelombang Panjang (Oranye/Merah) vs Pendek (Biru) */}
                            <g opacity={rainbowPop}>
                                {/* Oranye - gelombang panjang */}
                                <path
                                    d="M 365 145 Q 435 110 505 145 T 640 145"
                                    fill="none"
                                    stroke={THEME.colors.accentCoral}
                                    strokeWidth="12"
                                    strokeDasharray="24 10"
                                    strokeDashoffset={waveOffset}
                                    strokeLinecap="round"
                                />
                                {/* Kuning/Hijau */}
                                <path
                                    d="M 378 175 Q 440 155 505 175 T 640 175"
                                    fill="none"
                                    stroke={THEME.colors.accentTeal}
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                />
                                {/* Biru - gelombang pendek */}
                                <path
                                    d="M 390 212 Q 412 186 434 212 T 478 212 T 522 212 T 566 212 T 610 212 T 645 212"
                                    fill="none"
                                    stroke={THEME.colors.accentBlue}
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                />
                            </g>
                        </svg>
                    </div>

                    {/* Kartu Perbandingan Gelombang */}
                    <div
                        style={{
                            transform: `scale(${rainbowPop})`,
                            display: 'flex',
                            gap: 20,
                            width: '100%',
                            maxWidth: 680,
                        }}
                    >
                        <div
                            style={{
                                flex: 1,
                                backgroundColor: THEME.colors.accentBlue,
                                border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                                borderRadius: 20,
                                padding: '14px 20px',
                                textAlign: 'center',
                                boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 28,
                                    fontWeight: 700,
                                    color: THEME.colors.textLight,
                                }}
                            >
                                Biru = Pendek
                            </div>
                        </div>
                        <div
                            style={{
                                flex: 1,
                                backgroundColor: THEME.colors.accentCoral,
                                border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                                borderRadius: 20,
                                padding: '14px 20px',
                                textAlign: 'center',
                                boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 28,
                                    fontWeight: 700,
                                    color: THEME.colors.textLight,
                                }}
                            >
                                Oranye = Panjang
                            </div>
                        </div>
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
 * ADEGAN 3 — METAFORA FILTER TEBAL (Matahari rendah menembus atmosfer tebal)
 */
export const Scene03Filter: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const earthPop = spring({ fps, frame, config: THEME.spring.snappy });
    const beamPop = spring({
        fps,
        frame: Math.max(0, frame - 83), // "sinarnya menembus lapisan atmosfer"
        config: THEME.spring.bouncy,
    });
    const dashOffset = -frame * 3.5;

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgSky}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="510" cy="480" r="320" fill="rgba(255, 253, 248, 0.35)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 215,
                        left: 64,
                        right: 140,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 20,
                    }}
                >
                    <div
                        style={{
                            transform: `scale(${earthPop})`,
                            backgroundColor: THEME.colors.bgDusk,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: THEME.stroke.radius,
                            padding: '20px 24px',
                            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        <svg width="680" height="420" viewBox="0 0 680 420">
                            {/* Cincin Atmosfer Tebal */}
                            <path
                                d="M 110 380 A 260 260 0 0 1 630 380"
                                fill="rgba(108, 145, 191, 0.35)"
                                stroke={THEME.colors.accentBlue}
                                strokeWidth="8"
                                strokeDasharray="14 10"
                            />
                            {/* Permukaan Bumi */}
                            <path
                                d="M 185 380 A 185 185 0 0 1 555 380 Z"
                                fill={THEME.colors.accentTeal}
                                stroke={THEME.stroke.color}
                                strokeWidth="8"
                            />
                            {/* Pengamat di permukaan */}
                            <circle
                                cx="370"
                                cy="195"
                                r="14"
                                fill={THEME.colors.accentMustard}
                                stroke={THEME.stroke.color}
                                strokeWidth="5"
                            />

                            {/* Matahari Rendah di Kiri */}
                            <circle
                                cx="72"
                                cy="245"
                                r="46"
                                fill={THEME.colors.accentMustard}
                                stroke={THEME.stroke.color}
                                strokeWidth="6"
                            />

                            {/* Jalur Sinar Menembus Atmosfer Tebal */}
                            <g opacity={beamPop}>
                                <line
                                    x1="122"
                                    y1="235"
                                    x2="352"
                                    y2="198"
                                    stroke={THEME.colors.accentCoral}
                                    strokeWidth="14"
                                    strokeDasharray="20 12"
                                    strokeDashoffset={dashOffset}
                                    strokeLinecap="round"
                                />
                                <rect
                                    x="175"
                                    y="72"
                                    width="320"
                                    height="52"
                                    rx="16"
                                    fill={THEME.colors.accentCoral}
                                    stroke={THEME.stroke.color}
                                    strokeWidth="5"
                                />
                                <text
                                    x="335"
                                    y="107"
                                    textAnchor="middle"
                                    fill={THEME.colors.textLight}
                                    fontFamily={THEME.fonts.heading}
                                    fontSize="26"
                                    fontWeight="700"
                                >
                                    ATMOSFER LEBIH TEBAL
                                </text>
                            </g>
                        </svg>
                    </div>
                </div>
            </ParallaxLayer>

            <MascotRig
                expression={scene.mascot}
                words={scene.words}
                size={350}
                x={-20}
                y={210}
                usePlaceholder={usePlaceholder}
            />
            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 4 — PENYARINGAN (Gelombang biru dipantulkan, oranye lolos ke mata)
 */
export const Scene04Scatter: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const filterPop = spring({ fps, frame, config: THEME.spring.snappy });
    const blueScatter = spring({
        fps,
        frame: Math.max(0, frame - 39), // "memantulkan gelombang biru"
        config: THEME.spring.bouncy,
    });
    const orangePass = spring({
        fps,
        frame: Math.max(0, frame - 105), // "gelombang oranye lolos"
        config: THEME.spring.bouncy,
    });

    const flowOffset = -frame * 3;

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgSage}
            fromZoom={1.05}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="200" cy="400" r="200" fill="rgba(108, 145, 191, 0.16)" />
                    <circle cx="840" cy="760" r="220" fill="rgba(224, 122, 95, 0.16)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 225,
                        left: 64,
                        right: 140,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <div
                        style={{
                            transform: `scale(${filterPop})`,
                            backgroundColor: THEME.colors.surface,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: THEME.stroke.radius,
                            padding: '24px 26px',
                            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        <svg width="680" height="360" viewBox="0 0 680 360">
                            {/* Dinding Filter Atmosfer */}
                            <rect
                                x="255"
                                y="30"
                                width="110"
                                height="300"
                                rx="24"
                                fill={THEME.colors.bgSky}
                                stroke={THEME.stroke.color}
                                strokeWidth="7"
                            />
                            <text
                                x="310"
                                y="310"
                                textAnchor="middle"
                                fill={THEME.colors.ink}
                                fontFamily={THEME.fonts.heading}
                                fontSize="22"
                                fontWeight="700"
                            >
                                FILTER
                            </text>

                            {/* Biru masuk lalu terpencar/memantul */}
                            <g opacity={blueScatter}>
                                <path
                                    d="M 20 110 L 250 110 L 180 42"
                                    fill="none"
                                    stroke={THEME.colors.accentBlue}
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M 250 110 L 300 45"
                                    fill="none"
                                    stroke={THEME.colors.accentBlue}
                                    strokeWidth="8"
                                    strokeDasharray="10 10"
                                    strokeLinecap="round"
                                />
                                <text
                                    x="120"
                                    y="88"
                                    textAnchor="middle"
                                    fill={THEME.colors.accentBlue}
                                    fontFamily={THEME.fonts.heading}
                                    fontSize="24"
                                    fontWeight="700"
                                >
                                    Biru Terpencar
                                </text>
                            </g>

                            {/* Oranye lolos lurus ke mata */}
                            <g opacity={orangePass}>
                                <line
                                    x1="20"
                                    y1="210"
                                    x2="545"
                                    y2="210"
                                    stroke={THEME.colors.accentCoral}
                                    strokeWidth="14"
                                    strokeDasharray="22 12"
                                    strokeDashoffset={flowOffset}
                                    strokeLinecap="round"
                                />
                                {/* Ikon Mata */}
                                <ellipse
                                    cx="605"
                                    cy="210"
                                    rx="52"
                                    ry="34"
                                    fill={THEME.colors.surface}
                                    stroke={THEME.stroke.color}
                                    strokeWidth="7"
                                />
                                <circle
                                    cx="605"
                                    cy="210"
                                    r="18"
                                    fill={THEME.colors.ink}
                                />
                                <circle cx="611" cy="204" r="5" fill={THEME.colors.textLight} />
                                <text
                                    x="485"
                                    y="175"
                                    textAnchor="middle"
                                    fill={THEME.colors.accentCoral}
                                    fontFamily={THEME.fonts.heading}
                                    fontSize="24"
                                    fontWeight="700"
                                >
                                    Oranye Lolos!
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
 * ADEGAN 5 — SIANG HARI (Matahari di atas kepala, filter menipis -> langit biru cerah)
 */
export const Scene05Noon: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const noonPop = spring({ fps, frame, config: THEME.spring.snappy });
    const skyPop = spring({
        fps,
        frame: Math.max(0, frame - 125), // "langit kembali biru cerah"
        config: THEME.spring.bouncy,
    });

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgCream}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="800" cy="340" r="220" fill="rgba(108, 145, 191, 0.18)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 225,
                        left: 64,
                        right: 140,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <div
                        style={{
                            transform: `scale(${noonPop})`,
                            backgroundColor: THEME.colors.bgSky,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: THEME.stroke.radius,
                            padding: '24px 28px',
                            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        <svg width="640" height="340" viewBox="0 0 640 340">
                            {/* Matahari Tepat di Atas Kepala */}
                            <circle
                                cx="320"
                                cy="68"
                                r="46"
                                fill={THEME.colors.accentMustard}
                                stroke={THEME.stroke.color}
                                strokeWidth="7"
                            />
                            {/* Jalur Pendek Vertikal */}
                            <line
                                x1="320"
                                y1="122"
                                x2="320"
                                y2="232"
                                stroke={THEME.colors.accentBlue}
                                strokeWidth="14"
                                strokeDasharray="16 10"
                                strokeLinecap="round"
                            />
                            {/* Lapisan Filter Tipis */}
                            <rect
                                x="120"
                                y="165"
                                width="400"
                                height="28"
                                rx="14"
                                fill="rgba(108, 145, 191, 0.45)"
                                stroke={THEME.stroke.color}
                                strokeWidth="5"
                            />
                            {/* Permukaan Bumi */}
                            <path
                                d="M 40 330 Q 320 220 600 330 Z"
                                fill={THEME.colors.accentTeal}
                                stroke={THEME.stroke.color}
                                strokeWidth="7"
                            />
                        </svg>
                    </div>

                    <div
                        style={{
                            transform: `scale(${skyPop})`,
                            backgroundColor: THEME.colors.accentBlue,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: 22,
                            padding: '14px 34px',
                            boxShadow: `0 8px 0 ${THEME.colors.celShadowStrong}`,
                        }}
                    >
                        <span
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 36,
                                fontWeight: 700,
                                color: THEME.colors.textLight,
                            }}
                        >
                            FILTER TIPIS = LANGIT BIRU
                        </span>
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
 * ADEGAN 6 — OUTRO (Pemandangan jingga = efek filter optik atmosfer bumi)
 */
export const Scene06Outro: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const framePop = spring({ fps, frame, config: THEME.spring.bouncy });
    const badgePop = spring({
        fps,
        frame: Math.max(0, frame - 90), // "efek filter optik atmosfer"
        config: THEME.spring.bouncy,
    });

    const sunPulse = 1 + Math.sin(frame / 12) * 0.04;

    return (
        <SceneCamera
            backgroundColor={THEME.colors.bgDusk}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    <circle cx="510" cy="480" r="290" fill="rgba(224, 122, 95, 0.14)" />
                    <circle cx="220" cy="760" r="180" fill="rgba(233, 185, 73, 0.12)" />
                </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 225,
                        left: 64,
                        right: 140,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 26,
                    }}
                >
                    <div style={{ transform: `scale(${framePop})` }}>
                        <svg width="340" height="340" viewBox="0 0 340 340">
                            <defs>
                                <clipPath id="lensOutroClip">
                                    <circle cx="170" cy="170" r="134" />
                                </clipPath>
                            </defs>
                            <circle
                                cx="170"
                                cy="170"
                                r="140"
                                fill={THEME.colors.accentCoral}
                                stroke={THEME.stroke.color}
                                strokeWidth="10"
                            />
                            <g clipPath="url(#lensOutroClip)">
                                {/* Matahari Jingga */}
                                <g
                                    transform={`scale(${sunPulse})`}
                                    style={{ transformOrigin: '170px 180px' }}
                                >
                                    <circle
                                        cx="170"
                                        cy="180"
                                        r="72"
                                        fill={THEME.colors.accentMustard}
                                        stroke={THEME.stroke.color}
                                        strokeWidth="7"
                                    />
                                </g>
                                {/* Siluet Bukit */}
                                <path
                                    d="M 20 245 Q 110 195 200 240 T 330 225 L 330 320 L 20 320 Z"
                                    fill={THEME.colors.bgDusk}
                                    stroke={THEME.stroke.color}
                                    strokeWidth="6"
                                />
                            </g>
                        </svg>
                    </div>

                    <div
                        style={{
                            transform: `scale(${badgePop})`,
                            backgroundColor: THEME.colors.accentTeal,
                            border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                            borderRadius: THEME.stroke.radius,
                            padding: '18px 36px',
                            boxShadow: '0 10px 0 rgba(0,0,0,0.32)',
                            textAlign: 'center',
                        }}
                    >
                        <div
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 36,
                                fontWeight: 700,
                                color: THEME.colors.textLight,
                            }}
                        >
                            FILTER OPTIK ATMOSFER
                        </div>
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
            <KineticCaption words={scene.words} darkBackground />
        </SceneCamera>
    );
};

/** Peta pencocokan ID adegan dari timing.ts ke komponen visualnya */
export const SCENE_COMPONENTS: Record<string, React.FC<SceneComponentProps>> = {
    scene_01_hook: Scene01Hook,
    scene_02_spectrum: Scene02Spectrum,
    scene_03_filter: Scene03Filter,
    scene_04_scatter: Scene04Scatter,
    scene_05_noon: Scene05Noon,
    scene_06_outro: Scene06Outro,
};
