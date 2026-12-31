import React from 'react';
import {
    AbsoluteFill,
    Audio,
    Img,
    OffthreadVideo,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { AmbientParticles, ParticleBurst } from '../FXEngine';
import { KineticCaption } from '../KineticCaption';
import { HandGesture, MascotExpression, MascotRig } from '../MascotRig';
import {
    ChatBubble,
    CozyStageBg,
    DepthFocus,
    GroundingShadow,
    MicroSfx,
    PaperGrainOverlay,
    SquashBounce,
} from '../ReelsKit';
import { ParallaxLayer, SceneCamera } from '../SceneCamera';
import {
    BRAND_VIDEOS,
    LIBRARY_ASSETS,
    LibraryAsset,
    LibraryAssetName,
} from '../../library/assets';
import {
    PROMO_C_AUDIO_FILE,
    PROMO_C_DURATION_FRAMES,
    PROMO_C_PRIA_WORDS,
    PROMO_C_WANITA_WORDS,
    PROMO_C_WORDS,
} from '../../library/promoCTiming';
import { WordTiming } from '../../scenes/timing';
import { THEME, THEME_PRESETS } from '../../theme';

const PALETTE = THEME_PRESETS.cozyWarm;

export interface PromoConceptCProps {
    durationInFrames?: number;
    words?: WordTiming[];
    playAudio?: boolean;
    domain?: string;
    ctaText?: string;
}

const CLOSING_START = 536; // 17.85s "Biar persiapan nikah tetap romantis tanpa pusing..."

const CompactPhone: React.FC<{
    children: React.ReactNode;
    width?: number;
    height?: number;
    tiltDeg?: number;
}> = ({ children, width = 370, height = 670, tiltDeg = 0 }) => (
    <div
        style={{
            width,
            height,
            borderRadius: 46,
            backgroundColor: '#2B2320',
            padding: 12,
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `0 16px 0 ${THEME.colors.celShadowStrong}`,
            position: 'relative',
            transform: `rotate(${tiltDeg}deg)`,
        }}
    >
        <div
            style={{
                position: 'absolute',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 90,
                height: 18,
                borderRadius: 99,
                backgroundColor: '#1B1513',
                zIndex: 20,
            }}
        />
        <div
            style={{
                width: '100%',
                height: '100%',
                borderRadius: 34,
                overflow: 'hidden',
                backgroundColor: '#FFFDF8',
            }}
        >
            {children}
        </div>
    </div>
);

/**
 * Template Promo Konsep C: "POV Pasangan Santai" (Soft-Sell Storytelling + Dual Mascot Couple!).
 * Dua maskot saling berhadapan & berbicara bergantian sinkron dengan suara Pria & Wanita.
 */
export const PromoConceptC: React.FC<PromoConceptCProps> = ({
    durationInFrames = PROMO_C_DURATION_FRAMES,
    words = PROMO_C_WORDS,
    playAudio = true,
    domain = 'menikahbersama.my.id',
    ctaText = 'CEK LINK DI BIO!',
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const isPhase1 = frame < 126; // Pria bertanya
    const isPhase2 = frame >= 126 && frame < 339; // Wanita jawab & tunjukkan dashboard
    const isPhase3 = frame >= 339 && frame < CLOSING_START; // Pria pamer live preview undangan
    const isClosing = frame >= CLOSING_START; // Penutup romantis + logo MenikahBersama

    // Ekspresi dinamis pasangan maskot resmi Ogi (pria, kiri) & Lia (wanita, kanan)
    // Catatan: folder pria & wanita punya 6 ekspresi: idle, happy, shock, smug, think, worried
    const priaExpr: MascotExpression = isPhase1
        ? 'worried'
        : isPhase2
            ? frame < 235
                ? 'shock'
                : 'happy'
            : isPhase3
                ? frame < 444
                    ? 'smug'
                    : 'happy'
                : 'happy';

    const wanitaExpr: MascotExpression = isPhase1
        ? 'idle'
        : isPhase2
            ? frame < 218
                ? 'smug'
                : 'happy'
            : isPhase3
                ? frame < 490
                    ? 'shock'
                    : 'happy'
                : 'happy';

    const priaHand: HandGesture | undefined = isPhase1
        ? 'wave'
        : isPhase3
            ? frame < 444
                ? 'point'
                : 'thumbs_up'
            : isClosing
                ? 'ok'
                : undefined;

    const wanitaHand: HandGesture | undefined = isPhase2
        ? frame < 218
            ? 'ok'
            : 'point'
        : isClosing
            ? 'thumbs_up'
            : undefined;

    const priaActive = isPhase1 || isPhase3 || isClosing;
    const wanitaActive = isPhase2 || isClosing;

    // Pilih screen aktif di dalam mockup HP saat Phase 2 & 3
    let phoneAsset: LibraryAssetName = 'app_dashboard';
    let showLiveVideo = false;
    if (frame >= 180 && frame < 250) {
        phoneAsset = 'app_budget';
    } else if (frame >= 250 && frame < 339) {
        phoneAsset = 'app_dashboard';
    } else if (frame >= 339 && frame < 440) {
        phoneAsset = 'studio_tema';
    } else if (frame >= 440) {
        showLiveVideo = true;
    }

    const phonePop = spring({
        fps,
        frame: Math.max(0, frame - 135),
        config: THEME.spring.bouncy,
    });
    const closingPop = spring({
        fps,
        frame: Math.max(0, frame - CLOSING_START),
        config: THEME.spring.bouncy,
    });
    const ctaPulse = 1 + Math.sin(frame / 7) * 0.035;
    const bob = Math.sin(frame / 14) * 8;

    return (
        <SceneCamera
            backgroundColor={isPhase3 || isClosing ? PALETTE.bgSecondary : PALETTE.bgPrimary}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={durationInFrames}
        >
            {playAudio && <Audio src={staticFile(PROMO_C_AUDIO_FILE)} volume={1} />}

            {/* Micro-SFX sinkron dengan alur obrolan pasangan */}
            <MicroSfx at={135} type="pop" volume={0.22} />
            <MicroSfx at={218} type="click" volume={0.22} />
            <MicroSfx at={339} type="whoosh" volume={0.22} />
            <MicroSfx at={440} type="ding" volume={0.22} />
            <MicroSfx at={CLOSING_START} type="chime_cta" volume={0.3} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays={isClosing} rayColor="rgba(242, 163, 153, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                {/* Header POV Pasangan */}
                <div
                    style={{
                        position: 'absolute',
                        top: 96,
                        left: 64,
                        right: 110,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 8,
                        zIndex: 25,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: isClosing ? PALETTE.positive : PALETTE.highlight,
                            border: `4px solid ${PALETTE.ink}`,
                            borderRadius: 999,
                            padding: '6px 24px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 22,
                            fontWeight: 700,
                            color: isClosing ? '#FFFDF8' : PALETTE.ink,
                            boxShadow: `0 5px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        {isClosing
                            ? 'PERSIAPAN NIKAH ANTI-PUSING'
                            : 'POV: PASANGAN ANTI-DRAMA'}
                    </div>
                </div>

                {/* === AREA TENGAH ATAS: CHAT BUBBLE & SMARTPHONE MOCKUP === */}
                <DepthFocus activeFrom={CLOSING_START} blurPx={4} dimOpacity={0.25}>
                    {/* Phase 1: Dialog Pembuka Pria */}
                    {isPhase1 && (
                        <div
                            style={{
                                position: 'absolute',
                                top: 220,
                                left: 68,
                                right: 110,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 22,
                            }}
                        >
                            <ChatBubble
                                sender="Calon Suami"
                                message='"Yang, budget katering, daftar tamu & berkas KUA udah kamu rekap?"'
                                delay={4}
                                align="left"
                                accentColor="#6C91BF"
                                withSfx
                            />
                            <div style={{ display: 'flex', justifyContent: 'center', gap: 36, marginTop: 28 }}>
                                <SquashBounce delay={18}>
                                    <LibraryAsset name="wallet" size={160} />
                                </SquashBounce>
                                <SquashBounce delay={42}>
                                    <LibraryAsset name="checklist" size={160} />
                                </SquashBounce>
                                <SquashBounce delay={68}>
                                    <LibraryAsset name="question" size={150} />
                                </SquashBounce>
                            </div>
                        </div>
                    )}

                    {/* Phase 2 & 3: Chat Balasan + Mockup HP MenikahBersama */}
                    {!isPhase1 && (
                        <AbsoluteFill>
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 170,
                                    left: 68,
                                    right: 110,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    zIndex: 30,
                                }}
                            >
                                {isPhase2 && (
                                    <ChatBubble
                                        sender="Calon Istri"
                                        message='"Tenang, udah beres semua di MenikahBersama! 1 dashboard aja!"'
                                        delay={126}
                                        align="right"
                                        accentColor={PALETTE.accent}
                                        withSfx
                                    />
                                )}
                                {isPhase3 && (
                                    <ChatBubble
                                        sender="Calon Suami"
                                        message='"Undangan digital kita udah aku desain—lihat live preview-nya, cantik kan?"'
                                        delay={339}
                                        align="left"
                                        accentColor="#6C91BF"
                                        withSfx
                                    />
                                )}
                            </div>

                            {/* Mockup HP di tengah */}
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 375 + bob,
                                    left: 0,
                                    right: 0,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    transform: `scale(${phonePop})`,
                                }}
                            >
                                <CompactPhone
                                    width={380}
                                    height={670}
                                    tiltDeg={isPhase3 ? 1.5 : -1.5}
                                >
                                    {showLiveVideo ? (
                                        <OffthreadVideo
                                            src={staticFile(BRAND_VIDEOS.live_preview)}
                                            muted
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <Img
                                            src={staticFile(LIBRARY_ASSETS[phoneAsset])}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                objectPosition: 'top center',
                                            }}
                                        />
                                    )}
                                </CompactPhone>
                                <GroundingShadow width={280} bobOffset={bob} style={{ marginTop: 12 }} />
                            </div>

                            {/* Stiker Reaksi */}
                            <SquashBounce
                                delay={isPhase3 ? 445 : 150}
                                style={{ position: 'absolute', top: 470, right: 86 }}
                            >
                                <LibraryAsset name={isPhase3 ? 'heart' : 'sparkle'} size={125} />
                            </SquashBounce>
                        </AbsoluteFill>
                    )}
                </DepthFocus>

                {/* === CLOSING HERO BRAND DI ATAS PASANGAN MASKOT === */}
                {isClosing && (
                    <div
                        style={{
                            position: 'absolute',
                            top: 215,
                            left: 64,
                            right: 64,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 20,
                            transform: `scale(${closingPop})`,
                            zIndex: 40,
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: '#FFFDF8',
                                border: `6px solid ${PALETTE.ink}`,
                                borderRadius: 42,
                                padding: '24px 40px',
                                boxShadow: `0 14px 0 ${THEME.colors.celShadowStrong}`,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 10,
                            }}
                        >
                            <LibraryAsset
                                name="logo_menikahbersama"
                                width={420}
                                height={330}
                                celShadow={false}
                            />
                            <div
                                style={{
                                    fontFamily: THEME.fonts.body,
                                    fontSize: 24,
                                    fontWeight: 700,
                                    color: THEME.colors.inkMuted,
                                }}
                            >
                                Tetap Romantis Tanpa Pusing
                            </div>
                        </div>

                        <div
                            style={{
                                backgroundColor: PALETTE.highlight,
                                border: `5px solid ${PALETTE.ink}`,
                                borderRadius: 999,
                                padding: '10px 34px',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 32,
                                fontWeight: 700,
                                color: PALETTE.ink,
                                boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            {domain}
                        </div>

                        <div
                            style={{
                                transform: `scale(${ctaPulse})`,
                                backgroundColor: PALETTE.positive,
                                border: `6px solid ${PALETTE.ink}`,
                                borderRadius: 26,
                                padding: '14px 38px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                fontFamily: THEME.fonts.heading,
                                fontSize: 34,
                                fontWeight: 700,
                                color: '#FFFDF8',
                                boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                            }}
                        >
                            <LibraryAsset name="heart" size={40} celShadow={false} />
                            <span>{ctaText}</span>
                        </div>
                    </div>
                )}

                {/* === DUAL MASCOT COUPLE: Ogi (Pria) & Lia (Wanita) + ChibiHand === */}
                <MascotRig
                    character="pria"
                    expression={priaExpr}
                    words={PROMO_C_PRIA_WORDS}
                    isActive={priaActive}
                    badgeLabel="Ogi"
                    hand={priaHand}
                    handSide="right"
                    size={265}
                    x={-265}
                    y={300}
                    flipX={false}
                    enterDelay={0}
                    enterFrom="left"
                />
                <MascotRig
                    character="wanita"
                    expression={wanitaExpr}
                    words={PROMO_C_WANITA_WORDS}
                    isActive={wanitaActive}
                    badgeLabel="Lia"
                    hand={wanitaHand}
                    handSide="left"
                    size={265}
                    x={255}
                    y={300}
                    flipX={false}
                    enterDelay={6}
                    enterFrom="right"
                />

                {/* Hati kecil di antara pasangan saat closing */}
                {isClosing && (
                    <SquashBounce
                        delay={CLOSING_START + 8}
                        style={{ position: 'absolute', bottom: 480, left: '50%', marginLeft: -55, zIndex: 42 }}
                    >
                        <LibraryAsset name="heart" size={105} />
                    </SquashBounce>
                )}

                <ParticleBurst triggerFrame={CLOSING_START + 4} x={540} y={620} count={18} seed="mb-c-cta" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[PALETTE.accent, PALETTE.highlight]} />
            </ParallaxLayer>

            <PaperGrainOverlay />
            {words.length > 0 && <KineticCaption words={words} variant="reels" />}
        </SceneCamera>
    );
};
