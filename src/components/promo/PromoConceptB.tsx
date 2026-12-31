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
import { AmbientParticles, CameraShake, ParticleBurst } from '../FXEngine';
import { KineticCaption } from '../KineticCaption';
import {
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
    PROMO_B_AUDIO_FILE,
    PROMO_B_DURATION_FRAMES,
    PROMO_B_WORDS,
} from '../../library/promoBTiming';
import { WordTiming } from '../../scenes/timing';
import { THEME, THEME_PRESETS } from '../../theme';

const PALETTE = THEME_PRESETS.cozyWarm;

export interface PromoConceptBProps {
    durationInFrames?: number;
    words?: WordTiming[];
    playAudio?: boolean;
    domain?: string;
    ctaText?: string;
}

interface LaunchSlide {
    fromFrame: number;
    chapter: '01' | '02';
    chapterLabel: string;
    title: string;
    subtitle: string;
    asset?: LibraryAssetName;
    isVideo?: boolean;
    accent: string;
    sticker: LibraryAssetName;
}

// Disinkronkan presis ke timestamp Promosi Konsep B.srt (30 fps):
const LAUNCH_SLIDES: LaunchSlide[] = [
    {
        fromFrame: 186, // 6.20s "Pertama, wedding planner lengkap, atur budget katering"
        chapter: '01',
        chapterLabel: 'WEDDING PLANNER LENGKAP',
        title: 'Smart Budget & Katering',
        subtitle: 'Alokasi 7 Pos & Kalkulator Porsi',
        asset: 'app_budget',
        accent: PALETTE.highlight,
        sticker: 'wallet',
    },
    {
        fromFrame: 288, // 9.60s "tracker seserahan"
        chapter: '01',
        chapterLabel: 'WEDDING PLANNER LENGKAP',
        title: 'Tracker Seserahan & Mahar',
        subtitle: 'Status Beli, Vendor Hias & Biaya',
        asset: 'app_seserahan',
        accent: PALETTE.accent,
        sticker: 'ring',
    },
    {
        fromFrame: 328, // 10.93s "seragam keluarga"
        chapter: '01',
        chapterLabel: 'WEDDING PLANNER LENGKAP',
        title: 'Daftar Seragam Keluarga',
        subtitle: 'Ukuran, Catatan & Status Pembagian',
        asset: 'app_seragam',
        accent: PALETTE.positive,
        sticker: 'check',
    },
    {
        fromFrame: 372, // 12.40s "cetak rundown acara hari-H otomatis jadi PDF"
        chapter: '01',
        chapterLabel: 'WEDDING PLANNER LENGKAP',
        title: 'Rundown Hari-H → PDF',
        subtitle: 'Susunan Menit demi Menit + PIC',
        asset: 'app_rundown',
        accent: '#6C91BF',
        sticker: 'clock',
    },
    {
        fromFrame: 461, // 15.36s "Kedua, studio undangan digital. Pilih puluhan tema estetik"
        chapter: '02',
        chapterLabel: 'STUDIO UNDANGAN DIGITAL',
        title: 'Puluhan Tema Estetik',
        subtitle: 'Palet Warna Terstandarisasi',
        asset: 'studio_tema',
        accent: PALETTE.accent,
        sticker: 'sparkle',
    },
    {
        fromFrame: 588, // 19.60s "atur efek animasi"
        chapter: '02',
        chapterLabel: 'STUDIO UNDANGAN DIGITAL',
        title: 'Efek Partikel 60fps',
        subtitle: 'Atur Kelopak, Angin & Transparansi',
        asset: 'studio_efek',
        accent: PALETTE.highlight,
        sticker: 'fire',
    },
    {
        fromFrame: 640, // 21.33s "langsung lihat live preview-nya"
        chapter: '02',
        chapterLabel: 'STUDIO UNDANGAN DIGITAL',
        title: 'Live Preview Interaktif',
        subtitle: 'Langsung Cek Tampilan Tamu',
        isVideo: true,
        accent: PALETTE.positive,
        sticker: 'heart',
    },
];

const INTRO_END = 186;
const CLOSING_START = 722; // 24.08s "Semua beres di menikahbersama.my.id"

const MiniPhone: React.FC<{
    children: React.ReactNode;
    width: number;
    height: number;
    tiltDeg?: number;
}> = ({ children, width, height, tiltDeg = 0 }) => (
    <div
        style={{
            width,
            height,
            borderRadius: Math.round(width * 0.12),
            backgroundColor: '#2B2320',
            padding: Math.round(width * 0.032),
            border: `6px solid ${PALETTE.ink}`,
            boxShadow: `0 18px 0 ${THEME.colors.celShadowStrong}`,
            position: 'relative',
            transform: `rotate(${tiltDeg}deg)`,
        }}
    >
        <div
            style={{
                position: 'absolute',
                top: Math.round(width * 0.05),
                left: '50%',
                transform: 'translateX(-50%)',
                width: Math.round(width * 0.24),
                height: Math.round(width * 0.045),
                borderRadius: 99,
                backgroundColor: '#1B1513',
                zIndex: 20,
            }}
        />
        <div
            style={{
                width: '100%',
                height: '100%',
                borderRadius: Math.round(width * 0.09),
                overflow: 'hidden',
                backgroundColor: '#FFFDF8',
            }}
        >
            {children}
        </div>
    </div>
);

/**
 * Template Promo Konsep B: "2-in-1 Launch Showcase" (Cepat, Modern, Ala Startup SaaS).
 * Menampilkan Dual-Phone 2-in-1 Intro -> Bab 01 Wedding Planner -> Bab 02 Studio Undangan -> Hero Closing.
 */
export const PromoConceptB: React.FC<PromoConceptBProps> = ({
    durationInFrames = PROMO_B_DURATION_FRAMES,
    words = PROMO_B_WORDS,
    playAudio = true,
    domain = 'menikahbersama.my.id',
    ctaText = 'CEK LINK DI BIO SEKARANG!',
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const isIntro = frame < INTRO_END;
    const isClosing = frame >= CLOSING_START;

    let activeSlide = LAUNCH_SLIDES[0];
    for (const s of LAUNCH_SLIDES) {
        if (frame >= s.fromFrame) {
            activeSlide = s;
        }
    }

    const introLeftPop = spring({ fps, frame: Math.max(0, frame - 8), config: THEME.spring.bouncy });
    const introRightPop = spring({ fps, frame: Math.max(0, frame - 24), config: THEME.spring.bouncy });
    const oneWebStamp = spring({ fps, frame: Math.max(0, frame - 146), config: THEME.spring.bouncy });

    const slidePop = spring({
        fps,
        frame: Math.max(0, frame - activeSlide.fromFrame),
        config: THEME.spring.snappy,
    });
    const closingPop = spring({
        fps,
        frame: Math.max(0, frame - CLOSING_START),
        config: THEME.spring.bouncy,
    });
    const ctaPulse = 1 + Math.sin(frame / 7) * 0.035;
    const bob = Math.sin(frame / 12) * 8;

    const bgColor = isIntro
        ? PALETTE.bgPrimary
        : activeSlide.chapter === '02'
            ? PALETTE.bgSecondary
            : THEME_PRESETS.freshNature.bgPrimary;

    return (
        <SceneCamera
            backgroundColor={bgColor}
            fromZoom={1}
            toZoom={1.07}
            durationFrames={durationInFrames}
        >
            {playAudio && <Audio src={staticFile(PROMO_B_AUDIO_FILE)} volume={1} />}

            <CameraShake triggerFrame={150} intensity={16} durationFrames={12}>
                {/* Micro-SFX tepat di setiap perpindahan fitur */}
                <MicroSfx at={8} type="pop" volume={0.22} />
                <MicroSfx at={24} type="pop" volume={0.22} />
                <MicroSfx at={150} type="stamp" volume={0.28} />
                <MicroSfx at={186} type="whoosh" volume={0.22} />
                <MicroSfx at={288} type="coin" volume={0.22} />
                <MicroSfx at={328} type="click" volume={0.22} />
                <MicroSfx at={372} type="click" volume={0.22} />
                <MicroSfx at={461} type="whoosh" volume={0.24} />
                <MicroSfx at={588} type="ding" volume={0.22} />
                <MicroSfx at={640} type="pop" volume={0.22} />
                <MicroSfx at={CLOSING_START} type="chime_cta" volume={0.3} />

                <ParallaxLayer depth={-0.35}>
                    <CozyStageBg
                        showRays={isIntro || isClosing}
                        rayColor="rgba(224, 122, 95, 0.14)"
                    />
                </ParallaxLayer>

                <ParallaxLayer depth={0}>
                    {/* === FASE 0: DUAL-PHONE 2-IN-1 LAUNCH INTRO === */}
                    {isIntro && (
                        <AbsoluteFill>
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 118,
                                    left: 64,
                                    right: 110,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 10,
                                }}
                            >
                                <div
                                    style={{
                                        backgroundColor: PALETTE.accent,
                                        border: `4px solid ${PALETTE.ink}`,
                                        borderRadius: 999,
                                        padding: '6px 24px',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 24,
                                        fontWeight: 700,
                                        color: '#FFFDF8',
                                    }}
                                >
                                    2-IN-1 PLATFORM NIKAH
                                </div>
                                <div
                                    style={{
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 52,
                                        fontWeight: 700,
                                        textAlign: 'center',
                                        color: PALETTE.ink,
                                        lineHeight: 1.12,
                                    }}
                                >
                                    Planner + Undangan Digital
                                </div>
                            </div>

                            {/* Dua HP berdampingan */}
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 365 + bob,
                                    left: 0,
                                    right: 0,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    gap: 28,
                                }}
                            >
                                <div style={{ transform: `scale(${introLeftPop})` }}>
                                    <MiniPhone width={390} height={740} tiltDeg={-4}>
                                        <Img
                                            src={staticFile(LIBRARY_ASSETS.app_dashboard)}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                                        />
                                    </MiniPhone>
                                </div>
                                <div style={{ transform: `scale(${introRightPop})` }}>
                                    <MiniPhone width={390} height={740} tiltDeg={4}>
                                        <Img
                                            src={staticFile(LIBRARY_ASSETS.studio_tema)}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                                        />
                                    </MiniPhone>
                                </div>
                            </div>

                            {/* Stempel "CUKUP SATU WEB!" di frame 150 */}
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: 515,
                                    left: 0,
                                    right: 0,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    transform: `scale(${oneWebStamp}) rotate(-2deg)`,
                                    zIndex: 35,
                                }}
                            >
                                <div
                                    style={{
                                        backgroundColor: PALETTE.highlight,
                                        border: `6px solid ${PALETTE.ink}`,
                                        borderRadius: 26,
                                        padding: '16px 40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 14,
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 42,
                                        fontWeight: 700,
                                        color: PALETTE.ink,
                                        boxShadow: `0 12px 0 ${THEME.colors.celShadowStrong}`,
                                    }}
                                >
                                    <LibraryAsset name="megaphone" size={56} celShadow={false} />
                                    <span>CUKUP SATU WEB!</span>
                                </div>
                            </div>
                        </AbsoluteFill>
                    )}

                    {/* === FASE 1 & 2: NUMBERED LAUNCH SHOWCASE (01 PLANNER & 02 STUDIO) === */}
                    {!isIntro && (
                        <DepthFocus activeFrom={CLOSING_START} blurPx={4} dimOpacity={0.3}>
                            {/* Header Bab Berangka Besar (01 / 02) */}
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 105,
                                    left: 64,
                                    right: 110,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 20,
                                    transform: `scale(${0.92 + slidePop * 0.08})`,
                                }}
                            >
                                <div
                                    style={{
                                        width: 96,
                                        height: 96,
                                        borderRadius: 28,
                                        backgroundColor: activeSlide.accent,
                                        border: `5px solid ${PALETTE.ink}`,
                                        boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: THEME.fonts.heading,
                                        fontSize: 48,
                                        fontWeight: 700,
                                        color:
                                            activeSlide.accent === PALETTE.highlight
                                                ? PALETTE.ink
                                                : '#FFFDF8',
                                        flexShrink: 0,
                                    }}
                                >
                                    {activeSlide.chapter}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.body,
                                            fontSize: 22,
                                            fontWeight: 700,
                                            letterSpacing: 1.4,
                                            color: THEME.colors.inkMuted,
                                        }}
                                    >
                                        {activeSlide.chapterLabel}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.heading,
                                            fontSize: 44,
                                            fontWeight: 700,
                                            color: PALETTE.ink,
                                            lineHeight: 1.1,
                                        }}
                                    >
                                        {activeSlide.title}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: THEME.fonts.body,
                                            fontSize: 24,
                                            fontWeight: 600,
                                            color: PALETTE.accent,
                                        }}
                                    >
                                        {activeSlide.subtitle}
                                    </div>
                                </div>
                            </div>

                            {/* Phone Mockup Tengah */}
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 325 + bob,
                                    left: 0,
                                    right: 0,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    transform: `scale(${0.95 + slidePop * 0.05})`,
                                }}
                            >
                                <MiniPhone
                                    width={470}
                                    height={880}
                                    tiltDeg={activeSlide.chapter === '02' ? 1.5 : -1.5}
                                >
                                    {activeSlide.isVideo ? (
                                        <OffthreadVideo
                                            src={staticFile(BRAND_VIDEOS.live_preview)}
                                            muted
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        activeSlide.asset && (
                                            <Img
                                                src={staticFile(LIBRARY_ASSETS[activeSlide.asset])}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    objectPosition: 'top center',
                                                }}
                                            />
                                        )
                                    )}
                                </MiniPhone>
                                <GroundingShadow width={350} bobOffset={bob} style={{ marginTop: 16 }} />
                            </div>

                            {/* Stiker Aksen */}
                            <SquashBounce delay={activeSlide.fromFrame} style={{ position: 'absolute', top: 430, right: 86 }}>
                                <LibraryAsset name={activeSlide.sticker} size={140} />
                            </SquashBounce>
                        </DepthFocus>
                    )}

                    {/* === FASE 3: HERO LAUNCH CLOSING === */}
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
                                        2-in-1 Wedding Planner &amp; Studio Undangan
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
                                    <LibraryAsset name="share" size={44} celShadow={false} />
                                    <span>{ctaText}</span>
                                </div>
                            </div>
                        </AbsoluteFill>
                    )}

                    <ParticleBurst triggerFrame={CLOSING_START + 4} x={540} y={760} count={20} seed="mb-b-cta" />
                </ParallaxLayer>

                <ParallaxLayer depth={0.25}>
                    <AmbientParticles count={12} colors={[PALETTE.highlight, PALETTE.positive]} />
                </ParallaxLayer>
            </CameraShake>

            <PaperGrainOverlay />
            {words.length > 0 && <KineticCaption words={words} variant="reels" />}
        </SceneCamera>
    );
};
