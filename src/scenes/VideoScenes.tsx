import React from 'react';
import {
    Img,
    interpolate,
    spring,
    staticFile,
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
import { ChibiHand, MascotRig } from '../components/MascotRig';
import {
    ChecklistCard,
    CozyStageBg,
    GroundingShadow,
    MicroSfx,
    PaperGrainOverlay,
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
    blue: THEME.colors.accentBlue,
};

/** 7 aset ilustrasi user (public/images/evaluasi/) */
const EV_PROPS = {
    coffee: 'images/evaluasi/coffee_cup.png',
    noPhone: 'images/evaluasi/no_phone.png',
    dndMoon: 'images/evaluasi/dnd_moon.png',
    calendar: 'images/evaluasi/weekend_calendar.png',
    notebook: 'images/evaluasi/notebook_plan.png',
    bomb: 'images/evaluasi/time_bomb.png',
    volcano: 'images/evaluasi/volcano.png',
} as const;

type EvPropName = keyof typeof EV_PROPS;

const EvProp: React.FC<{
    name: EvPropName;
    width?: number;
    celShadow?: boolean;
    style?: React.CSSProperties;
}> = ({ name, width = 320, celShadow = true, style }) => (
    <Img
        src={staticFile(EV_PROPS[name])}
        style={{
            width,
            height: 'auto',
            objectFit: 'contain',
            filter: celShadow
                ? `drop-shadow(0 12px 0 ${THEME.colors.celShadow})`
                : undefined,
            ...style,
        }}
    />
);

const EditorialHeader: React.FC<{
    eyebrow?: string;
    title: string;
    highlight?: string;
    highlightColor?: string;
    top?: number;
    align?: 'center' | 'left';
}> = ({
    eyebrow,
    title,
    highlight,
    highlightColor = COZY.gold,
    top = 105,
    align = 'center',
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
                right: 100,
                display: 'flex',
                flexDirection: 'column',
                alignItems: align === 'left' ? 'flex-start' : 'center',
                textAlign: align,
                transform: `translateY(${interpolate(pop, [0, 1], [-20, 0])}px)`,
                opacity: pop,
                zIndex: 35,
            }}
        >
            {eyebrow && (
                <div
                    style={{
                        fontFamily: THEME.fonts.body,
                        fontSize: 22,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        textTransform: 'uppercase',
                        color: COZY.coral,
                        marginBottom: 6,
                    }}
                >
                    {eyebrow}
                </div>
            )}
            <div
                style={{
                    fontFamily: THEME.fonts.heading,
                    fontSize: 52,
                    fontWeight: 700,
                    color: COZY.brown,
                    lineHeight: 1.12,
                }}
            >
                {title}
            </div>
            {highlight && (
                <div style={{ position: 'relative', display: 'inline-block', marginTop: 6 }}>
                    <div
                        style={{
                            position: 'absolute',
                            left: -10,
                            bottom: 4,
                            height: 20,
                            width: `calc(${barW}% + 20px)`,
                            borderRadius: 10,
                            backgroundColor: highlightColor,
                            opacity: 0.72,
                            zIndex: -1,
                        }}
                    />
                    <span
                        style={{
                            fontFamily: THEME.fonts.heading,
                            fontSize: 52,
                            fontWeight: 700,
                            color: COZY.brown,
                            lineHeight: 1.12,
                        }}
                    >
                        {highlight}
                    </span>
                </div>
            )}
        </div>
    );
};

/* ============================================================================
 * SCENE 01 — HOOK: BISNIS BUTUH EVALUASI, MASA RUMAH TANGGA KODE-KODEAN? (0.00s - 5.95s) — OGI
 * ========================================================================== */
export const Scene01: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const qPop = spring({ fps, frame: Math.max(0, frame - 95), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={95} type="pop" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(244, 185, 66, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="EVALUASI RUTIN"
                    title="Bisnis Butuh Evaluasi,"
                    highlight="Rumah Tangga Kode-Kodean?"
                    highlightColor={COZY.gold}
                    top={100}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 375,
                        left: 64,
                        right: 100,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}>
                        <SquashBounce delay={8}>
                            <EvProp name="notebook" width={275} />
                            <GroundingShadow width={195} style={{ marginTop: -8 }} />
                        </SquashBounce>
                        <SquashBounce delay={20}>
                            <LibraryAsset name="house_cozy" size={270} />
                            <GroundingShadow width={190} style={{ marginTop: -8 }} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            backgroundColor: COZY.coral,
                            color: '#FFFDF8',
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 28,
                            padding: '20px 38px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 38,
                            fontWeight: 700,
                            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                            transform: `scale(${0.86 + qPop * 0.14})`,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 16,
                        }}
                    >
                        <LibraryAsset name="question" size={58} celShadow={false} />
                        <span>MASA NGANDELIN KODE AJA?</span>
                    </div>
                </div>

                {frame >= 100 && (
                    <ChibiHand gesture="point" size={145} x={370} y={-80} flipX rotate={-8} enterDelay={100} />
                )}

                {/* HANYA OGI (suara cowok aktif) */}
                <MascotRig
                    character="ogi"
                    expression="think"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={375}
                    x={-225}
                    y={235}
                    enterFrom="left"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[COZY.gold, COZY.coral]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 02 — WEEKLY MARRIAGE CHECK-IN: 15 MENIT WEEKEND + KOPI (5.95s - 16.25s) — LIA
 * Memakai aset: coffee_cup.png, weekend_calendar.png + stopwatch.png!
 * ========================================================================== */
export const Scene02: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(91, 154, 139, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="COBAIN KEBIASAAN INI"
                    title="Weekly Marriage"
                    highlight="Check-In (15 Menit)"
                    highlightColor={COZY.teal}
                    top={105}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 375,
                        left: 68,
                        right: 108,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 36,
                        padding: '30px 30px',
                        boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 22,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
                        <SquashBounce delay={10}>
                            <EvProp name="coffee" width={235} />
                        </SquashBounce>
                        <SquashBounce delay={22}>
                            <EvProp name="calendar" width={235} />
                        </SquashBounce>
                        <SquashBounce delay={34}>
                            <Img
                                src={staticFile('images/pasutri/stopwatch.png')}
                                style={{ width: 195, objectFit: 'contain', filter: `drop-shadow(0 10px 0 ${THEME.colors.celShadow})` }}
                            />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            width: '100%',
                            backgroundColor: '#EBF6F2',
                            border: `5px solid ${THEME.stroke.color}`,
                            borderRadius: 24,
                            padding: '18px 26px',
                            textAlign: 'center',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 34,
                            fontWeight: 700,
                            color: COZY.teal,
                        }}
                    >
                        Ngobrol Santai 15 Menit Tiap Weekend + Kopi
                    </div>
                </div>

                {frame >= 180 && (
                    <ChibiHand gesture="thumbs_up" size={145} x={-370} y={135} rotate={-10} enterDelay={180} />
                )}

                {/* HANYA LIA (suara cewek aktif) */}
                <MascotRig
                    character="lia"
                    expression="happy"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Lia"
                    size={375}
                    x={235}
                    y={235}
                    enterFrom="right"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[COZY.teal, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 03 — ATURAN CUMA DUA: NO HP & TANPA SALAH-SALAHAN (16.25s - 21.35s) — OGI
 * Memakai aset: no_phone.png & dnd_moon.png!
 * ========================================================================== */
export const Scene03: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={52} type="tick" volume={0.22} />
            <MicroSfx at={98} type="tick" volume={0.22} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="ATURANNYA CUMA DUA"
                    title="Fokus Penuh &"
                    highlight="Tanpa Menyalahkan!"
                    highlightColor={COZY.coral}
                    top={105}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 380,
                        left: 68,
                        right: 108,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 36,
                        padding: '30px 32px',
                        boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 22,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
                        <SquashBounce delay={8}>
                            <EvProp name="noPhone" width={235} />
                        </SquashBounce>
                        <SquashBounce delay={20}>
                            <EvProp name="dndMoon" width={235} />
                        </SquashBounce>
                    </div>

                    <ChecklistCard
                        items={[
                            { label: '1. Tanpa Megang HP (Mode DND)', checkAt: 52 },
                            { label: '2. Tanpa Saling Salah-Salahan', checkAt: 98 },
                        ]}
                    />
                </div>

                {frame >= 60 && (
                    <ChibiHand gesture="stop" size={145} x={365} y={135} rotate={10} enterDelay={60} />
                )}

                {/* HANYA OGI (suara cowok aktif) */}
                <MascotRig
                    character="ogi"
                    expression="smug"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={375}
                    x={-230}
                    y={235}
                    enterFrom="left"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 04 — 3 PERTANYAAN PANDUAN (21.35s - 26.20s)
 * TANPA MASKOT! Full-canvas Kartu 3 Pertanyaan Panduan pakai notebook_plan.png!
 * ========================================================================== */
export const Scene04: React.FC<SceneComponentProps> = ({ scene }) => {
    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(244, 185, 66, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="BINGUNG MULAI DARI MANA?"
                    title="Pakai 3 Pertanyaan"
                    highlight="Panduan Ini!"
                    highlightColor={COZY.gold}
                    top={105}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 385,
                        left: 68,
                        right: 108,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 38,
                        padding: '36px 34px',
                        boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <SquashBounce delay={8}>
                        <EvProp name="notebook" width={290} />
                    </SquashBounce>

                    <ChecklistCard
                        items={[
                            { label: '1. Apresiasi Pasangan', checkAt: 35 },
                            { label: '2. Logistik & Keuangan', checkAt: 70 },
                            { label: '3. Evaluasi Ringan', checkAt: 105 },
                        ]}
                    />
                </div>

                <ChibiHand gesture="point" size={150} x={-375} y={180} rotate={-8} enterDelay={45} />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[COZY.gold, COZY.teal]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={235} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 05 — PERTANYAAN #1: APRESIASI PASANGAN (26.20s - 31.95s) — OGI
 * ========================================================================== */
export const Scene05: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(224, 122, 95, 0.14)" />
            </ParallaxLayer>

            <TopicProgressBar current={1} total={3} label="PERTANYAAN #1 • APRESIASI" />

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    title="Apresiasi"
                    highlight="Pasangan"
                    highlightColor={COZY.coral}
                    top={162}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: 68,
                        right: 108,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 36,
                        padding: '32px 34px',
                        boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 22,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                        <SquashBounce delay={8}>
                            <LibraryAsset name="heart" size={220} />
                        </SquashBounce>
                        <SquashBounce delay={18}>
                            <EvProp name="coffee" width={215} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            width: '100%',
                            backgroundColor: '#FFF0EC',
                            border: `5px solid ${THEME.stroke.color}`,
                            borderRadius: 24,
                            padding: '22px 26px',
                            textAlign: 'center',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 34,
                            fontWeight: 700,
                            color: COZY.brown,
                        }}
                    >
                        &ldquo;Hal kecil apa minggu ini yang bikin kamu merasa disayang?&rdquo;
                    </div>
                </div>

                {frame >= 85 && (
                    <ChibiHand gesture="thumbs_up" size={145} x={365} y={135} rotate={-10} enterDelay={85} />
                )}

                {/* HANYA OGI (suara cowok aktif) */}
                <MascotRig
                    character="ogi"
                    expression="happy"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={375}
                    x={-230}
                    y={235}
                    enterFrom="left"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 06 — PERTANYAAN #2: LOGISTIK & UANG (31.95s - 38.75s) — LIA
 * ========================================================================== */
export const Scene06: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();

    return (
        <SceneCamera
            backgroundColor={COZY.sky}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <TopicProgressBar current={2} total={3} label="PERTANYAAN #2 • LOGISTIK & UANG" />

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    title="Sinkronkan Jadwal"
                    highlight="&amp; Pengeluaran"
                    highlightColor={COZY.gold}
                    top={162}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: 68,
                        right: 108,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 36,
                        padding: '32px 34px',
                        boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 22,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
                        <SquashBounce delay={8}>
                            <EvProp name="calendar" width={230} />
                        </SquashBounce>
                        <SquashBounce delay={18}>
                            <LibraryAsset name="wallet" size={220} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            width: '100%',
                            backgroundColor: '#FFF6E3',
                            border: `5px solid ${THEME.stroke.color}`,
                            borderRadius: 24,
                            padding: '22px 26px',
                            textAlign: 'center',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 33,
                            fontWeight: 700,
                            color: COZY.brown,
                        }}
                    >
                        &ldquo;Jadwal atau pengeluaran minggu depan apa yang perlu kita omongin?&rdquo;
                    </div>
                </div>

                {frame >= 100 && (
                    <ChibiHand gesture="ok" size={145} x={-370} y={135} rotate={10} enterDelay={100} />
                )}

                {/* HANYA LIA (suara cewek aktif) */}
                <MascotRig
                    character="lia"
                    expression="think"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Lia"
                    size={375}
                    x={235}
                    y={235}
                    enterFrom="right"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.blue, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 07 — PERTANYAAN #3: EVALUASI RINGAN (38.75s - 45.25s) — OGI
 * ========================================================================== */
export const Scene07: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(91, 154, 139, 0.14)" />
            </ParallaxLayer>

            <TopicProgressBar current={3} total={3} label="PERTANYAAN #3 • EVALUASI RINGAN" />

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    title="Evaluasi Ringan"
                    highlight="Tanpa Mengeluh!"
                    highlightColor={COZY.teal}
                    top={162}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: 68,
                        right: 108,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 36,
                        padding: '32px 34px',
                        boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 22,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
                        <SquashBounce delay={8}>
                            <EvProp name="notebook" width={235} />
                        </SquashBounce>
                        <SquashBounce delay={18}>
                            <LibraryAsset name="lightbulb" size={215} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            width: '100%',
                            backgroundColor: '#EBF6F2',
                            border: `5px solid ${THEME.stroke.color}`,
                            borderRadius: 24,
                            padding: '22px 26px',
                            textAlign: 'center',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 33,
                            fontWeight: 700,
                            color: COZY.brown,
                        }}
                    >
                        &ldquo;Ada hal kecil yang bikin capek atau kurang nyaman minggu ini?&rdquo;
                    </div>
                </div>

                {frame >= 95 && (
                    <ChibiHand gesture="point" size={145} x={365} y={135} flipX rotate={-8} enterDelay={95} />
                )}

                {/* HANYA OGI (suara cowok aktif) */}
                <MascotRig
                    character="ogi"
                    expression="worried"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={375}
                    x={-230}
                    y={235}
                    enterFrom="left"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.teal, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 08 — DAMPAK: SELESAIKAN SAAT KECIL, ANTI LEDAKAN EMOSI! (45.25s - 54.52s) — LIA
 * Memakai aset: time_bomb.png & volcano.png!
 * ========================================================================== */
export const Scene08: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const eruptAt = 165; // "jadi ledakan emosi yang besar"
    const eruptPop = spring({ fps, frame: Math.max(0, frame - eruptAt), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.sand}
            fromZoom={1.0}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={eruptAt} type="nope" volume={0.25} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(224, 122, 95, 0.16)" />
            </ParallaxLayer>

            <CameraShake triggerFrame={eruptAt} durationFrames={11} intensity={11}>
                <ParallaxLayer depth={0}>
                    <EditorialHeader
                        eyebrow="DAMPAK LUAR BIASA"
                        title="Cegah Bom Waktu &"
                        highlight="Ledakan Emosi Besar!"
                        highlightColor={COZY.coral}
                        top={105}
                    />

                    <div
                        style={{
                            position: 'absolute',
                            top: 375,
                            left: 68,
                            right: 108,
                            backgroundColor: THEME.colors.surface,
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 36,
                            padding: '30px 30px',
                            boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 22,
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}>
                            <SquashBounce delay={8}>
                                <EvProp name="bomb" width={245} />
                            </SquashBounce>
                            <SquashBounce delay={22}>
                                <EvProp name="volcano" width={265} />
                            </SquashBounce>
                        </div>

                        <div
                            style={{
                                width: '100%',
                                backgroundColor: frame >= eruptAt ? COZY.coral : '#EBF6F2',
                                border: `5px solid ${THEME.stroke.color}`,
                                borderRadius: 24,
                                padding: '20px 26px',
                                textAlign: 'center',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 34,
                                fontWeight: 700,
                                color: frame >= eruptAt ? '#FFFDF8' : COZY.teal,
                                transform: `scale(${0.9 + eruptPop * 0.1})`,
                            }}
                        >
                            {frame >= eruptAt
                                ? 'ANTI MENUMPUK JADI LEDAKAN EMOSI!'
                                : 'Selesaikan unek-unek selagi masih kecil'}
                        </div>
                    </div>

                    {frame >= eruptAt && (
                        <ChibiHand gesture="stop" size={145} x={-370} y={135} rotate={-10} enterDelay={eruptAt} />
                    )}

                    {/* HANYA LIA (suara cewek aktif) */}
                    <MascotRig
                        character="lia"
                        expression={frame >= eruptAt ? 'shock' : 'happy'}
                        words={scene.words}
                        isActive={true}
                        badgeLabel="Lia"
                        size={375}
                        x={235}
                        y={235}
                        enterFrom="right"
                        enterDelay={4}
                        usePlaceholder={usePlaceholder}
                    />

                    {frame >= eruptAt && <SpeedLines color="rgba(224,122,95,0.2)" count={16} />}
                    <ImpactFlash triggerFrame={eruptAt} maxOpacity={0.3} />
                    <ParticleBurst triggerFrame={eruptAt} x={540} y={760} count={18} seed="cegah-ledakan" />
                </ParallaxLayer>
            </CameraShake>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 09 — CTA PENUTUP: TAG PASANGAN & JADWALIN WEEKEND! (54.52s - 59.53s) — OGI
 * Setelah selesai, langsung masuk jeda 0,3 detik (9 frame) -> PromoConceptA!
 * ========================================================================== */
export const Scene09: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const ctaPop = spring({ fps, frame: Math.max(0, frame - 32), config: THEME.spring.bouncy });
    const pulse = 1 + Math.sin(frame * 0.25) * 0.03;

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={32} type="pop" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(244, 185, 66, 0.22)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="TANTANGAN AKHIR PEKAN"
                    title="Berani Jadwalin"
                    highlight="Weekend Nanti?"
                    highlightColor={COZY.gold}
                    top={100}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 375,
                        left: 68,
                        right: 108,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                        <SquashBounce delay={6}>
                            <EvProp name="coffee" width={215} />
                        </SquashBounce>
                        <SquashBounce delay={14}>
                            <EvProp name="calendar" width={225} />
                        </SquashBounce>
                        <SquashBounce delay={22}>
                            <LibraryAsset name="share" size={185} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            backgroundColor: COZY.coral,
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 30,
                            padding: '24px 40px',
                            boxShadow: `0 14px 0 ${THEME.colors.celShadowStrong}`,
                            transform: `scale(${ctaPop * pulse})`,
                            textAlign: 'center',
                        }}
                    >
                        <div style={{ fontFamily: THEME.fonts.heading, fontSize: 42, fontWeight: 700, color: '#FFFDF8' }}>
                            TAG PASANGANMU SEKARANG!
                        </div>
                        <div style={{ marginTop: 6, fontFamily: THEME.fonts.body, fontSize: 25, fontWeight: 700, color: '#FFF5DC' }}>
                            Mulai obrolan santai 15 menit weekend ini
                        </div>
                    </div>
                </div>

                {frame >= 36 && (
                    <ChibiHand gesture="point" size={150} x={365} y={-190} flipX rotate={-8} enterDelay={36} />
                )}

                {/* HANYA OGI (suara cowok aktif) */}
                <MascotRig
                    character="ogi"
                    expression="happy"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={380}
                    x={-225}
                    y={235}
                    enterFrom="left"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />

                <ParticleBurst triggerFrame={32} x={540} y={760} count={22} seed="ev-cta" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={14} colors={[COZY.gold, COZY.teal, COZY.coral]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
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
};
