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
    ChatBubble,
    ChecklistCard,
    CozyStageBg,
    GroundingShadow,
    MicroSfx,
    PaperGrainOverlay,
    SquashBounce,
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
    night: '#28233A',
    nightSoft: '#393252',
    brown: PALETTE.ink,
    gold: PALETTE.highlight,
    coral: PALETTE.accent,
    teal: PALETTE.positive,
    blue: THEME.colors.accentBlue,
};

/** 6 aset ilustrasi user (public/images/obrolan_malam/) + aset kamar yang sudah ada */
const OBROLAN_PROPS = {
    clock22: 'images/obrolan_malam/clock_22.png',
    gasStove: 'images/obrolan_malam/gas_stove.png',
    gateLock: 'images/obrolan_malam/gate_lock.png',
    bowlQ: 'images/obrolan_malam/bowl_question.png',
    menuQ: 'images/obrolan_malam/menu_question.png',
    packages: 'images/obrolan_malam/online_packages.png',
    bedroom: 'images/pasutri/cozy_bedroom.png',
    pillow: 'images/pasutri/pillow.png',
} as const;

type ObrolanPropName = keyof typeof OBROLAN_PROPS;

const ObrolanProp: React.FC<{
    name: ObrolanPropName;
    width?: number;
    celShadow?: boolean;
    style?: React.CSSProperties;
}> = ({ name, width = 320, celShadow = true, style }) => (
    <Img
        src={staticFile(OBROLAN_PROPS[name])}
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
    dark?: boolean;
}> = ({
    eyebrow,
    title,
    highlight,
    highlightColor = COZY.gold,
    top = 92,
    dark = false,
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
                left: 56,
                right: 56,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transform: `translateY(${interpolate(pop, [0, 1], [-22, 0])}px)`,
                opacity: pop,
                zIndex: 25,
            }}
        >
            {eyebrow && (
                <div
                    style={{
                        backgroundColor: dark ? COZY.gold : COZY.brown,
                        color: dark ? COZY.brown : '#FFFDF7',
                        fontFamily: THEME.fonts.heading,
                        fontWeight: 900,
                        fontSize: 27,
                        letterSpacing: 1.4,
                        padding: '8px 24px',
                        borderRadius: 999,
                        marginBottom: 14,
                        boxShadow: `0 6px 0 ${dark ? 'rgba(0,0,0,0.35)' : THEME.colors.celShadow}`,
                    }}
                >
                    {eyebrow}
                </div>
            )}
            <div
                style={{
                    fontFamily: THEME.fonts.heading,
                    fontWeight: 900,
                    fontSize: 62,
                    lineHeight: 1.08,
                    color: dark ? '#FFFDF7' : COZY.brown,
                    textShadow: dark ? '0 4px 0 rgba(0,0,0,0.35)' : '0 4px 0 rgba(255,255,255,0.85)',
                }}
            >
                {title}{' '}
                {highlight && (
                    <span
                        style={{
                            position: 'relative',
                            display: 'inline-block',
                            padding: '0 10px',
                            zIndex: 1,
                        }}
                    >
                        <span
                            style={{
                                position: 'absolute',
                                left: 0,
                                bottom: 6,
                                height: '42%',
                                width: `${barW}%`,
                                backgroundColor: highlightColor,
                                borderRadius: 10,
                                zIndex: -1,
                            }}
                        />
                        {highlight}
                    </span>
                )}
            </div>
        </div>
    );
};

const PillBadge: React.FC<{
    label: string;
    bg?: string;
    color?: string;
    fontSize?: number;
    rotate?: number;
    style?: React.CSSProperties;
}> = ({
    label,
    bg = COZY.teal,
    color = '#FFFDF7',
    fontSize = 30,
    rotate = 0,
    style,
}) => (
    <div
        style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: bg,
            color,
            fontFamily: THEME.fonts.heading,
            fontWeight: 900,
            fontSize,
            padding: '12px 26px',
            borderRadius: 999,
            border: `4px solid ${COZY.brown}`,
            boxShadow: `0 8px 0 ${COZY.brown}`,
            transform: `rotate(${rotate}deg)`,
            whiteSpace: 'nowrap',
            ...style,
        }}
    >
        {label}
    </div>
);

/**
 * SCENE 01 — Hook (OGI, 0.00–8.90s)
 * Night cozy vibe with 22:00 digital clock & "BANTING SETIR!" stamp
 */
export const Scene01: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const clockPop = spring({ fps, frame: frame - 8, config: THEME.spring.bouncy });
    const stampPop = spring({ fps, frame: frame - 185, config: THEME.spring.snappy });
    const clockBob = Math.sin(frame * 0.08) * 8;

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.06} toY={-12} backgroundColor={COZY.night}>
            <CozyStageBg dotColor="rgba(255,253,247,0.06)" floorColor="rgba(255,253,247,0.04)" />
            <MicroSfx at={4} type="whoosh" volume={0.22} />
            <MicroSfx at={185} type="stamp" volume={0.26} />
            <ImpactFlash triggerFrame={185} durationFrames={6} color="#FFFDF7" maxOpacity={0.35} />

            <EditorialHeader
                eyebrow="OBROLAN JAM 10 MALAM"
                title="EKSPEKTASI VS"
                highlight="REALITA"
                highlightColor={COZY.coral}
                top={95}
                dark
            />

            <ParallaxLayer depth={0}>
                {/* 22:00 glowing digital clock */}
                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: '50%',
                        transform: `translateX(-50%) translateY(${clockBob}px) scale(${interpolate(clockPop, [0, 1], [0.6, 1])})`,
                        opacity: clockPop,
                    }}
                >
                    <ObrolanProp name="clock22" width={540} celShadow={false} />
                    <GroundingShadow width={340} bobOffset={clockBob} style={{ position: 'absolute', bottom: -28, left: '50%', transform: 'translateX(-50%)', backgroundColor: 'rgba(0,0,0,0.28)' }} />
                </div>

                {/* Before/after pills */}
                <div
                    style={{
                        position: 'absolute',
                        top: 840,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        gap: 18,
                    }}
                >
                    <PillBadge label="SEBELUM: DEEP TALK" bg="#8E7DBE" fontSize={26} rotate={-2} />
                    {frame >= 165 && (
                        <PillBadge label="SETELAH: RECEH!" bg={COZY.coral} fontSize={26} rotate={2} />
                    )}
                </div>

                {/* Banting Setir Stamp */}
                {frame >= 185 && (
                    <div
                        style={{
                            position: 'absolute',
                            top: 945,
                            left: '50%',
                            transform: `translateX(-50%) scale(${interpolate(stampPop, [0, 1], [2.2, 1])}) rotate(-4deg)`,
                        }}
                    >
                        <PillBadge label="BANTING SETIR TOTAL!" bg={COZY.gold} color={COZY.brown} fontSize={36} />
                    </div>
                )}

                <MascotRig
                    character="ogi"
                    expression={frame < 165 ? 'idle' : 'shock'}
                    words={scene.words}
                    isActive
                    size={345}
                    x={-240}
                    y={430}
                    enterFrom="left"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles mode="stars" colors={[COZY.gold, '#FFFDF7']} count={22} opacity={0.7} />
            </ParallaxLayer>

            <KineticCaption
                words={scene.words}
                speaker="ogi"
                showSpeakerBadge
                darkBackground
                variant="reels"
                bottomOffset={120}
            />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 02 — Ekspektasi Romantis (LIA, 8.90–18.42s)
 */
export const Scene02: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const bedPop = spring({ fps, frame: frame - 12, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.05} backgroundColor="#FDEEF0">
            <CozyStageBg showRays rayColor="rgba(224, 122, 95, 0.1)" />
            <MicroSfx at={12} type="pop" volume={0.22} />

            <EditorialHeader
                eyebrow="VERSI EKSPEKTASI"
                title="DEEP TALK"
                highlight="ROMANTIS"
                highlightColor="#F4A6B8"
                top={95}
            />

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 340,
                        left: '50%',
                        transform: `translateX(-50%) scale(${interpolate(bedPop, [0, 1], [0.65, 1])})`,
                        opacity: bedPop,
                    }}
                >
                    <ObrolanProp name="bedroom" width={520} />
                </div>

                <SquashBounce delay={30} style={{ position: 'absolute', top: 370, left: 105 }}>
                    <LibraryAsset name="heart" width={100} />
                </SquashBounce>
                <SquashBounce delay={55} style={{ position: 'absolute', top: 430, right: 110 }}>
                    <LibraryAsset name="sparkle" width={92} />
                </SquashBounce>

                <div style={{ position: 'absolute', top: 840, left: 72, right: 72, display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <ChatBubble
                        sender="Lia (Ekspektasi)"
                        message="“Sayang, kamu bahagia nggak hidup sama aku?”"
                        delay={85}
                        align="right"
                        accentColor={COZY.coral}
                        withSfx
                    />
                </div>

                <MascotRig
                    character="lia"
                    expression="happy"
                    words={scene.words}
                    isActive
                    size={350}
                    x={240}
                    y={430}
                    enterFrom="right"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles colors={[COZY.coral, COZY.gold]} count={14} />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="lia" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 03 — Punchy Drakor Cut (OGI, 18.42–21.64s)
 */
export const Scene03: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const bigPop = spring({ fps, frame: frame - 4, config: THEME.spring.snappy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.08} backgroundColor={COZY.peach}>
            <CozyStageBg dotColor="rgba(224,122,95,0.12)" />
            <SpeedLines activeFrom={0} durationFrames={30} color={COZY.coral} />
            <ImpactFlash triggerFrame={18} durationFrames={6} color="#FFFFFF" />
            <MicroSfx at={4} type="stamp" volume={0.28} />

            <CameraShake triggerFrame={18} durationFrames={12} intensity={16}>
                <ParallaxLayer depth={0}>
                    <div
                        style={{
                            position: 'absolute',
                            top: 390,
                            left: '50%',
                            transform: `translateX(-50%) scale(${interpolate(bigPop, [0, 1], [1.6, 1])}) rotate(-3deg)`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 28,
                        }}
                    >
                        <LibraryAsset name="cross" width={190} />
                        <PillBadge label="CUMA DI DRAKOR!" bg={COZY.coral} fontSize={54} rotate={2} />
                    </div>

                    <MascotRig
                        character="ogi"
                        expression="smug"
                        words={scene.words}
                        isActive
                        size={380}
                        x={0}
                        y={400}
                        enterFrom="pop"
                        motionScale={0.55}
                        usePlaceholder={usePlaceholder}
                    />
                </ParallaxLayer>
            </CameraShake>

            <KineticCaption words={scene.words} speaker="ogi" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 04 — Realita #1: Kompor & Gerbang (LIA, 21.64–27.82s)
 */
export const Scene04: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const stovePop = spring({ fps, frame: frame - 32, config: THEME.spring.bouncy });
    const lockPop = spring({ fps, frame: frame - 92, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.05} backgroundColor={COZY.cream}>
            <CozyStageBg dotColor="rgba(62,43,34,0.08)" />
            <MicroSfx at={32} type="pop" volume={0.24} />
            <MicroSfx at={92} type="pop" volume={0.24} />

            <EditorialHeader
                eyebrow="REALITA #1"
                title="PATROLI"
                highlight="MALAM!"
                highlightColor={COZY.gold}
                top={95}
            />

            <ParallaxLayer depth={0}>
                {/* Gas stove card */}
                <div
                    style={{
                        position: 'absolute',
                        top: 365,
                        left: 56,
                        width: 465,
                        height: 410,
                        backgroundColor: '#FFFDF7',
                        border: `5px solid ${COZY.brown}`,
                        borderRadius: 34,
                        boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 20,
                        transform: `scale(${stovePop}) rotate(-2deg)`,
                        opacity: stovePop,
                    }}
                >
                    <ObrolanProp name="gasStove" width={390} celShadow={false} />
                    <PillBadge label="KOMPOR UDAH?" bg={COZY.coral} fontSize={26} style={{ marginTop: 18 }} />
                </div>

                {/* Gate lock card */}
                <div
                    style={{
                        position: 'absolute',
                        top: 445,
                        right: 56,
                        width: 445,
                        height: 445,
                        backgroundColor: '#FFFDF7',
                        border: `5px solid ${COZY.brown}`,
                        borderRadius: 34,
                        boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 20,
                        transform: `scale(${lockPop}) rotate(2deg)`,
                        opacity: lockPop,
                    }}
                >
                    <ObrolanProp name="gateLock" width={310} celShadow={false} />
                    <PillBadge label="GERBANG?" bg={COZY.teal} fontSize={26} style={{ marginTop: 12 }} />
                </div>

                <div style={{ position: 'absolute', top: 830, left: 100, transform: `rotate(${Math.sin(frame * 0.08) * 6}deg)` }}>
                    <ChibiHand gesture="point" size={145} />
                </div>

                <MascotRig
                    character="lia"
                    expression={frame < 90 ? 'think' : 'worried'}
                    words={scene.words}
                    isActive
                    size={350}
                    x={240}
                    y={430}
                    enterFrom="right"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="lia" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 05 — Realita #2: Satpam Rumah & Rapat Makan (OGI, 27.82–39.62s)
 */
export const Scene05: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const isBeat2 = frame >= 120;
    const beat1Pop = spring({ fps, frame: frame - 8, config: THEME.spring.bouncy });
    const beat2Pop = spring({ fps, frame: frame - 120, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.05} backgroundColor={COZY.sky}>
            <CozyStageBg dotColor="rgba(62,43,34,0.08)" />
            <MicroSfx at={8} type="pop" volume={0.22} />
            <MicroSfx at={120} type="ding" volume={0.24} />

            <EditorialHeader
                eyebrow={isBeat2 ? 'REALITA #2' : 'AUTO JADI'}
                title={isBeat2 ? 'BESOK MAKAN' : 'SATPAM'}
                highlight={isBeat2 ? 'APA?' : 'RUMAH!'}
                highlightColor={isBeat2 ? COZY.coral : COZY.gold}
                top={95}
            />

            <ParallaxLayer depth={0}>
                {!isBeat2 ? (
                    <div
                        style={{
                            position: 'absolute',
                            top: 380,
                            left: '50%',
                            transform: `translateX(-50%) scale(${beat1Pop})`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 24,
                        }}
                    >
                        <ObrolanProp name="gateLock" width={400} />
                        <PillBadge label="BARU MAU MEREM!" bg={COZY.brown} fontSize={36} />
                    </div>
                ) : (
                    <>
                        {/* Bowl & Menu Book */}
                        <div
                            style={{
                                position: 'absolute',
                                top: 345,
                                left: 72,
                                right: 72,
                                display: 'flex',
                                justifyContent: 'space-around',
                                alignItems: 'center',
                                transform: `scale(${beat2Pop})`,
                            }}
                        >
                            <ObrolanProp name="bowlQ" width={360} />
                            <ObrolanProp name="menuQ" width={270} />
                        </div>

                        {/* 3× "TERSERAH" */}
                        <div
                            style={{
                                position: 'absolute',
                                top: 750,
                                left: 60,
                                right: 60,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 16,
                            }}
                        >
                            {['1. “Terserah...”', '2. “Terserah deh...”', '3. “Beneran terserah!”'].map((txt, idx) => {
                                const delay = 195 + idx * 32;
                                const p = spring({ fps, frame: frame - delay, config: THEME.spring.bouncy });
                                if (frame < delay) return null;
                                return (
                                    <div key={txt} style={{ transform: `scale(${p}) rotate(${idx % 2 === 0 ? -1.5 : 1.5}deg)` }}>
                                        <PillBadge label={txt} bg={idx === 2 ? COZY.coral : '#FFFDF7'} color={idx === 2 ? '#FFFDF7' : COZY.brown} fontSize={34} />
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}

                <MascotRig
                    character="ogi"
                    expression={isBeat2 ? 'shock' : 'worried'}
                    words={scene.words}
                    isActive
                    size={345}
                    x={-240}
                    y={430}
                    enterFrom="left"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="ogi" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 06 — Semua Usulan Ditolak (LIA, 39.62–50.90s)
 * MASCOT-FREE FULL-CANVAS COMEDY LIST!
 */
export const Scene06: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const rows = [
        { menu: 'Soto Ayam', excuse: '“Ah, bosen!”', at: 75 },
        { menu: 'Ayam Geprek', excuse: '“Nggak pengin pedes!”', at: 165 },
        { menu: 'Bakso', excuse: '“Kemarin udah!”', at: 255 },
    ];

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.05} backgroundColor={COZY.cream}>
            <CozyStageBg dotColor="rgba(224,122,95,0.09)" />
            <MicroSfx at={75} type="nope" volume={0.24} />
            <MicroSfx at={165} type="nope" volume={0.24} />
            <MicroSfx at={255} type="nope" volume={0.24} />

            <EditorialHeader
                eyebrow="DRAMA MENU MAKAN"
                title="SEMUA USULAN"
                highlight="DITOLAK!"
                highlightColor={COZY.coral}
                top={95}
            />

            <ParallaxLayer depth={0}>
                {/* Top framed pair */}
                <div
                    style={{
                        position: 'absolute',
                        top: 325,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 48,
                    }}
                >
                    <ObrolanProp name="menuQ" width={220} />
                    <ObrolanProp name="bowlQ" width={290} />
                </div>

                {/* 3 Rejection cards */}
                <div
                    style={{
                        position: 'absolute',
                        top: 705,
                        left: 60,
                        right: 60,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 28,
                    }}
                >
                    {rows.map((r, i) => {
                        const p = spring({ fps, frame: frame - r.at, config: THEME.spring.bouncy });
                        const active = frame >= r.at;
                        return (
                            <div
                                key={r.menu}
                                style={{
                                    backgroundColor: '#FFFDF7',
                                    border: `5px solid ${COZY.brown}`,
                                    borderRadius: 30,
                                    padding: '26px 32px',
                                    boxShadow: `0 10px 0 ${THEME.colors.celShadow}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    transform: `scale(${active ? interpolate(p, [0, 1], [0.8, 1]) : 0.96}) rotate(${i % 2 === 0 ? -0.8 : 0.8}deg)`,
                                    opacity: active ? 1 : 0.32,
                                }}
                            >
                                <div>
                                    <div style={{ fontFamily: THEME.fonts.heading, fontWeight: 900, fontSize: 38, color: COZY.brown, textDecoration: active ? 'line-through' : 'none' }}>
                                        {r.menu}
                                    </div>
                                    <div style={{ fontFamily: THEME.fonts.body, fontWeight: 800, fontSize: 30, color: COZY.coral, marginTop: 4 }}>
                                        {active ? r.excuse : 'Menunggu keputusan...'}
                                    </div>
                                </div>
                                {active && (
                                    <div style={{ width: 84, height: 84, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <LibraryAsset name="cross" width={84} />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="lia" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 07 — Realita #3: Interogasi Paket Online (OGI, 50.90–60.70s)
 */
export const Scene07: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pkgPop = spring({ fps, frame: frame - 35, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.06} backgroundColor={COZY.sand}>
            <CozyStageBg dotColor="rgba(62,43,34,0.08)" />
            <MicroSfx at={35} type="pop" volume={0.26} />

            <EditorialHeader
                eyebrow="REALITA #3"
                title="SIDANG PAKET"
                highlight="ONLINE!"
                highlightColor={COZY.coral}
                top={95}
            />

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 335,
                        left: '50%',
                        transform: `translateX(-50%) scale(${pkgPop})`,
                        opacity: pkgPop,
                    }}
                >
                    <ObrolanProp name="packages" width={455} />
                </div>

                <SquashBounce delay={70} style={{ position: 'absolute', top: 375, right: 90 }}>
                    <LibraryAsset name="search" width={125} />
                </SquashBounce>

                <div style={{ position: 'absolute', top: 830, left: 68, right: 68, display: 'flex', flexDirection: 'column' }}>
                    <ChatBubble
                        sender="Ogi (Suami Libur)"
                        message="“Isinya apa sih? Kok kardusnya gede banget?”"
                        delay={110}
                        align="left"
                        accentColor={COZY.teal}
                        withSfx
                    />
                </div>

                <div style={{ position: 'absolute', top: 690, left: 88, transform: `rotate(${Math.sin(frame * 0.1) * 5}deg)` }}>
                    <ChibiHand gesture="point" size={145} />
                </div>

                <MascotRig
                    character="ogi"
                    expression={frame < 100 ? 'smug' : 'think'}
                    words={scene.words}
                    isActive
                    size={345}
                    x={-240}
                    y={430}
                    enterFrom="left"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="ogi" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 08 — Alibi Flash Sale (LIA, 60.70–68.38s)
 */
export const Scene08: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pkgPop = spring({ fps, frame: frame - 10, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.05} backgroundColor={COZY.mint}>
            <CozyStageBg dotColor="rgba(91,154,139,0.1)" />
            <MicroSfx at={10} type="coin" volume={0.24} />
            <MicroSfx at={125} type="ding" volume={0.22} />

            <EditorialHeader
                eyebrow="ALIBI ANDALAN"
                title="KEBUTUHAN"
                highlight="RUMAH?"
                highlightColor={COZY.gold}
                top={95}
            />

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 335,
                        left: '50%',
                        transform: `translateX(-50%) scale(${pkgPop})`,
                        opacity: pkgPop,
                    }}
                >
                    <ObrolanProp name="packages" width={360} />
                </div>

                <div style={{ position: 'absolute', top: 760, left: 64, right: 64 }}>
                    <ChecklistCard
                        items={[
                            { label: 'Kebutuhan rumah tangga kok!', checkAt: 65 },
                            { label: 'Bonus checkout pas flash sale ✨', checkAt: 135 },
                        ]}
                    />
                </div>

                <div style={{ position: 'absolute', top: 415, right: 100 }}>
                    <ChibiHand gesture="ok" size={145} />
                </div>

                <MascotRig
                    character="lia"
                    expression="smug"
                    words={scene.words}
                    isActive
                    size={345}
                    x={240}
                    y={430}
                    enterFrom="right"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="lia" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 09 — Punchline Hangat (LIA, 68.38–76.69s)
 */
export const Scene09: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const bedPop = spring({ fps, frame: frame - 10, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.05} backgroundColor="#FFF5E4">
            <CozyStageBg showRays rayColor="rgba(244,185,66,0.14)" />
            <MicroSfx at={10} type="chime_cta" volume={0.2} />

            <EditorialHeader
                eyebrow="PUNCHLINE HANGAT"
                title="TITIK PALING"
                highlight="NYAMAN"
                highlightColor={COZY.coral}
                top={95}
            />

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 345,
                        left: '50%',
                        transform: `translateX(-50%) scale(${bedPop})`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <ObrolanProp name="bedroom" width={510} />
                    <PillBadge label="OBROLAN RECEH = TANDA AMAN" bg={COZY.teal} fontSize={30} />
                </div>

                <SquashBounce delay={35} style={{ position: 'absolute', top: 380, right: 110 }}>
                    <LibraryAsset name="heart" width={108} />
                </SquashBounce>

                <MascotRig
                    character="lia"
                    expression="happy"
                    words={scene.words}
                    isActive
                    size={350}
                    x={240}
                    y={430}
                    enterFrom="right"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles colors={[COZY.gold, COZY.coral]} count={16} />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="lia" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 10 — Cukup Jadi Diri Sendiri (OGI, 76.69–82.44s)
 */
export const Scene10: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const pilPop = spring({ fps, frame: frame - 10, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.04} backgroundColor={COZY.cream}>
            <CozyStageBg dotColor="rgba(244,185,66,0.12)" />
            <MicroSfx at={10} type="ding" volume={0.22} />

            <EditorialHeader
                eyebrow="TANPA JAIM"
                title="JADI DIRI"
                highlight="SENDIRI"
                highlightColor={COZY.gold}
                top={95}
            />

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 385,
                        left: '50%',
                        transform: `translateX(-50%) scale(${pilPop})`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 26,
                    }}
                >
                    <ObrolanProp name="pillow" width={480} />
                    <PillBadge label="✓ SAMA ORANG YANG TEPAT" bg={COZY.teal} fontSize={32} />
                </div>

                <SquashBounce delay={30} style={{ position: 'absolute', top: 375, left: 105 }}>
                    <LibraryAsset name="sparkle" width={100} />
                </SquashBounce>

                <MascotRig
                    character="ogi"
                    expression="happy"
                    words={scene.words}
                    isActive
                    size={350}
                    x={-240}
                    y={430}
                    enterFrom="left"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="ogi" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

/**
 * SCENE 11 — CTA (OGI, 82.44–88.39s)
 */
export const Scene11: React.FC<SceneComponentProps> = ({ scene, usePlaceholder }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame: frame - 10, config: THEME.spring.bouncy });
    const p2 = spring({ fps, frame: frame - 55, config: THEME.spring.bouncy });

    return (
        <SceneCamera fromZoom={1.0} toZoom={1.04} backgroundColor={COZY.peach}>
            <CozyStageBg showRays rayColor="rgba(244,185,66,0.16)" />
            <MicroSfx at={10} type="chime_cta" volume={0.26} />
            <ParticleBurst x={540} y={520} triggerFrame={18} colors={[COZY.gold, COZY.coral, COZY.teal]} count={14} />

            <EditorialHeader
                eyebrow="SHARE SEKARANG!"
                title="KIRIM KE"
                highlight="PASANGANMU"
                highlightColor={COZY.gold}
                top={95}
            />

            <ParallaxLayer depth={0}>
                <div
                    style={{
                        position: 'absolute',
                        top: 380,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 28,
                    }}
                >
                    <div
                        style={{
                            transform: `scale(${p1})`,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 18,
                            backgroundColor: COZY.coral,
                            color: '#FFFDF7',
                            border: `5px solid ${COZY.brown}`,
                            borderRadius: 999,
                            padding: '22px 44px',
                            height: 104,
                            boxShadow: `0 12px 0 ${COZY.brown}`,
                            fontFamily: THEME.fonts.heading,
                            fontWeight: 900,
                            fontSize: 38,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        <div style={{ width: 54, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <LibraryAsset name="share" width={54} />
                        </div>
                        <span>KIRIM KE PASANGAN</span>
                    </div>

                    <div
                        style={{
                            transform: `scale(${p2})`,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 16,
                            backgroundColor: COZY.brown,
                            color: '#FFFDF7',
                            borderRadius: 999,
                            padding: '20px 40px',
                            height: 94,
                            boxShadow: `0 10px 0 ${THEME.colors.celShadow}`,
                            fontFamily: THEME.fonts.heading,
                            fontWeight: 900,
                            fontSize: 34,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        <div style={{ width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <LibraryAsset name="comment" width={50} />
                        </div>
                        <span>TULIS DI KOMENTAR!</span>
                    </div>
                </div>

                <div style={{ position: 'absolute', top: 750, right: 120, transform: `rotate(${Math.sin(frame * 0.1) * 6}deg)` }}>
                    <ChibiHand gesture="thumbs_up" size={160} />
                </div>

                <MascotRig
                    character="ogi"
                    expression="smug"
                    words={scene.words}
                    isActive
                    size={355}
                    x={-240}
                    y={430}
                    enterFrom="left"
                    motionScale={0.55}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles colors={[COZY.gold, COZY.coral]} count={16} />
            </ParallaxLayer>

            <KineticCaption words={scene.words} speaker="ogi" showSpeakerBadge variant="reels" bottomOffset={120} />
            <PaperGrainOverlay />
        </SceneCamera>
    );
};

export const SCENE_COMPONENTS: Record<string, React.FC<SceneComponentProps>> = {
    'scene-01': Scene01,
    'scene-02': Scene02,
    'scene-03': Scene03,
    'scene-04': Scene04,
    'scene-05': Scene05,
    'scene-06': Scene06,
    'scene-07': Scene07,
    'scene-08': Scene08,
    'scene-09': Scene09,
    'scene-10': Scene10,
    'scene-11': Scene11,
};
