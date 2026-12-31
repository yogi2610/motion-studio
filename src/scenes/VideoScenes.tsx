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
    padding = '24px 28px',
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

/** Header topik konsisten di area atas */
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
    top = 180,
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
                left: 60,
                right: 60,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transform: `translateY(${(1 - pop) * -26}px) scale(${0.92 + pop * 0.08})`,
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
                        letterSpacing: 1.5,
                        padding: '8px 22px',
                        borderRadius: 999,
                        marginBottom: 12,
                        textTransform: 'uppercase',
                    }}
                >
                    {eyebrow}
                </div>
            )}
            <div
                style={{
                    fontFamily: THEME.fonts.heading,
                    fontSize: 54,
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
                            color: highlightColor === COZY.coral || highlightColor === COZY.teal ? '#FFFDF9' : COZY.brown,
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
                    marginTop: 12,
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
    topicTotal?: number;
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
    topicTotal = 3,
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
                <TopicProgressBar current={topicStep} total={topicTotal} label={topicLabel} />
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
    size = 220,
    bobAmp = 7,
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
 * SCENE 01 — HOOK (0..208 fr | Ogi)
 * "Banyak rumah tangga retak bukan karena rezekinya seret,
 *  tapi karena suami salah urutan prioritas nafkah."
 * ========================================================================== */
export const Scene01: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const showCross = frame >= 52;
    const showScaleHero = frame >= 106;

    const stampSpring = spring({
        fps,
        frame: Math.max(0, frame - 108),
        config: { damping: 11, stiffness: 250, mass: 0.7 },
    });

    const scaleTilt = showScaleHero
        ? Math.sin((frame - 106) * 0.14) * 9 - 8
        : 0;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo={COZY.peach}
            showRays={showScaleHero}
            shakeTrigger={108}
            shakeIntensity={16}
            ogiExpr={showScaleHero ? 'shock' : 'worried'}
            liaExpr={showScaleHero ? 'shock' : 'worried'}
            ogiHand={showScaleHero ? 'stop' : 'point'}
            bothActive={showScaleHero}
        >
            <ImpactFlash triggerFrame={108} color="#FFF4E0" />
            {showScaleHero && <SpeedLines opacity={0.14} />}
            <ParticleBurst
                triggerFrame={108}
                x={540}
                y={760}
                colors={[COZY.coral, COZY.gold, '#FFFDF9']}
                count={20}
            />

            <MicroSfx at={4} type="pop" volume={0.3} />
            <MicroSfx at={52} type="nope" volume={0.32} />
            <MicroSfx at={108} type="stamp" volume={0.38} />

            {/* Judul Kinetik Besar Hook 0-3 Detik */}
            <div
                style={{
                    position: 'absolute',
                    top: 130,
                    left: 52,
                    right: 52,
                    textAlign: 'center',
                }}
            >
                <SquashBounce delay={0} idleBob={false}>
                    <div
                        style={{
                            fontFamily: THEME.fonts.heading,
                            fontSize: 64,
                            fontWeight: 900,
                            color: COZY.brown,
                            lineHeight: 1.06,
                            letterSpacing: -1.2,
                        }}
                    >
                        RUMAH TANGGA RETAK
                    </div>
                </SquashBounce>
                <SquashBounce delay={18} idleBob={false}>
                    <div
                        style={{
                            display: 'inline-block',
                            marginTop: 10,
                            background: COZY.coral,
                            color: '#FFFDF9',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 40,
                            fontWeight: 900,
                            padding: '8px 26px 12px',
                            borderRadius: 22,
                            border: `4px solid ${COZY.brown}`,
                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                            transform: 'rotate(-1.5deg)',
                        }}
                    >
                        BUKAN KARENA REZEKI SERET!
                    </div>
                </SquashBounce>
            </div>

            {/* Beat 1: Rumah Retak vs Dompet Seret (Blur saat Beat 2 masuk) */}
            <DepthFocus activeFrom={104} blurPx={5} dimOpacity={0.3}>
                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: 60,
                        right: 60,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 24,
                    }}
                >
                    <SquashBounce delay={6}>
                        <CozyCard
                            bg="#FFF4F2"
                            padding="24px 26px"
                            style={{ width: 380, textAlign: 'center' }}
                        >
                            <FloatingAsset name="house_smoke" size={190} bobAmp={6} />
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.coral,
                                    marginTop: 10,
                                }}
                            >
                                Konflik Rumah Tangga
                            </div>
                        </CozyCard>
                    </SquashBounce>

                    {showCross && (
                        <SquashBounce delay={52} idleBob={false}>
                            <LibraryAsset name="cross" size={92} />
                        </SquashBounce>
                    )}

                    {showCross && (
                        <SquashBounce delay={54}>
                            <CozyCard
                                bg="#FFFDF9"
                                padding="24px 26px"
                                style={{ width: 380, textAlign: 'center' }}
                            >
                                <FloatingAsset name="wallet" size={190} bobAmp={6} phase={1.2} />
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 30,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        marginTop: 10,
                                    }}
                                >
                                    Bukan Soal Rezeki
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}
                </div>
            </DepthFocus>

            {/* Beat 2: Timbangan Prioritas Miring + Stempel SALAH URUTAN PRIORITAS! */}
            {showScaleHero && (
                <div
                    style={{
                        position: 'absolute',
                        top: 465,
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
                        padding="30px 56px 38px"
                        radius={38}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            position: 'relative',
                            transform: `scale(${0.82 + stampSpring * 0.18})`,
                        }}
                    >
                        <div style={{ transform: `rotate(${scaleTilt}deg)` }}>
                            <LibraryAsset name="balance_scale" size={290} />
                        </div>
                        <GroundingShadow width={200} style={{ marginTop: 4 }} />
                        <div
                            style={{
                                marginTop: 18,
                                background: COZY.coral,
                                color: '#FFFDF9',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 44,
                                fontWeight: 900,
                                padding: '10px 34px',
                                borderRadius: 22,
                                border: `5px solid ${COZY.brown}`,
                                boxShadow: `0 10px 0 ${THEME.colors.celShadow}`,
                                transform: `rotate(-3deg) scale(${interpolate(stampSpring, [0, 1], [1.6, 1])})`,
                                whiteSpace: 'nowrap',
                            }}
                        >
                            SALAH URUTAN PRIORITAS!
                        </div>
                    </CozyCard>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 02 — MELURUSKAN MISKONSEPSI (0..383 fr | Lia)
 * "Sering banget muncul kalimat, 'suami tetap milik ibunya.' Akibat salah paham
 *  soal ini, nggak sedikit menantu dan mertua jadi saling tarik-menarik,
 *  padahal keduanya sama-sama punya kedudukan mulia."
 * ========================================================================== */
export const Scene02: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showTug = frame >= 145;
    const showNoble = frame >= 286;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.peach}
            bgTo={COZY.sand}
            showRays={showNoble}
            shakeTrigger={150}
            shakeIntensity={10}
            ogiExpr={showNoble ? 'happy' : 'worried'}
            liaExpr={showNoble ? 'happy' : showTug ? 'worried' : 'think'}
            liaHand={showNoble ? 'ok' : showTug ? 'stop' : 'point'}
            bothActive={showNoble}
        >
            <ParticleBurst
                triggerFrame={288}
                x={540}
                y={740}
                colors={[COZY.gold, COZY.teal, COZY.coral]}
                count={18}
            />
            <MicroSfx at={12} type="bubble_chat" volume={0.3} />
            <MicroSfx at={148} type="nope" volume={0.32} />
            <MicroSfx at={288} type="chime_cta" volume={0.32} />

            <EditorialHeader
                eyebrow="Luruskan Miskonsepsi"
                title="Salah Paham Soal"
                highlight="Peran Suami"
                highlightColor={COZY.gold}
                top={145}
            />

            {/* Beat 1: Miskonsepsi "Suami tetap milik ibunya" */}
            <DepthFocus activeFrom={284} blurPx={4} dimOpacity={0.28}>
                <div
                    style={{
                        position: 'absolute',
                        top: 350,
                        left: 64,
                        right: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 20,
                    }}
                >
                    <SquashBounce delay={12} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="20px 28px"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 22,
                            }}
                        >
                            <FloatingAsset name="mother" size={160} bobAmp={5} />
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        display: 'inline-block',
                                        background: COZY.gold,
                                        border: `3px solid ${COZY.brown}`,
                                        borderRadius: 999,
                                        padding: '4px 16px',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 20,
                                        fontWeight: 800,
                                        color: COZY.brown,
                                        marginBottom: 8,
                                    }}
                                >
                                    KALIMAT YANG SERING SALAH DIPAHAMI
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 36,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        lineHeight: 1.18,
                                    }}
                                >
                                    &ldquo;Suami tetap milik ibunya...&rdquo;
                                </div>
                            </div>
                            <LibraryAsset name="warning" size={86} />
                        </CozyCard>
                    </SquashBounce>

                    {/* Beat 2: Menantu vs Mertua Saling Tarik-Menarik */}
                    {showTug && (
                        <SquashBounce delay={145} idleBob={false} style={{ width: '100%' }}>
                            <CozyCard
                                bg="#FFF4F2"
                                padding="22px 28px"
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 14,
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-around',
                                        width: '100%',
                                    }}
                                >
                                    <div style={{ textAlign: 'center' }}>
                                        <LibraryAsset name="house_smoke" size={140} />
                                        <div
                                            style={{
                                                fontFamily: THEME.fonts.heading,
                                                fontSize: 24,
                                                fontWeight: 900,
                                                color: COZY.brown,
                                            }}
                                        >
                                            Menantu
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <LibraryAsset name="fire" size={105} />
                                        <div
                                            style={{
                                                background: COZY.coral,
                                                color: '#FFFDF9',
                                                border: `3px solid ${COZY.brown}`,
                                                borderRadius: 999,
                                                padding: '4px 18px',
                                                fontFamily: THEME.fonts.heading,
                                                fontSize: 22,
                                                fontWeight: 900,
                                                marginTop: 6,
                                            }}
                                        >
                                            SALING TARIK-MENARIK
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <LibraryAsset name="mother" size={140} />
                                        <div
                                            style={{
                                                fontFamily: THEME.fonts.heading,
                                                fontSize: 24,
                                                fontWeight: 900,
                                                color: COZY.brown,
                                            }}
                                        >
                                            Mertua
                                        </div>
                                    </div>
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}

                    {showTug && (
                        <ChatBubble
                            sender="Akibat Salah Paham"
                            message='"Padahal ibu dan istri bukanlah saingan..."'
                            align="right"
                            delay={185}
                            accentColor={COZY.coral}
                        />
                    )}
                </div>
            </DepthFocus>

            {/* Beat 3: Keduanya Sama-Sama Mulia */}
            {showNoble && (
                <div
                    style={{
                        position: 'absolute',
                        top: 500,
                        left: 74,
                        right: 74,
                        zIndex: 20,
                    }}
                >
                    <SquashBounce delay={286} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#EFFBF8"
                            padding="34px 36px"
                            radius={36}
                            style={{
                                width: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                textAlign: 'center',
                                gap: 16,
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                                <LibraryAsset name="sparkle" size={90} />
                                <FloatingAsset name="priority_ribbon" size={200} bobAmp={6} />
                                <LibraryAsset name="heart" size={95} />
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 40,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                }}
                            >
                                KEDUANYA SAMA-SAMA MULIA!
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 26,
                                    fontWeight: 700,
                                    color: COZY.teal,
                                }}
                            >
                                Masing-masing punya hak &amp; urutan yang adil.
                            </div>
                        </CozyCard>
                    </SquashBounce>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 03 — PRINSIP FIQIH & PRIORITAS #1: DIRI SENDIRI (0..312 fr | Ogi)
 * "Dalam prinsip fiqih, urutan prioritas nafkah itu sebenarnya jelas banget.
 *  Pertama, kebutuhan pokok diri sendiri, supaya suami kuat bekerja dan
 *  menanggung keluarga."
 * ========================================================================== */
export const Scene03: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showStep1 = frame >= 142;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo={COZY.mint}
            topicStep={1}
            topicTotal={3}
            topicLabel="Prioritas #1 — Diri Sendiri"
            ogiExpr={showStep1 ? 'smug' : 'happy'}
            liaExpr="idle"
            ogiHand={showStep1 ? 'point' : 'ok'}
        >
            <MicroSfx at={10} type="ding" volume={0.3} />
            <MicroSfx at={142} type="pop" volume={0.32} />
            <MicroSfx at={215} type="tick" volume={0.28} />

            <EditorialHeader
                eyebrow="Prinsip Fiqih Nafkah"
                title="Urutan Prioritas"
                highlight="Sangat Jelas"
                highlightColor={COZY.teal}
                top={180}
            />

            {/* Beat 1: Timbangan Seimbang + Medali Prioritas */}
            <DepthFocus activeFrom={140} blurPx={3} dimOpacity={0.34}>
                <div
                    style={{
                        position: 'absolute',
                        top: 395,
                        left: 74,
                        right: 74,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 44,
                    }}
                >
                    <SquashBounce delay={10}>
                        <FloatingAsset name="balance_scale" size={235} bobAmp={6} />
                    </SquashBounce>
                    <SquashBounce delay={26}>
                        <FloatingAsset name="priority_ribbon" size={215} bobAmp={6} phase={1.3} />
                    </SquashBounce>
                </div>
            </DepthFocus>

            {/* Beat 2: Prioritas #1 — Kebutuhan Pokok Diri Sendiri */}
            {showStep1 && (
                <div
                    style={{
                        position: 'absolute',
                        top: 560,
                        left: 64,
                        right: 64,
                        zIndex: 20,
                    }}
                >
                    <SquashBounce delay={142} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="30px 34px"
                            radius={34}
                            style={{ width: '100%' }}
                        >
                            <div
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    background: COZY.gold,
                                    border: `4px solid ${COZY.brown}`,
                                    borderRadius: 999,
                                    padding: '6px 24px',
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 26,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    marginBottom: 20,
                                }}
                            >
                                PRIORITAS #1
                            </div>

                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 28,
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                                    <FloatingAsset name="coin_jar" size={190} bobAmp={5} />
                                    <LibraryAsset name="wallet" size={105} style={{ marginLeft: -22 }} />
                                </div>

                                <div style={{ flex: 1 }}>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 38,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                            lineHeight: 1.15,
                                        }}
                                    >
                                        Kebutuhan Pokok Diri Sendiri
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.body,
                                            fontSize: 25,
                                            fontWeight: 700,
                                            color: '#7A5B47',
                                            marginTop: 10,
                                            lineHeight: 1.35,
                                        }}
                                    >
                                        Supaya suami sehat, kuat bekerja &amp; mampu menanggung keluarga.
                                    </div>
                                </div>
                            </div>
                        </CozyCard>
                    </SquashBounce>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 04 — PRIORITAS #2: NAFKAH WAJIB ISTRI & ANAK (0..219 fr | Lia)
 * "Kedua, nafkah wajib untuk istri dan anak, seperti pangan, sandang,
 *  dan tempat tinggal yang layak."
 * ========================================================================== */
export const Scene04: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showPangan = frame >= 100;
    const showSandang = frame >= 126;
    const showPapan = frame >= 150;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.sand}
            bgTo={COZY.cream}
            topicStep={2}
            topicTotal={3}
            topicLabel="Prioritas #2 — Istri & Anak"
            ogiExpr="happy"
            liaExpr="happy"
            liaHand="point"
        >
            <MicroSfx at={10} type="ding" volume={0.3} />
            <MicroSfx at={100} type="pop" volume={0.28} />
            <MicroSfx at={126} type="tick" volume={0.28} />
            <MicroSfx at={150} type="click" volume={0.3} />

            <EditorialHeader
                eyebrow="Prioritas #2 — Wajib Utama"
                title="Nafkah Wajib"
                highlight="Istri & Anak"
                highlightColor={COZY.coral}
                top={180}
            />

            {/* Hero Amplop Nafkah + Stroller + Hati */}
            <div
                style={{
                    position: 'absolute',
                    top: 385,
                    left: 64,
                    right: 64,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 36,
                }}
            >
                <SquashBounce delay={10}>
                    <FloatingAsset name="money_envelope" size={200} bobAmp={6} />
                </SquashBounce>
                <SquashBounce delay={20}>
                    <FloatingAsset name="heart" size={115} bobAmp={5} phase={1.0} />
                </SquashBounce>
                <SquashBounce delay={28}>
                    <FloatingAsset name="stroller" size={190} bobAmp={6} phase={1.8} />
                </SquashBounce>
            </div>

            {/* 3 Pilar Hak Dasar: Pangan, Sandang, Tempat Tinggal Layak */}
            <div
                style={{
                    position: 'absolute',
                    top: 660,
                    left: 56,
                    right: 56,
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 20,
                }}
            >
                {showPangan && (
                    <SquashBounce delay={100} idleBob={false}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="22px 20px"
                            style={{ width: 295, textAlign: 'center' }}
                        >
                            <LibraryAsset name="catering_cloche" size={130} />
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    marginTop: 8,
                                }}
                            >
                                Pangan
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 21,
                                    fontWeight: 700,
                                    color: '#7A5B47',
                                }}
                            >
                                Makan &amp; gizi harian
                            </div>
                        </CozyCard>
                    </SquashBounce>
                )}

                {showSandang && (
                    <SquashBounce delay={126} idleBob={false}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="22px 20px"
                            style={{ width: 295, textAlign: 'center' }}
                        >
                            <LibraryAsset name="attire" size={130} />
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    marginTop: 8,
                                }}
                            >
                                Sandang
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 21,
                                    fontWeight: 700,
                                    color: '#7A5B47',
                                }}
                            >
                                Pakaian yang pantas
                            </div>
                        </CozyCard>
                    </SquashBounce>
                )}

                {showPapan && (
                    <SquashBounce delay={150} idleBob={false}>
                        <CozyCard
                            bg="#EFFBF8"
                            padding="22px 20px"
                            style={{ width: 295, textAlign: 'center' }}
                        >
                            <LibraryAsset name="house_cozy" size={130} />
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 28,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    marginTop: 8,
                                }}
                            >
                                Tempat Tinggal
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 21,
                                    fontWeight: 700,
                                    color: COZY.teal,
                                }}
                            >
                                Aman &amp; layak huni
                            </div>
                        </CozyCard>
                    </SquashBounce>
                )}
            </div>
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 05 — PRIORITAS #3: MEMBANTU ORANG TUA (0..328 fr | Ogi)
 * "Ketiga, baru membantu orang tua. Ini juga wajib dipenuhi kalau orang tua
 *  memang tidak mampu atau sedang berkekurangan, diambil dari kelebihan
 *  setelah kebutuhan pokok rumah tangga terpenuhi."
 * ========================================================================== */
export const Scene05: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showCondition = frame >= 84;
    const showFlow = frame >= 208;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.sky}
            bgTo={COZY.cream}
            topicStep={3}
            topicTotal={3}
            topicLabel="Prioritas #3 — Orang Tua"
            ogiExpr={showFlow ? 'happy' : 'think'}
            liaExpr="happy"
            ogiHand={showFlow ? 'thumbs_up' : 'point'}
        >
            <MicroSfx at={10} type="coin" volume={0.3} />
            <MicroSfx at={86} type="pop" volume={0.28} />
            <MicroSfx at={210} type="ding" volume={0.3} />

            <EditorialHeader
                eyebrow="Prioritas #3"
                title="Membantu"
                highlight="Orang Tua"
                highlightColor={COZY.gold}
                top={180}
            />

            {/* Beat 1: Orang Tua + Amplop Kasih */}
            <div
                style={{
                    position: 'absolute',
                    top: 380,
                    left: 64,
                    right: 64,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 36,
                }}
            >
                <SquashBounce delay={10}>
                    <FloatingAsset name="parents" size={215} bobAmp={6} />
                </SquashBounce>
                <SquashBounce delay={22}>
                    <FloatingAsset name="money_envelope" size={185} bobAmp={6} phase={1.3} />
                </SquashBounce>
            </div>

            {/* Beat 2: Kondisi Wajib bila Orang Tua Tidak Mampu */}
            {showCondition && (
                <div
                    style={{
                        position: 'absolute',
                        top: 660,
                        left: 64,
                        right: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 16,
                    }}
                >
                    <SquashBounce delay={84} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="20px 28px"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 20,
                            }}
                        >
                            <LibraryAsset name="lightbulb" size={82} />
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 30,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                    }}
                                >
                                    Wajib bila Orang Tua Berkekurangan
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.body,
                                        fontSize: 23,
                                        fontWeight: 700,
                                        color: '#7A5B47',
                                        marginTop: 4,
                                    }}
                                >
                                    Ketika orang tua tidak mampu memenuhi kebutuhannya sendiri.
                                </div>
                            </div>
                        </CozyCard>
                    </SquashBounce>

                    {/* Beat 3: Diambil dari Kelebihan Setelah Kebutuhan Pokok Rumah Tangga */}
                    {showFlow && (
                        <SquashBounce delay={208} idleBob={false} style={{ width: '100%' }}>
                            <CozyCard
                                bg="#EFFBF8"
                                padding="20px 26px"
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: 16,
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12,
                                        flex: 1,
                                    }}
                                >
                                    <LibraryAsset name="house_cozy" size={84} />
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 25,
                                            fontWeight: 900,
                                            color: COZY.teal,
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        Pokok Rumah Tangga Terpenuhi
                                    </div>
                                </div>

                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 34,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                    }}
                                >
                                    ➜
                                </div>

                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12,
                                        flex: 1,
                                    }}
                                >
                                    <LibraryAsset name="coin_jar" size={84} />
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 25,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        Kelebihan untuk Orang Tua
                                    </div>
                                </div>
                            </CozyCard>
                        </SquashBounce>
                    )}
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 06 — BERBAKTI TANPA MENELANTARKAN ISTRI (0..287 fr | Lia)
 * "Ingat, berbakti kepada ibu tetap wajib sepanjang hayat. Tapi bentuk bakti
 *  itu bukan berarti mengorbankan hak dasar istri, sampai dapur sendiri
 *  terabaikan."
 * ========================================================================== */
export const Scene06: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showWarning = frame >= 112;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo="#FBE4DF"
            shakeTrigger={116}
            shakeIntensity={10}
            ogiExpr={showWarning ? 'worried' : 'happy'}
            liaExpr={showWarning ? 'shock' : 'happy'}
            liaHand={showWarning ? 'stop' : 'ok'}
        >
            <MicroSfx at={10} type="ding" volume={0.3} />
            <MicroSfx at={114} type="nope" volume={0.34} />

            <EditorialHeader
                eyebrow="Prinsip Seimbang"
                title="Berbakti Tanpa"
                highlight="Menelantarkan"
                highlightColor={COZY.coral}
                top={155}
            />

            {/* Beat 1: Berbakti kepada Ibu Wajib Sepanjang Hayat */}
            <DepthFocus activeFrom={112} blurPx={3} dimOpacity={0.4}>
                <div
                    style={{
                        position: 'absolute',
                        top: 370,
                        left: 64,
                        right: 64,
                    }}
                >
                    <SquashBounce delay={10} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFFDF9"
                            padding="24px 32px"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 26,
                            }}
                        >
                            <FloatingAsset name="mother" size={180} bobAmp={5} />
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        display: 'inline-block',
                                        background: COZY.teal,
                                        color: '#FFFDF9',
                                        border: `3px solid ${COZY.brown}`,
                                        borderRadius: 999,
                                        padding: '4px 16px',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 20,
                                        fontWeight: 800,
                                        marginBottom: 8,
                                    }}
                                >
                                    WAJIB SEPANJANG HAYAT
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 34,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        lineHeight: 1.18,
                                    }}
                                >
                                    Berbakti kepada Ibu Tetap Nomor Satu di Hati
                                </div>
                            </div>
                            <LibraryAsset name="heart" size={88} />
                        </CozyCard>
                    </SquashBounce>
                </div>
            </DepthFocus>

            {/* Beat 2: Tapi Bukan Mengorbankan Hak Dasar Istri */}
            {showWarning && (
                <div
                    style={{
                        position: 'absolute',
                        top: 660,
                        left: 64,
                        right: 64,
                        zIndex: 20,
                    }}
                >
                    <SquashBounce delay={112} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFF4F2"
                            padding="26px 32px"
                            radius={34}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 24,
                                position: 'relative',
                            }}
                        >
                            <div style={{ position: 'relative' }}>
                                <FloatingAsset name="house_smoke" size={175} bobAmp={6} />
                                <SketchAnnotate
                                    type="circle"
                                    delay={135}
                                    color={COZY.coral}
                                    width={215}
                                    height={180}
                                    style={{ position: 'absolute', top: -4, left: -20 }}
                                />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 8,
                                        background: COZY.coral,
                                        color: '#FFFDF9',
                                        border: `3px solid ${COZY.brown}`,
                                        borderRadius: 999,
                                        padding: '4px 16px',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 20,
                                        fontWeight: 900,
                                        marginBottom: 10,
                                    }}
                                >
                                    JANGAN TERABAIKAN!
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 34,
                                        fontWeight: 900,
                                        color: COZY.brown,
                                        lineHeight: 1.18,
                                    }}
                                >
                                    Bukan Mengorbankan Hak Dasar Istri
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.body,
                                        fontSize: 23,
                                        fontWeight: 700,
                                        color: '#7A5B47',
                                        marginTop: 8,
                                    }}
                                >
                                    Jangan sampai dapur rumah tangga sendiri malah kekurangan.
                                </div>
                            </div>
                            <LibraryAsset name="warning" size={88} />
                        </CozyCard>
                    </SquashBounce>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 07 — KUNCINYA CUMA DUA: TRANSPARANSI & MUSYAWARAH (0..261 fr | Ogi)
 * "Kuncinya cuma dua: transparansi keuangan sejak awal, dan musyawarah terbuka
 *  sebelum akad. Berapa pos rumah tangga, berapa pos bantu orang tua."
 * ========================================================================== */
export const Scene07: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showKey2 = frame >= 92;
    const showPosSplit = frame >= 162;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.mint}
            bgTo={COZY.cream}
            ogiExpr="happy"
            liaExpr="happy"
            ogiHand={showPosSplit ? 'thumbs_up' : 'point'}
            liaHand={showPosSplit ? 'ok' : undefined}
            bothActive={showPosSplit}
        >
            <MicroSfx at={10} type="pop" volume={0.3} />
            <MicroSfx at={92} type="click" volume={0.28} />
            <MicroSfx at={164} type="coin" volume={0.3} />

            <EditorialHeader
                eyebrow="Solusi Anti-Drama"
                title="Kuncinya"
                highlight="Cuma Dua"
                highlightColor={COZY.teal}
                top={150}
            />

            {/* 2 Kartu Kunci: Transparansi Keuangan & Musyawarah Terbuka */}
            <div
                style={{
                    position: 'absolute',
                    top: 355,
                    left: 58,
                    right: 58,
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 24,
                }}
            >
                <SquashBounce delay={16}>
                    <CozyCard
                        bg="#FFFDF9"
                        padding="22px 22px"
                        style={{ width: 455, textAlign: 'center' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
                            <FloatingAsset name="bank_book" size={165} bobAmp={5} />
                            <LibraryAsset name="mbanking_phone" size={120} style={{ marginLeft: -18 }} />
                        </div>
                        <div
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 30,
                                fontWeight: 900,
                                color: COZY.brown,
                                marginTop: 8,
                            }}
                        >
                            1. Transparansi Keuangan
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
                            Terbuka soal pemasukan &amp; beban
                        </div>
                    </CozyCard>
                </SquashBounce>

                {showKey2 && (
                    <SquashBounce delay={92}>
                        <CozyCard
                            bg="#EFFBF8"
                            padding="22px 22px"
                            style={{ width: 455, textAlign: 'center' }}
                        >
                            <FloatingAsset name="family_discussion" size={175} bobAmp={5} phase={1.2} />
                            <div
                                style={{
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 30,
                                    fontWeight: 900,
                                    color: COZY.brown,
                                    marginTop: 8,
                                }}
                            >
                                2. Musyawarah Terbuka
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
                                Sepakat adil sebelum akad
                            </div>
                        </CozyCard>
                    </SquashBounce>
                )}
            </div>

            {/* Pembagian Pos Jelas: Pos Rumah Tangga vs Pos Bantu Orang Tua */}
            {showPosSplit && (
                <div
                    style={{
                        position: 'absolute',
                        top: 745,
                        left: 64,
                        right: 64,
                    }}
                >
                    <SquashBounce delay={162} idleBob={false} style={{ width: '100%' }}>
                        <CozyCard
                            bg="#FFF9EC"
                            padding="22px 30px"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-around',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <LibraryAsset name="coin_jar" size={115} />
                                <div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 26,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                        }}
                                    >
                                        Pos Rumah Tangga
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.body,
                                            fontSize: 21,
                                            fontWeight: 700,
                                            color: COZY.teal,
                                        }}
                                    >
                                        Jelas &amp; aman tiap bulan
                                    </div>
                                </div>
                            </div>

                            <LibraryAsset name="check" size={64} />

                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                <LibraryAsset name="money_envelope" size={115} />
                                <div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 26,
                                            fontWeight: 900,
                                            color: COZY.brown,
                                        }}
                                    >
                                        Pos Orang Tua
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.body,
                                            fontSize: 21,
                                            fontWeight: 700,
                                            color: '#9A6340',
                                        }}
                                    >
                                        Rutin, ikhlas &amp; berkah
                                    </div>
                                </div>
                            </div>
                        </CozyCard>
                    </SquashBounce>
                </div>
            )}
        </EditorialStage>
    );
};

/* ============================================================================
 * SCENE 08 — PENUTUP & SOFT CTA (0..198 fr | Lia)
 * "Setuju nggak kalau urutan nafkah ini wajib disepakati sebelum lamaran?
 *  Kirim ke pasanganmu biar satu frekuensi."
 * ========================================================================== */
export const Scene08: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const showCta = frame >= 122;
    const pulse = 1 + Math.sin(frame * 0.16) * 0.03;

    return (
        <EditorialStage
            scene={scene}
            bgFrom={COZY.cream}
            bgTo={COZY.peach}
            showRays={true}
            ogiExpr="happy"
            liaExpr="happy"
            ogiHand={showCta ? 'thumbs_up' : 'wave'}
            liaHand={showCta ? 'ok' : 'wave'}
            bothActive={true}
        >
            <ParticleBurst
                triggerFrame={126}
                x={540}
                y={740}
                colors={[COZY.gold, COZY.teal, COZY.coral]}
                count={22}
            />
            <MicroSfx at={10} type="chime_cta" volume={0.3} />
            <MicroSfx at={124} type="pop" volume={0.3} />

            <EditorialHeader
                eyebrow="Obrolan Sebelum Lamaran"
                title="Biar Pasangan"
                highlight="Satu Frekuensi"
                highlightColor={COZY.teal}
                top={155}
            />

            {/* Hero Kartu Kesepakatan: Agreement Hands + Ring */}
            <div
                style={{
                    position: 'absolute',
                    top: 380,
                    left: 74,
                    right: 74,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 24,
                }}
            >
                <SquashBounce delay={10} idleBob={false} style={{ width: '100%' }}>
                    <CozyCard
                        bg="#FFFDF9"
                        padding="28px 38px"
                        radius={36}
                        style={{
                            width: '100%',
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
                                marginBottom: 16,
                            }}
                        >
                            SEPAKATI URUTAN NAFKAH SEBELUM LAMARAN
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 40,
                            }}
                        >
                            <FloatingAsset name="agreement_hands" size={230} bobAmp={6} />
                            <LibraryAsset name="sparkle" size={86} />
                            <FloatingAsset name="ring" size={210} bobAmp={6} phase={1.4} />
                        </div>
                    </CozyCard>
                </SquashBounce>

                {/* Dual Tombol CTA Komen & Kirim Pasangan */}
                {showCta && (
                    <SquashBounce delay={122} idleBob={false}>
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
                                <LibraryAsset name="comment" size={50} celShadow={false} />
                                SETUJU? KOMEN!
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
                                <LibraryAsset name="share" size={50} celShadow={false} />
                                KIRIM PASANGAN
                            </div>
                        </div>
                    </SquashBounce>
                )}
            </div>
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
