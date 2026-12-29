import React from 'react';
import {
    AbsoluteFill,
    Img,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { ParallaxLayer, SceneCamera } from '../components/SceneCamera';
import { THEME } from '../theme';
import { SceneTiming } from './timing';

export interface SceneComponentProps {
    scene: SceneTiming;
    usePlaceholder: boolean;
}

const COZY = {
    cream: '#FAF4E6',
    peach: '#F9ECE2',
    mint: '#E9F2E1',
    sky: '#E6F1F5',
    sand: '#F4EDE0',
    brown: '#4A3228',
    gold: '#F4B942',
    coral: '#E07A5F',
    teal: '#5B9A8B',
    pink: '#F2A399',
};

const CozyBgShapes: React.FC<{ frame: number; color?: string }> = ({
    frame,
    color = 'rgba(242, 163, 153, 0.16)',
}) => {
    const blobs = [
        { x: 160, y: 260, r: 170, spd: 14 },
        { x: 910, y: 480, r: 210, spd: 18 },
        { x: 200, y: 1180, r: 190, spd: 16 },
        { x: 860, y: 1480, r: 230, spd: 20 },
    ];
    return (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {blobs.map((b, i) => (
                <circle
                    key={i}
                    cx={b.x}
                    cy={b.y + Math.sin(frame / b.spd + i) * 24}
                    r={b.r}
                    fill={color}
                />
            ))}
        </svg>
    );
};

const CozyHeader: React.FC<{
    tag: string;
    title: string;
    frame: number;
    fps: number;
    tagBg?: string;
}> = ({ tag, title, frame, fps, tagBg = COZY.gold }) => {
    const pop = spring({ fps, frame, config: THEME.spring.snappy });
    return (
        <div
            style={{
                position: 'absolute',
                top: 155,
                left: 64,
                right: 130,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                transform: `translateY(${interpolate(pop, [0, 1], [-24, 0])}px)`,
                opacity: pop,
                zIndex: 20,
            }}
        >
            <div
                style={{
                    backgroundColor: tagBg,
                    border: `4px solid ${COZY.brown}`,
                    borderRadius: 999,
                    padding: '6px 24px',
                    fontFamily: THEME.fonts.heading,
                    fontSize: 24,
                    fontWeight: 700,
                    color: tagBg === COZY.coral ? '#FFFDF8' : COZY.brown,
                    boxShadow: `0 5px 0 ${THEME.colors.celShadow}`,
                }}
            >
                {tag}
            </div>
            <div
                style={{
                    fontFamily: THEME.fonts.heading,
                    fontSize: 50,
                    fontWeight: 700,
                    lineHeight: 1.12,
                    textAlign: 'center',
                    color: COZY.brown,
                }}
            >
                {title}
            </div>
        </div>
    );
};

/**
 * ADEGAN 1 — HOOK (Cinta doang nggak cukup bayar katering)
 */
export const Scene01: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame, config: THEME.spring.bouncy });
    const p2 = spring({ fps, frame: Math.max(0, frame - 24), config: THEME.spring.bouncy });
    const stamp = spring({ fps, frame: Math.max(0, frame - 110), config: THEME.spring.bouncy });
    const bob = Math.sin(frame / 14) * 14;

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.07}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="SEBELUM LAMARAN"
                    title="Cinta Doang Nggak Cukup!"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.coral}
                />

                <AbsoluteFill style={{ pointerEvents: 'none' }}>
                    <Img
                        src={staticFile('images/lamaran/ring.png')}
                        style={{
                            position: 'absolute',
                            top: 420 + bob,
                            left: 90,
                            width: 440,
                            height: 440,
                            objectFit: 'contain',
                            transform: `scale(${p1}) rotate(-6deg)`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/checklist.png')}
                        style={{
                            position: 'absolute',
                            top: 640 - bob,
                            right: 90,
                            width: 460,
                            height: 480,
                            objectFit: 'contain',
                            transform: `scale(${p2}) rotate(5deg)`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>

                <div
                    style={{
                        position: 'absolute',
                        bottom: 510,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${stamp}) rotate(-3deg)`,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: COZY.coral,
                            border: `6px solid ${COZY.brown}`,
                            borderRadius: 26,
                            padding: '16px 38px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 40,
                            fontWeight: 700,
                            color: '#FFFDF8',
                            boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                        }}
                    >
                        5 OBROLAN WAJIB KELAR
                    </div>
                </div>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 2 — TOPIK 1: TEMPAT TINGGAL (Ngontrak vs Orang Tua)
 */
export const Scene02: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame, config: THEME.spring.bouncy });
    const p2 = spring({ fps, frame: Math.max(0, frame - 60), config: THEME.spring.bouncy });
    const bob = Math.sin(frame / 14) * 12;

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(244, 185, 66, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="TOPIK 1"
                    title="Tempat Tinggal"
                    frame={frame}
                    fps={fps}
                />

                <AbsoluteFill>
                    <Img
                        src={staticFile('images/lamaran/house_smoke.png')}
                        style={{
                            position: 'absolute',
                            top: 390 + bob,
                            left: 110,
                            width: 520,
                            height: 520,
                            objectFit: 'contain',
                            transform: `scale(${p1})`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/key.png')}
                        style={{
                            position: 'absolute',
                            top: 830 - bob,
                            right: 110,
                            width: 420,
                            height: 420,
                            objectFit: 'contain',
                            transform: `scale(${p2}) rotate(8deg)`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>

                <div
                    style={{
                        position: 'absolute',
                        bottom: 510,
                        left: 80,
                        right: 120,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${p2})`,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: THEME.colors.surface,
                            border: `5px solid ${COZY.brown}`,
                            borderRadius: 24,
                            padding: '14px 32px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 34,
                            fontWeight: 700,
                            color: COZY.brown,
                            boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                        }}
                    >
                        Ngontrak Mandiri vs Orang Tua?
                    </div>
                </div>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 3 — SKENARIO 1: DRAMA CANGGUNG DI RUMAH MERTUA
 */
export const Scene03: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const housePop = spring({ fps, frame, config: THEME.spring.snappy });
    const alertPop = spring({ fps, frame: Math.max(0, frame - 65), config: THEME.spring.bouncy });
    const shake = Math.sin(frame * 1.1) * 4;

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(224, 122, 95, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="SKENARIO KONFLIK"
                    title="Canggung di Rumah Mertua"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.coral}
                />

                <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Img
                        src={staticFile('images/lamaran/house_cozy.png')}
                        style={{
                            width: 680,
                            height: 680,
                            objectFit: 'contain',
                            transform: `scale(${housePop}) translateX(${shake}px)`,
                            filter: `drop-shadow(0 16px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>

                <div
                    style={{
                        position: 'absolute',
                        bottom: 510,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${alertPop}) rotate(-2deg)`,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: COZY.coral,
                            border: `6px solid ${COZY.brown}`,
                            borderRadius: 26,
                            padding: '14px 34px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 36,
                            fontWeight: 700,
                            color: '#FFFDF8',
                            boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                        }}
                    >
                        Baru Sebulan Sudah Drama!
                    </div>
                </div>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 4 — BEDA KEBIASAAN SEHARI-HARI
 */
export const Scene04: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({ fps, frame, config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.sand}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="PENYEBAB UTAMA"
                    title="Beda Kebiasaan Harian"
                    frame={frame}
                    fps={fps}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 430,
                        left: 70,
                        right: 110,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 28,
                        transform: `scale(${pop})`,
                    }}
                >
                    <Img
                        src={staticFile('images/lamaran/house_cozy.png')}
                        style={{
                            width: 480,
                            height: 480,
                            objectFit: 'contain',
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <div style={{ display: 'flex', gap: 22, width: '100%' }}>
                        {['Jam Tidur & Dapur', 'Aturan Tamu & Privasi'].map((txt) => (
                            <div
                                key={txt}
                                style={{
                                    flex: 1,
                                    backgroundColor: THEME.colors.surface,
                                    border: `5px solid ${COZY.brown}`,
                                    borderRadius: 24,
                                    padding: '18px 16px',
                                    textAlign: 'center',
                                    fontFamily: THEME.fonts.heading,
                                    fontSize: 28,
                                    fontWeight: 700,
                                    color: COZY.brown,
                                    boxShadow: `0 8px 0 ${THEME.colors.celShadow}`,
                                }}
                            >
                                {txt}
                            </div>
                        ))}
                    </div>
                </div>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 5 — TOPIK 2: MANAJEMEN GAJI & KEUANGAN
 */
export const Scene05: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame, config: THEME.spring.bouncy });
    const p2 = spring({ fps, frame: Math.max(0, frame - 18), config: THEME.spring.bouncy });
    const coinY = (frame * 5) % 460;

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1}
            toZoom={1.07}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(91, 154, 139, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="TOPIK 2"
                    title="Manajemen Gaji"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.teal}
                />

                {/* Koin jatuh full-screen */}
                <svg width="1080" height="1920" viewBox="0 0 1080 1920">
                    {[0, 1, 2, 3].map((i) => (
                        <circle
                            key={i}
                            cx={240 + i * 190}
                            cy={340 + ((coinY + i * 110) % 460)}
                            r="24"
                            fill={COZY.gold}
                            stroke={COZY.brown}
                            strokeWidth="5"
                        />
                    ))}
                </svg>

                <AbsoluteFill>
                    <Img
                        src={staticFile('images/lamaran/wallet.png')}
                        style={{
                            position: 'absolute',
                            top: 470,
                            left: 90,
                            width: 450,
                            height: 450,
                            objectFit: 'contain',
                            transform: `scale(${p1}) rotate(-5deg)`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/piggybank.png')}
                        style={{
                            position: 'absolute',
                            top: 760,
                            right: 90,
                            width: 480,
                            height: 460,
                            objectFit: 'contain',
                            transform: `scale(${p2})`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 6 — SKENARIO 2: GABUNG VS PATUNGAN -> SALING CURIGA
 */
export const Scene06: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame, config: THEME.spring.snappy });
    const warn = spring({ fps, frame: Math.max(0, frame - 180), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(244, 185, 66, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="ATURAN KEUANGAN"
                    title="Gabung atau Patungan?"
                    frame={frame}
                    fps={fps}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 410,
                        left: 70,
                        right: 110,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 28,
                        transform: `scale(${p1})`,
                    }}
                >
                    <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
                        <Img
                            src={staticFile('images/lamaran/wallet.png')}
                            style={{ width: 340, height: 340, objectFit: 'contain' }}
                        />
                        <Img
                            src={staticFile('images/lamaran/piggybank.png')}
                            style={{ width: 360, height: 360, objectFit: 'contain' }}
                        />
                    </div>

                    <div
                        style={{
                            transform: `scale(${warn})`,
                            backgroundColor: COZY.coral,
                            border: `6px solid ${COZY.brown}`,
                            borderRadius: 26,
                            padding: '18px 36px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 36,
                            fontWeight: 700,
                            color: '#FFFDF8',
                            textAlign: 'center',
                            boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                        }}
                    >
                        Tanpa Aturan = Saling Curiga!
                    </div>
                </div>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 7 — TOPIK 3: UTANG LAMA & CICILAN (Kartu Kredit & Tagihan)
 */
export const Scene07: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame, config: THEME.spring.bouncy });
    const p2 = spring({ fps, frame: Math.max(0, frame - 50), config: THEME.spring.bouncy });
    const stamp = spring({ fps, frame: Math.max(0, frame - 160), config: THEME.spring.bouncy });
    const bob = Math.sin(frame / 12) * 12;

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(224, 122, 95, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="TOPIK 3"
                    title="Utang Lama & Cicilan"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.coral}
                />

                <AbsoluteFill>
                    <Img
                        src={staticFile('images/lamaran/creditcard.png')}
                        style={{
                            position: 'absolute',
                            top: 430 + bob,
                            left: 90,
                            width: 460,
                            height: 400,
                            objectFit: 'contain',
                            transform: `scale(${p1}) rotate(-6deg)`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/bill.png')}
                        style={{
                            position: 'absolute',
                            top: 760 - bob,
                            right: 90,
                            width: 440,
                            height: 440,
                            objectFit: 'contain',
                            transform: `scale(${p2}) rotate(5deg)`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>

                <div
                    style={{
                        position: 'absolute',
                        bottom: 510,
                        left: 0,
                        right: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${stamp})`,
                    }}
                >
                    <div
                        style={{
                            backgroundColor: COZY.gold,
                            border: `6px solid ${COZY.brown}`,
                            borderRadius: 24,
                            padding: '14px 36px',
                            fontFamily: THEME.fonts.heading,
                            fontSize: 38,
                            fontWeight: 700,
                            color: COZY.brown,
                            boxShadow: `0 10px 0 ${THEME.colors.celShadowStrong}`,
                        }}
                    >
                        WAJIB DIBUKA DI AWAL!
                    </div>
                </div>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 8 — SKENARIO 3: GAJI HABIS BAYAR TAGIHAN MASA LALU
 */
export const Scene08: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame, config: THEME.spring.bouncy });
    const shake = Math.sin(frame * 1.4) * 5;

    return (
        <SceneCamera
            backgroundColor={COZY.sand}
            fromZoom={1.05}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(224, 122, 95, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="SKENARIO KONFLIK"
                    title="Gaji Habis untuk Tagihan!"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.coral}
                />

                <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Img
                        src={staticFile('images/lamaran/bill.png')}
                        style={{
                            width: 620,
                            height: 620,
                            objectFit: 'contain',
                            transform: `scale(${p1}) translateX(${shake}px)`,
                            filter: `drop-shadow(0 16px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 9 — TOPIK 4: BATAS CAMPUR TANGAN KELUARGA
 */
export const Scene09: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const housePop = spring({ fps, frame, config: THEME.spring.snappy });
    const fencePop = spring({ fps, frame: Math.max(0, frame - 45), config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.sky}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(91, 155, 213, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="TOPIK 4"
                    title="Batas Campur Tangan"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.teal}
                />

                <AbsoluteFill
                    style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingTop: 60,
                    }}
                >
                    <Img
                        src={staticFile('images/lamaran/house_cozy.png')}
                        style={{
                            width: 560,
                            height: 560,
                            objectFit: 'contain',
                            transform: `scale(${housePop})`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/fence.png')}
                        style={{
                            width: 780,
                            height: 380,
                            marginTop: -120,
                            objectFit: 'contain',
                            transform: `scale(${fencePop})`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 10 — SKENARIO 4: MASALAH DUA KELUARGA BESAR
 */
export const Scene10: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({ fps, frame, config: THEME.spring.bouncy });
    const clash = Math.sin(frame / 8) * 14;

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(224, 122, 95, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="SKENARIO KONFLIK"
                    title="Melebar ke 2 Keluarga"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.coral}
                />

                <AbsoluteFill>
                    <Img
                        src={staticFile('images/lamaran/house_cozy.png')}
                        style={{
                            position: 'absolute',
                            top: 520,
                            left: 70 + clash,
                            width: 420,
                            height: 420,
                            objectFit: 'contain',
                            transform: `scale(${pop})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/house_smoke.png')}
                        style={{
                            position: 'absolute',
                            top: 520,
                            right: 90 + clash,
                            width: 420,
                            height: 420,
                            objectFit: 'contain',
                            transform: `scale(${pop})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/fence.png')}
                        style={{
                            position: 'absolute',
                            top: 930,
                            left: 200,
                            width: 640,
                            height: 300,
                            objectFit: 'contain',
                            opacity: 0.55,
                        }}
                    />
                </AbsoluteFill>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 11 — TOPIK 5: RENCANA ANAK
 */
export const Scene11: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p = spring({ fps, frame, config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.cream}
            fromZoom={1}
            toZoom={1.08}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="TOPIK 5"
                    title="Rencana Anak"
                    frame={frame}
                    fps={fps}
                />

                <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Img
                        src={staticFile('images/lamaran/stroller.png')}
                        style={{
                            width: 620,
                            height: 620,
                            objectFit: 'contain',
                            transform: `scale(${p})`,
                            filter: `drop-shadow(0 16px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 12 — DETAIL RENCANA ANAK (Kapan, Jumlah, Pengasuhan)
 */
export const Scene12: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p1 = spring({ fps, frame, config: THEME.spring.bouncy });
    const p2 = spring({ fps, frame: Math.max(0, frame - 35), config: THEME.spring.bouncy });
    const p3 = spring({ fps, frame: Math.max(0, frame - 70), config: THEME.spring.bouncy });
    const bob = Math.sin(frame / 14) * 10;

    return (
        <SceneCamera
            backgroundColor={COZY.mint}
            fromZoom={1.04}
            toZoom={1}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} color="rgba(91, 154, 139, 0.16)" />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="SAMAKAN EKSPEKTASI"
                    title="Kapan, Berapa & Pengasuhan"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.teal}
                />

                <AbsoluteFill>
                    <Img
                        src={staticFile('images/lamaran/stroller.png')}
                        style={{
                            position: 'absolute',
                            top: 410 + bob,
                            left: 90,
                            width: 440,
                            height: 440,
                            objectFit: 'contain',
                            transform: `scale(${p1})`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/pacifier.png')}
                        style={{
                            position: 'absolute',
                            top: 460 - bob,
                            right: 110,
                            width: 380,
                            height: 380,
                            objectFit: 'contain',
                            transform: `scale(${p2}) rotate(8deg)`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                    <Img
                        src={staticFile('images/lamaran/baby_shoes.png')}
                        style={{
                            position: 'absolute',
                            top: 840 + bob,
                            left: 300,
                            width: 480,
                            height: 420,
                            objectFit: 'contain',
                            transform: `scale(${p3})`,
                            filter: `drop-shadow(0 14px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
        </SceneCamera>
    );
};

/**
 * ADEGAN 13 — SOFT CTA (Simpan & kirim ke pasanganmu!)
 */
export const Scene13: React.FC<SceneComponentProps> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p = spring({ fps, frame, config: THEME.spring.bouncy });

    return (
        <SceneCamera
            backgroundColor={COZY.peach}
            fromZoom={1}
            toZoom={1.06}
            durationFrames={scene.durationInFrames}
        >
            <ParallaxLayer depth={-0.3}>
                <CozyBgShapes frame={frame} />
            </ParallaxLayer>

            <ParallaxLayer depth={0}>
                <CozyHeader
                    tag="OBROLAN AKHIR PEKAN"
                    title="Simpan & Kirim ke Pasangan!"
                    frame={frame}
                    fps={fps}
                    tagBg={COZY.teal}
                />

                <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Img
                        src={staticFile('images/lamaran/ring.png')}
                        style={{
                            width: 520,
                            height: 520,
                            objectFit: 'contain',
                            transform: `scale(${p})`,
                            filter: `drop-shadow(0 16px 0 ${THEME.colors.celShadow})`,
                        }}
                    />
                </AbsoluteFill>
            </ParallaxLayer>

            <KineticCaption words={scene.words} />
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
