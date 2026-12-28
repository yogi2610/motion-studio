import React from 'react';
import {
    Easing,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { THEME } from '../theme';

/* ============================================================================
 * 1. INFO CARD — Kartu fakta, judul bab, atau poin rangkuman
 * ========================================================================== */
export interface InfoCardProps {
    title: string;
    subtitle?: string;
    badge?: string;
    accentColor?: string;
    icon?: React.ReactNode;
    delay?: number;
    width?: number | string;
    dark?: boolean;
    children?: React.ReactNode;
}

export const InfoCard: React.FC<InfoCardProps> = ({
    title,
    subtitle,
    badge,
    accentColor = THEME.colors.accentMustard,
    icon,
    delay = 0,
    width = 780,
    dark = false,
    children,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({
        fps,
        frame: Math.max(0, frame - delay),
        config: THEME.spring.snappy,
    });

    const translateY = interpolate(pop, [0, 1], [48, 0]);
    const bg = dark ? THEME.colors.bgDusk : THEME.colors.surface;
    const titleColor = dark ? THEME.colors.textLight : THEME.colors.ink;
    const subColor = dark ? 'rgba(255, 253, 248, 0.78)' : THEME.colors.inkMuted;

    return (
        <div
            style={{
                width,
                backgroundColor: bg,
                border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                borderRadius: THEME.stroke.radius,
                padding: '32px 36px',
                boxShadow: `0 12px 0 ${dark ? 'rgba(0,0,0,0.35)' : THEME.colors.celShadow}`,
                opacity: pop,
                transform: `translateY(${translateY}px) scale(${0.92 + pop * 0.08})`,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                position: 'relative',
            }}
        >
            {/* Aksen strip cel-shading di sisi atas */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 28,
                    right: 28,
                    height: 10,
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    backgroundColor: accentColor,
                }}
            />

            {badge && (
                <div style={{ display: 'flex', marginTop: 6 }}>
                    <span
                        style={{
                            fontFamily: THEME.fonts.heading,
                            fontSize: 24,
                            fontWeight: 700,
                            padding: '6px 18px',
                            borderRadius: 999,
                            backgroundColor: accentColor,
                            color: THEME.colors.ink,
                            border: `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                        }}
                    >
                        {badge}
                    </span>
                </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                {icon && (
                    <div
                        style={{
                            width: 78,
                            height: 78,
                            borderRadius: 22,
                            backgroundColor: accentColor,
                            border: `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}
                    >
                        {icon}
                    </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div
                        style={{
                            fontFamily: THEME.fonts.heading,
                            fontSize: 42,
                            fontWeight: 700,
                            lineHeight: 1.15,
                            color: titleColor,
                        }}
                    >
                        {title}
                    </div>
                    {subtitle && (
                        <div
                            style={{
                                fontFamily: THEME.fonts.body,
                                fontSize: 28,
                                fontWeight: 600,
                                lineHeight: 1.35,
                                color: subColor,
                            }}
                        >
                            {subtitle}
                        </div>
                    )}
                </div>
            </div>

            {children}
        </div>
    );
};

/* ============================================================================
 * 2. COMPARISON SPLIT — Perbandingan 2 sisi (Mitos vs Fakta / Ekspektasi vs Realita)
 * ========================================================================== */
export interface ComparisonSide {
    label: string;
    value: string;
    subtext?: string;
    badge?: string;
    accentColor?: string;
}

export interface ComparisonSplitProps {
    left: ComparisonSide;
    right: ComparisonSide;
    vsText?: string;
    delay?: number;
    width?: number | string;
}

export const ComparisonSplit: React.FC<ComparisonSplitProps> = ({
    left,
    right,
    vsText = 'VS',
    delay = 0,
    width = 820,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const leftPop = spring({
        fps,
        frame: Math.max(0, frame - delay),
        config: THEME.spring.snappy,
    });
    const rightPop = spring({
        fps,
        frame: Math.max(0, frame - delay - 10),
        config: THEME.spring.snappy,
    });
    const vsPop = spring({
        fps,
        frame: Math.max(0, frame - delay - 16),
        config: THEME.spring.bouncy,
    });

    const renderSide = (
        side: ComparisonSide,
        progress: number,
        fromX: number,
        defaultAccent: string
    ) => {
        const accent = side.accentColor ?? defaultAccent;
        const x = interpolate(progress, [0, 1], [fromX, 0]);

        return (
            <div
                style={{
                    flex: 1,
                    backgroundColor: THEME.colors.surface,
                    border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                    borderRadius: THEME.stroke.radius,
                    padding: '28px 24px 32px',
                    boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: 14,
                    opacity: progress,
                    transform: `translateX(${x}px) scale(${0.92 + progress * 0.08})`,
                }}
            >
                <div
                    style={{
                        fontFamily: THEME.fonts.heading,
                        fontSize: 26,
                        fontWeight: 700,
                        padding: '8px 20px',
                        borderRadius: 16,
                        backgroundColor: accent,
                        color: THEME.colors.ink,
                        border: `${THEME.stroke.thin}px solid ${THEME.stroke.color}`,
                    }}
                >
                    {side.badge ?? side.label}
                </div>

                <div
                    style={{
                        fontFamily: THEME.fonts.heading,
                        fontSize: 44,
                        fontWeight: 700,
                        lineHeight: 1.15,
                        color: THEME.colors.ink,
                        marginTop: 4,
                    }}
                >
                    {side.value}
                </div>

                {side.subtext && (
                    <div
                        style={{
                            fontFamily: THEME.fonts.body,
                            fontSize: 25,
                            fontWeight: 600,
                            lineHeight: 1.35,
                            color: THEME.colors.inkMuted,
                        }}
                    >
                        {side.subtext}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div
            style={{
                width,
                display: 'flex',
                alignItems: 'stretch',
                gap: 24,
                position: 'relative',
            }}
        >
            {renderSide(left, leftPop, -60, THEME.colors.accentCoral)}
            {renderSide(right, rightPop, 60, THEME.colors.accentTeal)}

            {/* Lencana VS di tengah */}
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 84,
                    height: 84,
                    marginLeft: -42,
                    marginTop: -42,
                    borderRadius: '50%',
                    backgroundColor: THEME.colors.accentMustard,
                    border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                    boxShadow: `0 8px 0 ${THEME.colors.celShadowStrong}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: THEME.fonts.heading,
                    fontSize: 32,
                    fontWeight: 700,
                    color: THEME.colors.ink,
                    opacity: vsPop,
                    transform: `scale(${vsPop}) rotate(${interpolate(vsPop, [0, 1], [-24, -8])}deg)`,
                    zIndex: 5,
                }}
            >
                {vsText}
            </div>
        </div>
    );
};

/* ============================================================================
 * 3. ANIMATED COUNTER — Angka statistik berjalan (harga, tahun, populasi, persentase)
 * ========================================================================== */
export interface AnimatedCounterProps {
    from?: number;
    to: number;
    prefix?: string;
    suffix?: string;
    label?: string;
    decimals?: number;
    delay?: number;
    durationFrames?: number;
    accentColor?: string;
    size?: 'md' | 'lg';
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
    from = 0,
    to,
    prefix = '',
    suffix = '',
    label,
    decimals = 0,
    delay = 0,
    durationFrames = 36,
    accentColor = THEME.colors.accentCoral,
    size = 'lg',
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const localFrame = Math.max(0, frame - delay);

    const cardPop = spring({
        fps,
        frame: localFrame,
        config: THEME.spring.bouncy,
    });

    const countProgress = interpolate(localFrame, [0, durationFrames], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    // Sedikit punch saat angka selesai mendarat di nilai akhir
    const finishPop = spring({
        fps,
        frame: Math.max(0, localFrame - durationFrames),
        config: THEME.spring.bouncy,
    });
    const numberScale =
        localFrame >= durationFrames
            ? 1 + Math.sin(finishPop * Math.PI) * 0.08
            : 1;

    const currentVal = interpolate(countProgress, [0, 1], [from, to]);
    const formatted = new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(decimals === 0 ? Math.round(currentVal) : currentVal);

    const numberSize = size === 'lg' ? 84 : 58;

    return (
        <div
            style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                padding: size === 'lg' ? '28px 48px' : '20px 34px',
                borderRadius: THEME.stroke.radius,
                backgroundColor: THEME.colors.surface,
                border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                opacity: cardPop,
                transform: `scale(${0.8 + cardPop * 0.2})`,
            }}
        >
            <div
                style={{
                    fontFamily: THEME.fonts.heading,
                    fontSize: numberSize,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    color: accentColor,
                    fontVariantNumeric: 'tabular-nums',
                    transform: `scale(${numberScale})`,
                }}
            >
                {prefix}
                {formatted}
                {suffix}
            </div>

            {label && (
                <div
                    style={{
                        fontFamily: THEME.fonts.body,
                        fontSize: size === 'lg' ? 30 : 24,
                        fontWeight: 700,
                        color: THEME.colors.ink,
                    }}
                >
                    {label}
                </div>
            )}
        </div>
    );
};

/* ============================================================================
 * 4. PROGRESS BAR — Meteran persentase, level energi, atau skor perbandingan
 * ========================================================================== */
export interface ProgressBarProps {
    label: string;
    value: number;
    max?: number;
    unit?: string;
    color?: string;
    delay?: number;
    durationFrames?: number;
    width?: number | string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    label,
    value,
    max = 100,
    unit = '%',
    color = THEME.colors.accentTeal,
    delay = 0,
    durationFrames = 32,
    width = 760,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const localFrame = Math.max(0, frame - delay);
    const enterPop = spring({
        fps,
        frame: localFrame,
        config: THEME.spring.snappy,
    });

    const fillProgress = interpolate(localFrame, [4, 4 + durationFrames], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const clampedRatio = Math.min(1, Math.max(0, value / Math.max(1, max)));
    const currentPercentWidth = clampedRatio * fillProgress * 100;
    const displayValue = Math.round(value * fillProgress);

    return (
        <div
            style={{
                width,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                opacity: enterPop,
                transform: `translateY(${interpolate(enterPop, [0, 1], [30, 0])}px)`,
            }}
        >
            {/* Header Label + Angka */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    padding: '0 6px',
                }}
            >
                <span
                    style={{
                        fontFamily: THEME.fonts.heading,
                        fontSize: 34,
                        fontWeight: 700,
                        color: THEME.colors.ink,
                    }}
                >
                    {label}
                </span>
                <span
                    style={{
                        fontFamily: THEME.fonts.heading,
                        fontSize: 36,
                        fontWeight: 700,
                        color: THEME.colors.ink,
                        fontVariantNumeric: 'tabular-nums',
                    }}
                >
                    {displayValue}
                    {unit}
                </span>
            </div>

            {/* Track + Isi Bar */}
            <div
                style={{
                    width: '100%',
                    height: 54,
                    borderRadius: 999,
                    backgroundColor: THEME.colors.surface,
                    border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                    boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                    padding: 6,
                    overflow: 'hidden',
                }}
            >
                <div
                    style={{
                        width: `${currentPercentWidth}%`,
                        height: '100%',
                        borderRadius: 999,
                        backgroundColor: color,
                        position: 'relative',
                        overflow: 'hidden',
                    }}
                >
                    {/* Kilau highlight cel-shading di sisi atas bar */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 5,
                            left: 14,
                            right: 14,
                            height: 9,
                            borderRadius: 999,
                            backgroundColor: 'rgba(255, 255, 255, 0.35)',
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

/* ============================================================================
 * 5. SPEECH BUBBLE — Balon dialog/celetukan di atas maskot (ideal untuk parodi)
 * ========================================================================== */
export interface SpeechBubbleProps {
    text: string;
    speaker?: string;
    tailPosition?: 'bottom-left' | 'bottom-center' | 'bottom-right';
    accentColor?: string;
    textColor?: string;
    delay?: number;
    maxWidth?: number;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
    text,
    speaker,
    tailPosition = 'bottom-center',
    accentColor = THEME.colors.surface,
    textColor = THEME.colors.ink,
    delay = 0,
    maxWidth = 680,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({
        fps,
        frame: Math.max(0, frame - delay),
        config: THEME.spring.bouncy,
    });

    const tailOffsetMap = {
        'bottom-left': '22%',
        'bottom-center': '50%',
        'bottom-right': '78%',
    };
    const originXMap = {
        'bottom-left': '22%',
        'bottom-center': '50%',
        'bottom-right': '78%',
    };

    return (
        <div
            style={{
                position: 'relative',
                display: 'inline-block',
                maxWidth,
                opacity: pop,
                transformOrigin: `${originXMap[tailPosition]} bottom`,
                transform: `scale(${0.4 + pop * 0.6}) translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
            }}
        >
            <div
                style={{
                    backgroundColor: accentColor,
                    border: `${THEME.stroke.width}px solid ${THEME.stroke.color}`,
                    borderRadius: 32,
                    padding: '24px 34px',
                    boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                }}
            >
                {speaker && (
                    <span
                        style={{
                            fontFamily: THEME.fonts.body,
                            fontSize: 22,
                            fontWeight: 800,
                            letterSpacing: 0.6,
                            textTransform: 'uppercase',
                            color: THEME.colors.inkMuted,
                        }}
                    >
                        {speaker}
                    </span>
                )}
                <div
                    style={{
                        fontFamily: THEME.fonts.heading,
                        fontSize: 38,
                        fontWeight: 700,
                        lineHeight: 1.25,
                        color: textColor,
                    }}
                >
                    {text}
                </div>
            </div>

            {/* Ekor balon dialog SVG menempel mulus di garis bawah */}
            <svg
                width="46"
                height="30"
                viewBox="0 0 46 30"
                style={{
                    position: 'absolute',
                    bottom: -24,
                    left: tailOffsetMap[tailPosition],
                    transform: 'translateX(-50%)',
                    overflow: 'visible',
                }}
            >
                {/* Isi ekor menutup border bawah kotak */}
                <path
                    d="M 4 0 L 23 24 L 42 0 Z"
                    fill={accentColor}
                />
                {/* Garis tepi kiri & kanan ekor */}
                <path
                    d="M 4 2 L 23 25 L 42 2"
                    fill="none"
                    stroke={THEME.stroke.color}
                    strokeWidth={THEME.stroke.width}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </div>
    );
};