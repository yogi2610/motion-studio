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
    SpeedLines,
} from '../components/FXEngine';
import { KineticCaption } from '../components/KineticCaption';
import {
    HandGesture,
    MascotExpression,
    MascotRig,
} from '../components/MascotRig';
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
import { LibraryAsset, LibraryAssetName } from '../library/assets';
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
    blue: THEME.colors.accentBlue,
};

/** Kartu editorial cozy bergaris tepi cokelat tua dengan hard cel-shadow */
const CozyCard: React.FC<{
    children: React.ReactNode;
    bg?: string;
    padding?: string;
    radius?: number;
    borderColor?: string;
    style?: React.CSSProperties;
}> = ({
    children,
    bg = '#FFFDF9',
    padding = '26px 30px',
    radius = 30,
    borderColor = COZY.brown,
    style,
}) => (
    <div
        style={{
            background: bg,
            border: `4px solid ${borderColor}`,
            borderRadius: radius,
            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
            padding,
            ...style,
        }}
    >
        {children}
    </div>
);

/** Header topik konsisten di area atas (aman dari ProgressBar & main stage) */
const EditorialHeader: React.FC<{
    eyebrow?: string;
    title: string;
    highlight?: string;
    highlightColor?: string;
    top?: number;
}> = ({
    eyebrow,
    title,
    highlight,
    highlightColor = COZY.gold,
    top = 185,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const pop = spring({ fps, frame, config: THEME.spring.snappy });
    const barW = interpolate(frame, [6, 22], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <div
            style={{
                position: 'absolute',
                top,
                left: 64,
                right: 64,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transform: `translateY(${(1 - pop) * -28}px) scale(${0.92 + pop * 0.08})`,
                opacity: pop,
            }}
        >
            {eyebrow && (
                <div
                    style={{
                        background: COZY.brown,
                        color: '#FFFDF9',
                        fontFamily: THEME.fonts.heading,
                        fontSize: 22,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        padding: '8px 22px',
                        borderRadius: 999,
                        marginBottom: 14,
                        textTransform: 'uppercase',
                    }}
                >
                    {eyebrow}
                </div>
            )}
            <div
                style={{
                    fontFamily: THEME.fonts.heading,
                    fontSize: 56,
                    fontWeight: 900,
                    lineHeight: 1.12,
                    color: COZY.brown,
                    letterSpacing: -0.8,
                }}
            >
                {title}{' '}
                {highlight && (
                    <span
                        style={{
                            display: 'inline-block',
                            background: highlightColor,
                            color: highlightColor === COZY.coral ? '#FFFDF9' : COZY.brown,
                            padding: '2px 18px 6px',
                            borderRadius: 18,
                            border: `4px solid ${COZY.brown}`,
                            boxShadow: `0 6px 0 ${THEME.colors.celShadow}`,
                            transform: 'rotate(-1.5deg)',
                        }}
                    >
                        {highlight}
                    </span>
                )}
            </div>
            <div
                style={{
                    width: `${barW * 0.34}%`,
                    height: 6,
                    borderRadius: 99,
                    background: COZY.coral,
                    marginTop: 14,
                }}
            />
        </div>
    );
};

/** Wrapper panggung full-screen 3-lapis + pasangan maskot resmi Ogi (pria) & Lia (wanita) */
const EditorialStage: React.FC<{
    scene: SceneTiming;
    bgFrom: string;
    bgTo: string;
    showRays?: boolean;
    particleColors?: string[];
    topicStep?: number;
    topicLabel?: string;
    shakeTrigger?: number;
    shakeIntensity?: number;
    ogiExpr?: MascotExpression;
    liaExpr?: MascotExpression;
    ogiHand?: HandGesture;
    liaHand?: HandGesture;
    bothActive?: boolean;
    children: React.ReactNode;
}> = ({
    scene,
    bgFrom,
    bgTo,
    showRays = false,
    particleColors = ['#F2B84B', '#E86A58', '#4A9E92'],
    topicStep,
    topicLabel,
    shakeTrigger,
    shakeIntensity = 12,
    ogiExpr = 'idle',
    liaExpr = 'idle',
    ogiHand,
    liaHand,
    bothActive = false,
    children,
}) => {
    const isPriaSpeaking = scene.speaker !== 'wanita';
    const stageContent = (
        <SceneCamera
            fromZoom={1.0}
            toZoom={1.035}
            fromY={0}
            toY={-8}
            backgroundColor={bgFrom}
        >
            <AbsoluteFill
                style={{
                    background: `linear-gradient(170deg, ${bgFrom} 0%, ${bgTo} 100%)`,
                }}
            />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays={showRays} />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>{children}</ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles colors={particleColors} count={14} />
            </ParallaxLayer>
        </SceneCamera>
    );

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            {shakeTrigger !== undefined ? (
                <CameraShake
                    triggerFrame={shakeTrigger}
                    intensity={shakeIntensity}
                    durationFrames={12}
                    seed={scene.id}
                >
                    {stageContent}
                </CameraShake>
            ) : (
                stageContent
            )}

            {topicStep !== undefined && (
                <TopicProgressBar current={topicStep} total={5} label={topicLabel} />
            )}

            {/* Pasangan Maskot Resmi Channel: Ogi (kiri) & Lia (kanan) */}
            <MascotRig
                character="pria"
                expression={ogiExpr}
                words={scene.words}
                isActive={bothActive || isPriaSpeaking}
                badgeLabel="Ogi"
                hand={ogiHand}
                handSide="right"
                size={215}
                x={-300}
                y={330}
                enterDelay={0}
                enterFrom="left"
            />
            <MascotRig
                character="wanita"
                expression={liaExpr}
                words={scene.words}
                isActive={bothActive || !isPriaSpeaking}
                badgeLabel="Lia"
                hand={liaHand}
                handSide="left"
                size={215}
                x={300}
                y={330}
                enterDelay={4}
                enterFrom="right"
            />

            <KineticCaption words={scene.words} variant="reels" />
            <PaperGrainOverlay opacity={0.1} />
        </AbsoluteFill>
    );
};

/** Prop dengan GroundingShadow + animasi melayang lembut */
const FloatingAsset: React.FC<{
    name: LibraryAssetName;
    size?: number;
    bobAmp?: number;
    bobSpeed?: number;
    phase?: number;
    shadowWidth?: number;
    style?: React.CSSProperties;
}> = ({
    name,
    size = 240,
    bobAmp = 8,
    bobSpeed = 0.08,
    phase = 0,
    shadowWidth,
    style,
}) => {
    const frame = useCurrentFrame();
    const dy = Math.sin(frame * bobSpeed + phase) * bobAmp;
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                ...style,
            }}
        >
            <div style={{ transform: `translateY(${dy}px)` }}>
                <LibraryAsset name={name} size={size} />
            </div>
            <GroundingShadow width={shadowWidth ?? Math.round(size * 0.65)} bobOffset={dy} />
        </div>
    );
};

/* ============================================================================
 * SCENE 01 — HOOK (0..173 fr | Pria)
 * "Cinta doang nggak cukup bayar katering, kalau lima topik ini belum dibahas,
 *  tunda dulu lamarannya."
 * ========================================================================== */
export const Scene01: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const showCatering = frame >= 28;
    const showFiveTopics = frame >= 60;
    const showTundaStamp = frame >= 114;

    const stampSpring = spring({
        fps,
        frame: Math.max(0, frame - 114),
        config: { damping: 11, stiffness: 260, mass: 0.7 },
    });

    const billPop = spring({
        fps,
        frame: Math.max(0, frame - 34),
        config: THEME.spring.bouncy,
    });

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo={COZY.peach}
            showRays={showTundaStamp}
            shakeTrigger={114}
            shakeIntensity={18}
            ogiExpr={showTundaStamp ? 'shock' : showFiveTopics ? 'think' : 'smug'}
            liaExpr={showTundaStamp ? 'shock' : 'worried'}
            ogiHand={showTundaStamp ? 'stop' : 'point'}
            bothActive={showTundaStamp}
        >
            <ImpactFlash triggerFrame={114} color="#FFF4E0" />
            {showTundaStamp && <SpeedLines opacity={0.14} />}
            <ParticleBurst
                triggerFrame={114}
                x={540}
                y={820}
                colors={[COZY.coral, COZY.gold, '#FFFDF9']}
                count={20}
            />

            <MicroSfx at={4} type="pop" volume={0.3} />
            <MicroSfx at={34} type="nope" volume={0.32} />
            <MicroSfx at={64} type="whoosh" volume={0.28} />
            <MicroSfx at={114} type="stamp" volume={0.38} />

            {/* Judul Kinetik Besar Hook 0-3 Detik */}
            <div
                style={{
                    position: 'absolute',
                    top: 160,
                    left: 56,
                    right: 56,
                    textAlign: 'center',
                }}
            >
                <SquashBounce delay={0} idleBob={false}>
                    <div
                        style={{
                            fontFamily: THEME.fonts.heading,
                            fontSize: 70,
                            fontWeight: 900,
                            color: COZY.brown,
                            lineHeight: 1.06,
                            letterSpacing: -1.5,
                        }}
                    >
                        CINTA DOANG
                    </div>
                </SquashBounce>
                <SquashBounce delay={14} idleBob={false}>
                    <div
                        style={{
                            display: 'inline-block',
                            marginTop: 10,
                            background: COZY.coral,
                            color: '#FFFDF9',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 42,
                            fontWeight: 900,
                            padding: '8px 26px 12px',
                            borderRadius: 22,
                            border: `4px solid ${COZY.brown}`,
                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                            transform: 'rotate(-1.5deg)',
                        }}
                    >
                        NGGAK CUKUP BAYAR KATERING!
                    </div>
                </SquashBounce>
            </div>

            {/* Area Tengah: Beat 1 (Heart vs Katering) -> Beat 2 (5 Topik) */}
            <DepthFocus activeFrom={110} blurPx={5} dimOpacity={0.3}>
                <div
                    style={{
                        position: 'absolute',
                        top: 410,
                        left: 58,
                        right: 58,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 28,
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 22,
                            width: '100%',
                        }}
                    >
                        <SquashBounce delay={6}>
                            <CozyCard
                                bg="#FFF5F3"
                                padding="22px 24px"
                                style={{ width: 290, textAlign: 'center' }}
                            >
                                <FloatingAsset name="heart" size={145} bobAmp={6} />
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 28,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        marginTop: 8,
                                    }}
                                >
                                    Modal Cinta
                                </div>
                            </CozyCard>
                        </SquashBounce>

                        {showCatering && (
                            <SquashBounce delay={28} idleBob={false}>
                                <LibraryAsset name="cross" size={92} />
                            </SquashBounce>
                        )}

                        {showCatering && (
                            <SquashBounce delay={30}>
                                <CozyCard
                                    bg="#FFF9EC"
                                    padding="20px 22px"
                                    style={{ width: 410, textAlign: 'center' }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'flex-end',
                                            justifyContent: 'center',
                                            gap: 6,
                                        }}
                                    >
                                        <LibraryAsset name="catering_buffet" size={185} />
                                        <LibraryAsset name="catering_cloche" size={125} />
                                    </div>
                                    <div
                                        style={{
                                            marginTop: 10,
                                            background: COZY.gold,
                                            border: `3px solid ${COZY.brown}`,
                                            borderRadius: 14,
                                            padding: '6px 14px',
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 24,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                            transform: `scale(${billPop})`,
                                        }}
                                    >
                                        Tagihan Katering &amp; Acara
                                    </div>
                                </CozyCard>
                            </SquashBounce>
                        )}
                    </div>

                    {showFiveTopics && (
                        <SquashBounce delay={62}>
                            <CozyCard
                                bg="#FFFDF9"
                                padding="22px 32px"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 24,
                                    width: 820,
                                }}
                            >
                                <LibraryAsset name="checklist" size={125} />
                                <div style={{ textAlign: 'left', flex: 1 }}>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 34,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                        }}
                                    >
                                        5 Obrolan Wajib Kelar
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.body,
                                            fontSize: 25,
                                            fontWeight: 700,
                                            color: '#7A5B47',
                                            marginTop: 4,
                                        }}
                                    >
                                        Rumah • Gaji • Utang • Keluarga • Anak
                                    </div>
                                </div>
                                <LibraryAsset name="warning" size={94} />
                            </CozyCard>
                        </SquashBounce>
                    )}
                </div>
            </DepthFocus>

            {/* Beat 3: Overlay Hero Cincin + Stempel TUNDA DULU! */}
            {showTundaStamp && (
                <div
                    style={{
                        position: 'absolute',
                        top: 560,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        zIndex: 20,
                    }}
                >
                    <CozyCard
                        bg="#FFFDF9"
                        padding="34px 56px"
                        radius={38}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            position: 'relative',
                            transform: `scale(${0.82 + stampSpring * 0.18})`,
                        }}
                    >
                        <FloatingAsset name="ring" size={265} bobAmp={5} />
                        <div
                            style={{
                                position: 'absolute',
                                top: '42%',
                                background: COZY.coral,
                                color: '#FFFDF9',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 64,
                                fontWeight: 900,
                                padding: '12px 38px',
                                borderRadius: 24,
                                border: `6px solid ${COZY.brown}`,
                                boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                                transform: `rotate(-8deg) scale(${interpolate(stampSpring, [0, 1], [1.9, 1])})`,
                                letterSpacing: 2,
                                whiteSpace: 'nowrap',
                            }}
                        >
                            TUNDA DULU!
                        </div>
                    </CozyCard>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 02 — INTRO JEMBATAN (0..224 fr | Wanita)
 * "Banyak pasangan sibuk ngurusin warna seragam, tapi lupa ngobrolin hal yang
 *  justru paling sering bikin ribut setelah sah."
 * ========================================================================== */
export const Scene02: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showConflict = frame >= 80;
    const showBubble = frame >= 122;

    const swatches = ['#C7D8C6', '#E8C5C8', '#D8C7E8', '#F2D5A7'];

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.peach}
            bgTo={COZY.sand}
            shakeTrigger={82}
            shakeIntensity={12}
            ogiExpr={showConflict ? 'worried' : 'idle'}
            liaExpr={showConflict ? 'shock' : 'think'}
            liaHand={showConflict ? 'stop' : 'point'}
        >
            <MicroSfx at={10} type="pop" volume={0.28} />
            <MicroSfx at={82} type="nope" volume={0.34} />
            <MicroSfx at={122} type="bubble_chat" volume={0.32} />

            <EditorialHeader
                eyebrow="Realita Persiapan Nikah"
                title="Sibuk Urus"
                highlight="Estetika,"
                highlightColor={COZY.gold}
                top={165}
            />

            {/* Beat 1: Sibuk Warna Seragam (Blur saat Beat 2 masuk) */}
            <DepthFocus activeFrom={80} blurPx={4} dimOpacity={0.4}>
                <div
                    style={{
                        position: 'absolute',
                        top: 380,
                        left: 70,
                        right: 70,
                    }}
                >
                    <SquashBounce delay={8} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="24px 30px"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 20,
                            }}
                        >
                            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                <LibraryAsset name="batik" size={160} />
                                <LibraryAsset name="attire" size={160} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 32,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                    }}
                                >
                                    Warna Seragam Bridesmaid
                                </div>
                                <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
                                    {swatches.map((hex) => (
                                        <div
                                            key={hex}
                                            style={{
                                                width: 48,
                                                height: 48,
                                                borderRadius: 14,
                                                background: hex,
                                                border: `3px solid ${COZY.brown}`,
                                                boxShadow: `0 4px 0 ${THEME.colors.celShadow}`,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <LibraryAsset name="sparkle" size={82} />
                        </CozyCard>
                    </SquashBounce>
                </div>
            </DepthFocus>

            {/* Beat 2: Lupa Hal Paling Sering Bikin Ribut Setelah Sah */}
            {showConflict && (
                <div
                    style={{
                        position: 'absolute',
                        top: 610,
                        left: 68,
                        right: 68,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 16,
                    }}
                >
                    <SquashBounce delay={80} idleBob={false}>
                        <div
                            style={{
                                background: COZY.coral,
                                color: '#FFFDF9',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 32,
                                fontWeight: 900,
                                padding: '8px 26px',
                                borderRadius: 999,
                                border: `4px solid ${COZY.brown}`,
                                boxShadow: `0 7px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            TAPI LUPA BAHAS PEMICU RIBUT!
                        </div>
                    </SquashBounce>

                    <SquashBounce delay={88}>
                        <CozyCard
                            bg="#FFF4F2"
                            padding="18px 30px"
                            style={{
                                width: 880,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-around',
                            }}
                        >
                            <LibraryAsset name="fire" size={105} />
                            <FloatingAsset name="house_smoke" size={190} bobAmp={6} />
                            <LibraryAsset name="exclamation" size={105} />
                        </CozyCard>
                    </SquashBounce>

                    {showBubble && (
                        <div
                            style={{
                                width: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <ChatBubble
                                sender="Setelah Sah..."
                                message='"Loh, aku kira kita bakal tinggal misah dan keuangan dibagi dua?!"'
                                align="right"
                                delay={122}
                                accentColor={COZY.coral}
                            />
                        </div>
                    )}
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 03 — POIN 1: TEMPAT TINGGAL (0..376 fr | Pria)
 * ========================================================================== */
export const Scene03: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showOptionB = frame >= 106;
    const showConflict = frame >= 164;
    const showBubble2 = frame >= 245;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo={COZY.mint}
            topicStep={1}
            topicLabel="Tempat Tinggal"
            shakeTrigger={168}
            shakeIntensity={10}
            ogiExpr={showConflict ? 'worried' : 'think'}
            liaExpr={showConflict ? 'worried' : 'idle'}
            ogiHand={showConflict ? undefined : 'point'}
        >
            <MicroSfx at={12} type="ding" volume={0.3} />
            <MicroSfx at={70} type="pop" volume={0.28} />
            <MicroSfx at={108} type="pop" volume={0.28} />
            <MicroSfx at={168} type="bubble_chat" volume={0.3} />
            <MicroSfx at={245} type="nope" volume={0.3} />

            <EditorialHeader
                eyebrow="Obrolan Wajib #1"
                title="Tempat Tinggal"
                highlight="Setelah Nikah"
                highlightColor={COZY.gold}
                top={185}
            />

            {/* Beat 1 & 2: Perbandingan Ngontrak Mandiri vs Rumah Orang Tua */}
            <DepthFocus activeFrom={164} blurPx={3} dimOpacity={0.38}>
                <div
                    style={{
                        position: 'absolute',
                        top: 395,
                        left: 56,
                        right: 56,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 20,
                    }}
                >
                    <SquashBounce delay={12}>
                        <CozyCard
                            bg="#EFFBF8"
                            padding="24px 22px"
                            style={{ width: 415, textAlign: 'center' }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'flex-end',
                                }}
                            >
                                <FloatingAsset name="house_cozy" size={185} bobAmp={6} />
                                <LibraryAsset name="key" size={92} style={{ marginLeft: -18 }} />
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    marginTop: 10,
                                }}
                            >
                                Ngontrak Mandiri
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 22,
                                    fontWeight: 700,
                                    color: COZY.teal,
                                    marginTop: 4,
                                }}
                            >
                                Privasi &amp; aturan sendiri
                            </div>
                        </CozyCard>
                    </SquashBounce>

                    {showOptionB && (
                        <SquashBounce delay={106} idleBob={false}>
                            <div
                                style={{
                                    width: 78,
                                    height: 78,
                                    borderRadius: '50%',
                                    background: COZY.gold,
                                    border: `4px solid ${COZY.brown}`,
                                    boxShadow: `0 6px 0 ${THEME.colors.celShadow}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    flexShrink: 0,
                                }}
                            >
                                VS
                            </div>
                        </SquashBounce>
                    )}

                    {showOptionB && (
                        <SquashBounce delay={108}>
                            <CozyCard
                                bg="#FFF7EE"
                                padding="24px 22px"
                                style={{ width: 415, textAlign: 'center' }}
                            >
                                <FloatingAsset name="parents" size={190} bobAmp={6} phase={1.2} />
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 30,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        marginTop: 10,
                                    }}
                                >
                                    Rumah Orang Tua
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.body,
                                        fontSize: 22,
                                        fontWeight: 700,
                                        color: '#9A6340',
                                        marginTop: 4,
                                    }}
                                >
                                    Hemat, tapi butuh adaptasi
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}
                </div>
            </DepthFocus>

            {/* Beat 3: Skenario Konflik Nyata di Dapur Mertua */}
            {showConflict && (
                <div
                    style={{
                        position: 'absolute',
                        top: 660,
                        left: 64,
                        right: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14,
                    }}
                >
                    <SquashBounce delay={164} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFF4F2"
                            padding="16px 24px"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 18,
                            }}
                        >
                            <LibraryAsset name="house_smoke" size={110} />
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        display: 'inline-block',
                                        background: COZY.coral,
                                        color: '#FFFDF9',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 20,
                                        fontWeight: 800,
                                        padding: '4px 14px',
                                        borderRadius: 999,
                                        marginBottom: 8,
                                    }}
                                >
                                    KONFLIK NYATA — BULAN KE-1
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 30,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        lineHeight: 1.2,
                                    }}
                                >
                                    Drama Canggung di Dapur Mertua
                                </div>
                            </div>
                            <LibraryAsset name="clock" size={92} />
                        </CozyCard>
                    </SquashBounce>

                    <ChatBubble
                        sender="Di Dapur Pagi Hari"
                        message='"Kok jam segini belum masak? Piringnya biasa ditaruh di sini..."'
                        align="left"
                        delay={182}
                        accentColor={COZY.coral}
                    />

                    {showBubble2 && (
                        <ChatBubble
                            sender="Batin Menantu"
                            message='"Beda kebiasaan kecil tiap pagi bikin serba salah..."'
                            align="right"
                            delay={245}
                            accentColor={COZY.brown}
                        />
                    )}
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 04 — POIN 2: MANAJEMEN GAJI (0..437 fr | Wanita)
 * ========================================================================== */
export const Scene04: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showSplitOptions = frame >= 156;
    const showConflict = frame >= 210;
    const showSuspicion = frame >= 305;

    const drainPct = interpolate(frame, [220, 390], [100, 28], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.sand}
            bgTo={COZY.cream}
            topicStep={2}
            topicLabel="Manajemen Gaji"
            shakeTrigger={216}
            shakeIntensity={10}
            ogiExpr={showSuspicion ? 'shock' : 'idle'}
            liaExpr={showConflict ? 'worried' : 'think'}
            liaHand={showConflict ? 'stop' : 'point'}
        >
            <MicroSfx at={10} type="coin" volume={0.3} />
            <MicroSfx at={92} type="pop" volume={0.28} />
            <MicroSfx at={158} type="click" volume={0.28} />
            <MicroSfx at={214} type="bubble_chat" volume={0.3} />
            <MicroSfx at={305} type="nope" volume={0.3} />

            <EditorialHeader
                eyebrow="Obrolan Wajib #2"
                title="Manajemen Gaji &"
                highlight="Pengeluaran"
                highlightColor={COZY.teal}
                top={185}
            />

            {/* Beat 1 & 2: Gabung 1 Rekening (bank_book) vs Patungan Per Pos (mbanking_phone) */}
            <DepthFocus activeFrom={210} blurPx={3} dimOpacity={0.38}>
                <div
                    style={{
                        position: 'absolute',
                        top: 395,
                        left: 60,
                        right: 60,
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 26,
                    }}
                >
                    <SquashBounce delay={12}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="24px 24px"
                            style={{ width: 455, textAlign: 'center' }}
                        >
                            <FloatingAsset name="bank_book" size={185} bobAmp={6} />
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    marginTop: 10,
                                }}
                            >
                                Gabung 1 Rekening
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 22,
                                    fontWeight: 700,
                                    color: '#7A5B47',
                                    marginTop: 4,
                                }}
                            >
                                Transparan penuh satu pintu
                            </div>
                        </CozyCard>
                    </SquashBounce>

                    {showSplitOptions && (
                        <SquashBounce delay={156}>
                            <CozyCard
                                bg="#EFFBF8"
                                padding="24px 24px"
                                style={{ width: 455, textAlign: 'center' }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'flex-end',
                                    }}
                                >
                                    <FloatingAsset name="mbanking_phone" size={185} bobAmp={6} phase={1.1} />
                                    <LibraryAsset name="piggybank" size={105} style={{ marginLeft: -16 }} />
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 30,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        marginTop: 10,
                                    }}
                                >
                                    Patungan Per Pos
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.body,
                                        fontSize: 22,
                                        fontWeight: 700,
                                        color: COZY.teal,
                                        marginTop: 4,
                                    }}
                                >
                                    Jelas jatah rumah &amp; pribadi
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}
                </div>
            </DepthFocus>

            {/* Beat 3: Skenario Konflik Akhir Bulan Saling Curiga */}
            {showConflict && (
                <div
                    style={{
                        position: 'absolute',
                        top: 685,
                        left: 64,
                        right: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14,
                    }}
                >
                    <SquashBounce delay={210} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard bg="#FFF8EE" padding="20px 28px" style={{ width: '100%' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: 12,
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <LibraryAsset name="wallet" size={76} />
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 28,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                        }}
                                    >
                                        Saldo Rumah Tangga (Akhir Bulan)
                                    </div>
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 30,
                                        fontWeight: 900,
                                        color: COZY.coral,
                                    }}
                                >
                                    {Math.round(drainPct)}%
                                </div>
                            </div>
                            <div
                                style={{
                                    width: '100%',
                                    height: 22,
                                    borderRadius: 99,
                                    background: '#F0E4D4',
                                    border: `3px solid ${COZY.brown}`,
                                    overflow: 'hidden',
                                }}
                            >
                                <div
                                    style={{
                                        width: `${drainPct}%`,
                                        height: '100%',
                                        background: drainPct < 55 ? COZY.coral : COZY.gold,
                                    }}
                                />
                            </div>
                        </CozyCard>
                    </SquashBounce>

                    <ChatBubble
                        sender="Akhir Bulan..."
                        message='"Kok uangnya habis buat nongkrong? Transfer ke orang tua nggak bilang dulu?"'
                        align="left"
                        delay={238}
                        accentColor={COZY.coral}
                    />

                    {showSuspicion && (
                        <SquashBounce delay={305} idleBob={false} style={{ width: '100%' }}>
                            <div
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 16,
                                    background: COZY.coral,
                                    color: '#FFFDF9',
                                    border: `4px solid ${COZY.brown}`,
                                    borderRadius: 24,
                                    padding: '14px 28px',
                                    boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                }}
                            >
                                <LibraryAsset name="question" size={52} celShadow={false} />
                                HAL SEPELE JADI SALING CURIGA!
                                <LibraryAsset name="warning" size={52} celShadow={false} />
                            </div>
                        </SquashBounce>
                    )}
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 05 — POIN 3: UTANG LAMA & CICILAN (0..404 fr | Pria)
 * ========================================================================== */
export const Scene05: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const showShock = frame >= 216;
    const sliceAnim = spring({
        fps,
        frame: Math.max(0, frame - 275),
        config: THEME.spring.snappy,
    });

    const cutRatio = interpolate(sliceAnim, [0, 1], [0, 50], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo="#FBE4DF"
            topicStep={3}
            topicLabel="Utang Lama"
            shakeTrigger={275}
            shakeIntensity={14}
            ogiExpr={showShock ? 'shock' : 'think'}
            liaExpr={showShock ? 'shock' : 'worried'}
            ogiHand={showShock ? 'stop' : 'point'}
            bothActive={frame >= 275}
        >
            <ImpactFlash triggerFrame={275} color="#FFE5E0" />
            <MicroSfx at={10} type="stamp" volume={0.3} />
            <MicroSfx at={70} type="tick" volume={0.28} />
            <MicroSfx at={112} type="tick" volume={0.28} />
            <MicroSfx at={152} type="click" volume={0.28} />
            <MicroSfx at={220} type="riser" volume={0.3} />
            <MicroSfx at={275} type="nope" volume={0.36} />

            <EditorialHeader
                eyebrow="Obrolan Wajib #3"
                title="Utang Lama &"
                highlight="Cicilan"
                highlightColor={COZY.coral}
                top={185}
            />

            {/* Beat 1 & 2: Checklist Transparansi Utang */}
            <DepthFocus activeFrom={216} blurPx={3} dimOpacity={0.38}>
                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: 64,
                        right: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 44,
                        }}
                    >
                        <SquashBounce delay={12}>
                            <FloatingAsset name="creditcard" size={180} bobAmp={6} />
                        </SquashBounce>
                        <SquashBounce delay={22}>
                            <FloatingAsset name="bill" size={180} bobAmp={6} phase={1.3} />
                        </SquashBounce>
                    </div>

                    <div style={{ width: 880 }}>
                        <ChecklistCard
                            items={[
                                { label: 'Cicilan Kartu Kredit & KTA', checkAt: 68 },
                                { label: 'Tagihan Paylater & Pinjaman', checkAt: 112 },
                                { label: 'Tanggungan Sebelum Menikah', checkAt: 152 },
                            ]}
                        />
                    </div>
                </div>
            </DepthFocus>

            {/* Beat 3: Kaget Setelah Akad — Setengah Gaji Langsung Habis! */}
            {showShock && (
                <div
                    style={{
                        position: 'absolute',
                        top: 685,
                        left: 64,
                        right: 64,
                        zIndex: 18,
                    }}
                >
                    <SquashBounce delay={216} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard bg="#FFFDF9" padding="30px 34px" radius={34} style={{ width: '100%' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: 18,
                                }}
                            >
                                <div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 22,
                                            fontWeight: 800,
                                            color: COZY.coral,
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        Skenario Kaget Setelah Akad
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 38,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                        }}
                                    >
                                        Gaji Bulanan Langsung Terpotong!
                                    </div>
                                </div>
                                <LibraryAsset name="exclamation" size={96} />
                            </div>

                            <div
                                style={{
                                    width: '100%',
                                    height: 76,
                                    borderRadius: 20,
                                    border: `4px solid ${COZY.brown}`,
                                    background: '#EFFBF8',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    boxShadow: `0 6px 0 ${THEME.colors.celShadow}`,
                                }}
                            >
                                <div
                                    style={{
                                        width: `${cutRatio}%`,
                                        height: '100%',
                                        background: COZY.coral,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#FFFDF9',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 26,
                                        fontWeight: 900,
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {cutRatio > 25 ? '-50% TAGIHAN LAMA' : ''}
                                </div>
                                <div
                                    style={{
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: COZY.brown,
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 26,
                                        fontWeight: 900,
                                    }}
                                >
                                    Sisa Biaya Hidup
                                </div>
                            </div>

                            <div
                                style={{
                                    marginTop: 18,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.body,
                                        fontSize: 24,
                                        fontWeight: 700,
                                        color: '#7A5B47',
                                    }}
                                >
                                    Lebih baik jujur di depan daripada kecewa setelah sah.
                                </div>
                                <LibraryAsset name="fire" size={72} />
                            </div>
                        </CozyCard>
                    </SquashBounce>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 06 — POIN 4: BATAS CAMPUR TANGAN KELUARGA (0..415 fr | Wanita)
 * ========================================================================== */
export const Scene06: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const boundaryBlur = frame >= 214;
    const showWar = frame >= 265;

    const fenceOpacity = interpolate(frame, [214, 248], [1, 0.22], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.peach}
            bgTo={COZY.cream}
            topicStep={4}
            topicLabel="Batas Keluarga"
            shakeTrigger={265}
            shakeIntensity={12}
            ogiExpr={boundaryBlur ? 'worried' : 'idle'}
            liaExpr={boundaryBlur ? 'shock' : 'smug'}
            liaHand={boundaryBlur ? 'stop' : 'point'}
        >
            <MicroSfx at={10} type="whoosh" volume={0.28} />
            <MicroSfx at={82} type="scribble" volume={0.28} />
            <MicroSfx at={220} type="nope" volume={0.32} />
            <MicroSfx at={270} type="bubble_chat" volume={0.32} />

            <EditorialHeader
                eyebrow="Obrolan Wajib #4"
                title="Batas Campur Tangan"
                highlight="Keluarga"
                highlightColor={COZY.gold}
                top={185}
            />

            {/* Beat 1 & 2: Diagram Batas Sehat (Orang Tua | Pagar | Rumah Tangga | Pagar | Keluarga Besar) */}
            <div
                style={{
                    position: 'absolute',
                    top: 405,
                    left: 40,
                    right: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <SquashBounce delay={18}>
                    <div style={{ textAlign: 'center', width: 245 }}>
                        <FloatingAsset name="parents" size={200} bobAmp={5} />
                        <div
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 24,
                                fontWeight: 900,
                                color: COZY.brown,
                                marginTop: 6,
                            }}
                        >
                            Keluarga A
                        </div>
                    </div>
                </SquashBounce>

                <div style={{ opacity: fenceOpacity }}>
                    <LibraryAsset name="fence" size={110} />
                </div>

                <SquashBounce delay={10}>
                    <div style={{ position: 'relative', textAlign: 'center' }}>
                        <CozyCard
                            bg={boundaryBlur ? '#FFF4F2' : '#EFFBF8'}
                            padding="22px 24px"
                            radius={999}
                            style={{
                                width: 225,
                                height: 225,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <LibraryAsset
                                name={boundaryBlur ? 'house_smoke' : 'house_cozy'}
                                size={145}
                            />
                        </CozyCard>
                        <SketchAnnotate
                            type="circle"
                            delay={82}
                            color={boundaryBlur ? COZY.coral : COZY.teal}
                            width={275}
                            height={240}
                            style={{
                                position: 'absolute',
                                top: -8,
                                left: -25,
                            }}
                        />
                        <div
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 24,
                                fontWeight: 900,
                                color: boundaryBlur ? COZY.coral : COZY.teal,
                                marginTop: 10,
                            }}
                        >
                            {boundaryBlur ? 'BATAS KABUR!' : 'Ruang Suami-Istri'}
                        </div>
                    </div>
                </SquashBounce>

                <div style={{ opacity: fenceOpacity }}>
                    <LibraryAsset name="fence" size={110} />
                </div>

                <SquashBounce delay={26}>
                    <div style={{ textAlign: 'center', width: 245 }}>
                        <FloatingAsset name="family_group" size={200} bobAmp={5} phase={1.5} />
                        <div
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 24,
                                fontWeight: 900,
                                color: COZY.brown,
                                marginTop: 6,
                            }}
                        >
                            Keluarga B
                        </div>
                    </div>
                </SquashBounce>
            </div>

            {/* Beat 3: Ribut Kecil Melebar Jadi Perang Dingin 2 Keluarga Besar */}
            {boundaryBlur && (
                <div
                    style={{
                        position: 'absolute',
                        top: 725,
                        left: 64,
                        right: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 16,
                    }}
                >
                    <SquashBounce delay={220} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFF4F2"
                            padding="22px 30px"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 18,
                            }}
                        >
                            <LibraryAsset name="warning" size={88} />
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 32,
                                        fontWeight: 900,
                                        color: COZY.coral,
                                    }}
                                >
                                    PERANG DINGIN 2 KELUARGA BESAR
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.body,
                                        fontSize: 24,
                                        fontWeight: 700,
                                        color: COZY.brown,
                                        marginTop: 4,
                                    }}
                                >
                                    Ribut kecil berdua melebar ke mana-mana
                                </div>
                            </div>
                            <LibraryAsset name="fire" size={88} />
                        </CozyCard>
                    </SquashBounce>

                    {showWar && (
                        <ChatBubble
                            sender="Grup Keluarga Besar"
                            message='"Tante dengar kalian lagi ribut? Harusnya dari awal ikut saran keluarga!"'
                            align="right"
                            delay={265}
                            accentColor={COZY.coral}
                        />
                    )}
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 07 — POIN 5: RENCANA PUNYA ANAK (0..339 fr | Pria)
 * ========================================================================== */
export const Scene07: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showQ1 = frame >= 60;
    const showQ2 = frame >= 98;
    const showQ3 = frame >= 126;
    const showPressure = frame >= 194;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.sky}
            bgTo={COZY.cream}
            topicStep={5}
            topicLabel="Rencana Anak"
            shakeTrigger={198}
            shakeIntensity={10}
            ogiExpr={showPressure ? 'worried' : 'think'}
            liaExpr={showPressure ? 'worried' : 'idle'}
            ogiHand={showPressure ? undefined : 'point'}
        >
            <MicroSfx at={12} type="ding" volume={0.3} />
            <MicroSfx at={62} type="pop" volume={0.28} />
            <MicroSfx at={100} type="click" volume={0.28} />
            <MicroSfx at={128} type="tick" volume={0.28} />
            <MicroSfx at={198} type="nope" volume={0.32} />

            <EditorialHeader
                eyebrow="Obrolan Wajib #5"
                title="Rencana"
                highlight="Punya Anak"
                highlightColor={COZY.teal}
                top={185}
            />

            {/* Baris Ilustrasi Baby Props */}
            <div
                style={{
                    position: 'absolute',
                    top: 385,
                    left: 80,
                    right: 80,
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'flex-end',
                }}
            >
                <SquashBounce delay={10}>
                    <FloatingAsset name="stroller" size={185} bobAmp={6} />
                </SquashBounce>
                <SquashBounce delay={20}>
                    <FloatingAsset name="pacifier" size={145} bobAmp={7} phase={1.2} />
                </SquashBounce>
                <SquashBounce delay={30}>
                    <FloatingAsset name="baby_shoes" size={160} bobAmp={6} phase={2.1} />
                </SquashBounce>
            </div>

            {/* Beat 2: 3 Pertanyaan Kunci (Staggered tepat di timing suara!) */}
            <DepthFocus activeFrom={194} blurPx={3} dimOpacity={0.35}>
                <div
                    style={{
                        position: 'absolute',
                        top: 635,
                        left: 74,
                        right: 74,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 18,
                    }}
                >
                    {showQ1 && (
                        <SquashBounce delay={60} idleBob={false} style={{ width: '100%' }}>
                            <CozyCard
                                bg="#FFFDF9"
                                padding="20px 28px"
                                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 20 }}
                            >
                                <LibraryAsset name="clock" size={66} />
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 32,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                    }}
                                >
                                    1. Kapan siap punya anak?
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}

                    {showQ2 && (
                        <SquashBounce delay={98} idleBob={false} style={{ width: '100%' }}>
                            <CozyCard
                                bg="#FFFDF9"
                                padding="20px 28px"
                                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 20 }}
                            >
                                <LibraryAsset name="baby_shoes" size={66} />
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 32,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                    }}
                                >
                                    2. Berapa jumlah anak yang diinginkan?
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}

                    {showQ3 && (
                        <SquashBounce delay={126} idleBob={false} style={{ width: '100%' }}>
                            <CozyCard
                                bg="#FFFDF9"
                                padding="20px 28px"
                                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 20 }}
                            >
                                <LibraryAsset name="heart" size={66} />
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 32,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                    }}
                                >
                                    3. Siapa ambil peran pengasuhan?
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}
                </div>
            </DepthFocus>

            {/* Beat 3: Beda Ekspektasi -> Tekanan Batin Bertahun-Tahun */}
            {showPressure && (
                <div
                    style={{
                        position: 'absolute',
                        top: 720,
                        left: 64,
                        right: 64,
                        zIndex: 18,
                    }}
                >
                    <SquashBounce delay={194} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard bg="#FFF4F2" padding="28px 32px" radius={32} style={{ width: '100%' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: 18,
                                    marginBottom: 18,
                                }}
                            >
                                <div
                                    style={{
                                        flex: 1,
                                        background: '#FFFDF9',
                                        border: `3px solid ${COZY.brown}`,
                                        borderRadius: 20,
                                        padding: '14px 18px',
                                        textAlign: 'center',
                                    }}
                                >
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 22,
                                            fontWeight: 800,
                                            color: '#7A5B47',
                                        }}
                                    >
                                        Ekspektasi A
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 28,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                            marginTop: 4,
                                        }}
                                    >
                                        &ldquo;Langsung punya!&rdquo;
                                    </div>
                                </div>
                                <LibraryAsset name="cross" size={64} />
                                <div
                                    style={{
                                        flex: 1,
                                        background: '#FFFDF9',
                                        border: `3px solid ${COZY.brown}`,
                                        borderRadius: 20,
                                        padding: '14px 18px',
                                        textAlign: 'center',
                                    }}
                                >
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 22,
                                            fontWeight: 800,
                                            color: '#7A5B47',
                                        }}
                                    >
                                        Ekspektasi B
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 28,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                            marginTop: 4,
                                        }}
                                    >
                                        &ldquo;Tunda 2 tahun&rdquo;
                                    </div>
                                </div>
                            </div>

                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 14,
                                    background: COZY.coral,
                                    color: '#FFFDF9',
                                    borderRadius: 18,
                                    border: `3px solid ${COZY.brown}`,
                                    padding: '12px 20px',
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 28,
                                    fontWeight: 900,
                                }}
                            >
                                <LibraryAsset name="warning" size={46} celShadow={false} />
                                Diam-diam Jadi Tekanan Batin Bertahun-Tahun
                            </div>
                        </CozyCard>
                    </SquashBounce>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 08 — PENUTUP & SOFT CTA (0..266 fr | Wanita)
 * "Obrolannya memang nggak romantis, tapi justru ini yang bikin rumah tangga
 *  tetap tenang. Simpan video ini dan kirim ke pasanganmu buat bahan obrolan
 *  akhir pekan ini."
 * ========================================================================== */
export const Scene08: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showCta = frame >= 146;
    const pulse = 1 + Math.sin(frame * 0.16) * 0.03;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo={COZY.mint}
            showRays={true}
            ogiExpr="happy"
            liaExpr="happy"
            ogiHand={showCta ? 'thumbs_up' : 'wave'}
            liaHand={showCta ? 'ok' : 'wave'}
            bothActive={true}
        >
            <ParticleBurst
                triggerFrame={150}
                x={540}
                y={780}
                colors={[COZY.gold, COZY.teal, COZY.coral]}
                count={22}
            />
            <MicroSfx at={12} type="chime_cta" volume={0.3} />
            <MicroSfx at={74} type="ding" volume={0.28} />
            <MicroSfx at={150} type="pop" volume={0.3} />
            <MicroSfx at={190} type="chime_cta" volume={0.32} />

            <EditorialHeader
                eyebrow="Kunci Rumah Tangga Tenang"
                title="Obrolan Dewasa ="
                highlight="Nikah Tenang"
                highlightColor={COZY.teal}
                top={165}
            />

            {/* Beat 1: Rumah Tangga Tetap Tenang */}
            <DepthFocus activeFrom={146} blurPx={4} dimOpacity={0.3}>
                <div
                    style={{
                        position: 'absolute',
                        top: 395,
                        left: 80,
                        right: 80,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <SquashBounce delay={10}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="34px 48px"
                            radius={36}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 32,
                            }}
                        >
                            <LibraryAsset name="sparkle" size={96} />
                            <FloatingAsset name="house_cozy" size={240} bobAmp={7} />
                            <LibraryAsset name="check" size={110} />
                        </CozyCard>
                    </SquashBounce>

                    <SquashBounce delay={66} idleBob={false}>
                        <div
                            style={{
                                background: COZY.teal,
                                color: '#FFFDF9',
                                border: `4px solid ${COZY.brown}`,
                                borderRadius: 999,
                                padding: '12px 34px',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 32,
                                fontWeight: 900,
                                boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            Kelar Sebelum Lamaran = Hati Lebih Tenang
                        </div>
                    </SquashBounce>
                </div>
            </DepthFocus>

            {/* Beat 2: Soft CTA — Kopi + Kalender Akhir Pekan + Simpan & Kirim Pasangan */}
            {showCta && (
                <div
                    style={{
                        position: 'absolute',
                        top: 410,
                        left: 64,
                        right: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 26,
                        zIndex: 20,
                    }}
                >
                    <SquashBounce delay={146} idleBob={false}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="30px 42px"
                            radius={36}
                            style={{
                                width: 880,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                            }}
                        >
                            <div
                                style={{
                                    background: COZY.gold,
                                    color: COZY.brown,
                                    border: `3px solid ${COZY.brown}`,
                                    borderRadius: 999,
                                    padding: '6px 24px',
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 24,
                                    fontWeight: 900,
                                    marginBottom: 18,
                                }}
                            >
                                AGENDA OBROLAN AKHIR PEKAN INI
                            </div>

                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 48,
                                }}
                            >
                                <FloatingAsset name="coffee_cup" size={220} bobAmp={6} />
                                <LibraryAsset name="heart" size={92} />
                                <FloatingAsset name="weekend_calendar" size={225} bobAmp={6} phase={1.4} />
                            </div>
                        </CozyCard>
                    </SquashBounce>

                    {/* Dual Tombol CTA Simpan & Kirim */}
                    <SquashBounce delay={172} idleBob={false}>
                        <div
                            style={{
                                display: 'flex',
                                gap: 24,
                                transform: `scale(${pulse})`,
                            }}
                        >
                            <div
                                style={{
                                    background: COZY.gold,
                                    border: `4px solid ${COZY.brown}`,
                                    borderRadius: 24,
                                    padding: '16px 32px',
                                    boxShadow: `0 9px 0 ${THEME.colors.celShadow}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 14,
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                }}
                            >
                                <LibraryAsset name="bookmark" size={52} celShadow={false} />
                                SIMPAN VIDEO
                            </div>

                            <div
                                style={{
                                    background: COZY.teal,
                                    border: `4px solid ${COZY.brown}`,
                                    borderRadius: 24,
                                    padding: '16px 32px',
                                    boxShadow: `0 9px 0 ${THEME.colors.celShadow}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 14,
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: '#FFFDF9',
                                }}
                            >
                                <LibraryAsset name="share" size={52} celShadow={false} />
                                KIRIM PASANGAN
                            </div>
                        </div>
                    </SquashBounce>
                </div>
            )}
        </EditorialStage>
    );
};

export const SCENE_COMPONENTS: Record<string, React.FC<SceneComponentProps>> = {
    scene_01: Scene01,
    scene_02: Scene02,
    scene_03: Scene03,
    scene_04: Scene04,
    scene_05: Scene05,
    scene_06: Scene06,
    scene_07: Scene07,
    scene_08: Scene08,
};
