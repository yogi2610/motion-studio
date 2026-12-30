import React from 'react';
import {
    Img,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import { SpeakerRole, WordTiming } from '../scenes/timing';
import { THEME } from '../theme';

export type MascotCharacter =
    | 'default'
    | 'pria'
    | 'wanita'
    | 'ogi'
    | 'lia'
    | (string & {});

export type HandGesture =
    | 'point'
    | 'wave'
    | 'thumbs_up'
    | 'ok'
    | 'stop'
    | 'fist'
    | (string & {});

export type MascotExpression =
    | 'idle'
    | 'happy'
    | 'shock'
    | 'think'
    | 'smug'
    | 'point'
    | 'worried'
    | 'angry'
    | (string & {});

export interface CharacterProfile {
    label: string;
    folder: string;
    accentColor: string;
    surfaceTint: string;
}

export const CHARACTER_PROFILES: Record<string, CharacterProfile> = {
    default: {
        label: 'Maskot',
        folder: '',
        accentColor: THEME.colors.accentMustard,
        surfaceTint: THEME.colors.surface,
    },
    pria: {
        label: 'Ogi',
        folder: 'pria',
        accentColor: THEME.colors.accentTeal,
        surfaceTint: '#E6F4F1',
    },
    ogi: {
        label: 'Ogi',
        folder: 'pria',
        accentColor: THEME.colors.accentTeal,
        surfaceTint: '#E6F4F1',
    },
    wanita: {
        label: 'Lia',
        folder: 'wanita',
        accentColor: THEME.colors.accentCoral,
        surfaceTint: '#FDEEE9',
    },
    lia: {
        label: 'Lia',
        folder: 'wanita',
        accentColor: THEME.colors.accentCoral,
        surfaceTint: '#FDEEE9',
    },
};

export function normalizeCharacterKey(character?: MascotCharacter): string {
    if (!character) return 'default';
    const key = character.toLowerCase();
    if (key === 'ogi') return 'pria';
    if (key === 'lia') return 'wanita';
    return key;
}

export function getCharacterProfile(character: MascotCharacter): CharacterProfile {
    return (
        CHARACTER_PROFILES[character] ?? {
            label: character.charAt(0).toUpperCase() + character.slice(1),
            folder: character,
            accentColor: THEME.colors.accentBlue,
            surfaceTint: THEME.colors.surface,
        }
    );
}

/**
 * Mengembalikan path relatif di folder public/ untuk aset maskot:
 * - character === 'default' (atau kosong): `mascot/{expression}.png` (kompatibel lama)
 * - character 'pria'/'ogi' -> `mascot/pria/{expression}.png`
 * - character 'wanita'/'lia' -> `mascot/wanita/{expression}.png`
 */
export function resolveMascotAssetPath(
    character: MascotCharacter | undefined,
    expression: MascotExpression
): string {
    const profile = getCharacterProfile(character ?? 'default');
    if (!profile.folder) {
        return `mascot/${expression}.png`;
    }
    return `mascot/${profile.folder}/${expression}.png`;
}

export interface MascotRigProps {
    /** Folder karakter di public/mascot/{character}/ ('default' = root public/mascot/) */
    character?: MascotCharacter;
    /** Nama file ekspresi (tanpa .png), mis. 'idle', 'happy', 'shock', 'think', 'smug', 'worried' */
    expression?: MascotExpression;
    /** Data words dari timing.ts agar maskot otomatis bergerak saat narasi aktif */
    words?: WordTiming[];
    /** Status aktif saat dialog 2 karakter: false = meredup & mengecil sebagai pendengar */
    isActive?: boolean;
    /** Override manual status sedang berbicara (opsional) */
    speakingOverride?: boolean;
    /** Label nama opsional di bawah kepala maskot */
    badgeLabel?: string;
    /** Warna aksen label nama (default mengikuti profil karakter) */
    badgeColor?: string;
    /** Ukuran kotak maskot dalam piksel */
    size?: number;
    /** Posisi horizontal dari tengah layar (px) */
    x?: number;
    /** Posisi vertikal dari tengah layar (px) */
    y?: number;
    /** Balik menghadap kiri/kanan */
    flipX?: boolean;
    /** Delay kemunculan dalam frame */
    enterDelay?: number;
    /** Arah masuk maskot ke kanvas ('bottom' | 'left' | 'right' | 'top' | 'pop') */
    enterFrom?: 'bottom' | 'left' | 'right' | 'top' | 'pop';
    /** Tampilkan shadow elips di bawah maskot */
    showShadow?: boolean;
    /** Skala kehalusan gerak bicara/napas (default 1 = halus, 0 = diam) */
    motionScale?: number;
    /** Aktifkan true untuk tes sebelum file PNG di public/mascot/ siap */
    usePlaceholder?: boolean;
    /** Gestur tangan chibi mengambang opsional di samping kepala (point, wave, thumbs_up, ok, stop, fist) */
    hand?: HandGesture;
    /** Sisi kemunculan tangan relatif terhadap kepala ('left' | 'right') */
    handSide?: 'left' | 'right';
    /** Rotasi tambahan tangan dalam derajat */
    handRotate?: number;
}

export const MascotRig: React.FC<MascotRigProps> = ({
    character = 'default',
    expression = 'idle',
    words = [],
    isActive = true,
    speakingOverride,
    badgeLabel,
    badgeColor,
    size = 420,
    x = 0,
    y = 140,
    flipX = false,
    enterDelay = 0,
    enterFrom = 'bottom',
    showShadow = true,
    motionScale = 1,
    usePlaceholder = false,
    hand,
    handSide,
    handRotate = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const normChar = normalizeCharacterKey(character);
    const profile = getCharacterProfile(character);
    const resolvedBadgeColor = badgeColor ?? profile.accentColor;

    // 1. Animasi masuk mulus dari segala sisi kanvas (smooth snappy, tidak liar)
    const enterProgress = spring({
        fps,
        frame: Math.max(0, frame - enterDelay),
        config: THEME.spring.snappy,
    });

    const enterTranslateX =
        enterFrom === 'left'
            ? interpolate(enterProgress, [0, 1], [-160, 0])
            : enterFrom === 'right'
                ? interpolate(enterProgress, [0, 1], [160, 0])
                : 0;
    const enterTranslateY =
        enterFrom === 'bottom'
            ? interpolate(enterProgress, [0, 1], [110, 0])
            : enterFrom === 'top'
                ? interpolate(enterProgress, [0, 1], [-110, 0])
                : 0;
    const enterScale =
        enterFrom === 'pop'
            ? interpolate(enterProgress, [0, 1], [0.45, 1])
            : interpolate(enterProgress, [0, 1], [0.78, 1]);

    // 2. Deteksi apakah karakter ini sedang berbicara pada frame ini
    const hasWordSpeech = words.some((w) => {
        const inRange = frame >= w.startFrame && frame <= w.endFrame + 2;
        if (!inRange) return false;
        // Jika word punya tag speaker dan karakter spesifik dipilih, cocokan speaker-nya
        if (w.speaker && normChar !== 'default') {
            return normalizeCharacterKey(w.speaker) === normChar;
        }
        return true;
    });

    const isSpeaking =
        speakingOverride !== undefined
            ? speakingOverride
            : isActive && hasWordSpeech;

    // 3. Fokus aktif vs pendengar pasif (halus untuk format dialog 2 karakter)
    const focusScale = isActive ? 1.0 : 0.88;
    const focusOpacity = isActive ? 1.0 : 0.78;
    const focusFilter = isActive
        ? `drop-shadow(0px 12px 0px ${THEME.colors.celShadow})`
        : `saturate(0.78) brightness(0.96) drop-shadow(0px 6px 0px ${THEME.colors.celShadow})`;

    // 4. Gerakan bernapas & bicara yang tenang, halus, dan tidak berlebihan
    const breathe = Math.sin(frame / 26) * motionScale;
    const talkWave = Math.sin(frame * 0.45) * motionScale;

    // Micro squash & stretch amat halus (anti-jelly berlebihan)
    const dynamicScaleY = isSpeaking
        ? 1 + talkWave * 0.016
        : 1 + breathe * 0.006;
    const dynamicScaleX = isSpeaking
        ? 1 - talkWave * 0.01
        : 1 - breathe * 0.004;

    // Anggukan & pantulan ringan yang elegan
    const bobY = isSpeaking
        ? -Math.abs(talkWave) * 5.5
        : breathe * 2.5;
    const tiltDeg = isSpeaking
        ? Math.sin(frame * 0.22) * 1.1 * motionScale
        : Math.sin(frame / 38) * 0.45 * motionScale;

    // Getar singkat halus khusus ekspresi 'shock' / 'angry' di 10 frame awal
    const shockShakeX =
        (expression === 'shock' || expression === 'angry') &&
        isActive &&
        frame - enterDelay >= 0 &&
        frame - enterDelay < 10
            ? Math.sin(frame * 2.2) * 4.5 * motionScale
            : 0;

    // Bayangan bawah menyesuaikan pelan
    const shadowScale = interpolate(bobY, [-6, 3], [0.92, 1.03], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const flipFactor = flipX ? -1 : 1;
    const assetPath = resolveMascotAssetPath(character, expression);

    return (
        <div
            style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: size,
                height: size,
                marginLeft: -size / 2 + x + shockShakeX,
                marginTop: -size / 2 + y,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                opacity: enterProgress * focusOpacity,
                zIndex: isActive ? 35 : 30,
            }}
        >
            {/* Bayangan dasar cel-shaded */}
            {showShadow && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: badgeLabel ? 36 : 8,
                        width: size * 0.62,
                        height: size * 0.11,
                        borderRadius: '50%',
                        backgroundColor: THEME.colors.celShadow,
                        transform: `scale(${shadowScale * enterScale * focusScale})`,
                    }}
                />
            )}

            {/* Kontainer utama maskot dengan pivot di bagian bawah */}
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transformOrigin: 'center bottom',
                    transform: [
                        `translate3d(${enterTranslateX}px, ${enterTranslateY + bobY}px, 0)`,
                        `scale(${enterScale * focusScale * flipFactor * dynamicScaleX}, ${enterScale * focusScale * dynamicScaleY})`,
                        `rotate(${tiltDeg}deg)`,
                    ].join(' '),
                }}
            >
                {usePlaceholder ? (
                    <PlaceholderMascot
                        character={character}
                        expression={expression}
                        size={size * 0.86}
                    />
                ) : (
                    <Img
                        src={staticFile(assetPath)}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            filter: focusFilter,
                        }}
                    />
                )}
            </div>

            {/* Tangan chibi mengambang opsional di samping kepala */}
            {hand && (
                <FloatingMascotHand
                    gesture={hand}
                    side={handSide ?? (normChar === 'wanita' ? 'left' : 'right')}
                    headSize={size}
                    isActive={isActive}
                    enterDelay={enterDelay + 4}
                    rotate={handRotate}
                />
            )}

            {/* Label nama opsional (cocok untuk mode dialog 2 karakter) */}
            {badgeLabel && (
                <div
                    style={{
                        marginTop: -8,
                        padding: '4px 16px',
                        borderRadius: 999,
                        backgroundColor: isActive ? resolvedBadgeColor : THEME.colors.surface,
                        border: `3px solid ${THEME.stroke.color}`,
                        boxShadow: `0 4px 0 ${THEME.colors.celShadow}`,
                        fontFamily: THEME.fonts.heading,
                        fontSize: 20,
                        fontWeight: 700,
                        color: isActive ? THEME.colors.textLight : THEME.colors.inkMuted,
                        letterSpacing: 0.4,
                        transform: `scale(${enterScale})`,
                        whiteSpace: 'nowrap',
                    }}
                >
                    {badgeLabel}
                </div>
            )}
        </div>
    );
};

/* ============================================================================
 * DUAL MASCOT STAGE — Panggung 2 Karakter Chibi (Narasi + Dialog Otomatis)
 * ========================================================================== */

export interface DualMascotStageProps {
    /** Pembicara aktif saat ini; jika tidak diisi, otomatis dibaca dari words[i].speaker */
    activeSpeaker?: SpeakerRole | 'both' | 'none';
    /** Data words dari timing.ts (mendukung perpindahan pembicara otomatis per kata) */
    words?: WordTiming[];
    /** Mode tampilan: 'dialogue' (kiri-kanan berhadapan) atau 'corner' (1 kepala pojok) */
    mode?: 'dialogue' | 'corner';
    /** Karakter sisi kiri (default: 'ogi') */
    leftCharacter?: MascotCharacter;
    /** Ekspresi karakter sisi kiri */
    leftExpression?: MascotExpression;
    /** Gestur tangan opsional karakter kiri */
    leftHand?: HandGesture;
    /** Label karakter kiri (opsional) */
    leftLabel?: string;
    /** Balik arah hadap karakter kiri */
    leftFlipX?: boolean;
    /** Karakter sisi kanan (default: 'lia') */
    rightCharacter?: MascotCharacter;
    /** Ekspresi karakter sisi kanan */
    rightExpression?: MascotExpression;
    /** Gestur tangan opsional karakter kanan */
    rightHand?: HandGesture;
    /** Label karakter kanan (opsional) */
    rightLabel?: string;
    /** Balik arah hadap karakter kanan */
    rightFlipX?: boolean;
    /** Ukuran masing-masing kepala chibi (px) */
    size?: number;
    /** Jarak horizontal dari tengah untuk kiri & kanan (px) */
    spreadX?: number;
    /** Posisi vertikal dari tengah layar (px, default 360 agar aman di atas caption) */
    y?: number;
    /** Delay kemunculan dalam frame */
    enterDelay?: number;
    /** Tampilkan pill nama di bawah masing-masing maskot */
    showLabels?: boolean;
    /** Gunakan placeholder SVG chibi sebelum aset PNG siap */
    usePlaceholder?: boolean;
}

/**
 * Menentukan pembicara aktif pada frame berjalan dari daftar WordTiming.
 * Jika frame berada di jeda antar kata, mempertahankan pembicara terakhir agar tidak berkedip.
 */
export function resolveActiveSpeakerAtFrame(
    frame: number,
    words: WordTiming[] = [],
    fallback?: SpeakerRole | 'both' | 'none'
): SpeakerRole | 'both' | 'none' {
    let lastSpeaker: SpeakerRole | undefined;
    for (const w of words) {
        if (w.speaker && frame >= w.startFrame) {
            lastSpeaker = w.speaker;
        }
        if (w.speaker && frame >= w.startFrame && frame <= w.endFrame + 4) {
            return w.speaker;
        }
    }
    return lastSpeaker ?? fallback ?? 'none';
}

export const DualMascotStage: React.FC<DualMascotStageProps> = ({
    activeSpeaker,
    words = [],
    mode = 'dialogue',
    leftCharacter = 'ogi',
    leftExpression = 'idle',
    leftHand,
    leftLabel,
    leftFlipX = false,
    rightCharacter = 'lia',
    rightExpression = 'idle',
    rightHand,
    rightLabel,
    rightFlipX = false,
    size = 240,
    spreadX = 270,
    y = 355,
    enterDelay = 0,
    showLabels = true,
    usePlaceholder = false,
}) => {
    const frame = useCurrentFrame();

    const currentSpeaker =
        activeSpeaker ?? resolveActiveSpeakerAtFrame(frame, words, 'none');
    const normCurrent = normalizeCharacterKey(currentSpeaker);
    const normLeft = normalizeCharacterKey(leftCharacter);
    const normRight = normalizeCharacterKey(rightCharacter);

    const isLeftActive =
        currentSpeaker === 'both' || normCurrent === normLeft;
    const isRightActive =
        currentSpeaker === 'both' || normCurrent === normRight;

    const resolvedLeftLabel = showLabels
        ? leftLabel ?? getCharacterProfile(leftCharacter).label
        : undefined;
    const resolvedRightLabel = showLabels
        ? rightLabel ?? getCharacterProfile(rightCharacter).label
        : undefined;

    if (mode === 'corner') {
        // Mode narasi: tampilkan satu karakter aktif saja di sisi bawah aman
        if (currentSpeaker === 'none') return null;

        const isRight = normCurrent === normRight;
        const cornerChar = isRight ? rightCharacter : leftCharacter;
        const cornerExpr = isRight ? rightExpression : leftExpression;
        const cornerHand = isRight ? rightHand : leftHand;
        const cornerLabel = isRight ? resolvedRightLabel : resolvedLeftLabel;
        const cornerFlip = isRight ? rightFlipX : leftFlipX;

        return (
            <MascotRig
                character={cornerChar}
                expression={cornerExpr}
                hand={cornerHand}
                words={words}
                isActive={true}
                badgeLabel={cornerLabel}
                size={Math.round(size * 0.85)}
                x={isRight ? 260 : -260}
                y={y}
                flipX={cornerFlip}
                enterDelay={enterDelay}
                usePlaceholder={usePlaceholder}
            />
        );
    }

    // Mode dialog: kedua kepala chibi tampil kiri & kanan, karakter aktif otomatis menonjol
    return (
        <>
            <MascotRig
                character={leftCharacter}
                expression={leftExpression}
                hand={leftHand}
                handSide="right"
                words={words}
                isActive={isLeftActive}
                badgeLabel={resolvedLeftLabel}
                size={size}
                x={-spreadX}
                y={y}
                flipX={leftFlipX}
                enterDelay={enterDelay}
                usePlaceholder={usePlaceholder}
            />
            <MascotRig
                character={rightCharacter}
                expression={rightExpression}
                hand={rightHand}
                handSide="left"
                words={words}
                isActive={isRightActive}
                badgeLabel={resolvedRightLabel}
                size={size}
                x={spreadX}
                y={y}
                flipX={rightFlipX}
                enterDelay={enterDelay + 6}
                usePlaceholder={usePlaceholder}
            />
        </>
    );
};

/* ============================================================================
 * CHIBI HAND — Aset tangan mengambang tanpa lengan (public/mascot/hands/)
 * ========================================================================== */

const FloatingMascotHand: React.FC<{
    gesture: HandGesture;
    side: 'left' | 'right';
    headSize: number;
    isActive: boolean;
    enterDelay: number;
    rotate?: number;
}> = ({ gesture, side, headSize, isActive, enterDelay, rotate = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({
        fps,
        frame: Math.max(0, frame - enterDelay),
        config: THEME.spring.bouncy,
    });

    const handSize = Math.round(headSize * 0.44);
    const isLeft = side === 'left';
    const flipFactor = isLeft ? -1 : 1;

    // Gerakan mikro natural sesuai jenis gestur tangan
    const motionX =
        gesture === 'point' ? Math.sin(frame * 0.35) * 6 * flipFactor : 0;
    const motionY =
        gesture === 'thumbs_up' || gesture === 'fist'
            ? -Math.abs(Math.sin(frame * 0.3)) * 8
            : Math.sin(frame * 0.22) * 5;
    const motionRot =
        gesture === 'wave'
            ? Math.sin(frame * 0.55) * 14
            : Math.sin(frame * 0.2) * 4;

    return (
        <div
            style={{
                position: 'absolute',
                bottom: Math.round(headSize * 0.14),
                left: isLeft ? -Math.round(handSize * 0.55) : undefined,
                right: !isLeft ? -Math.round(handSize * 0.55) : undefined,
                width: handSize,
                height: handSize,
                opacity: pop * (isActive ? 1 : 0.72),
                transform: [
                    `translate3d(${motionX}px, ${motionY}px, 0)`,
                    `scale(${pop * flipFactor}, ${pop})`,
                    `rotate(${rotate + motionRot}deg)`,
                ].join(' '),
                pointerEvents: 'none',
                zIndex: 40,
            }}
        >
            <Img
                src={staticFile(`mascot/hands/${gesture}.png`)}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: `drop-shadow(0px 6px 0px ${THEME.colors.celShadow})`,
                }}
            />
        </div>
    );
};

export interface ChibiHandProps {
    /** Nama gestur di public/mascot/hands/{gesture}.png */
    gesture?: HandGesture;
    /** Ukuran tangan (px) */
    size?: number;
    /** Posisi X dari tengah layar (px) */
    x?: number;
    /** Posisi Y dari tengah layar (px) */
    y?: number;
    /** Balik arah kiri/kanan */
    flipX?: boolean;
    /** Rotasi dasar (derajat) */
    rotate?: number;
    /** Delay kemunculan (frame) */
    enterDelay?: number;
    /** Gaya animasi mikro tangan */
    animate?: 'auto' | 'float' | 'point' | 'wave' | 'none';
}

/**
 * Komponen tangan chibi mandiri (tanpa lengan) untuk menunjuk teks,
 * kartu info, checklist, tombol CTA, atau elemen grafis di mana saja di kanvas.
 */
export const ChibiHand: React.FC<ChibiHandProps> = ({
    gesture = 'point',
    size = 130,
    x = 0,
    y = 0,
    flipX = false,
    rotate = 0,
    enterDelay = 0,
    animate = 'auto',
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({
        fps,
        frame: Math.max(0, frame - enterDelay),
        config: THEME.spring.bouncy,
    });

    const mode =
        animate === 'auto'
            ? gesture === 'point'
                ? 'point'
                : gesture === 'wave'
                    ? 'wave'
                    : 'float'
            : animate;

    const flipFactor = flipX ? -1 : 1;
    const dx = mode === 'point' ? Math.sin(frame * 0.28) * 8 * flipFactor : 0;
    const dy = mode === 'float' ? Math.sin(frame * 0.16) * 5 : 0;
    const drot = mode === 'wave' ? Math.sin(frame * 0.4) * 12 : 0;

    return (
        <div
            style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: size,
                height: size,
                marginLeft: -size / 2 + x,
                marginTop: -size / 2 + y,
                opacity: pop,
                transform: [
                    `translate3d(${dx}px, ${dy}px, 0)`,
                    `scale(${pop * flipFactor}, ${pop})`,
                    `rotate(${rotate + drot}deg)`,
                ].join(' '),
                pointerEvents: 'none',
                zIndex: 45,
            }}
        >
            <Img
                src={staticFile(`mascot/hands/${gesture}.png`)}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: `drop-shadow(0px 8px 0px ${THEME.colors.celShadow})`,
                }}
            />
        </div>
    );
};

/**
 * Placeholder bersih bergaya THEME untuk preview sebelum PNG maskot dimasukkan.
 * Mendukung siluet kepala chibi 'pria' dan 'wanita' berhijab agar layout langsung terbayang.
 */
const PlaceholderMascot: React.FC<{
    character: MascotCharacter;
    expression: string;
    size: number;
}> = ({ character, expression, size }) => {
    const profile = getCharacterProfile(character);
    const stroke = THEME.stroke.color;

    const mouthPath =
        expression === 'happy' || expression === 'smug'
            ? 'M 128 192 Q 150 212 172 192'
            : expression === 'shock'
                ? 'M 138 196 A 12 14 0 1 0 162 196 A 12 14 0 1 0 138 196'
                : expression === 'worried' || expression === 'angry'
                    ? 'M 130 202 Q 150 188 170 202'
                    : 'M 134 195 Q 150 202 166 195';

    const eyeRadius = expression === 'shock' ? 11 : 8.5;

    if (character === 'pria' || character === 'wanita' || character === 'ogi' || character === 'lia') {
        const isWanita = character === 'wanita' || character === 'lia';
        return (
            <svg width={size} height={size} viewBox="0 0 300 300">
                {/* Hijab belakang (khusus wanita) */}
                {isWanita && (
                    <path
                        d="M 54 155 C 54 78 96 42 150 42 C 204 42 246 78 246 155 C 246 218 228 258 150 264 C 72 258 54 218 54 155 Z"
                        fill={profile.accentColor}
                        stroke={stroke}
                        strokeWidth="10"
                        strokeLinejoin="round"
                    />
                )}

                {/* Telinga (khusus pria) */}
                {!isWanita && (
                    <>
                        <circle cx="68" cy="166" r="20" fill="#F7D5B8" stroke={stroke} strokeWidth="9" />
                        <circle cx="232" cy="166" r="20" fill="#F7D5B8" stroke={stroke} strokeWidth="9" />
                    </>
                )}

                {/* Wajah Chibi */}
                <circle
                    cx="150"
                    cy="160"
                    r={isWanita ? 76 : 84}
                    fill="#FBE2C8"
                    stroke={stroke}
                    strokeWidth="10"
                />

                {/* Rambut Chibi (khusus pria) */}
                {!isWanita && (
                    <path
                        d="M 64 148 C 62 84 102 48 152 48 C 204 48 238 84 236 148 C 218 118 192 108 166 114 C 148 96 112 100 88 124 C 78 134 70 140 64 148 Z"
                        fill="#4A3228"
                        stroke={stroke}
                        strokeWidth="10"
                        strokeLinejoin="round"
                    />
                )}

                {/* Lipatan Hijab bawah dagu (khusus wanita) */}
                {isWanita && (
                    <path
                        d="M 78 214 Q 150 246 222 214 L 210 256 Q 150 272 90 256 Z"
                        fill={profile.accentColor}
                        stroke={stroke}
                        strokeWidth="10"
                        strokeLinejoin="round"
                    />
                )}

                {/* Alis */}
                <path
                    d={expression === 'angry' ? 'M 106 136 L 132 144' : 'M 106 138 Q 119 132 132 138'}
                    fill="none"
                    stroke={stroke}
                    strokeWidth="7"
                    strokeLinecap="round"
                />
                <path
                    d={expression === 'angry' ? 'M 194 136 L 168 144' : 'M 168 138 Q 181 132 194 138'}
                    fill="none"
                    stroke={stroke}
                    strokeWidth="7"
                    strokeLinecap="round"
                />

                {/* Mata */}
                <circle cx="119" cy="162" r={eyeRadius} fill={stroke} />
                <circle cx="181" cy="162" r={eyeRadius} fill={stroke} />
                <circle cx="116" cy="159" r="3" fill="#FFFDF8" />
                <circle cx="178" cy="159" r="3" fill="#FFFDF8" />

                {/* Rona pipi hangat */}
                <ellipse cx="98" cy="180" rx="11" ry="6" fill="rgba(224, 122, 95, 0.35)" />
                <ellipse cx="202" cy="180" rx="11" ry="6" fill="rgba(224, 122, 95, 0.35)" />

                {/* Mulut sesuai ekspresi */}
                <path
                    d={mouthPath}
                    fill={expression === 'shock' ? '#E07A5F' : 'none'}
                    stroke={stroke}
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Tag ekspresi kecil di pojok atas */}
                <rect
                    x="100"
                    y="14"
                    width="100"
                    height="28"
                    rx="14"
                    fill={THEME.colors.surface}
                    stroke={stroke}
                    strokeWidth="4"
                />
                <text
                    x="150"
                    y="34"
                    textAnchor="middle"
                    fill={stroke}
                    fontFamily={THEME.fonts.heading}
                    fontSize="16"
                    fontWeight="700"
                >
                    {expression.toUpperCase()}
                </text>
            </svg>
        );
    }

    const accentMap: Record<string, string> = {
        shock: THEME.colors.accentCoral,
        happy: THEME.colors.accentMustard,
        think: THEME.colors.accentBlue,
        smug: THEME.colors.accentTeal,
        point: THEME.colors.accentCoral,
        idle: THEME.colors.surface,
    };
    const fill = accentMap[expression] ?? THEME.colors.surface;

    return (
        <svg width={size} height={size} viewBox="0 0 300 300">
            {/* Badan dasar dengan soft cel-shading */}
            <rect
                x="40"
                y="40"
                width="220"
                height="220"
                rx="68"
                fill={fill}
                stroke={stroke}
                strokeWidth="10"
            />
            {/* Shadow lengkung cel-shading di sisi kanan bawah */}
            <path
                d="M 215 58 C 242 75 248 110 248 150 C 248 215 215 248 150 248 C 115 248 85 240 65 225 C 125 235 205 210 215 58 Z"
                fill={THEME.colors.celShadow}
            />
            {/* Label ekspresi sementara */}
            <text
                x="150"
                y="162"
                textAnchor="middle"
                fill={THEME.colors.ink}
                fontFamily={THEME.fonts.heading}
                fontSize="36"
                fontWeight="700"
            >
                {expression.toUpperCase()}
            </text>
        </svg>
    );
};
