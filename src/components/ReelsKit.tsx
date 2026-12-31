import React from 'react';
import {
    AbsoluteFill,
    Audio,
    Img,
    interpolate,
    Sequence,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { LIBRARY_ASSETS } from '../library/assets';
import { THEME } from '../theme';

/* ============================================================================
 * 1. MICRO-SFX — Trigger 12 efek suara studio tepat pada frame aksi
 * ========================================================================== */
export type SfxName =
    | 'pop'
    | 'whoosh'
    | 'ding'
    | 'click'
    | 'stamp'
    | 'bubble_chat'
    | 'scribble'
    | 'riser'
    | 'coin'
    | 'tick'
    | 'nope'
    | 'chime_cta';

export const MicroSfx: React.FC<{
    at: number;
    type: SfxName;
    volume?: number;
}> = ({ at, type, volume = 0.22 }) => {
    const safeAt = Math.max(0, Math.round(at));
    return (
        <Sequence from={safeAt} durationInFrames={36}>
            <Audio src={staticFile(`sfx/${type}.mp3`)} volume={volume} />
        </Sequence>
    );
};

/* ============================================================================
 * 2. COZY STAGE BG — Pola dot-grid bergerak, sunburst halus & lantai grounding
 * ========================================================================== */
export const CozyStageBg: React.FC<{
    dotColor?: string;
    rayColor?: string;
    floorColor?: string;
    showRays?: boolean;
}> = ({
    dotColor = 'rgba(74, 50, 40, 0.075)',
    rayColor = 'rgba(244, 185, 66, 0.14)',
    floorColor = 'rgba(74, 50, 40, 0.06)',
    showRays = false,
}) => {
    const frame = useCurrentFrame();
    const driftX = (frame * 0.7) % 64;
    const driftY = (frame * 0.45) % 64;
    const rayRot = frame * 0.18;

    return (
        <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                <defs>
                    <pattern
                        id="cozyDotGrid"
                        width="64"
                        height="64"
                        patternUnits="userSpaceOnUse"
                        patternTransform={`translate(${driftX} ${driftY})`}
                    >
                        <circle cx="16" cy="16" r="4.5" fill={dotColor} />
                        <circle cx="48" cy="48" r="3" fill={dotColor} />
                    </pattern>
                </defs>
                <rect width="1080" height="1920" fill="url(#cozyDotGrid)" />

                {showRays && (
                    <g transform={`rotate(${rayRot} 540 820)`} opacity="0.85">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <polygon
                                key={i}
                                points="540,820 460,-200 620,-200"
                                fill={rayColor}
                                transform={`rotate(${i * 30} 540 820)`}
                            />
                        ))}
                    </g>
                )}

                <path
                    d="M -40 1320 Q 540 1245 1120 1320 L 1120 1960 L -40 1960 Z"
                    fill={floorColor}
                />
            </svg>
        </AbsoluteFill>
    );
};

/* ============================================================================
 * 3. PAPER GRAIN OVERLAY — Tekstur kertas hangat amat halus (ciri khas cozy)
 * ========================================================================== */
export const PaperGrainOverlay: React.FC<{ opacity?: number }> = ({
    opacity = 0.055,
}) => {
    return (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 90 }}>
            <Img
                src={staticFile(LIBRARY_ASSETS.paper_grain)}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity,
                    mixBlendMode: 'multiply',
                }}
            />
        </AbsoluteFill>
    );
};

/* ============================================================================
 * 4. TOPIC PROGRESS BAR — Penanda 1/N s/d N/N untuk menjaga retensi penonton
 * ========================================================================== */
export const TopicProgressBar: React.FC<{
    current: number;
    total: number;
    label?: string;
    top?: number;
}> = ({ current, total, label, top = 78 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const pop = spring({ fps, frame, config: THEME.spring.snappy });

    return (
        <div
            style={{
                position: 'absolute',
                top,
                left: 64,
                right: 110,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                opacity: pop,
                zIndex: 40,
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', maxWidth: 680 }}>
                {Array.from({ length: total }).map((_, idx) => {
                    const step = idx + 1;
                    const isDone = current > step;
                    const isActive = current === step;
                    return (
                        <div
                            key={step}
                            style={{
                                flex: isActive ? 1.6 : 1,
                                height: 14,
                                borderRadius: 999,
                                backgroundColor: isDone
                                    ? THEME.colors.accentTeal
                                    : isActive
                                        ? THEME.colors.accentCoral
                                        : 'rgba(62, 43, 34, 0.14)',
                                border: `3px solid ${THEME.stroke.color}`,
                            }}
                        />
                    );
                })}
                {current >= 1 && current <= total && (
                    <div
                        style={{
                            marginLeft: 6,
                            backgroundColor: THEME.colors.surface,
                            border: `3px solid ${THEME.stroke.color}`,
                            borderRadius: 999,
                            padding: '4px 14px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 22,
                            fontWeight: 700,
                            color: THEME.colors.ink,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {current}/{total}
                    </div>
                )}
            </div>
            {label && (
                <div
                    style={{
                        fontFamily: THEME.fonts.body,
                        fontSize: 20,
                        fontWeight: 700,
                        letterSpacing: 1.5,
                        textTransform: 'uppercase',
                        color: THEME.colors.inkMuted,
                    }}
                >
                    {label}
                </div>
            )}
        </div>
    );
};

/* ============================================================================
 * 5. SQUASH BOUNCE — Animasi mendarat kenyal ala animasi 2D studio
 * ========================================================================== */
export const SquashBounce: React.FC<{
    children: React.ReactNode;
    delay?: number;
    idleBob?: boolean;
    style?: React.CSSProperties;
}> = ({ children, delay = 0, idleBob = true, style }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const local = Math.max(0, frame - delay);

    const enter = spring({ fps, frame: local, config: THEME.spring.bouncy });
    // Efek gepeng halus tepat saat mendarat (~frame 6..14)
    const impact =
        local >= 5 && local <= 18
            ? Math.sin(((local - 5) / 13) * Math.PI) * 0.08
            : 0;
    const scaleX = enter * (1 + impact);
    const scaleY = enter * (1 - impact * 0.85);
    const bob = idleBob ? Math.sin(local / 14) * 8 : 0;

    return (
        <div
            style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                transformOrigin: 'center bottom',
                transform: `translateY(${bob}px) scale(${scaleX}, ${scaleY})`,
                opacity: Math.min(1, enter * 2),
                ...style,
            }}
        >
            {children}
        </div>
    );
};

/* ============================================================================
 * 6. DEPTH FOCUS — Meredupkan & sedikit blur latar belakang saat popup muncul
 * ========================================================================== */
export const DepthFocus: React.FC<{
    children: React.ReactNode;
    activeFrom: number;
    blurPx?: number;
    dimOpacity?: number;
}> = ({ children, activeFrom, blurPx = 3, dimOpacity = 0.72 }) => {
    const frame = useCurrentFrame();
    const progress = interpolate(frame, [activeFrom, activeFrom + 10], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const blur = progress * blurPx;
    const opacity = interpolate(progress, [0, 1], [1, dimOpacity]);

    return (
        <AbsoluteFill
            style={{
                filter: blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : undefined,
                opacity,
            }}
        >
            {children}
        </AbsoluteFill>
    );
};

/* ============================================================================
 * 7. SKETCH ANNOTATE — Lingkaran & panah gambar tangan yang menggambar sendiri
 * ========================================================================== */
export const SketchAnnotate: React.FC<{
    type: 'circle' | 'arrow';
    delay?: number;
    color?: string;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}> = ({
    type,
    delay = 0,
    color = THEME.colors.accentCoral,
    width = 240,
    height = 160,
    style,
}) => {
    const frame = useCurrentFrame();
    const progress = interpolate(frame, [delay, delay + 16], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    if (progress <= 0) return null;

    if (type === 'circle') {
        const dashLen = 620;
        return (
            <svg width={width} height={height} viewBox="0 0 240 160" style={{ pointerEvents: 'none', ...style }}>
                <path
                    d="M 120 18 C 195 14 230 50 226 86 C 222 128 175 148 112 146 C 42 144 12 114 16 74 C 20 34 68 16 134 22"
                    fill="none"
                    stroke={color}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={dashLen}
                    strokeDashoffset={dashLen * (1 - progress)}
                />
            </svg>
        );
    }

    const arrowLen = 280;
    return (
        <svg width={width} height={height} viewBox="0 0 240 160" style={{ pointerEvents: 'none', ...style }}>
            <path
                d="M 24 130 Q 105 30 205 64"
                fill="none"
                stroke={color}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={arrowLen}
                strokeDashoffset={arrowLen * (1 - progress)}
            />
            {progress > 0.85 && (
                <path
                    d="M 178 44 L 210 65 L 180 88"
                    fill="none"
                    stroke={color}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            )}
        </svg>
    );
};

/* ============================================================================
 * 8. GROUNDING SHADOW — Bayangan elips cel-shading di bawah objek PNG
 * ========================================================================== */
export const GroundingShadow: React.FC<{
    width: number;
    bobOffset?: number;
    style?: React.CSSProperties;
}> = ({ width, bobOffset = 0, style }) => {
    const scale = interpolate(bobOffset, [-16, 16], [0.88, 1.06], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    return (
        <div
            style={{
                width,
                height: Math.round(width * 0.16),
                borderRadius: '50%',
                backgroundColor: 'rgba(62, 43, 34, 0.18)',
                transform: `scale(${scale})`,
                ...style,
            }}
        />
    );
};

/* ============================================================================
 * 9. CHAT BUBBLE — Micro-UI gelembung obrolan untuk skenario konflik nyata
 * ========================================================================== */
export const ChatBubble: React.FC<{
    sender: string;
    message: string;
    delay?: number;
    align?: 'left' | 'right';
    accentColor?: string;
    withSfx?: boolean;
}> = ({
    sender,
    message,
    delay = 0,
    align = 'left',
    accentColor = THEME.colors.accentCoral,
    withSfx = false,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const pop = spring({
        fps,
        frame: Math.max(0, frame - delay),
        config: THEME.spring.bouncy,
    });

    const isLeft = align === 'left';

    return (
        <>
            {withSfx && <MicroSfx at={delay} type="bubble_chat" volume={0.24} />}
            {frame >= delay && (
                <div
                    style={{
                        alignSelf: isLeft ? 'flex-start' : 'flex-end',
                        maxWidth: 660,
                        backgroundColor: THEME.colors.surface,
                        border: `5px solid ${THEME.stroke.color}`,
                        borderRadius: isLeft ? '28px 28px 28px 8px' : '28px 28px 8px 28px',
                        padding: '18px 26px',
                        boxShadow: `0 10px 0 ${THEME.colors.celShadow}`,
                        transform: `scale(${pop}) translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
                        transformOrigin: isLeft ? 'left bottom' : 'right bottom',
                    }}
                >
                    <div
                        style={{
                            fontFamily: THEME.fonts.heading,
                            fontSize: 22,
                            fontWeight: 700,
                            color: accentColor,
                            marginBottom: 4,
                        }}
                    >
                        {sender}
                    </div>
                    <div
                        style={{
                            fontFamily: THEME.fonts.body,
                            fontSize: 30,
                            fontWeight: 700,
                            color: THEME.colors.ink,
                            lineHeight: 1.25,
                        }}
                    >
                        {message}
                    </div>
                </div>
            )}
        </>
    );
};

/* ============================================================================
 * 10. CHECKLIST CARD — Daftar item yang tercentang otomatis per frame
 * ========================================================================== */
export const ChecklistCard: React.FC<{
    items: Array<{ label: string; checkAt: number }>;
    style?: React.CSSProperties;
}> = ({ items, style }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                width: '100%',
                ...style,
            }}
        >
            {items.map((item) => {
                const checked = frame >= item.checkAt;
                const pop = spring({
                    fps,
                    frame: Math.max(0, frame - item.checkAt),
                    config: THEME.spring.bouncy,
                });
                return (
                    <div
                        key={item.label}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 20,
                            backgroundColor: THEME.colors.surface,
                            border: `5px solid ${THEME.stroke.color}`,
                            borderRadius: 24,
                            padding: '16px 24px',
                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        <div
                            style={{
                                width: 52,
                                height: 52,
                                borderRadius: 16,
                                border: `4px solid ${THEME.stroke.color}`,
                                backgroundColor: checked
                                    ? THEME.colors.accentTeal
                                    : 'rgba(62,43,34,0.06)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                transform: checked ? `scale(${0.85 + pop * 0.15})` : 'scale(1)',
                            }}
                        >
                            {checked && (
                                <Img
                                    src={staticFile(LIBRARY_ASSETS.check)}
                                    style={{ width: 34, height: 34, objectFit: 'contain' }}
                                />
                            )}
                        </div>
                        <span
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 32,
                                fontWeight: 700,
                                color: THEME.colors.ink,
                            }}
                        >
                            {item.label}
                        </span>
                    </div>
                );
            })}
        </div>
    );
};

/* ============================================================================
 * 11. WATERMARK BADGE — Identitas channel halus & konsisten di area aman
 * ========================================================================== */
export const WatermarkBadge: React.FC<{
    handle: string;
    dark?: boolean;
}> = ({ handle, dark = false }) => {
    return (
        <div
            style={{
                position: 'absolute',
                bottom: 240,
                left: 64,
                opacity: 0.55,
                fontFamily: THEME.fonts.heading,
                fontSize: 22,
                fontWeight: 700,
                color: dark ? THEME.colors.textLight : THEME.colors.ink,
                pointerEvents: 'none',
                zIndex: 60,
            }}
        >
            {handle}
        </div>
    );
};
