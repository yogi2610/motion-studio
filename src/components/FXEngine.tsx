import React, { useMemo } from 'react';
import {
    AbsoluteFill,
    Easing,
    interpolate,
    random,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { Trail } from '@remotion/motion-blur';
import { noise2D } from '@remotion/noise';
import type {
    TransitionPresentation,
    TransitionPresentationComponentProps,
} from '@remotion/transitions';
import { THEME } from '../theme';

const DEFAULT_FX_COLORS = [
    THEME.colors.accentCoral,
    THEME.colors.accentMustard,
    THEME.colors.accentTeal,
    THEME.colors.accentBlue,
    THEME.colors.surface,
];

/* ============================================================================
 * 1. CAMERA SHAKE — Getaran layar saat benturan, stempel jatuh, atau ledakan
 * ========================================================================== */
export interface CameraShakeProps {
    children: React.ReactNode;
    /** Frame dimulainya getaran */
    triggerFrame?: number;
    /** Lama getaran dalam frame (default 14 frame ≈ 0,46 detik) */
    durationFrames?: number;
    /** Kekuatan geser dalam piksel (12 = ringan, 28 = keras) */
    intensity?: number;
    /** Kekuatan miring dalam derajat */
    rotationIntensity?: number;
    /** Aktifkan true untuk getaran terus-menerus (misal: roket meluncur / gempa) */
    continuous?: boolean;
    seed?: string;
}

export const CameraShake: React.FC<CameraShakeProps> = ({
    children,
    triggerFrame = 0,
    durationFrames = 14,
    intensity = 22,
    rotationIntensity = 1.6,
    continuous = false,
    seed = 'shake',
}) => {
    const frame = useCurrentFrame();
    const localFrame = frame - triggerFrame;

    const isActive = continuous
        ? localFrame >= 0
        : localFrame >= 0 && localFrame <= durationFrames;

    if (!isActive) {
        return <AbsoluteFill>{children}</AbsoluteFill>;
    }

    const safeDur = Math.max(1, durationFrames);
    // Decay kuadratik: hentakan kuat di awal, lalu cepat stabil
    const progress = Math.min(1, localFrame / safeDur);
    const decay = continuous ? 1 : Math.pow(1 - progress, 2);

    // Frekuensi tinggi menggunakan noise2D agar gerak organik dan deterministik
    const t = localFrame * 0.9;
    const offsetX = noise2D(`${seed}-x`, t, 0) * intensity * decay;
    const offsetY = noise2D(`${seed}-y`, 0, t) * intensity * decay;
    const rot = noise2D(`${seed}-r`, t, t) * rotationIntensity * decay;

    // Sedikit scale agar tepi layar tidak bocor saat kamera bergeser
    const edgeSafetyScale = 1 + (intensity / 1000) * decay;

    return (
        <AbsoluteFill
            style={{
                transform: `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(${rot}deg) scale(${edgeSafetyScale})`,
                transformOrigin: 'center center',
            }}
        >
            {children}
        </AbsoluteFill>
    );
};

/* ============================================================================
 * 2. IMPACT FLASH — Kilatan singkat 2–6 frame di momen klimaks / punchline
 * ========================================================================== */
export interface ImpactFlashProps {
    triggerFrame?: number;
    durationFrames?: number;
    color?: string;
    maxOpacity?: number;
    /** Jika true, kilatan memancar dari tepi/pusat secara radial */
    radial?: boolean;
}

export const ImpactFlash: React.FC<ImpactFlashProps> = ({
    triggerFrame = 0,
    durationFrames = 7,
    color = THEME.colors.textLight,
    maxOpacity = 0.72,
    radial = false,
}) => {
    const frame = useCurrentFrame();
    const localFrame = frame - triggerFrame;
    const safeDur = Math.max(2, durationFrames);

    if (localFrame < 0 || localFrame > safeDur) {
        return null;
    }

    const opacity = interpolate(
        localFrame,
        [0, 1, safeDur],
        [maxOpacity * 0.7, maxOpacity, 0],
        {
            easing: Easing.out(Easing.quad),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        }
    );

    return (
        <AbsoluteFill
            style={{
                pointerEvents: 'none',
                zIndex: 80,
                opacity,
                background: radial
                    ? `radial-gradient(circle at center, ${color} 0%, transparent 72%)`
                    : color,
            }}
        />
    );
};

/* ============================================================================
 * 3. PARTICLE BURST — Ledakan partikel / confetti / percikan gaya 2D bersih
 * ========================================================================== */
export interface ParticleBurstProps {
    triggerFrame?: number;
    /** Titik pusat ledakan X (default: tengah layar) */
    x?: number;
    /** Titik pusat ledakan Y (default: 42% tinggi layar) */
    y?: number;
    count?: number;
    /** Jarak lempar maksimal dalam piksel */
    spread?: number;
    durationFrames?: number;
    colors?: string[];
    shape?: 'circle' | 'star' | 'rect' | 'mixed';
    /** Efek jatuh ke bawah (0 = melayang di ruang angkasa, 180 = jatuh seperti confetti) */
    gravity?: number;
    /** Beri garis luar #3E2B22 agar menyatu dengan gaya gambar */
    outline?: boolean;
    seed?: string;
}

export const ParticleBurst: React.FC<ParticleBurstProps> = ({
    triggerFrame = 0,
    x,
    y,
    count = 26,
    spread = 340,
    durationFrames = 32,
    colors = DEFAULT_FX_COLORS,
    shape = 'mixed',
    gravity = 110,
    outline = true,
    seed = 'burst',
}) => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    const originX = x ?? width / 2;
    const originY = y ?? height * 0.42;
    const localFrame = frame - triggerFrame;
    const safeDur = Math.max(1, durationFrames);

    const particles = useMemo(() => {
        const shapes: Array<'circle' | 'star' | 'rect'> = ['circle', 'star', 'rect'];
        return Array.from({ length: count }, (_, i) => {
            const baseAngle = (i / count) * Math.PI * 2;
            const angleJitter = (random(`${seed}-ang-${i}`) - 0.5) * 0.45;
            const distRatio = 0.45 + random(`${seed}-dist-${i}`) * 0.65;
            const size = 12 + random(`${seed}-size-${i}`) * 20;
            const rotSpeed = (random(`${seed}-rot-${i}`) - 0.5) * 320;
            const color = colors[Math.floor(random(`${seed}-col-${i}`) * colors.length)];
            const itemShape =
                shape === 'mixed'
                    ? shapes[Math.floor(random(`${seed}-shp-${i}`) * shapes.length)]
                    : shape;

            return {
                angle: baseAngle + angleJitter,
                dist: spread * distRatio,
                size,
                rotSpeed,
                color,
                itemShape,
            };
        });
    }, [count, spread, colors, shape, seed]);

    if (localFrame < 0 || localFrame > safeDur) {
        return null;
    }

    const rawProgress = localFrame / safeDur;
    const moveProgress = Easing.out(Easing.cubic)(rawProgress);
    const opacity = interpolate(rawProgress, [0, 0.12, 0.72, 1], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const scaleFactor = interpolate(rawProgress, [0, 0.15, 0.8, 1], [0.2, 1.15, 0.9, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    // Cincin gelombang kejut (shockwave ring) di awal ledakan
    const ringRadius = interpolate(moveProgress, [0, 1], [24, spread * 0.85]);
    const ringOpacity = interpolate(rawProgress, [0, 0.55], [0.75, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 45 }}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                {/* Shockwave Ring */}
                {ringOpacity > 0.01 && (
                    <circle
                        cx={originX}
                        cy={originY}
                        r={ringRadius}
                        fill="none"
                        stroke={colors[0] ?? THEME.colors.accentMustard}
                        strokeWidth={Math.max(2, 12 * (1 - rawProgress))}
                        opacity={ringOpacity}
                    />
                )}

                {/* Partikel */}
                {particles.map((p, i) => {
                    const px = originX + Math.cos(p.angle) * p.dist * moveProgress;
                    const py =
                        originY +
                        Math.sin(p.angle) * p.dist * moveProgress +
                        gravity * rawProgress * rawProgress;
                    const rot = p.rotSpeed * rawProgress;
                    const r = p.size * scaleFactor;
                    const strokeProps = outline
                        ? { stroke: THEME.stroke.color, strokeWidth: 3 }
                        : {};

                    return (
                        <g
                            key={i}
                            transform={`translate(${px}, ${py}) rotate(${rot})`}
                            opacity={opacity}
                        >
                            {p.itemShape === 'circle' && (
                                <circle r={r * 0.6} fill={p.color} {...strokeProps} />
                            )}
                            {p.itemShape === 'rect' && (
                                <rect
                                    x={-r * 0.7}
                                    y={-r * 0.38}
                                    width={r * 1.4}
                                    height={r * 0.76}
                                    rx={4}
                                    fill={p.color}
                                    {...strokeProps}
                                />
                            )}
                            {p.itemShape === 'star' && (
                                <path
                                    d={`M 0 ${-r} Q 0 0 ${r} 0 Q 0 0 0 ${r} Q 0 0 ${-r} 0 Q 0 0 0 ${-r} Z`}
                                    fill={p.color}
                                    {...strokeProps}
                                />
                            )}
                        </g>
                    );
                })}
            </svg>
        </AbsoluteFill>
    );
};

/* ============================================================================
 * 4. AMBIENT PARTICLES — Atmosfer hidup (debu melayang, bintang, gelembung, warp)
 * ========================================================================== */
export interface AmbientParticlesProps {
    mode?: 'float' | 'stars' | 'bubbles' | 'warp';
    count?: number;
    colors?: string[];
    speed?: number;
    opacity?: number;
    seed?: string;
}

export const AmbientParticles: React.FC<AmbientParticlesProps> = ({
    mode = 'float',
    count = 28,
    colors,
    speed = 1,
    opacity = 0.55,
    seed = 'ambient',
}) => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    const palette = colors ?? (
        mode === 'stars' || mode === 'warp'
            ? [THEME.colors.textLight, THEME.colors.accentMustard, THEME.colors.accentBlue]
            : [THEME.colors.surface, THEME.colors.accentMustard, THEME.colors.accentTeal]
    );

    const items = useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            x: random(`${seed}-x-${i}`),
            y: random(`${seed}-y-${i}`),
            size: 6 + random(`${seed}-s-${i}`) * 16,
            phase: random(`${seed}-p-${i}`) * 100,
            vel: 0.5 + random(`${seed}-v-${i}`) * 1.2,
            angle: random(`${seed}-a-${i}`) * Math.PI * 2,
            color: palette[Math.floor(random(`${seed}-c-${i}`) * palette.length)],
        }));
    }, [count, palette, seed]);

    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = Math.hypot(cx, cy);

    return (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                {items.map((item, i) => {
                    if (mode === 'warp') {
                        // Garis bintang melesat keluar dari tengah (mode luar angkasa / kecepatan tinggi)
                        const cycle = ((frame * 0.028 * speed * item.vel + item.x) % 1);
                        const rInner = Math.pow(cycle, 2.2) * maxRadius;
                        const rOuter = Math.min(maxRadius, rInner + 28 + cycle * 140);
                        const x1 = cx + Math.cos(item.angle) * rInner;
                        const y1 = cy + Math.sin(item.angle) * rInner;
                        const x2 = cx + Math.cos(item.angle) * rOuter;
                        const y2 = cy + Math.sin(item.angle) * rOuter;

                        return (
                            <line
                                key={i}
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                stroke={item.color}
                                strokeWidth={2 + cycle * 6}
                                strokeLinecap="round"
                                opacity={opacity * Math.min(1, cycle * 2.5)}
                            />
                        );
                    }

                    if (mode === 'bubbles') {
                        const px =
                            item.x * width +
                            Math.sin((frame * 0.05 * speed) + item.phase) * 24;
                        const py =
                            ((item.y * height - frame * 2.6 * speed * item.vel) % (height + 80) +
                                (height + 80)) %
                            (height + 80) -
                            40;
                        const r = item.size * 1.15;

                        return (
                            <g key={i} transform={`translate(${px}, ${py})`} opacity={opacity}>
                                <circle
                                    r={r}
                                    fill="rgba(255, 253, 248, 0.25)"
                                    stroke={THEME.stroke.color}
                                    strokeWidth={3}
                                />
                                <circle cx={-r * 0.32} cy={-r * 0.32} r={r * 0.24} fill="#FFFFFF" />
                            </g>
                        );
                    }

                    if (mode === 'stars') {
                        const px = item.x * width;
                        const py = item.y * height;
                        const twinkle = 0.4 + 0.6 * ((Math.sin(frame * 0.12 * speed + item.phase) + 1) / 2);
                        const r = item.size * 0.75 * (0.7 + twinkle * 0.4);

                        return (
                            <path
                                key={i}
                                transform={`translate(${px}, ${py})`}
                                d={`M 0 ${-r} Q 0 0 ${r} 0 Q 0 0 0 ${r} Q 0 0 ${-r} 0 Q 0 0 0 ${-r} Z`}
                                fill={item.color}
                                opacity={opacity * twinkle}
                            />
                        );
                    }

                    // Default: 'float' — partikel mengambang organik memakai noise2D
                    const t = frame * 0.012 * speed;
                    const driftX = noise2D(`${seed}-dx-${i}`, t, item.phase) * 70;
                    const driftY = noise2D(`${seed}-dy-${i}`, item.phase, t) * 70;
                    const px = item.x * width + driftX;
                    const py = item.y * height + driftY;

                    return (
                        <circle
                            key={i}
                            cx={px}
                            cy={py}
                            r={item.size * 0.65}
                            fill={item.color}
                            opacity={opacity}
                        />
                    );
                })}
            </svg>
        </AbsoluteFill>
    );
};

/* ============================================================================
 * 5. SPEED LINES — Garis kecepatan radial untuk hook heboh / momen kaget
 * ========================================================================== */
export interface SpeedLinesProps {
    activeFrom?: number;
    durationFrames?: number;
    color?: string;
    count?: number;
    opacity?: number;
    /** Jarak area bersih di tengah layar (piksel) agar objek utama tetap jelas */
    innerRadius?: number;
    seed?: string;
}

export const SpeedLines: React.FC<SpeedLinesProps> = ({
    activeFrom = 0,
    durationFrames,
    color = THEME.colors.ink,
    count = 32,
    opacity = 0.22,
    innerRadius = 380,
    seed = 'speed',
}) => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    const localFrame = frame - activeFrom;

    const lines = useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            angle: (i / count) * Math.PI * 2 + (random(`${seed}-a-${i}`) - 0.5) * 0.08,
            thickness: 0.012 + random(`${seed}-t-${i}`) * 0.022,
            radiusJitter: random(`${seed}-r-${i}`) * 140,
            phase: random(`${seed}-p-${i}`) * 20,
        }));
    }, [count, seed]);

    if (localFrame < 0) return null;
    if (durationFrames !== undefined && localFrame > durationFrames) return null;

    const cx = width / 2;
    const cy = height / 2;
    const outerRadius = Math.hypot(cx, cy) + 80;

    // Fade masuk & keluar lembut
    const fadeIn = interpolate(localFrame, [0, 5], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const fadeOut =
        durationFrames !== undefined
            ? interpolate(localFrame, [Math.max(0, durationFrames - 6), durationFrames], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            })
            : 1;

    return (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 35, opacity: opacity * fadeIn * fadeOut }}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                {lines.map((line, i) => {
                    // Denyut mulus (30fps) agar terasa energetik tanpa terlihat patah-patah
                    const pulse = noise2D(`${seed}-pulse-${i}`, frame * 0.35, line.phase) * 75;
                    const rStart = Math.max(160, innerRadius + line.radiusJitter + pulse);

                    const tipX = cx + Math.cos(line.angle) * rStart;
                    const tipY = cy + Math.sin(line.angle) * rStart;

                    const baseX1 = cx + Math.cos(line.angle - line.thickness) * outerRadius;
                    const baseY1 = cy + Math.sin(line.angle - line.thickness) * outerRadius;
                    const baseX2 = cx + Math.cos(line.angle + line.thickness) * outerRadius;
                    const baseY2 = cy + Math.sin(line.angle + line.thickness) * outerRadius;

                    return (
                        <polygon
                            key={i}
                            points={`${tipX},${tipY} ${baseX1},${baseY1} ${baseX2},${baseY2}`}
                            fill={color}
                        />
                    );
                })}
            </svg>
        </AbsoluteFill>
    );
};

/* ============================================================================
 * 6. MOTION STREAK — Pembungkus Motion Blur (@remotion/motion-blur) untuk objek cepat
 * ========================================================================== */
export interface MotionStreakProps {
    children: React.ReactNode;
    layers?: number;
    lagInFrames?: number;
    trailOpacity?: number;
}

export const MotionStreak: React.FC<MotionStreakProps> = ({
    children,
    layers = 6,
    lagInFrames = 0.45,
    trailOpacity = 0.35,
}) => {
    return (
        <Trail layers={layers} lagInFrames={lagInFrames} trailOpacity={trailOpacity}>
            {children}
        </Trail>
    );
};

/* ============================================================================
 * 7. ZOOM THROUGH — Transisi sinematik menembus objek (khas Kurzgesagt)
 *    Dipakai langsung di <TransitionSeries.Transition presentation={zoomThrough()} />
 * ========================================================================== */
export type ZoomThroughProps = {
    /** Skala zoom maksimal saat menembus layar (default 2.8) */
    maxScale?: number;
    /** 'in' = melesat masuk ke adegan baru, 'out' = mundur cepat membuka skala luas */
    direction?: 'in' | 'out';
    /** Efek blur singkat di puncak kecepatan transisi (0 untuk matikan) */
    blurPx?: number;
};

const ZoomThroughComponent: React.FC<
    TransitionPresentationComponentProps<ZoomThroughProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
    const maxScale = passedProps.maxScale ?? 2.8;
    const direction = passedProps.direction ?? 'in';
    const blurPx = passedProps.blurPx ?? 10;

    const eased = Easing.inOut(Easing.cubic)(presentationProgress);
    const isExiting = presentationDirection === 'exiting';

    let scale = 1;
    let opacity = 1;
    let blur = 0;

    if (direction === 'in') {
        if (isExiting) {
            scale = interpolate(eased, [0, 1], [1, maxScale]);
            opacity = interpolate(eased, [0.35, 0.92], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
            blur = interpolate(eased, [0, 0.8], [0, blurPx], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
        } else {
            scale = interpolate(eased, [0, 1], [0.45, 1]);
            opacity = interpolate(eased, [0.1, 0.65], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
            blur = interpolate(eased, [0.1, 0.85], [blurPx, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
        }
    } else {
        // direction === 'out'
        if (isExiting) {
            scale = interpolate(eased, [0, 1], [1, 0.45]);
            opacity = interpolate(eased, [0.35, 0.92], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
            blur = interpolate(eased, [0, 0.8], [0, blurPx], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
        } else {
            scale = interpolate(eased, [0, 1], [maxScale, 1]);
            opacity = interpolate(eased, [0.1, 0.65], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
            blur = interpolate(eased, [0.1, 0.85], [blurPx, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
            });
        }
    }

    return (
        <AbsoluteFill
            style={{
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                opacity,
                filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
                willChange: 'transform, opacity',
            }}
        >
            {children}
        </AbsoluteFill>
    );
};

export const zoomThrough = (
    props: ZoomThroughProps = {}
): TransitionPresentation<ZoomThroughProps> => {
    return {
        component: ZoomThroughComponent,
        props,
    };
};