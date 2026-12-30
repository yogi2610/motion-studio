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
import {
    ChibiHand,
    MascotRig,
    resolveActiveSpeakerAtFrame,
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
    dusk: THEME.colors.bgDusk,
    brown: PALETTE.ink,
    gold: PALETTE.highlight,
    coral: PALETTE.accent,
    teal: PALETTE.positive,
    blue: THEME.colors.accentBlue,
};

/** 10 aset ilustrasi user (public/images/budget_nikah/) */
const BUDGET_PROPS = {
    cloche: 'images/budget_nikah/cloche.png',
    buffet: 'images/budget_nikah/buffet.png',
    venue: 'images/budget_nikah/venue.png',
    pelaminan: 'images/budget_nikah/pelaminan.png',
    makeup: 'images/budget_nikah/makeup.png',
    attire: 'images/budget_nikah/attire.png',
    camera: 'images/budget_nikah/camera.png',
    car: 'images/budget_nikah/car.png',
    batik: 'images/budget_nikah/batik.png',
    envelope: 'images/budget_nikah/envelope.png',
} as const;

type BudgetPropName = keyof typeof BUDGET_PROPS;

const BudgetProp: React.FC<{
    name: BudgetPropName;
    width?: number;
    height?: number;
    celShadow?: boolean;
    style?: React.CSSProperties;
}> = ({ name, width = 260, height, celShadow = true, style }) => (
    <Img
        src={staticFile(BUDGET_PROPS[name])}
        style={{
            width,
            height: height ?? 'auto',
            objectFit: 'contain',
            filter: celShadow
                ? `drop-shadow(0 12px 0 ${THEME.colors.celShadow})`
                : undefined,
            ...style,
        }}
    />
);

/** Header editorial fleksibel (bisa rata tengah atau rata kiri untuk komposisi asimetris) */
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
    top = 135,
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
                right: 110,
                display: 'flex',
                flexDirection: 'column',
                alignItems: align === 'left' ? 'flex-start' : 'center',
                textAlign: align,
                transform: `translateY(${interpolate(pop, [0, 1], [-22, 0])}px)`,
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
                    fontSize: 54,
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
                            fontSize: 54,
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
 * SCENE 01 — HOOK: 50 JUTA BENGKAK JADI 90 JUTA! (0.00s - 8.65s)
 * Koreografi bebas: Ogi & Lia BESAR (330px) masuk dari samping kiri-kanan tengah
 * mengapit angka yang meledak + tangan menunjuk langsung ke kartu 90 Juta!
 * ========================================================================== */
export const Scene01: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const strikeW = interpolate(frame, [10, 26], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const bloatProgress = interpolate(frame, [145, 215], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const currentJuta = Math.round(interpolate(bloatProgress, [0, 1], [50, 90]));
    const isBloated = frame >= 185;
    const badgePop = spring({
        fps,
        frame: Math.max(0, frame - 68),
        config: THEME.spring.bouncy,
    });

    // Ogi & Lia meluncur ke arah tengah-bawah saat angka meledak jadi 90 Jt!
    const reactShift = interpolate(frame, [175, 200], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const ogiX = interpolate(reactShift, [0, 1], [-300, -245]);
    const liaX = interpolate(reactShift, [0, 1], [285, 235]);
    const mascotY = interpolate(reactShift, [0, 1], [240, 195]);

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1.0}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={12} type="scribble" volume={0.22} />
            <MicroSfx at={68} type="stamp" volume={0.24} />
            <MicroSfx at={185} type="nope" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(224, 122, 95, 0.16)" />
            </ParallaxLayer>

            <CameraShake triggerFrame={185} durationFrames={12} intensity={12}>
                <ParallaxLayer depth={0}>
                    {/* Judul Hook */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 100,
                            left: 64,
                            right: 110,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                        }}
                    >
                        <div style={{ position: 'relative', display: 'inline-block' }}>
                            <span style={{ fontFamily: THEME.fonts.heading, fontSize: 52, fontWeight: 700, color: COZY.brown }}>
                                BUKAN DEKOR MAHAL!
                            </span>
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: -10,
                                    height: 11,
                                    width: `calc(${strikeW}% + 20px)`,
                                    backgroundColor: COZY.coral,
                                    borderRadius: 6,
                                    transform: 'translateY(-50%) rotate(-2deg)',
                                }}
                            />
                        </div>

                        <div
                            style={{
                                marginTop: 14,
                                backgroundColor: COZY.coral,
                                color: '#FFFDF8',
                                border: `5px solid ${THEME.stroke.color}`,
                                borderRadius: 22,
                                padding: '8px 26px',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 34,
                                fontWeight: 700,
                                boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                                transform: `scale(${badgePop}) rotate(-1.5deg)`,
                            }}
                        >
                            3 &ldquo;BIAYA SILUMAN&rdquo; NIKAH
                        </div>
                    </div>

                    {/* Pelaminan di kanan atas + Kartu Counter Besar di tengah */}
                    <div style={{ position: 'absolute', top: 310, left: 64, right: 110, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
                        <div style={{ position: 'relative' }}>
                            <SquashBounce delay={4}>
                                <BudgetProp name="pelaminan" width={340} />
                                <GroundingShadow width={240} style={{ marginTop: -8 }} />
                            </SquashBounce>
                            <div style={{ position: 'absolute', right: -26, top: 8, opacity: badgePop, transform: `scale(${badgePop}) rotate(12deg)` }}>
                                <LibraryAsset name="cross" size={115} />
                            </div>
                        </div>

                        <div
                            style={{
                                width: '100%',
                                maxWidth: 830,
                                backgroundColor: isBloated ? '#FFF0EC' : THEME.colors.surface,
                                border: `6px solid ${THEME.stroke.color}`,
                                borderRadius: 34,
                                padding: '24px 32px',
                                boxShadow: `0 14px 0 ${THEME.colors.celShadow}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}
                        >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                <span style={{ fontFamily: THEME.fonts.body, fontSize: 24, fontWeight: 800, color: THEME.colors.inkMuted }}>
                                    RENCANA AWAL: Rp 50 JUTA
                                </span>
                                <span
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 80,
                                        fontWeight: 700,
                                        color: isBloated ? COZY.coral : COZY.teal,
                                        lineHeight: 1.04,
                                    }}
                                >
                                    Rp {currentJuta} JUTA{isBloated ? '!' : ''}
                                </span>
                            </div>
                            <LibraryAsset name={isBloated ? 'fire' : 'piggybank'} size={135} />
                        </div>
                    </div>

                    {/* Tangan bebas menunjuk langsung ke kartu 90 Juta di kanan atas kartu */}
                    {frame >= 150 && (
                        <ChibiHand
                            gesture="point"
                            size={150}
                            x={-375}
                            y={-120}
                            rotate={12}
                            enterDelay={150}
                        />
                    )}

                    {/* Ogi & Lia BESAR (325px) muncul dinamis dari kiri & kanan */}
                    <MascotRig
                        character="ogi"
                        expression={isBloated ? 'shock' : 'worried'}
                        words={scene.words}
                        isActive={isBloated}
                        badgeLabel="Ogi"
                        size={325}
                        x={ogiX}
                        y={mascotY}
                        enterFrom="left"
                        enterDelay={12}
                        usePlaceholder={usePlaceholder}
                    />
                    <MascotRig
                        character="lia"
                        expression={isBloated ? 'shock' : 'think'}
                        words={scene.words}
                        isActive={isBloated}
                        badgeLabel="Lia"
                        size={325}
                        x={liaX}
                        y={mascotY}
                        enterFrom="right"
                        enterDelay={22}
                        usePlaceholder={usePlaceholder}
                    />

                    {isBloated && <SpeedLines color="rgba(224,122,95,0.22)" count={18} />}
                    <ImpactFlash triggerFrame={185} color="#FFFDF8" maxOpacity={0.35} />
                    <ParticleBurst triggerFrame={185} x={540} y={820} count={20} seed="hook-bloat" />
                </ParallaxLayer>
            </CameraShake>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" bottomOffset={240} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 02 — OGI HERO STAGE: 50 JUTA DI ATAS KERTAS AMAN! (8.65s - 15.25s)
 * Komposisi asimetris: Ogi BESAR (385px) di tengah-kiri, Lia (260px) mengintip
 * dari pojok kanan atas penuh curiga, tangan jempol bebas di atas stempel AMAN!
 * ========================================================================== */
export const Scene02: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const stampPop = spring({
        fps,
        frame: Math.max(0, frame - 95),
        config: THEME.spring.bouncy,
    });

    // Lia mengintip masuk dari tepi kanan atas saat Ogi bilang "udah aman banget loh, Li"
    const liaPeekX = interpolate(frame, [75, 115], [470, 290], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.0}
            toZoom={1.04}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={95} type="stamp" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="DI ATAS KERTAS..."
                    title="Rencana Budget"
                    highlight="50 Juta = Aman?"
                    highlightColor={COZY.teal}
                    top={105}
                    align="left"
                />

                {/* Lia mengintip dari kanan atas (sejajar judul, bebas dari kartu) */}
                <MascotRig
                    character="lia"
                    expression="think"
                    words={scene.words}
                    isActive={false}
                    badgeLabel="Lia"
                    size={265}
                    x={liaPeekX}
                    y={-740}
                    enterFrom="right"
                    enterDelay={18}
                    showShadow={false}
                    usePlaceholder={usePlaceholder}
                />

                {/* Kartu Rencana Awal Ogi di tengah layar */}
                <div
                    style={{
                        position: 'absolute',
                        top: 390,
                        left: 68,
                        right: 114,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 34,
                        padding: '30px 32px',
                        boxShadow: `0 14px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 20,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
                        <SquashBounce delay={4}>
                            <LibraryAsset name="checklist" size={215} />
                        </SquashBounce>
                        <SquashBounce delay={14}>
                            <LibraryAsset name="piggybank" size={215} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            width: '100%',
                            backgroundColor: '#EBF6F2',
                            border: `4px solid ${THEME.stroke.color}`,
                            borderRadius: 22,
                            padding: '16px 24px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontFamily: THEME.fonts.heading, fontSize: 32, fontWeight: 700, color: COZY.brown }}>
                            Target Tabungan
                        </span>
                        <span style={{ fontFamily: THEME.fonts.heading, fontSize: 42, fontWeight: 700, color: COZY.teal }}>
                            Rp 50.000.000
                        </span>
                    </div>

                    {frame >= 95 && (
                        <div
                            style={{
                                position: 'absolute',
                                right: 24,
                                top: 20,
                                backgroundColor: COZY.teal,
                                color: '#FFFDF8',
                                border: `5px solid ${THEME.stroke.color}`,
                                borderRadius: 20,
                                padding: '8px 22px',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 30,
                                fontWeight: 700,
                                transform: `scale(${stampPop}) rotate(8deg)`,
                                boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            AMAN BANGET!
                        </div>
                    )}
                </div>

                {/* Ogi HERO BESAR (380px) di kiri-bawah + ChatBubble di kanan */}
                <MascotRig
                    character="ogi"
                    expression="smug"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={380}
                    x={-245}
                    y={230}
                    enterFrom="left"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />

                <div style={{ position: 'absolute', top: 1025, left: 455, right: 86, display: 'flex', flexDirection: 'column' }}>
                    <ChatBubble
                        sender="Ogi"
                        message="Hitung-hitungan kita udah aman banget loh, Li!"
                        delay={22}
                        align="left"
                        accentColor={COZY.teal}
                    />
                </div>

                {/* Tangan jempol bebas di tepi kanan luar kartu target */}
                {frame >= 98 && (
                    <ChibiHand gesture="thumbs_up" size={140} x={410} y={-165} rotate={-10} enterDelay={98} />
                )}
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.teal, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={225} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 03 — BREAKDOWN PATOKAN BUDGET IDEAL 100% (15.25s - 36.15s)
 * Memakai 7 ilustrasi user + Ogi & Lia BESAR (285px) bergantian muncul di atas/samping
 * + tangan bebas menunjuk pos yang sedang dibahas!
 * ========================================================================== */
const ALLOCATIONS: Array<{
    label: string;
    pct: number;
    rp: string;
    color: string;
    appearAt: number;
    props: BudgetPropName[];
}> = [
    { label: 'Katering (Pos Terbesar)', pct: 45, rp: '22,5 Jt', color: COZY.coral, appearAt: 145, props: ['buffet', 'cloche'] },
    { label: 'Venue & Dekorasi', pct: 25, rp: '12,5 Jt', color: COZY.gold, appearAt: 270, props: ['venue', 'pelaminan'] },
    { label: 'Rias, MUA & Busana', pct: 12, rp: '6 Jt', color: '#D97B93', appearAt: 375, props: ['makeup', 'attire'] },
    { label: 'Dokumentasi', pct: 8, rp: '4 Jt', color: COZY.blue, appearAt: 465, props: ['camera'] },
    { label: 'Dana Cadangan (Wajib!)', pct: 10, rp: '5 Jt', color: COZY.teal, appearAt: 540, props: [] },
];

export const Scene03: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    let activeIdx = -1;
    for (let i = ALLOCATIONS.length - 1; i >= 0; i--) {
        if (frame >= ALLOCATIONS[i].appearAt) {
            activeIdx = i;
            break;
        }
    }

    const activeItem = activeIdx >= 0 ? ALLOCATIONS[activeIdx] : null;
    const spotlightPop = spring({
        fps,
        frame: activeItem ? Math.max(0, frame - activeItem.appearAt) : 0,
        config: THEME.spring.bouncy,
    });

    // Posisi Y tangan menunjuk ikut turun mengikuti baris pos yang sedang aktif!
    const handTargetY =
        activeIdx < 0
            ? -260
            : -230 + activeIdx * 116;

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1.0}
            toZoom={1.04}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={145} type="pop" volume={0.22} />
            <MicroSfx at={270} type="pop" volume={0.22} />
            <MicroSfx at={375} type="pop" volume={0.22} />
            <MicroSfx at={465} type="pop" volume={0.22} />
            <MicroSfx at={540} type="ding" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(91, 154, 139, 0.12)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="PATOKAN SEHAT 100%"
                    title="Alokasi Budget"
                    highlight="Nikah Ideal (50 Jt)"
                    highlightColor={COZY.gold}
                    top={86}
                />

                {/* Etalase Ilustrasi Aktif (Tengah-Atas) */}
                <div
                    style={{
                        position: 'absolute',
                        top: 310,
                        left: 64,
                        right: 110,
                        height: 295,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 26,
                    }}
                >
                    {activeIdx === -1 && (
                        <SquashBounce delay={4}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                                <BudgetProp name="buffet" width={250} />
                                <BudgetProp name="venue" width={240} />
                                <BudgetProp name="camera" width={220} />
                            </div>
                        </SquashBounce>
                    )}

                    {activeItem && activeItem.props.length > 0 && (
                        <div
                            key={activeItem.label}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 28,
                                transform: `scale(${0.72 + spotlightPop * 0.28})`,
                                opacity: spotlightPop,
                            }}
                        >
                            {activeItem.props.map((propName) => (
                                <div key={propName} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <BudgetProp name={propName} width={activeItem.props.length === 1 ? 320 : 270} />
                                    <GroundingShadow width={195} style={{ marginTop: -8 }} />
                                </div>
                            ))}
                        </div>
                    )}

                    {activeIdx === 4 && (
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 24,
                                transform: `scale(${0.72 + spotlightPop * 0.28})`,
                                opacity: spotlightPop,
                            }}
                        >
                            <LibraryAsset name="piggybank" size={260} />
                            <LibraryAsset name="sparkle" size={120} />
                        </div>
                    )}
                </div>

                {/* Daftar 5 Bar Persentase (Tengah-Bawah, rapi & lega) */}
                <div
                    style={{
                        position: 'absolute',
                        top: 635,
                        left: 118,
                        right: 84,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 16,
                    }}
                >
                    {ALLOCATIONS.map((item, idx) => {
                        const shown = frame >= item.appearAt;
                        const barPop = spring({
                            fps,
                            frame: Math.max(0, frame - item.appearAt),
                            config: THEME.spring.snappy,
                        });
                        const fillPct = shown
                            ? interpolate(frame, [item.appearAt, item.appearAt + 24], [0, item.pct], {
                                extrapolateLeft: 'clamp',
                                extrapolateRight: 'clamp',
                            })
                            : 0;
                        const isFocused = idx === activeIdx;

                        return (
                            <div
                                key={item.label}
                                style={{
                                    backgroundColor: isFocused ? '#FFFDF8' : 'rgba(255,253,248,0.86)',
                                    border: `${isFocused ? 5 : 4}px solid ${isFocused ? item.color : THEME.stroke.color}`,
                                    borderRadius: 24,
                                    padding: '14px 24px',
                                    boxShadow: isFocused
                                        ? `0 10px 0 ${THEME.colors.celShadow}`
                                        : '0 4px 0 rgba(62,43,34,0.1)',
                                    opacity: shown ? 1 : 0.34,
                                    transform: `scale(${isFocused ? 1.03 : 1}) translateX(${shown ? interpolate(barPop, [0, 1], [-18, 0]) : 0}px)`,
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                    <span style={{ fontFamily: THEME.fonts.heading, fontSize: 28, fontWeight: 700, color: COZY.brown }}>
                                        {item.label}
                                    </span>
                                    <span style={{ fontFamily: THEME.fonts.heading, fontSize: 30, fontWeight: 700, color: item.color }}>
                                        {item.pct}% <span style={{ fontSize: 22, color: THEME.colors.inkMuted }}>({item.rp})</span>
                                    </span>
                                </div>
                                <div
                                    style={{
                                        width: '100%',
                                        height: 18,
                                        borderRadius: 999,
                                        backgroundColor: 'rgba(62, 43, 34, 0.1)',
                                        overflow: 'hidden',
                                        border: `2px solid ${THEME.stroke.color}`,
                                    }}
                                >
                                    <div
                                        style={{
                                            width: `${Math.min(100, fillPct * 1.9)}%`,
                                            height: '100%',
                                            backgroundColor: item.color,
                                            borderRadius: 999,
                                        }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Tangan menunjuk bebas yang otomatis turun mengikuti tiap baris persentase */}
                {activeIdx >= 0 && (
                    <ChibiHand
                        gesture="point"
                        size={125}
                        x={-470}
                        y={handTargetY}
                        enterDelay={145}
                        rotate={-6}
                    />
                )}

                {/* Ogi & Lia BESAR (270px) mengintip ceria di pojok kiri-kanan atas mengapit judul/props */}
                <MascotRig
                    character="ogi"
                    expression={activeIdx >= 4 ? 'happy' : 'think'}
                    isActive={activeIdx % 2 === 0}
                    size={265}
                    x={-370}
                    y={-655}
                    enterFrom="left"
                    enterDelay={10}
                    showShadow={false}
                    usePlaceholder={usePlaceholder}
                />
                <MascotRig
                    character="lia"
                    expression={activeIdx >= 4 ? 'happy' : 'idle'}
                    isActive={activeIdx % 2 === 1 || activeIdx >= 4}
                    size={265}
                    x={365}
                    y={-655}
                    enterFrom="right"
                    enterDelay={18}
                    showShadow={false}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.teal, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" bottomOffset={235} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 04 — LIA HERO STAGE: HARGA DASAR BROSUR & H-1 BULAN (36.15s - 47.02s)
 * Lia BESAR (385px) mengambil panggung di tengah-kanan, tangan bebas mencap tanda
 * bintang harga dasar & memberi gestur STOP di atas banner H-1 Bulan!
 * ========================================================================== */
export const Scene04: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const isHMinus1 = frame >= 180;
    const hPop = spring({
        fps,
        frame: Math.max(0, frame - 180),
        config: THEME.spring.bouncy,
    });

    // Lia bergerak sedikit ke atas saat banner H-1 bulan muncul di bawahnya
    const liaY = interpolate(frame, [175, 198], [190, 155], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneCamera
            backgroundColor={COZY.sand}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={70} type="click" volume={0.22} />
            <MicroSfx at={180} type="stamp" volume={0.25} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <CameraShake triggerFrame={180} durationFrames={10} intensity={10}>
                <ParallaxLayer depth={0}>
                    <EditorialHeader
                        eyebrow="REALITA DI LAPANGAN"
                        title="Angka Brosur Vendor"
                        highlight="Baru Harga Dasar!"
                        highlightColor={COZY.coral}
                        top={105}
                    />

                    {/* Kartu Brosur */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 350,
                            left: 68,
                            right: 114,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 22,
                        }}
                    >
                        <div
                            style={{
                                width: '100%',
                                backgroundColor: THEME.colors.surface,
                                border: `6px solid ${THEME.stroke.color}`,
                                borderRadius: 32,
                                padding: '26px 30px',
                                boxShadow: `0 14px 0 ${THEME.colors.celShadow}`,
                                position: 'relative',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div>
                                    <div style={{ fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 800, color: THEME.colors.inkMuted }}>
                                        BROSUR PAKET VENDOR
                                    </div>
                                    <div style={{ fontFamily: THEME.fonts.heading, fontSize: 48, fontWeight: 700, color: COZY.brown }}>
                                        Paket Rp 50 Jt*
                                    </div>
                                    <div style={{ fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 700, color: COZY.coral, marginTop: 4 }}>
                                        *Belum termasuk tambahan porsi, transport, &amp; tip kru
                                    </div>
                                </div>
                                <LibraryAsset name="bill" size={155} />
                            </div>

                            <SketchAnnotate
                                type="circle"
                                delay={65}
                                color={COZY.coral}
                                width={310}
                                height={120}
                                style={{ position: 'absolute', left: 16, top: 46 }}
                            />
                        </div>

                        {isHMinus1 && (
                            <div
                                style={{
                                    width: '100%',
                                    backgroundColor: COZY.coral,
                                    border: `6px solid ${THEME.stroke.color}`,
                                    borderRadius: 28,
                                    padding: '20px 26px',
                                    boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 18,
                                    transform: `scale(${hPop})`,
                                }}
                            >
                                <LibraryAsset name="clock" size={72} celShadow={false} />
                                <div style={{ fontFamily: THEME.fonts.heading, fontSize: 36, fontWeight: 700, color: '#FFFDF8' }}>
                                    H-1 BULAN: 3 BIAYA SILUMAN MUNCUL!
                                </div>
                                <LibraryAsset name="warning" size={72} celShadow={false} />
                            </div>
                        )}
                    </div>

                    {/* Tangan bebas menunjuk catatan kecil * di brosur, lalu berubah jadi STOP saat H-1 */}
                    {!isHMinus1 && frame >= 70 && (
                        <ChibiHand gesture="point" size={140} x={-385} y={-405} rotate={8} enterDelay={70} />
                    )}
                    {isHMinus1 && (
                        <ChibiHand gesture="stop" size={150} x={365} y={-230} rotate={-10} enterDelay={180} />
                    )}

                    {/* Lia HERO BESAR (375px) di kanan + Ogi (295px) berkeringat di kiri */}
                    <MascotRig
                        character="ogi"
                        expression={isHMinus1 ? 'shock' : 'worried'}
                        words={scene.words}
                        isActive={false}
                        badgeLabel="Ogi"
                        size={295}
                        x={-260}
                        y={250}
                        enterFrom="left"
                        enterDelay={12}
                        usePlaceholder={usePlaceholder}
                    />
                    <MascotRig
                        character="lia"
                        expression={isHMinus1 ? 'think' : 'smug'}
                        words={scene.words}
                        isActive={true}
                        badgeLabel="Lia"
                        size={375}
                        x={210}
                        y={liaY}
                        enterFrom="right"
                        enterDelay={4}
                        usePlaceholder={usePlaceholder}
                    />

                    <ParticleBurst triggerFrame={180} x={540} y={720} count={16} seed="h-minus-1" />
                </ParallaxLayer>
            </CameraShake>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={225} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 05 — BIAYA SILUMAN #1 (A): TAMU 300 -> 400 ORANG! (47.02s - 57.05s)
 * Ogi (345px) meluncur ke sebelah kanan atas dekat counter saat +100 meledak,
 * Lia (295px) di kiri-bawah terkejut, tangan menunjuk langsung ke badge +100!
 * ========================================================================== */
export const Scene05: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const guestCount = Math.round(
        interpolate(frame, [175, 255], [300, 400], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        })
    );
    const surged = frame >= 185;
    const surgePop = spring({
        fps,
        frame: Math.max(0, frame - 185),
        config: THEME.spring.bouncy,
    });
    const activeSpk = resolveActiveSpeakerAtFrame(frame, scene.words, 'narrator');

    const ogiMoveX = interpolate(frame, [175, 205], [-240, -185], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={75} type="pop" volume={0.22} />
            <MicroSfx at={185} type="stamp" volume={0.25} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(244, 185, 66, 0.14)" />
            </ParallaxLayer>

            <TopicProgressBar current={1} total={3} label="BIAYA SILUMAN #1 • KATERING" />

            <CameraShake triggerFrame={185} durationFrames={10} intensity={10}>
                <ParallaxLayer depth={0}>
                    <EditorialHeader
                        title="Tambahan Porsi"
                        highlight="Katering & Tamu!"
                        highlightColor={COZY.coral}
                        top={160}
                    />

                    <div
                        style={{
                            position: 'absolute',
                            top: 385,
                            left: 64,
                            right: 110,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 20,
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24 }}>
                            <SquashBounce delay={6}>
                                <BudgetProp name="buffet" width={350} />
                                <GroundingShadow width={250} style={{ marginTop: -8 }} />
                            </SquashBounce>
                            <SquashBounce delay={18}>
                                <BudgetProp name="cloche" width={250} />
                                <GroundingShadow width={180} style={{ marginTop: -8 }} />
                            </SquashBounce>
                        </div>

                        <div
                            style={{
                                width: '100%',
                                maxWidth: 820,
                                backgroundColor: surged ? '#FFF0EC' : THEME.colors.surface,
                                border: `6px solid ${THEME.stroke.color}`,
                                borderRadius: 30,
                                padding: '22px 30px',
                                boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}
                        >
                            <div>
                                <div style={{ fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 800, color: THEME.colors.inkMuted }}>
                                    DAFTAR UNDANGAN
                                </div>
                                <div style={{ fontFamily: THEME.fonts.heading, fontSize: 66, fontWeight: 700, color: surged ? COZY.coral : COZY.teal }}>
                                    {guestCount} Tamu
                                </div>
                            </div>

                            {surged && (
                                <div
                                    style={{
                                        backgroundColor: COZY.coral,
                                        color: '#FFFDF8',
                                        border: `5px solid ${THEME.stroke.color}`,
                                        borderRadius: 22,
                                        padding: '12px 24px',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 34,
                                        fontWeight: 700,
                                        transform: `scale(${surgePop}) rotate(-4deg)`,
                                    }}
                                >
                                    +100 REKAN ORTU!
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Tangan bebas menunjuk langsung ke badge +100 REKAN ORTU! */}
                    {surged && (
                        <ChibiHand
                            gesture="point"
                            size={140}
                            x={360}
                            y={-210}
                            flipX
                            rotate={-18}
                            enterDelay={188}
                        />
                    )}

                    {/* Ogi BESAR (345px) aktif bicara & Lia (295px) terkejut */}
                    <MascotRig
                        character="ogi"
                        expression={surged ? 'shock' : 'worried'}
                        words={scene.words}
                        isActive={activeSpk === 'pria' || surged}
                        badgeLabel="Ogi"
                        size={345}
                        x={ogiMoveX}
                        y={220}
                        enterFrom="left"
                        enterDelay={8}
                        usePlaceholder={usePlaceholder}
                    />
                    <MascotRig
                        character="lia"
                        expression={surged ? 'shock' : 'think'}
                        words={scene.words}
                        isActive={false}
                        badgeLabel="Lia"
                        size={295}
                        x={255}
                        y={235}
                        enterFrom="right"
                        enterDelay={16}
                        usePlaceholder={usePlaceholder}
                    />

                    <ParticleBurst triggerFrame={185} x={680} y={840} count={16} seed="guest-surge" />
                </ParallaxLayer>
            </CameraShake>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={225} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 06 — BIAYA SILUMAN #1 (B): LIA — PULUHAN JUTA KEPOTONG (57.05s - 64.10s)
 * Lia BESAR (385px) di panggung tengah-kanan, tangan STOP bebas di sisi kiri banner!
 * ========================================================================== */
export const Scene06: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const hit = frame >= 105;
    const hitPop = spring({
        fps,
        frame: Math.max(0, frame - 105),
        config: THEME.spring.bouncy,
    });

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={105} type="nope" volume={0.25} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <TopicProgressBar current={1} total={3} label="BIAYA SILUMAN #1 • DAMPAK BUDGET" />

            <CameraShake triggerFrame={105} durationFrames={10} intensity={10}>
                <ParallaxLayer depth={0}>
                    <EditorialHeader
                        title="Porsi Cadangan +"
                        highlight="Pondokan Ekstra"
                        highlightColor={COZY.coral}
                        top={160}
                    />

                    <div
                        style={{
                            position: 'absolute',
                            top: 385,
                            left: 64,
                            right: 110,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 22,
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                            <SquashBounce delay={4}>
                                <BudgetProp name="buffet" width={285} />
                            </SquashBounce>
                            <SquashBounce delay={14}>
                                <BudgetProp name="cloche" width={205} />
                            </SquashBounce>
                            <SquashBounce delay={22}>
                                <LibraryAsset name="wallet" size={195} />
                            </SquashBounce>
                        </div>

                        <div
                            style={{
                                width: '100%',
                                maxWidth: 820,
                                backgroundColor: hit ? COZY.coral : THEME.colors.surface,
                                border: `6px solid ${THEME.stroke.color}`,
                                borderRadius: 30,
                                padding: '24px 30px',
                                boxShadow: `0 14px 0 ${THEME.colors.celShadow}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 18,
                                transform: `scale(${hit ? 0.94 + hitPop * 0.08 : 1})`,
                            }}
                        >
                            <LibraryAsset name={hit ? 'fire' : 'bill'} size={84} celShadow={false} />
                            <div style={{ fontFamily: THEME.fonts.heading, fontSize: 42, fontWeight: 700, color: hit ? '#FFFDF8' : COZY.brown }}>
                                {hit ? 'PULUHAN JUTA LANGSUNG KEPOTONG!' : 'Tambah Porsi + Pondokan...'}
                            </div>
                        </div>
                    </div>

                    {hit && (
                        <ChibiHand gesture="stop" size={150} x={-370} y={-150} rotate={-10} enterDelay={105} />
                    )}

                    {/* Lia HERO BESAR (380px) kanan + Ogi (295px) kaget di kiri */}
                    <MascotRig
                        character="ogi"
                        expression="shock"
                        words={scene.words}
                        isActive={false}
                        badgeLabel="Ogi"
                        size={295}
                        x={-255}
                        y={240}
                        enterFrom="left"
                        enterDelay={10}
                        usePlaceholder={usePlaceholder}
                    />
                    <MascotRig
                        character="lia"
                        expression="worried"
                        words={scene.words}
                        isActive={true}
                        badgeLabel="Lia"
                        size={380}
                        x={205}
                        y={205}
                        enterFrom="right"
                        enterDelay={4}
                        usePlaceholder={usePlaceholder}
                    />

                    <ImpactFlash triggerFrame={105} maxOpacity={0.3} />
                    <ParticleBurst triggerFrame={105} x={540} y={780} count={18} seed="catering-hit" />
                </ParallaxLayer>
            </CameraShake>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={225} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 07 — BIAYA SILUMAN #2 (A): TRANSPORT & SERAGAM DADAKAN (64.10s - 75.08s)
 * Koreografi dinamis: Lia (335px) BERGERAK dari atas (dekat mobil) turun ke
 * samping seragam batik saat ia menyebut batik! Tangan menunjuk tepat ke tiap item!
 * ========================================================================== */
export const Scene07: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const carSlide = spring({
        fps,
        frame: Math.max(0, frame - 85),
        config: THEME.spring.snappy,
    });
    const batikPop = spring({
        fps,
        frame: Math.max(0, frame - 210),
        config: THEME.spring.bouncy,
    });

    // Lia bergerak mulus turun dari y=-140 (sejajar mobil) ke y=+175 (sejajar batik)
    const liaMoveY = interpolate(frame, [200, 232], [-150, 175], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneCamera
            backgroundColor={COZY.sky}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={85} type="whoosh" volume={0.24} />
            <MicroSfx at={210} type="pop" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <TopicProgressBar current={2} total={3} label="BIAYA SILUMAN #2 • KELUARGA" />

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    title="Transport Keluarga &"
                    highlight="Seragam Dadakan"
                    highlightColor={COZY.gold}
                    top={160}
                />

                {/* 2 Kartu di sisi kiri-tengah, memberi ruang untuk Lia BESAR bergerak di sisi kanan! */}
                <div
                    style={{
                        position: 'absolute',
                        top: 395,
                        left: 56,
                        right: 330,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 28,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: THEME.colors.surface,
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 30,
                            padding: '22px 24px',
                            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 10,
                            transform: `translateX(${interpolate(carSlide, [0, 1], [-180, 0])}px)`,
                            opacity: Math.max(0.28, carSlide),
                        }}
                    >
                        <BudgetProp name="car" width={295} />
                        <span style={{ fontFamily: THEME.fonts.heading, fontSize: 34, fontWeight: 700, color: COZY.brown, textAlign: 'center' }}>
                            Sewa Mobil &amp; Hotel
                        </span>
                        <span style={{ fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 700, color: THEME.colors.inkMuted }}>
                            Keluarga dari luar kota
                        </span>
                    </div>

                    <div
                        style={{
                            backgroundColor: THEME.colors.surface,
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 30,
                            padding: '22px 24px',
                            boxShadow: `0 12px 0 ${THEME.colors.celShadow}`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 10,
                            transform: `scale(${frame >= 210 ? 0.86 + batikPop * 0.14 : 0.92})`,
                            opacity: frame >= 210 ? 1 : 0.34,
                        }}
                    >
                        <BudgetProp name="batik" width={305} />
                        <span style={{ fontFamily: THEME.fonts.heading, fontSize: 34, fontWeight: 700, color: COZY.brown, textAlign: 'center' }}>
                            Seragam Keluarga Besar
                        </span>
                        <span style={{ fontFamily: THEME.fonts.body, fontSize: 22, fontWeight: 700, color: COZY.coral }}>
                            Awalnya nggak masuk daftar!
                        </span>
                    </div>
                </div>

                {/* Tangan bebas menunjuk mobil dulu, lalu berpindah menunjuk batik (aman di atas kepala Lia) */}
                {frame >= 92 && frame < 210 && (
                    <ChibiHand gesture="point" size={135} x={265} y={-405} flipX rotate={-8} enterDelay={92} />
                )}
                {frame >= 214 && (
                    <ChibiHand gesture="point" size={135} x={265} y={-78} flipX rotate={-8} enterDelay={214} />
                )}

                {/* Lia BESAR (340px) bergerak vertikal di sisi kanan sejajar item aktif! */}
                <MascotRig
                    character="lia"
                    expression="think"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Lia"
                    size={340}
                    x={315}
                    y={liaMoveY}
                    enterFrom="right"
                    enterDelay={8}
                    usePlaceholder={usePlaceholder}
                />

                {/* Ogi (260px) mengintip cemas di pojok kanan bawah saat mendengar total pengeluaran */}
                <MascotRig
                    character="ogi"
                    expression="worried"
                    words={scene.words}
                    isActive={false}
                    badgeLabel="Ogi"
                    size={260}
                    x={-310}
                    y={395}
                    enterFrom="bottom"
                    enterDelay={35}
                    showShadow={false}
                    usePlaceholder={usePlaceholder}
                />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.blue, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={205} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 08 — BIAYA SILUMAN #2 (B): OGI HERO — 1–2 JUTA DITOTAL KAGET (75.08s - 80.85s)
 * Ogi BESAR (385px) di tengah-kiri, melompat naik sedikit saat TOTAL +9 JUTA! jatuh,
 * tangan kepal (fist) bebas di pojok kanan banner total!
 * ========================================================================== */
export const Scene08: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const shocked = frame >= 98;
    const totalPop = spring({
        fps,
        frame: Math.max(0, frame - 98),
        config: THEME.spring.bouncy,
    });

    const items = [
        { label: 'Sewa Mobil & BBM', price: '+Rp 2 Jt', delay: 8 },
        { label: 'Penginapan Keluarga', price: '+Rp 3 Jt', delay: 28 },
        { label: 'Kain Seragam Tambahan', price: '+Rp 4 Jt', delay: 48 },
    ];

    return (
        <SceneCamera
            backgroundColor={COZY.sand}
            fromZoom={1.0}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={10} type="coin" volume={0.2} />
            <MicroSfx at={30} type="coin" volume={0.2} />
            <MicroSfx at={50} type="coin" volume={0.2} />
            <MicroSfx at={98} type="stamp" volume={0.26} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(224, 122, 95, 0.14)" />
            </ParallaxLayer>

            <TopicProgressBar current={2} total={3} label="BIAYA SILUMAN #2 • AKUMULASI" />

            <CameraShake triggerFrame={98} durationFrames={12} intensity={12}>
                <ParallaxLayer depth={0}>
                    <EditorialHeader
                        title="Kelihatannya Kecil..."
                        highlight="Ditotal Bikin Kaget!"
                        highlightColor={COZY.coral}
                        top={160}
                    />

                    <div
                        style={{
                            position: 'absolute',
                            top: 385,
                            left: 68,
                            right: 114,
                            backgroundColor: THEME.colors.surface,
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 34,
                            padding: '26px 32px',
                            boxShadow: `0 14px 0 ${THEME.colors.celShadow}`,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 16,
                        }}
                    >
                        {items.map((it) => {
                            const pop = spring({
                                fps,
                                frame: Math.max(0, frame - it.delay),
                                config: THEME.spring.snappy,
                            });
                            return (
                                <div
                                    key={it.label}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '13px 20px',
                                        borderRadius: 20,
                                        backgroundColor: COZY.cream,
                                        border: `4px solid ${THEME.stroke.color}`,
                                        opacity: pop,
                                        transform: `translateY(${interpolate(pop, [0, 1], [16, 0])}px)`,
                                    }}
                                >
                                    <span style={{ fontFamily: THEME.fonts.body, fontSize: 28, fontWeight: 700, color: COZY.brown }}>
                                        {it.label}
                                    </span>
                                    <span style={{ fontFamily: THEME.fonts.heading, fontSize: 34, fontWeight: 700, color: COZY.coral }}>
                                        {it.price}
                                    </span>
                                </div>
                            );
                        })}

                        <div
                            style={{
                                marginTop: 6,
                                padding: '18px 24px',
                                borderRadius: 24,
                                backgroundColor: shocked ? COZY.coral : COZY.gold,
                                border: `5px solid ${THEME.stroke.color}`,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                transform: `scale(${shocked ? 0.92 + totalPop * 0.1 : 1})`,
                            }}
                        >
                            <span style={{ fontFamily: THEME.fonts.heading, fontSize: 34, fontWeight: 700, color: shocked ? '#FFFDF8' : COZY.brown }}>
                                TOTAL EKSTRA
                            </span>
                            <span style={{ fontFamily: THEME.fonts.heading, fontSize: 48, fontWeight: 700, color: shocked ? '#FFFDF8' : COZY.brown }}>
                                +Rp 9 JUTA+!
                            </span>
                        </div>
                    </div>

                    {shocked && (
                        <ChibiHand gesture="fist" size={145} x={370} y={-90} rotate={-14} enterDelay={98} />
                    )}

                    {/* Ogi HERO BESAR (385px) di kiri + Lia (295px) cemas di kanan */}
                    <MascotRig
                        character="ogi"
                        expression="shock"
                        words={scene.words}
                        isActive={true}
                        badgeLabel="Ogi"
                        size={385}
                        x={-205}
                        y={220}
                        enterFrom="left"
                        enterDelay={4}
                        usePlaceholder={usePlaceholder}
                    />
                    <MascotRig
                        character="lia"
                        expression="worried"
                        words={scene.words}
                        isActive={false}
                        badgeLabel="Lia"
                        size={295}
                        x={260}
                        y={245}
                        enterFrom="right"
                        enterDelay={14}
                        usePlaceholder={usePlaceholder}
                    />

                    <ImpactFlash triggerFrame={98} maxOpacity={0.32} />
                    <ParticleBurst triggerFrame={98} x={540} y={820} count={18} seed="total-kaget" />
                </ParallaxLayer>
            </CameraShake>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={225} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 09 — BIAYA SILUMAN #3: OPERASIONAL & TIP KRU (80.85s - 94.20s)
 * Ogi (355px) & Lia (305px) besar mengapit kipas amplop, tangan menunjuk langsung
 * ke item checklist yang baru tercentang!
 * ========================================================================== */
export const Scene09: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const burstAt = 295;
    const activeSpk = resolveActiveSpeakerAtFrame(frame, scene.words, 'pria');

    // Tangan menunjuk berpindah di sisi kanan daftar checklist sesuai item yang tercentang
    const checkHandY =
        frame >= 245 ? -20 : frame >= 200 ? -115 : frame >= 165 ? -210 : -305;

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={125} type="tick" volume={0.22} />
            <MicroSfx at={165} type="tick" volume={0.22} />
            <MicroSfx at={200} type="tick" volume={0.22} />
            <MicroSfx at={245} type="tick" volume={0.22} />
            <MicroSfx at={burstAt} type="stamp" volume={0.25} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <TopicProgressBar current={3} total={3} label="BIAYA SILUMAN #3 • HARI-H" />

            <CameraShake triggerFrame={burstAt} durationFrames={10} intensity={10}>
                <ParallaxLayer depth={0}>
                    <EditorialHeader
                        title="Operasional Kecil &"
                        highlight="Tip Kru Lapangan"
                        highlightColor={COZY.coral}
                        top={160}
                    />

                    {/* Kipas Amplop Tip Kru (envelope.png) */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 365,
                            left: 64,
                            right: 110,
                            height: 230,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {[-18, 0, 18].map((angle, i) => {
                            const pop = spring({
                                fps,
                                frame: Math.max(0, frame - i * 10),
                                config: THEME.spring.bouncy,
                            });
                            return (
                                <div
                                    key={angle}
                                    style={{
                                        position: 'absolute',
                                        transform: `translateX(${angle * 8}px) rotate(${angle}deg) scale(${pop})`,
                                    }}
                                >
                                    <BudgetProp name="envelope" width={235} />
                                </div>
                            );
                        })}
                    </div>

                    {/* Checklist Printilan */}
                    <div style={{ position: 'absolute', top: 615, left: 68, right: 120 }}>
                        <ChecklistCard
                            items={[
                                { label: 'Uang Makan & Konsumsi Kru', checkAt: 125 },
                                { label: 'Tip WO, Dekor & Katering', checkAt: 165 },
                                { label: 'Keamanan & Parkir Lokasi', checkAt: 200 },
                                { label: 'Revisi Printilan Mendadak Hari-H', checkAt: 245 },
                            ]}
                        />
                    </div>

                    {/* Tangan bebas menunjuk ke item checklist aktif dari sebelah kanan */}
                    {frame >= 125 && (
                        <ChibiHand
                            gesture="point"
                            size={130}
                            x={410}
                            y={checkHandY}
                            flipX
                            rotate={-8}
                            enterDelay={125}
                        />
                    )}

                    {/* Ogi BESAR (350px) & Lia (305px) */}
                    <MascotRig
                        character="ogi"
                        expression="worried"
                        words={scene.words}
                        isActive={activeSpk === 'pria'}
                        badgeLabel="Ogi"
                        size={350}
                        x={-225}
                        y={255}
                        enterFrom="left"
                        enterDelay={8}
                        usePlaceholder={usePlaceholder}
                    />
                    <MascotRig
                        character="lia"
                        expression="shock"
                        words={scene.words}
                        isActive={false}
                        badgeLabel="Lia"
                        size={305}
                        x={255}
                        y={260}
                        enterFrom="right"
                        enterDelay={16}
                        usePlaceholder={usePlaceholder}
                    />

                    <ParticleBurst triggerFrame={burstAt} x={540} y={500} count={18} seed="tip-burst" />
                </ParallaxLayer>
            </CameraShake>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.gold, COZY.coral]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={220} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 10 — BRIDGE HALUS: CATAT DI CHAT WHATSAPP SELALU BOCOR (94.20s - 107.18s)
 * Lia BESAR (365px) di kanan, Ogi (310px) di kiri menggaruk kepala berpikir,
 * tangan STOP besar muncul bebas langsung menimpa sudut stempel BOCOR!
 * ========================================================================== */
export const Scene10: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const stampAt = 240;
    const stampPop = spring({
        fps,
        frame: Math.max(0, frame - stampAt),
        config: THEME.spring.bouncy,
    });
    const activeSpk = resolveActiveSpeakerAtFrame(frame, scene.words, 'wanita');

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1.0}
            toZoom={1.04}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={stampAt} type="nope" volume={0.25} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="KESALAHAN PALING SERING"
                    title="Semua Dicatat di"
                    highlight="Chat WhatsApp!"
                    highlightColor={COZY.coral}
                    top={96}
                />

                <DepthFocus activeFrom={stampAt} blurPx={2.5} dimOpacity={0.78}>
                    <div
                        style={{
                            position: 'absolute',
                            top: 340,
                            left: 72,
                            right: 118,
                            backgroundColor: '#EFE7DD',
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 36,
                            overflow: 'hidden',
                            boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                            paddingBottom: 22,
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: '#4E8276',
                                padding: '16px 26px',
                                borderBottom: `5px solid ${THEME.stroke.color}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}
                        >
                            <span style={{ fontFamily: THEME.fonts.heading, fontSize: 28, fontWeight: 700, color: '#FFFDF8' }}>
                                Grup Persiapan Nikah (Ogi &amp; Lia)
                            </span>
                            <span style={{ fontFamily: THEME.fonts.body, fontSize: 20, fontWeight: 800, color: '#DCEEE9' }}>
                                999+ pesan
                            </span>
                        </div>

                        <div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                            <ChatBubble
                                sender="Ogi • 2 minggu lalu"
                                message="DP Katering 15jt udah transfer ya"
                                delay={18}
                                align="left"
                                accentColor={COZY.teal}
                                withSfx
                            />
                            <ChatBubble
                                sender="Lia • 5 hari lalu"
                                message="Eh tadi nambah porsi + seragam 9jt?"
                                delay={95}
                                align="right"
                                accentColor={COZY.coral}
                                withSfx
                            />
                            <ChatBubble
                                sender="Ogi • Kemarin"
                                message="Total kita udah habis berapa sih? Chatnya tenggelam..."
                                delay={165}
                                align="left"
                                accentColor={COZY.teal}
                                withSfx
                            />
                        </div>
                    </div>
                </DepthFocus>

                {frame >= stampAt && (
                    <div
                        style={{
                            position: 'absolute',
                            top: 590,
                            left: 100,
                            right: 140,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 18,
                            backgroundColor: COZY.coral,
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 28,
                            padding: '22px 28px',
                            boxShadow: `0 14px 0 ${THEME.colors.celShadowStrong}`,
                            transform: `scale(${stampPop}) rotate(-4deg)`,
                            zIndex: 42,
                        }}
                    >
                        <LibraryAsset name="cross" size={70} celShadow={false} />
                        <span style={{ fontFamily: THEME.fonts.heading, fontSize: 42, fontWeight: 700, color: '#FFFDF8' }}>
                            BUDGET BOCOR &amp; TERCECER!
                        </span>
                    </div>
                )}

                {/* Tangan STOP besar muncul bebas di pojok kanan atas stempel BOCOR */}
                {frame >= stampAt + 6 && (
                    <ChibiHand gesture="stop" size={155} x={365} y={-410} rotate={12} enterDelay={stampAt + 6} />
                )}

                {/* Lia BESAR (365px) kanan & Ogi (315px) kiri */}
                <MascotRig
                    character="ogi"
                    expression="think"
                    words={scene.words}
                    isActive={false}
                    badgeLabel="Ogi"
                    size={315}
                    x={-250}
                    y={245}
                    enterFrom="left"
                    enterDelay={14}
                    usePlaceholder={usePlaceholder}
                />
                <MascotRig
                    character="lia"
                    expression="worried"
                    words={scene.words}
                    isActive={activeSpk === 'wanita'}
                    badgeLabel="Lia"
                    size={365}
                    x={215}
                    y={220}
                    enterFrom="right"
                    enterDelay={6}
                    usePlaceholder={usePlaceholder}
                />

                <ParticleBurst triggerFrame={stampAt} x={540} y={640} count={16} seed="wa-bocor" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={10} colors={[COZY.coral, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={225} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 11 — SOLUSI: SISTEM TRACKING ANGGARAN RAPI (107.18s - 115.55s)
 * Ogi HERO BESAR (385px) di kiri-bawah + Lia (320px) ceria di kanan,
 * tangan OK besar muncul bebas di pojok kanan bar TERKONTROL 100%!
 * ========================================================================== */
export const Scene11: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const rows = [
        { pos: 'Katering (45%)', plan: '22,5 Jt', real: '22,0 Jt', status: 'AMAN', delay: 20 },
        { pos: 'Venue & Dekor', plan: '12,5 Jt', real: '12,5 Jt', status: 'AMAN', delay: 45 },
        { pos: 'MUA & Dokumentasi', plan: '10,0 Jt', real: '9,5 Jt', status: 'AMAN', delay: 70 },
        { pos: 'Dana Cadangan', plan: '5,0 Jt', real: '3,2 Jt', status: 'SISA 1,8 Jt', delay: 95 },
    ];

    const sisaPop = spring({
        fps,
        frame: Math.max(0, frame - 140),
        config: THEME.spring.bouncy,
    });

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1.0}
            toZoom={1.04}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={20} type="click" volume={0.18} />
            <MicroSfx at={70} type="click" volume={0.18} />
            <MicroSfx at={140} type="ding" volume={0.25} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(91, 154, 139, 0.14)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="SOLUSI ANTI-JEBOL"
                    title="Sistem Tracking"
                    highlight="Anggaran yang Rapi"
                    highlightColor={COZY.teal}
                    top={96}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 340,
                        left: 64,
                        right: 110,
                        backgroundColor: THEME.colors.surface,
                        border: `6px solid ${THEME.stroke.color}`,
                        borderRadius: 34,
                        padding: '22px 24px',
                        boxShadow: `0 16px 0 ${THEME.colors.celShadow}`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                    }}
                >
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '2fr 1fr 1fr 1.15fr',
                            padding: '10px 14px',
                            backgroundColor: COZY.cream,
                            borderRadius: 16,
                            border: `3px solid ${THEME.stroke.color}`,
                            fontFamily: THEME.fonts.body,
                            fontSize: 20,
                            fontWeight: 800,
                            color: THEME.colors.inkMuted,
                        }}
                    >
                        <span>POS BUDGET</span>
                        <span>PLAN</span>
                        <span>REAL</span>
                        <span>STATUS</span>
                    </div>

                    {rows.map((r) => {
                        const pop = spring({
                            fps,
                            frame: Math.max(0, frame - r.delay),
                            config: THEME.spring.snappy,
                        });
                        return (
                            <div
                                key={r.pos}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '2fr 1fr 1fr 1.15fr',
                                    alignItems: 'center',
                                    padding: '11px 14px',
                                    borderRadius: 16,
                                    backgroundColor: '#FAFDFB',
                                    border: `3px solid rgba(62,43,34,0.22)`,
                                    opacity: pop,
                                    transform: `translateY(${interpolate(pop, [0, 1], [14, 0])}px)`,
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 22,
                                    fontWeight: 700,
                                    color: COZY.brown,
                                }}
                            >
                                <span>{r.pos}</span>
                                <span>{r.plan}</span>
                                <span>{r.real}</span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: COZY.teal, fontWeight: 800 }}>
                                    <LibraryAsset name="check" size={26} celShadow={false} />
                                    {r.status}
                                </span>
                            </div>
                        );
                    })}

                    <div
                        style={{
                            marginTop: 6,
                            backgroundColor: COZY.teal,
                            border: `5px solid ${THEME.stroke.color}`,
                            borderRadius: 22,
                            padding: '16px 22px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            transform: `scale(${0.92 + sisaPop * 0.08})`,
                        }}
                    >
                        <span style={{ fontFamily: THEME.fonts.heading, fontSize: 30, fontWeight: 700, color: '#FFFDF8' }}>
                            SISA BUDGET REAL-TIME
                        </span>
                        <span style={{ fontFamily: THEME.fonts.heading, fontSize: 36, fontWeight: 700, color: '#FFF6CC' }}>
                            TERKONTROL 100%
                        </span>
                    </div>
                </div>

                {/* Tangan OK besar & bebas tepat di pojok kanan atas bar hijau */}
                {frame >= 145 && (
                    <ChibiHand gesture="ok" size={150} x={375} y={-95} rotate={10} enterDelay={145} />
                )}

                {/* Ogi HERO BESAR (380px) & Lia (320px) */}
                <MascotRig
                    character="ogi"
                    expression="happy"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={380}
                    x={-215}
                    y={230}
                    enterFrom="left"
                    enterDelay={4}
                    usePlaceholder={usePlaceholder}
                />
                <MascotRig
                    character="lia"
                    expression="happy"
                    words={scene.words}
                    isActive={false}
                    badgeLabel="Lia"
                    size={320}
                    x={250}
                    y={245}
                    enterFrom="right"
                    enterDelay={14}
                    usePlaceholder={usePlaceholder}
                />

                <ParticleBurst triggerFrame={140} x={540} y={820} count={16} seed="tracker-ok" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[COZY.teal, COZY.gold]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" showSpeakerBadge bottomOffset={225} />
        </SceneCamera>
    );
};

/* ============================================================================
 * SCENE 12 — PENUTUP & SOFT CTA: SAVE & KIRIM KE PASANGAN (115.55s - 124.10s)
 * Ogi (365px) & Lia (365px) BESAR meriah di tengah-bawah, tangan bebas menunjuk
 * langsung ke tombol SAVE & melambai di pojok atas!
 * ========================================================================== */
export const Scene12: React.FC<SceneComponentProps> = ({
    scene,
    usePlaceholder,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const ctaPop = spring({
        fps,
        frame: Math.max(0, frame - 85),
        config: THEME.spring.bouncy,
    });
    const pulse = 1 + Math.sin(frame * 0.22) * 0.03;

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.0}
            toZoom={1.05}
            durationFrames={scene.durationInFrames}
        >
            <MicroSfx at={85} type="pop" volume={0.24} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(244, 185, 66, 0.22)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <EditorialHeader
                    eyebrow="SIAPIN DARI SEKARANG"
                    title="Biar Tabungan Aman"
                    highlight="Sampai Hari-H!"
                    highlightColor={COZY.gold}
                    top={100}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 355,
                        left: 68,
                        right: 114,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
                        <SquashBounce delay={10}>
                            <LibraryAsset name="bookmark" size={195} />
                            <GroundingShadow width={135} style={{ marginTop: -8 }} />
                        </SquashBounce>
                        <SquashBounce delay={22}>
                            <LibraryAsset name="ring" size={205} />
                            <GroundingShadow width={145} style={{ marginTop: -8 }} />
                        </SquashBounce>
                        <SquashBounce delay={34}>
                            <LibraryAsset name="share" size={195} />
                            <GroundingShadow width={135} style={{ marginTop: -8 }} />
                        </SquashBounce>
                    </div>

                    <div
                        style={{
                            position: 'relative',
                            backgroundColor: COZY.coral,
                            border: `6px solid ${THEME.stroke.color}`,
                            borderRadius: 30,
                            padding: '24px 38px',
                            boxShadow: `0 14px 0 ${THEME.colors.celShadowStrong}`,
                            transform: `scale(${ctaPop * pulse})`,
                            textAlign: 'center',
                        }}
                    >
                        <div style={{ fontFamily: THEME.fonts.heading, fontSize: 42, fontWeight: 700, color: '#FFFDF8', lineHeight: 1.15 }}>
                            SAVE &amp; KIRIM KE PASANGAN!
                        </div>
                        <div style={{ marginTop: 6, fontFamily: THEME.fonts.body, fontSize: 25, fontWeight: 700, color: '#FFF4D8' }}>
                            Buat patokan budget sebelum mulai DP vendor
                        </div>
                    </div>
                </div>

                {/* Tangan menunjuk langsung ke tombol SAVE + tangan wave ceria di pojok kanan atas */}
                {frame >= 92 && (
                    <ChibiHand gesture="point" size={150} x={-370} y={-230} rotate={-8} enterDelay={92} />
                )}
                {frame >= 18 && (
                    <ChibiHand gesture="wave" size={140} x={360} y={-640} rotate={10} enterDelay={18} />
                )}

                {/* Ogi & Lia BESAR (360px) berpasangan bahagia */}
                <MascotRig
                    character="ogi"
                    expression="happy"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Ogi"
                    size={360}
                    x={-230}
                    y={205}
                    enterFrom="left"
                    enterDelay={6}
                    usePlaceholder={usePlaceholder}
                />
                <MascotRig
                    character="lia"
                    expression="happy"
                    words={scene.words}
                    isActive={true}
                    badgeLabel="Lia"
                    size={360}
                    x={225}
                    y={205}
                    enterFrom="right"
                    enterDelay={12}
                    usePlaceholder={usePlaceholder}
                />

                <ParticleBurst triggerFrame={85} x={540} y={740} count={22} seed="cta-budget" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={16} colors={[COZY.gold, COZY.teal, COZY.coral]} />
            </ParallaxLayer>
            <PaperGrainOverlay />
            <KineticCaption words={scene.words} variant="reels" bottomOffset={225} />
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
};
