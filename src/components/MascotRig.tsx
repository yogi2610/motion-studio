import React from 'react';
import {
    Img,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { WordTiming } from '../scenes/timing';
import { THEME } from '../theme';

export type MascotExpression =
    | 'idle'
    | 'happy'
    | 'shock'
    | 'think'
    | 'smug'
    | 'point'
    | (string & {});

export interface MascotRigProps {
    /** Nama file di public/mascot/{expression}.png (tanpa ekstensi) */
    expression?: MascotExpression;
    /** Data words dari timing.ts agar maskot otomatis bergerak saat narasi aktif */
    words?: WordTiming[];
    /** Ukuran kotak maskot dalam piksel */
    size?: number;
    /** Posisi horizontal dari tengah layar (px) */
    x?: number;
    /** Posisi vertikal dari tengah layar (px) */
    y?: number;
    /** Balik menghadap kiri/kanan */
    flipX?: boolean;
    /** Delay kemunculan dalam frame */
    enterDelay?: number;
    /** Tampilkan shadow elips di bawah maskot */
    showShadow?: boolean;
    /** Aktifkan true untuk tes sebelum file PNG di public/mascot/ siap */
    usePlaceholder?: boolean;
}

export const MascotRig: React.FC<MascotRigProps> = ({
    expression = 'idle',
    words = [],
    size = 420,
    x = 0,
    y = 140,
    flipX = false,
    enterDelay = 0,
    showShadow = true,
    usePlaceholder = false,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // 1. Animasi masuk elastis (spring pop dari bawah)
    const enterProgress = spring({
        fps,
        frame: Math.max(0, frame - enterDelay),
        config: THEME.spring.bouncy,
    });

    const enterTranslateY = interpolate(enterProgress, [0, 1], [120, 0]);
    const enterScale = interpolate(enterProgress, [0, 1], [0.4, 1]);

    // 2. Deteksi apakah narator sedang mengucapkan kata pada frame ini
    const isSpeaking = words.some(
        (w) => frame >= w.startFrame && frame <= w.endFrame + 2
    );

    // 3. Gerakan bernapas (idle) vs bicara (squash & stretch halus)
    const breathe = Math.sin(frame / 16);
    const talkWave = Math.sin(frame * 0.85);

    // Volume-preserving squash & stretch
    const dynamicScaleY = isSpeaking
        ? 1 + talkWave * 0.045
        : 1 + breathe * 0.015;
    const dynamicScaleX = isSpeaking
        ? 1 - talkWave * 0.03
        : 1 - breathe * 0.01;

    // Gerak vertikal & kemiringan ringan agar terasa hidup
    const bobY = isSpeaking
        ? -Math.abs(talkWave) * 14
        : breathe * 6;
    const tiltDeg = isSpeaking
        ? Math.sin(frame * 0.42) * 3.2
        : Math.sin(frame / 28) * 1.2;

    // Ekstra efek getar singkat khusus ekspresi 'shock' di 12 frame awal
    const shockShakeX =
        expression === 'shock' && frame - enterDelay < 14
            ? Math.sin(frame * 2.6) * 8
            : 0;

    // Bayangan bawah mengecil sedikit saat maskot memantul ke atas
    const shadowScale = interpolate(bobY, [-14, 6], [0.85, 1.05], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const flipFactor = flipX ? -1 : 1;

    return (
        <div
            style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: size,
                height: size,
                marginLeft: -size / 2 + x + shockShakeX,
                marginTop: -size / 2 + y,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                opacity: enterProgress,
            }}
        >
            {/* Bayangan dasar cel-shaded */}
            {showShadow && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: 8,
                        width: size * 0.62,
                        height: size * 0.11,
                        borderRadius: '50%',
                        backgroundColor: THEME.colors.celShadow,
                        transform: `scale(${shadowScale * enterScale})`,
                    }}
                />
            )}

            {/* Kontainer utama maskot dengan pivot di bagian bawah (kaki/dasar) */}
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transformOrigin: 'center bottom',
                    transform: [
                        `translate3d(0, ${enterTranslateY + bobY}px, 0)`,
                        `scale(${enterScale * flipFactor * dynamicScaleX}, ${enterScale * dynamicScaleY})`,
                        `rotate(${tiltDeg}deg)`,
                    ].join(' '),
                }}
            >
                {usePlaceholder ? (
                    <PlaceholderMascot expression={expression} size={size * 0.85} />
                ) : (
                    <Img
                        src={staticFile(`mascot/${expression}.png`)}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            filter: `drop-shadow(0px 10px 0px ${THEME.colors.celShadow})`,
                        }}
                    />
                )}
            </div>
        </div>
    );
};

/** Placeholder bersih bergaya THEME untuk preview sebelum PNG maskot dimasukkan */
const PlaceholderMascot: React.FC<{ expression: string; size: number }> = ({
    expression,
    size,
}) => {
    const accentMap: Record<string, string> = {
        shock: THEME.colors.accentCoral,
        happy: THEME.colors.accentMustard,
        think: THEME.colors.accentBlue,
        smug: THEME.colors.accentTeal,
        point: THEME.colors.accentCoral,
        idle: THEME.colors.surface,
    };
    const fill = accentMap[expression] ?? THEME.colors.surface;

    return (
        <svg width={size} height={size} viewBox="0 0 300 300">
            {/* Badan dasar dengan soft cel-shading */}
            <rect
                x="40"
                y="40"
                width="220"
                height="220"
                rx="68"
                fill={fill}
                stroke={THEME.stroke.color}
                strokeWidth="10"
            />
            {/* Shadow lengkung cel-shading di sisi kanan bawah */}
            <path
                d="M 215 58 C 242 75 248 110 248 150 C 248 215 215 248 150 248 C 115 248 85 240 65 225 C 125 235 205 210 215 58 Z"
                fill={THEME.colors.celShadow}
            />
            {/* Label ekspresi sementara */}
            <text
                x="150"
                y="162"
                textAnchor="middle"
                fill={THEME.colors.ink}
                fontFamily={THEME.fonts.heading}
                fontSize="36"
                fontWeight="700"
            >
                {expression.toUpperCase()}
            </text>
        </svg>
    );
};