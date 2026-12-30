import React from 'react';
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import {
    AmbientParticles,
    CameraShake,
    ImpactFlash,
    ParticleBurst,
} from '../components/FXEngine';
import { KineticCaption } from '../components/KineticCaption';
import {
    ChatBubble,
    ChecklistCard,
    CozyStageBg,
    DepthFocus,
    GroundingShadow,
    MicroSfx,
    PaperGrainOverlay,
    SketchAnnotate,
    SquashBounce,
    TopicProgressBar,
} from '../components/ReelsKit';
import { ParallaxLayer, SceneCamera } from '../components/SceneCamera';
import { LibraryAsset } from '../library/assets';
import { THEME, THEME_PRESETS } from '../theme';
import { SceneTiming } from './timing';

export interface SceneComponentProps {
    scene: SceneTiming;
    usePlaceholder: boolean;
}

const PALETTE = THEME_PRESETS.cozyWarm;
const COZY = {
    cream: PALETTE.bgPrimary,
    peach: PALETTE.bgSecondary,
    sand: PALETTE.bgAlt,
    mint: THEME_PRESETS.freshNature.bgPrimary,
    sky: THEME_PRESETS.freshNature.bgSecondary,
    brown: PALETTE.ink,
    gold: PALETTE.highlight,
    coral: PALETTE.accent,
    teal: PALETTE.positive,
    pink: '#F2A399',
};

const EditorialTitle: React.FC<{
    title: string;
    highlight?: string;
    highlightColor?: string;
    frame: number;
    fps: number;
}> = ({ title, highlight, highlightColor = COZY.gold, frame, fps }) => {
    const pop = spring({ fps, frame, config: THEME.spring.snappy });
    const barW = interpolate(frame, [6, 22], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <div
            style={{
                position: 'absolute',
                top: 158,
                left: 64,
                right: 110,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                transform: `translateY(${interpolate(pop, [0, 1], [-18, 0])}px)`,
                opacity: pop,
                zIndex: 30,
            }}
        >
            <div
                style={{
                    fontFamily: THEME.fonts.heading,
                    fontSize: 52,
                    fontWeight: 700,
                    lineHeight: 1.1,
                    textAlign: 'center',
                    color: COZY.brown,
                }}
            >
                {title}
            </div>
            {highlight && (
                <div style={{ position: 'relative', display: 'inline-block', padding: '2px 14px' }}>
                    <div
                        style={{
                            position: 'absolute',
                            left: 0,
                            bottom: 4,
                            height: 22,
                            width: `${barW}%`,
                            backgroundColor: highlightColor,
                            borderRadius: 10,
                            opacity: 0.72,
                            zIndex: 0,
                        }}
                    />
                    <span
                        style={{
                            position: 'relative',
                            zIndex: 1,
                            fontFamily: THEME.fonts.heading,
                            fontSize: 48,
                            fontWeight: 700,
                            color: COZY.brown,
                        }}
                    >
                        {highlight}
                    </span>
                </div>
            )}
        </div>
    );
};

/**
 * ADEGAN 1 — EXPLOSIVE HOOK v3 (Megaphone + Scribble SFX + Riser + DepthFocus Stamp)
 */
export const Scene01: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const strikeW = interpolate(frame, [28, 44], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const listPop = spring({ fps, frame: Math.max(0, frame - 48), config: THEME.spring.bouncy });
    const tundaPop = spring({ fps, frame: Math.max(0, frame - 150), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.1}
            durationFrames={scene.durationInFrames}
        >
            <CameraShake triggerFrame={150} intensity={20} durationFrames={14}>
                <MicroSfx at={6} type="pop" volume={0.22} />
                <MicroSfx at={28} type="scribble" volume={0.28} />
                <MicroSfx at={48} type="pop" volume={0.22} />
                <MicroSfx at={134} type="riser" volume={0.22} />
                <MicroSfx at={150} type="stamp" volume={0.32} />

                <ParallaxLayer depth={-0.35}>
                    <CozyStageBg showRays rayColor="rgba(224, 122, 95, 0.14)" />
                </ParallaxLayer>

                <ParallaxLayer depth={0}>
                    <TopicProgressBar current={0} total={5} label="WAJIB KELAR SEBELUM LAMARAN" />

                    {/* Layer yang sedikit meredup & blur saat stempel utama jatuh di frame 150 */}
                    <DepthFocus activeFrom={150} blurPx={2.5} dimOpacity={0.78}>
                        <div
                            style={{
                                position: 'absolute',
                                top: 180,
                                left: 64,
                                right: 110,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 10,
                            }}
                        >
                            <div style={{ position: 'relative', display: 'inline-block' }}>
                                <span
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 72,
                                        fontWeight: 700,
                                        color: COZY.brown,
                                    }}
                                >
                                    CINTA DOANG?
                                </span>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: -12,
                                        top: '48%',
                                        height: 14,
                                        width: `${strikeW}%`,
                                        backgroundColor: COZY.coral,
                                        borderRadius: 99,
                                        transform: 'rotate(-2deg)',
                                    }}
                                />
                            </div>
                            <div
                                style={{
                                    opacity: listPop,
                                    transform: `scale(${0.85 + listPop * 0.15})`,
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 40,
                                    fontWeight: 700,
                                    color: COZY.coral,
                                }}
                            >
                                Nggak Cukup Bayar Katering!
                            </div>
                        </div>

                        {/* Ring + Megaphone + Checklist dengan SquashBounce */}
                        <SquashBounce delay={6} style={{ position: 'absolute', top: 470, left: 85 }}>
                            <LibraryAsset name="ring" size={400} celShadow={false} />
                            <GroundingShadow width={250} style={{ marginTop: -22 }} />
                        </SquashBounce>

                        <SquashBounce delay={26} style={{ position: 'absolute', top: 400, right: 120 }}>
                            <LibraryAsset name="megaphone" size={185} />
                        </SquashBounce>

                        <SquashBounce delay={48} style={{ position: 'absolute', top: 635, right: 95 }}>
                            <LibraryAsset name="checklist" size={420} celShadow={false} />
                            <GroundingShadow width={250} style={{ marginTop: -18 }} />
                        </SquashBounce>
                    </DepthFocus>

                    {/* Stempel Punchline tajam di depan DepthFocus */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 515,
                            left: 0,
                            right: 0,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: 16,
                            transform: `scale(${tundaPop}) rotate(-3deg)`,
                            zIndex: 35,
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: COZY.coral,
                                border: `6px solid ${COZY.brown}`,
                                borderRadius: 26,
                                padding: '16px 36px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 16,
                                fontFamily: THEME.fonts.heading,
                                fontSize: 38,
                                fontWeight: 700,
                                color: '#FFFDF8',
                                boxShadow: `0 12px 0 ${THEME.colors.celShadowStrong}`,
                            }}
                        >
                            <LibraryAsset name="exclamation" size={56} celShadow={false} />
                            <span>TUNDA DULU LAMARANNYA!</span>
                        </div>
                    </div>

                    <ParticleBurst triggerFrame={8} x={290} y={660} count={14} seed="hook-v3" />
                    <ImpactFlash triggerFrame={150} color={COZY.coral} maxOpacity={0.28} />
                </ParallaxLayer>

                <ParallaxLayer depth={0.25}>
                    <AmbientParticles count={12} colors={[COZY.gold, COZY.coral]} />
                </ParallaxLayer>
            </CameraShake>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 2 — TOPIK 1: TEMPAT TINGGAL (Question Sticker + SketchAnnotate Circle)
 */
export const Scene02: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opt1Pop = spring({ fps, frame: Math.max(0, frame - 115), config: THEME.spring.bouncy });
    const opt2Pop = spring({ fps, frame: Math.max(0, frame - 158), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.03}
            toZoom={1.09}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={12} type="pop" volume={0.2} />
            <MicroSfx at={115} type="pop" volume={0.22} />
            <MicroSfx at={135} type="scribble" volume={0.22} />
            <MicroSfx at={158} type="click" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <TopicProgressBar current={1} total={5} label="TOPIK 1 • TEMPAT TINGGAL" />
                <EditorialTitle
                    title="Setelah Menikah,"
                    highlight="Tinggal di Mana?"
                    highlightColor={COZY.gold}
                    frame={frame}
                    fps={fps}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 380,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'flex-end',
                    }}
                >
                    <SquashBounce delay={12}>
                        <LibraryAsset name="house_smoke" size={460} celShadow={false} />
                        <GroundingShadow width={310} style={{ marginTop: -22 }} />
                    </SquashBounce>
                    <SquashBounce delay={115} style={{ marginLeft: -65, marginBottom: 42 }}>
                        <LibraryAsset name="key" size={260} />
                    </SquashBounce>
                </div>

                {/* Stiker tanda tanya mengambang di kiri atas rumah */}
                <SquashBounce delay={30} style={{ position: 'absolute', top: 380, left: 130 }}>
                    <LibraryAsset name="question" size={140} />
                </SquashBounce>

                <div
                    style={{
                        position: 'absolute',
                        bottom: 505,
                        left: 68,
                        right: 110,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 18,
                    }}
                >
                    <div
                        style={{
                            flex: 1,
                            position: 'relative',
                            transform: `scale(${opt1Pop})`,
                            backgroundColor: COZY.teal,
                            border: `5px solid ${COZY.brown}`,
                            borderRadius: 24,
                            padding: '18px 16px',
                            textAlign: 'center',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 30,
                            fontWeight: 700,
                            color: '#FFFDF8',
                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        Ngontrak Mandiri
                        <SketchAnnotate
                            type="circle"
                            delay={135}
                            color={COZY.gold}
                            width={390}
                            height={120}
                            style={{ position: 'absolute', top: -18, left: -10 }}
                        />
                    </div>
                    <div
                        style={{
                            transform: `scale(${opt2Pop})`,
                            fontFamily: THEME.fonts.heading,
                            fontSize: 32,
                            fontWeight: 700,
                            color: COZY.coral,
                        }}
                    >
                        VS
                    </div>
                    <div
                        style={{
                            flex: 1,
                            transform: `scale(${opt2Pop})`,
                            backgroundColor: THEME.colors.surface,
                            border: `5px solid ${COZY.brown}`,
                            borderRadius: 24,
                            padding: '18px 16px',
                            textAlign: 'center',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 30,
                            fontWeight: 700,
                            color: COZY.brown,
                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        Bareng Orang Tua
                    </div>
                </div>
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.teal, COZY.gold]} />
            </ParallaxLayer>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 3 — SKENARIO 1: DRAMA CANGGUNG (Clock + Tick SFX + DepthFocus + ChatBubble SFX)
 */
export const Scene03: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dayCount = Math.round(
        interpolate(frame, [50, 95], [1, 30], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        })
    );

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.08}
            durationFrames={scene.durationInFrames}
        >
            <CameraShake triggerFrame={126} intensity={16} durationFrames={14}>
                <MicroSfx at={54} type="tick" volume={0.22} />
                <MicroSfx at={66} type="tick" volume={0.22} />
                <MicroSfx at={78} type="tick" volume={0.22} />
                <MicroSfx at={126} type="stamp" volume={0.26} />

                <ParallaxLayer depth={-0.35}>
                    <CozyStageBg />
                </ParallaxLayer>

                <ParallaxLayer depth={0}>
                    <TopicProgressBar current={1} total={5} label="SKENARIO KONFLIK #1" />

                    {/* Focus Rack: latar meredup halus saat ChatBubble konflik muncul */}
                    <DepthFocus activeFrom={118} blurPx={3} dimOpacity={0.72}>
                        <EditorialTitle
                            title="Baru Sebulan Menikah,"
                            highlight="Langsung Canggung!"
                            highlightColor={COZY.pink}
                            frame={frame}
                            fps={fps}
                        />

                        <div
                            style={{
                                position: 'absolute',
                                top: 380,
                                left: 0,
                                right: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                            }}
                        >
                            <SquashBounce delay={4}>
                                <div style={{ position: 'relative' }}>
                                    <LibraryAsset name="house_cozy" size={460} celShadow={false} />
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 18,
                                            right: -46,
                                            backgroundColor: COZY.gold,
                                            border: `5px solid ${COZY.brown}`,
                                            borderRadius: 22,
                                            padding: '8px 20px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 10,
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 28,
                                            fontWeight: 700,
                                            color: COZY.brown,
                                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                                        }}
                                    >
                                        <LibraryAsset name="clock" size={42} celShadow={false} />
                                        <span>HARI KE-{dayCount}</span>
                                    </div>
                                </div>
                                <GroundingShadow width={310} style={{ marginTop: -18 }} />
                            </SquashBounce>
                        </div>
                    </DepthFocus>

                    {/* ChatBubble tajam di depan + Stiker Warning */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 505,
                            left: 72,
                            right: 110,
                            display: 'flex',
                            flexDirection: 'column',
                            zIndex: 35,
                        }}
                    >
                        <ChatBubble
                            sender="Suasana di Rumah Mertua"
                            message='"Kok jam segini belum beres-beres ya..."'
                            delay={118}
                            align="left"
                            accentColor={COZY.coral}
                            withSfx
                        />
                    </div>
                    <SquashBounce delay={126} style={{ position: 'absolute', bottom: 645, right: 120, zIndex: 36 }}>
                        <LibraryAsset name="warning" size={115} />
                    </SquashBounce>
                </ParallaxLayer>
            </CameraShake>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 4 — BEDA KEBIASAAN SEHARI-HARI (Cross Sticker + Nope SFX)
 */
export const Scene04: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame: Math.max(0, frame - 8), config: THEME.spring.bouncy });
    const p2 = spring({ fps, frame: Math.max(0, frame - 24), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.sand}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={10} type="nope" volume={0.24} />
            <MicroSfx at={26} type="click" volume={0.22} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <TopicProgressBar current={1} total={5} label="AKAR MASALAH" />
                <EditorialTitle
                    title="Beda Kebiasaan"
                    highlight="Sehari-hari"
                    frame={frame}
                    fps={fps}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 430,
                        left: 72,
                        right: 110,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 28,
                    }}
                >
                    {[
                        { label: 'Jam Bangun & Aturan Dapur', pop: p1, bg: THEME.colors.surface },
                        { label: 'Privasi & Cara Menerima Tamu', pop: p2, bg: COZY.gold },
                    ].map((card) => (
                        <div
                            key={card.label}
                            style={{
                                transform: `scale(${card.pop})`,
                                backgroundColor: card.bg,
                                border: `6px solid ${COZY.brown}`,
                                borderRadius: 30,
                                padding: '26px 28px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 20,
                                fontFamily: THEME.fonts.heading,
                                fontSize: 36,
                                fontWeight: 700,
                                color: COZY.brown,
                                boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            <LibraryAsset name="cross" size={64} celShadow={false} />
                            <span>{card.label}</span>
                        </div>
                    ))}
                </div>
            </ParallaxLayer>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 5 — TOPIK 2: MANAJEMEN GAJI (Coin SFX + Sparkle Sticker + SquashBounce)
 */
export const Scene05: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1}
            toZoom={1.08}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={10} type="pop" volume={0.22} />
            <MicroSfx at={36} type="coin" volume={0.28} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(91, 154, 139, 0.14)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <TopicProgressBar current={2} total={5} label="TOPIK 2 • KEUANGAN" />
                <EditorialTitle
                    title="Manajemen Gaji"
                    highlight="& Keuangan"
                    highlightColor={COZY.gold}
                    frame={frame}
                    fps={fps}
                />

                <SquashBounce delay={10} style={{ position: 'absolute', top: 440, left: 90 }}>
                    <LibraryAsset name="wallet" size={420} celShadow={false} />
                    <GroundingShadow width={250} style={{ marginTop: -20 }} />
                </SquashBounce>

                <SquashBounce delay={36} style={{ position: 'absolute', top: 685, right: 90 }}>
                    <LibraryAsset name="piggybank" size={450} celShadow={false} />
                    <GroundingShadow width={280} style={{ marginTop: -18 }} />
                </SquashBounce>

                <SquashBounce delay={44} style={{ position: 'absolute', top: 530, right: 150 }}>
                    <LibraryAsset name="sparkle" size={140} />
                </SquashBounce>

                <ParticleBurst triggerFrame={36} x={740} y={840} count={14} seed="coins-v3" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[COZY.gold, COZY.coral]} />
            </ParallaxLayer>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 6 — SKENARIO 2 (3 Visual Beats + SketchAnnotate Arrow + DepthFocus + BubbleChat SFX)
 */
export const Scene06: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const beat1 = spring({ fps, frame: Math.max(0, frame - 35), config: THEME.spring.bouncy });
    const beat2 = spring({ fps, frame: Math.max(0, frame - 85), config: THEME.spring.bouncy });
    const beat3 = spring({ fps, frame: Math.max(0, frame - 295), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1}
            toZoom={1.08}
            durationFrames={scene.durationInFrames}
        >
            <CameraShake triggerFrame={305} intensity={16} durationFrames={14}>
                <MicroSfx at={45} type="pop" volume={0.2} />
                <MicroSfx at={85} type="click" volume={0.24} />
                <MicroSfx at={290} type="riser" volume={0.2} />
                <MicroSfx at={305} type="stamp" volume={0.3} />

                <ParallaxLayer depth={-0.35}>
                    <CozyStageBg />
                </ParallaxLayer>

                <ParallaxLayer depth={0}>
                    <TopicProgressBar current={2} total={5} label="ATURAN KEUANGAN" />

                    <DepthFocus activeFrom={300} blurPx={2.5} dimOpacity={0.75}>
                        <EditorialTitle
                            title="Digabung Semua atau"
                            highlight="Patungan per Pos?"
                            frame={frame}
                            fps={fps}
                        />

                        <div
                            style={{
                                position: 'absolute',
                                top: 390,
                                left: 68,
                                right: 110,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 22,
                            }}
                        >
                            {/* Beat 1 */}
                            <div
                                style={{
                                    transform: `scale(${beat1})`,
                                    backgroundColor: THEME.colors.surface,
                                    border: `5px solid ${COZY.brown}`,
                                    borderRadius: 26,
                                    padding: '20px 26px',
                                    boxShadow: `0 10px 0 ${THEME.colors.celShadow}`,
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 12,
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 30,
                                            fontWeight: 700,
                                            color: COZY.brown,
                                        }}
                                    >
                                        Opsi A: Rekening Gabungan
                                    </span>
                                    <LibraryAsset name="piggybank" size={64} celShadow={false} />
                                </div>
                                <div
                                    style={{
                                        height: 36,
                                        borderRadius: 14,
                                        backgroundColor: COZY.teal,
                                        border: `4px solid ${COZY.brown}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 22,
                                        fontWeight: 700,
                                        color: '#FFFDF8',
                                    }}
                                >
                                    100% GAJI BERSAMA
                                </div>
                            </div>

                            {/* Beat 2 */}
                            <div
                                style={{
                                    transform: `scale(${beat2})`,
                                    backgroundColor: THEME.colors.surface,
                                    border: `5px solid ${COZY.brown}`,
                                    borderRadius: 26,
                                    padding: '20px 26px',
                                    boxShadow: `0 10px 0 ${THEME.colors.celShadow}`,
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 12,
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 30,
                                            fontWeight: 700,
                                            color: COZY.brown,
                                        }}
                                    >
                                        Opsi B: Patungan per Pos
                                    </span>
                                    <LibraryAsset name="wallet" size={64} celShadow={false} />
                                </div>
                                <div style={{ display: 'flex', gap: 10 }}>
                                    {[
                                        { label: 'Rumah 50%', bg: COZY.gold, flex: 5 },
                                        { label: 'Belanja 30%', bg: COZY.pink, flex: 3 },
                                        { label: 'Hobi 20%', bg: '#95B8D1', flex: 2 },
                                    ].map((seg) => (
                                        <div
                                            key={seg.label}
                                            style={{
                                                flex: seg.flex,
                                                height: 38,
                                                borderRadius: 12,
                                                backgroundColor: seg.bg,
                                                border: `4px solid ${COZY.brown}`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontFamily: THEME.fonts.heading,
                                                fontSize: 19,
                                                fontWeight: 700,
                                                color: COZY.brown,
                                            }}
                                        >
                                            {seg.label}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Beat 3: ChatBubble dengan SFX bubble_chat */}
                            <ChatBubble
                                sender="Akhir Bulan (Tanpa Aturan)"
                                message='"Kok uang belanja habis? Nongkrong mulu ya?"'
                                delay={215}
                                align="right"
                                accentColor={COZY.coral}
                                withSfx
                            />
                        </div>
                    </DepthFocus>

                    {/* Stempel Saling Curiga di atas DepthFocus */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 500,
                            left: 0,
                            right: 0,
                            display: 'flex',
                            justifyContent: 'center',
                            transform: `scale(${beat3}) rotate(-3deg)`,
                            zIndex: 35,
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: COZY.coral,
                                border: `6px solid ${COZY.brown}`,
                                borderRadius: 24,
                                padding: '14px 36px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 14,
                                fontFamily: THEME.fonts.heading,
                                fontSize: 36,
                                fontWeight: 700,
                                color: '#FFFDF8',
                                boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                            }}
                        >
                            <LibraryAsset name="warning" size={50} celShadow={false} />
                            <span>UJUNGNYA SALING CURIGA!</span>
                        </div>
                    </div>
                </ParallaxLayer>
            </CameraShake>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 7 — TOPIK 3: UTANG LAMA (Fire Sticker + SquashBounce + Riser + Stamp)
 */
export const Scene07: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const stamp = spring({ fps, frame: Math.max(0, frame - 240), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.08}
            durationFrames={scene.durationInFrames}
        >
            <CameraShake triggerFrame={242} intensity={18} durationFrames={14}>
                <MicroSfx at={90} type="pop" volume={0.22} />
                <MicroSfx at={148} type="pop" volume={0.22} />
                <MicroSfx at={226} type="riser" volume={0.22} />
                <MicroSfx at={242} type="stamp" volume={0.3} />

                <ParallaxLayer depth={-0.35}>
                    <CozyStageBg />
                </ParallaxLayer>

                <ParallaxLayer depth={0}>
                    <TopicProgressBar current={3} total={5} label="TOPIK 3 • TRANSPARANSI" />
                    <EditorialTitle
                        title="Utang Lama"
                        highlight="& Cicilan"
                        highlightColor={COZY.pink}
                        frame={frame}
                        fps={fps}
                    />

                    <SquashBounce delay={90} style={{ position: 'absolute', top: 410, left: 90 }}>
                        <LibraryAsset name="creditcard" size={440} celShadow={false} />
                        <GroundingShadow width={280} style={{ marginTop: -12 }} />
                    </SquashBounce>

                    <SquashBounce delay={148} style={{ position: 'absolute', top: 680, right: 90 }}>
                        <LibraryAsset name="bill" size={410} celShadow={false} />
                        <GroundingShadow width={260} style={{ marginTop: -12 }} />
                    </SquashBounce>

                    <SquashBounce delay={165} style={{ position: 'absolute', top: 455, right: 150 }}>
                        <LibraryAsset name="fire" size={145} />
                    </SquashBounce>

                    <div
                        style={{
                            position: 'absolute',
                            bottom: 510,
                            left: 0,
                            right: 0,
                            display: 'flex',
                            justifyContent: 'center',
                            transform: `scale(${stamp}) rotate(-2deg)`,
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: COZY.gold,
                                border: `6px solid ${COZY.brown}`,
                                borderRadius: 24,
                                padding: '14px 36px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 14,
                                fontFamily: THEME.fonts.heading,
                                fontSize: 36,
                                fontWeight: 700,
                                color: COZY.brown,
                                boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                            }}
                        >
                            <LibraryAsset name="search" size={50} celShadow={false} />
                            <span>WAJIB DIBUKA DI AWAL!</span>
                        </div>
                    </div>
                </ParallaxLayer>
            </CameraShake>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 8 — SKENARIO 3: BAR SALDO MENYUSUT + SKETCH CIRCLE DI 4% + NOPE SFX
 */
export const Scene08: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const cardPop = spring({ fps, frame, config: THEME.spring.snappy });
    const saldoPct = Math.round(
        interpolate(frame, [55, 118], [100, 4], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        })
    );
    const barColor = saldoPct > 35 ? COZY.teal : COZY.coral;

    return (
        <SceneCamera
            backgroundColor={COZY.sand}
            fromZoom={1.04}
            toZoom={1.1}
            durationFrames={scene.durationInFrames}
        >
            <CameraShake triggerFrame={105} intensity={16} durationFrames={14}>
                <MicroSfx at={70} type="tick" volume={0.2} />
                <MicroSfx at={88} type="tick" volume={0.2} />
                <MicroSfx at={105} type="nope" volume={0.3} />
                <MicroSfx at={118} type="scribble" volume={0.24} />

                <ParallaxLayer depth={-0.35}>
                    <CozyStageBg />
                </ParallaxLayer>

                <ParallaxLayer depth={0}>
                    <TopicProgressBar current={3} total={5} label="SKENARIO KONFLIK #3" />
                    <EditorialTitle
                        title="Gaji Bulanan"
                        highlight="Langsung Habis!"
                        highlightColor={COZY.coral}
                        frame={frame}
                        fps={fps}
                    />

                    <div
                        style={{
                            position: 'absolute',
                            top: 410,
                            left: 72,
                            right: 110,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 28,
                            transform: `scale(${cardPop})`,
                        }}
                    >
                        <SquashBounce delay={4}>
                            <LibraryAsset name="bill" size={370} celShadow={false} />
                            <GroundingShadow width={240} style={{ marginTop: -10 }} />
                        </SquashBounce>

                        <div
                            style={{
                                position: 'relative',
                                width: '100%',
                                backgroundColor: THEME.colors.surface,
                                border: `6px solid ${COZY.brown}`,
                                borderRadius: 28,
                                padding: '24px 28px',
                                boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: 14,
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 32,
                                    fontWeight: 700,
                                    color: COZY.brown,
                                }}
                            >
                                <span>Sisa Gaji Bulanan</span>
                                <span style={{ color: barColor }}>{saldoPct}%</span>
                            </div>
                            <SketchAnnotate
                                type="circle"
                                delay={118}
                                color={COZY.coral}
                                width={135}
                                height={86}
                                style={{ position: 'absolute', top: 4, right: 6 }}
                            />
                            <div
                                style={{
                                    width: '100%',
                                    height: 44,
                                    borderRadius: 16,
                                    backgroundColor: 'rgba(62,43,34,0.12)',
                                    border: `4px solid ${COZY.brown}`,
                                    overflow: 'hidden',
                                }}
                            >
                                <div
                                    style={{
                                        width: `${saldoPct}%`,
                                        height: '100%',
                                        backgroundColor: barColor,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </ParallaxLayer>
            </CameraShake>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 9 — TOPIK 4: BATAS KELUARGA (Check Sticker + SquashBounce)
 */
export const Scene09: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pillPop = spring({ fps, frame: Math.max(0, frame - 140), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.sky}
            fromZoom={1}
            toZoom={1.07}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={42} type="stamp" volume={0.24} />
            <MicroSfx at={140} type="pop" volume={0.22} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <TopicProgressBar current={4} total={5} label="TOPIK 4 • BATASAN KELUARGA" />
                <EditorialTitle
                    title="Batas Campur Tangan"
                    highlight="Keluarga Besar"
                    highlightColor={COZY.gold}
                    frame={frame}
                    fps={fps}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <SquashBounce delay={10}>
                        <LibraryAsset name="house_cozy" size={470} celShadow={false} />
                    </SquashBounce>
                    <SquashBounce delay={42} idleBob={false} style={{ marginTop: -125 }}>
                        <LibraryAsset name="fence" width={740} height={310} />
                    </SquashBounce>
                </div>

                <div
                    style={{
                        position: 'absolute',
                        bottom: 505,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${pillPop})`,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: COZY.teal,
                            border: `5px solid ${COZY.brown}`,
                            borderRadius: 24,
                            padding: '14px 32px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            fontFamily: THEME.fonts.heading,
                            fontSize: 32,
                            fontWeight: 700,
                            color: '#FFFDF8',
                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        <LibraryAsset name="check" size={44} celShadow={false} />
                        <span>Keputusan Utama = Suami &amp; Istri</span>
                    </div>
                </div>
            </ParallaxLayer>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 10 — SKENARIO 4: DEPTH FOCUS + CHAT INTERVENSI + WARNING STICKER
 */
export const Scene10: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({ fps, frame, config: THEME.spring.bouncy });
    const clash = interpolate(frame, [110, 150], [0, 26], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1.04}
            toZoom={1.1}
            durationFrames={scene.durationInFrames}
        >
            <CameraShake triggerFrame={128} intensity={18} durationFrames={14}>
                <MicroSfx at={128} type="stamp" volume={0.3} />

                <ParallaxLayer depth={-0.35}>
                    <CozyStageBg />
                </ParallaxLayer>

                <ParallaxLayer depth={0}>
                    <TopicProgressBar current={4} total={5} label="SKENARIO KONFLIK #4" />

                    <DepthFocus activeFrom={52} blurPx={2.5} dimOpacity={0.76}>
                        <EditorialTitle
                            title="Konflik Kecil Melebar"
                            highlight="Jadi 2 Keluarga Besar!"
                            highlightColor={COZY.coral}
                            frame={frame}
                            fps={fps}
                        />

                        <div
                            style={{
                                position: 'absolute',
                                top: 410,
                                left: 0,
                                right: 0,
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: 40 - clash,
                                transform: `scale(${pop})`,
                            }}
                        >
                            <LibraryAsset name="house_cozy" size={365} />
                            <LibraryAsset name="house_smoke" size={365} />
                        </div>
                    </DepthFocus>

                    <div
                        style={{
                            position: 'absolute',
                            bottom: 505,
                            left: 72,
                            right: 110,
                            display: 'flex',
                            flexDirection: 'column',
                            zIndex: 35,
                        }}
                    >
                        <ChatBubble
                            sender="Grup Keluarga Besar"
                            message='"Kata Mama, urusan kalian ikut cara keluarga sini aja..."'
                            delay={52}
                            align="left"
                            accentColor={COZY.coral}
                            withSfx
                        />
                    </div>
                </ParallaxLayer>
            </CameraShake>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 11 — TOPIK 5: RENCANA ANAK (Heart & Sparkle Stickers + SquashBounce)
 */
export const Scene11: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1}
            toZoom={1.08}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={10} type="pop" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(244, 185, 66, 0.14)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <TopicProgressBar current={5} total={5} label="TOPIK 5 • MASA DEPAN" />
                <EditorialTitle
                    title="Topik Terakhir:"
                    highlight="Rencana Anak"
                    frame={frame}
                    fps={fps}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 470,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <SquashBounce delay={8}>
                        <LibraryAsset name="stroller" size={540} celShadow={false} />
                        <GroundingShadow width={330} style={{ marginTop: -22 }} />
                    </SquashBounce>
                </div>

                <SquashBounce delay={18} style={{ position: 'absolute', top: 440, right: 140 }}>
                    <LibraryAsset name="heart" size={140} />
                </SquashBounce>

                <ParticleBurst triggerFrame={16} x={540} y={700} count={14} seed="baby-v3" />
            </ParallaxLayer>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 12 — DETAIL RENCANA ANAK (ChecklistCard Otomatis Tercentang + Lightbulb!)
 */
export const Scene12: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const warn = spring({ fps, frame: Math.max(0, frame - 210), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1}
            toZoom={1.07}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={12} type="click" volume={0.24} />
            <MicroSfx at={57} type="click" volume={0.24} />
            <MicroSfx at={102} type="click" volume={0.24} />
            <MicroSfx at={214} type="stamp" volume={0.26} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <TopicProgressBar current={5} total={5} label="SAMAKAN EKSPEKTASI" />
                <EditorialTitle
                    title="3 Hal Wajib"
                    highlight="Disepakati"
                    highlightColor={COZY.gold}
                    frame={frame}
                    fps={fps}
                />

                {/* Baris Ikon Bayi */}
                <div
                    style={{
                        position: 'absolute',
                        top: 370,
                        left: 68,
                        right: 110,
                        display: 'flex',
                        justifyContent: 'space-around',
                        alignItems: 'center',
                    }}
                >
                    <SquashBounce delay={12}>
                        <LibraryAsset name="stroller" size={185} />
                    </SquashBounce>
                    <SquashBounce delay={57}>
                        <LibraryAsset name="pacifier" size={165} />
                    </SquashBounce>
                    <SquashBounce delay={102}>
                        <LibraryAsset name="baby_shoes" size={195} />
                    </SquashBounce>
                </div>

                {/* ChecklistCard yang otomatis tercentang memakai stiker library 'check' */}
                <div
                    style={{
                        position: 'absolute',
                        top: 610,
                        left: 72,
                        right: 110,
                    }}
                >
                    <ChecklistCard
                        items={[
                            { label: '1. Kapan Siap Punya Anak?', checkAt: 12 },
                            { label: '2. Berapa Jumlah Anak?', checkAt: 57 },
                            { label: '3. Pembagian Pengasuhannya?', checkAt: 102 },
                        ]}
                    />
                </div>

                <div
                    style={{
                        position: 'absolute',
                        bottom: 505,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${warn})`,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: COZY.coral,
                            border: `5px solid ${COZY.brown}`,
                            borderRadius: 24,
                            padding: '14px 30px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            fontFamily: THEME.fonts.heading,
                            fontSize: 32,
                            fontWeight: 700,
                            color: '#FFFDF8',
                            boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                        }}
                    >
                        <LibraryAsset name="lightbulb" size={48} celShadow={false} />
                        <span>Beda Ekspektasi = Tekanan Batin!</span>
                    </div>
                </div>
            </ParallaxLayer>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/**
 * ADEGAN 13 — SOFT CTA v3 (Bookmark + Share + Comment UI Stickers + Chime CTA!)
 */
export const Scene13: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p = spring({ fps, frame, config: THEME.spring.bouncy });
    const ctaPulse = 1 + Math.sin(frame / 7) * 0.04;

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={4} type="chime_cta" volume={0.3} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(91, 154, 139, 0.14)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <TopicProgressBar current={6} total={5} label="5/5 SELESAI • BAHAN OBROLAN" />
                <EditorialTitle
                    title="Siap Obrolan"
                    highlight="Akhir Pekan Ini?"
                    highlightColor={COZY.gold}
                    frame={frame}
                    fps={fps}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 410,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 28,
                    }}
                >
                    {/* 3 Ikon UI CTA Library: Bookmark, Share, Comment */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
                        <SquashBounce delay={4}>
                            <LibraryAsset name="bookmark" size={190} />
                        </SquashBounce>
                        <SquashBounce delay={14}>
                            <LibraryAsset name="share" size={210} />
                        </SquashBounce>
                        <SquashBounce delay={24}>
                            <LibraryAsset name="comment" size={190} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            transform: `scale(${p * ctaPulse})`,
                            backgroundColor: COZY.teal,
                            border: `6px solid ${COZY.brown}`,
                            borderRadius: 30,
                            padding: '20px 44px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 38,
                            fontWeight: 700,
                            color: '#FFFDF8',
                            boxShadow: `0 12px 0 ${THEME.colors.celShadowStrong}`,
                        }}
                    >
                        SIMPAN &amp; KIRIM KE PASANGAN!
                    </div>
                </div>

                <ParticleBurst triggerFrame={10} x={540} y={580} count={18} seed="cta-v3" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={14} colors={[COZY.gold, COZY.teal]} />
            </ParallaxLayer>

            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" />
        </SceneCamera>
    );
};

/** Peta pencocokan ID adegan dari timing.ts ke komponen visualnya */
export const SCENE_COMPONENTS: Record<string, React.FC<SceneComponentProps>> = {
    scene_01: Scene01,
    scene_02: Scene02,
    scene_03: Scene03,
    scene_04: Scene04,
    scene_05: Scene05,
    scene_06: Scene06,
    scene_07: Scene07,
    scene_08: Scene08,
    scene_09: Scene09,
    scene_10: Scene10,
    scene_11: Scene11,
    scene_12: Scene12,
    scene_13: Scene13,
};
