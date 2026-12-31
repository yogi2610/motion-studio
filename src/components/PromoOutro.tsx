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
import { AmbientParticles, ParticleBurst } from './FXEngine';
import { KineticCaption } from './KineticCaption';
import {
    CozyStageBg,
    DepthFocus,
    GroundingShadow,
    MicroSfx,
    PaperGrainOverlay,
    SquashBounce,
} from './ReelsKit';
import { ParallaxLayer, SceneCamera } from './SceneCamera';
import {
    BRAND_VIDEOS,
    LIBRARY_ASSETS,
    LibraryAsset,
    LibraryAssetName,
} from '../library/assets';
import {
    PROMO_AUDIO_FILE,
    PROMO_DURATION_FRAMES,
    PROMO_WORDS,
} from '../library/promoTiming';
import { WordTiming } from '../scenes/timing';
import { THEME, THEME_PRESETS } from '../theme';

const PALETTE = THEME_PRESETS.cozyWarm;

export interface PromoOutroProps {
    /** Durasi segmen promo dalam frame (default 814 frame = 27.12s utuh mengikuti promo_vo.wav) */
    durationInFrames?: number;
    /** Timestamp kata (default PROMO_WORDS dari promo_vo.srt) */
    words?: WordTiming[];
    /** Putar audio voiceover promo bawaan (default true) */
    playAudio?: boolean;
    /** Alamat website yang ditampilkan */
    domain?: string;
    /** Teks tombol CTA penutup */
    ctaText?: string;
}

interface FeatureBeat {
    fromFrame: number;
    badge: string;
    title: string;
    asset?: LibraryAssetName;
    isVideo?: boolean;
    accent: string;
    stickerLeft: LibraryAssetName;
    stickerRight: LibraryAssetName;
}

// Disinkronkan persis dengan timestamp kata di promo_vo.srt (30 fps):
const FEATURE_BEATS: FeatureBeat[] = [
    {
        fromFrame: 0,
        badge: 'BIAR PERSIAPAN NIKAH ANTI-DRAMA',
        title: 'Pakai MenikahBersama',
        asset: 'app_dashboard',
        accent: PALETTE.highlight,
        stickerLeft: 'sparkle',
        stickerRight: 'ring',
    },
    {
        fromFrame: 175, // "Atur smart budget"
        badge: 'WEDDING PLANNER • FITUR 1',
        title: 'Smart Budget & Katering',
        asset: 'app_budget',
        accent: PALETTE.highlight,
        stickerLeft: 'wallet',
        stickerRight: 'check',
    },
    {
        fromFrame: 219, // "auto-checklist 16 fase"
        badge: 'WEDDING PLANNER • FITUR 2',
        title: 'Auto-Checklist 16 Fase',
        asset: 'app_checklist',
        accent: PALETTE.positive,
        stickerLeft: 'checklist',
        stickerRight: 'check',
    },
    {
        fromFrame: 282, // "berkas KUA N1–N4"
        badge: 'WEDDING PLANNER • FITUR 3',
        title: 'Panduan Berkas KUA N1–N4',
        asset: 'app_kua',
        accent: '#6C91BF',
        stickerLeft: 'search',
        stickerRight: 'check',
    },
    {
        fromFrame: 333, // "kirim undangan WhatsApp ke daftar tamu"
        badge: 'WEDDING PLANNER • FITUR 4',
        title: 'Master Tamu & Kirim WA',
        asset: 'app_tamu',
        accent: PALETTE.positive,
        stickerLeft: 'share',
        stickerRight: 'comment',
    },
    {
        fromFrame: 416, // "Semua rapi dalam satu dashboard"
        badge: 'ALL-IN-ONE DASHBOARD',
        title: 'Semua Rapi di Satu Web',
        asset: 'app_dashboard',
        accent: PALETTE.highlight,
        stickerLeft: 'lightbulb',
        stickerRight: 'sparkle',
    },
    {
        fromFrame: 488, // Suara wanita masuk: "Plus, kamu bisa langsung bikin undangan digital..."
        badge: 'STUDIO UNDANGAN DIGITAL',
        title: 'Puluhan Tema Siap Pakai',
        asset: 'studio_tema',
        accent: PALETTE.accent,
        stickerLeft: 'sparkle',
        stickerRight: 'heart',
    },
    {
        fromFrame: 560, // "dan live preview"
        badge: 'STUDIO UNDANGAN DIGITAL',
        title: 'Live Preview Interaktif',
        isVideo: true,
        accent: PALETTE.accent,
        stickerLeft: 'sparkle',
        stickerRight: 'heart',
    },
];

const CLOSING_START = 669; // 22.30s — "Yuk, mulai rencanakan bareng di menikahbersama.my.id"

const PhoneMockup: React.FC<{
    children: React.ReactNode;
    width?: number;
    height?: number;
    tiltDeg?: number;
}> = ({ children, width = 470, height = 890, tiltDeg = 0 }) => {
    return (
        <div
            style={{
                width,
                height,
                borderRadius: 56,
                backgroundColor: '#2B2320',
                padding: 15,
                border: `7px solid ${PALETTE.ink}`,
                boxShadow: `0 22px 0 ${THEME.colors.celShadowStrong}`,
                position: 'relative',
                transform: `rotate(${tiltDeg}deg)`,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    top: 25,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 108,
                    height: 22,
                    borderRadius: 99,
                    backgroundColor: '#1B1513',
                    zIndex: 20,
                }}
            />
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 42,
                    overflow: 'hidden',
                    backgroundColor: '#FFFDF8',
                    position: 'relative',
                }}
            >
                {children}
            </div>
        </div>
    );
};

/**
 * Modul Promo Reusable MenikahBersama (27.12 detik — sinkron persis dengan promo_vo.wav & promo_vo.srt).
 */
export const PromoOutro: React.FC<PromoOutroProps> = ({
    durationInFrames = PROMO_DURATION_FRAMES,
    words = PROMO_WORDS,
    playAudio = true,
    domain = 'menikahbersama.my.id',
    ctaText = 'CEK LINK DI BIO!',
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const isClosing = frame >= CLOSING_START;

    // Cari beat aktif berdasarkan frame saat ini
    let activeBeat = FEATURE_BEATS[0];
    for (const beat of FEATURE_BEATS) {
        if (frame >= beat.fromFrame) {
            activeBeat = beat;
        }
    }

    const phoneEnter = spring({ fps, frame: Math.max(0, frame - 6), config: THEME.spring.bouncy });
    const beatPop = spring({
        fps,
        frame: Math.max(0, frame - activeBeat.fromFrame),
        config: THEME.spring.snappy,
    });
    const closingPop = spring({
        fps,
        frame: Math.max(0, frame - CLOSING_START),
        config: THEME.spring.bouncy,
    });
    const ctaPulse = 1 + Math.sin(frame / 7) * 0.035;
    const bob = Math.sin(frame / 14) * 9;

    const isDarkBadge =
        activeBeat.accent === PALETTE.accent ||
        activeBeat.accent === PALETTE.positive ||
        activeBeat.accent === '#6C91BF';

    return (
        <SceneCamera
            backgroundColor={activeBeat.fromFrame >= 488 ? PALETTE.bgSecondary : PALETTE.bgPrimary}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={durationInFrames}
        >
            {/* Audio Voiceover Promo utuh tanpa potong/speed-up */}
            {playAudio && <Audio src={staticFile(PROMO_AUDIO_FILE)} volume={1} />}

            {/* Micro-SFX sinkron tepat di tiap perpindahan fitur */}
            <MicroSfx at={6} type="pop" volume={0.22} />
            <MicroSfx at={175} type="coin" volume={0.22} />
            <MicroSfx at={219} type="click" volume={0.22} />
            <MicroSfx at={282} type="click" volume={0.22} />
            <MicroSfx at={333} type="bubble_chat" volume={0.22} />
            <MicroSfx at={416} type="pop" volume={0.22} />
            <MicroSfx at={488} type="whoosh" volume={0.24} />
            <MicroSfx at={560} type="pop" volume={0.22} />
            <MicroSfx at={CLOSING_START} type="chime_cta" volume={0.3} />

            <ParallaxLayer depth={-0.35}>
                <CozyStageBg showRays rayColor="rgba(244, 185, 66, 0.14)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <DepthFocus activeFrom={CLOSING_START} blurPx={4} dimOpacity={0.32}>
                    {/* Header Fitur Aktif */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 112,
                            left: 64,
                            right: 110,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 12,
                            transform: `scale(${0.92 + beatPop * 0.08})`,
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: activeBeat.accent,
                                border: `4px solid ${PALETTE.ink}`,
                                borderRadius: 999,
                                padding: '6px 24px',
                                fontFamily: THEME.fonts.heading,
                                fontSize: 22,
                                fontWeight: 700,
                                color: isDarkBadge ? '#FFFDF8' : PALETTE.ink,
                                boxShadow: `0 5px 0 ${THEME.colors.celShadow}`,
                            }}
                        >
                            {activeBeat.badge}
                        </div>
                        <div
                            style={{
                                fontFamily: THEME.fonts.heading,
                                fontSize: 48,
                                fontWeight: 700,
                                textAlign: 'center',
                                color: PALETTE.ink,
                                lineHeight: 1.12,
                            }}
                        >
                            {activeBeat.title}
                        </div>
                    </div>

                    {/* Smartphone Mockup Tengah */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 315 + bob,
                            left: 0,
                            right: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            transform: `scale(${phoneEnter})`,
                        }}
                    >
                        <PhoneMockup
                            width={468}
                            height={885}
                            tiltDeg={activeBeat.fromFrame >= 488 ? 1.5 : -1.5}
                        >
                            {activeBeat.isVideo ? (
                                <OffthreadVideo
                                    src={staticFile(BRAND_VIDEOS.live_preview)}
                                    muted
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                            ) : (
                                activeBeat.asset && (
                                    <Img
                                        src={staticFile(LIBRARY_ASSETS[activeBeat.asset])}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            objectPosition: 'top center',
                                        }}
                                    />
                                )
                            )}
                        </PhoneMockup>
                        <GroundingShadow width={350} bobOffset={bob} style={{ marginTop: 18 }} />
                    </div>

                    {/* Stiker Reaksi Kiri & Kanan */}
                    <SquashBounce delay={16} style={{ position: 'absolute', top: 430, left: 68 }}>
                        <LibraryAsset name={activeBeat.stickerLeft} size={135} />
                    </SquashBounce>
                    <SquashBounce delay={26} style={{ position: 'absolute', top: 940, right: 82 }}>
                        <LibraryAsset name={activeBeat.stickerRight} size={135} />
                    </SquashBounce>
                </DepthFocus>

                {/* Beat Penutup: Hero Logo MenikahBersama + Domain + CTA */}
                {isClosing && (
                    <AbsoluteFill
                        style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            paddingBottom: 140,
                            zIndex: 40,
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 24,
                                transform: `scale(${closingPop})`,
                            }}
                        >
                            <div
                                style={{
                                    backgroundColor: '#FFFDF8',
                                    border: `6px solid ${PALETTE.ink}`,
                                    borderRadius: 44,
                                    padding: '28px 44px',
                                    boxShadow: `0 16px 0 ${THEME.colors.celShadowStrong}`,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 12,
                                }}
                            >
                                <LibraryAsset
                                    name="logo_menikahbersama"
                                    width={470}
                                    height={368}
                                    celShadow={false}
                                />
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.body,
                                        fontSize: 25,
                                        fontWeight: 700,
                                        color: THEME.colors.inkMuted,
                                    }}
                                >
                                    Wedding Planner + Studio Undangan Digital
                                </div>
                            </div>

                            <div
                                style={{
                                    backgroundColor: PALETTE.highlight,
                                    border: `5px solid ${PALETTE.ink}`,
                                    borderRadius: 999,
                                    padding: '12px 36px',
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 34,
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
                                    borderRadius: 28,
                                    padding: '18px 42px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 14,
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 36,
                                    fontWeight: 700,
                                    color: '#FFFDF8',
                                    boxShadow: `0 12px 0 ${THEME.colors.celShadowStrong}`,
                                }}
                            >
                                <LibraryAsset name="bookmark" size={44} celShadow={false} />
                                <span>{ctaText}</span>
                            </div>
                        </div>
                    </AbsoluteFill>
                )}

                <ParticleBurst triggerFrame={CLOSING_START + 4} x={540} y={760} count={20} seed="mb-cta" />
            </ParallaxLayer>

            <ParallaxLayer depth={0.25}>
                <AmbientParticles count={12} colors={[PALETTE.highlight, PALETTE.accent]} />
            </ParallaxLayer>

            <PaperGrainOverlay />
            {words.length > 0 && <KineticCaption words={words} variant="reels" />}
        </SceneCamera>
    );
};
