import React, { createContext, useContext } from 'react';
import {
    AbsoluteFill,
    Easing,
    interpolate,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';

interface CameraState {
    x: number;
    y: number;
    zoom: number;
}

const CameraContext = createContext<CameraState>({ x: 0, y: 0, zoom: 1 });

export interface SceneCameraProps {
    children: React.ReactNode;
    /** Posisi awal kamera dalam piksel (default 0) */
    fromX?: number;
    toX?: number;
    fromY?: number;
    toY?: number;
    /** Zoom awal & akhir (contoh: 1 -> 1.08 untuk push-in halus) */
    fromZoom?: number;
    toZoom?: number;
    /** Sedikit miring dalam derajat (misal 0 -> 1.2 untuk momen dramatis/parodi) */
    fromRotate?: number;
    toRotate?: number;
    /** Warna latar dasar adegan */
    backgroundColor?: string;
    /** Durasi gerakan dalam frame (default mengikuti durasi komposisi/Sequence) */
    durationFrames?: number;
}

export const SceneCamera: React.FC<SceneCameraProps> = ({
    children,
    fromX = 0,
    toX = 0,
    fromY = 0,
    toY = 0,
    fromZoom = 1,
    toZoom = 1.06,
    fromRotate = 0,
    toRotate = 0,
    backgroundColor = '#F6F1E7',
    durationFrames,
}) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();
    const total = Math.max(1, durationFrames ?? durationInFrames);

    // Easing halus agar awal dan akhir gerakan kamera tidak menyentak
    const progress = interpolate(frame, [0, total], [0, 1], {
        easing: Easing.inOut(Easing.quad),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const x = interpolate(progress, [0, 1], [fromX, toX]);
    const y = interpolate(progress, [0, 1], [fromY, toY]);
    const zoom = interpolate(progress, [0, 1], [fromZoom, toZoom]);
    const rotate = interpolate(progress, [0, 1], [fromRotate, toRotate]);

    return (
        <AbsoluteFill style={{ backgroundColor, overflow: 'hidden' }}>
            <CameraContext.Provider value={{ x, y, zoom }}>
                <AbsoluteFill
                    style={{
                        transform: `translate3d(${x}px, ${y}px, 0) scale(${zoom}) rotate(${rotate}deg)`,
                        transformOrigin: 'center center',
                    }}
                >
                    {children}
                </AbsoluteFill>
            </CameraContext.Provider>
        </AbsoluteFill>
    );
};

export interface ParallaxLayerProps {
    children: React.ReactNode;
    /**
     * Kedalaman lapisan:
     * - Negatif (-0.4 s/d -0.1): Latar belakang jauh (gerak lebih lambat)
     * - 0: Lapisan utama (ikut kamera persis)
     * - Positif (0.15 s/d 0.4): Lapisan depan / foreground (gerak lebih cepat)
     */
    depth?: number;
    style?: React.CSSProperties;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
    children,
    depth = 0,
    style,
}) => {
    const { x, y, zoom } = useContext(CameraContext);

    const offsetX = x * depth;
    const offsetY = y * depth;
    const extraScale = 1 + (zoom - 1) * depth * 0.5;

    return (
        <AbsoluteFill
            style={{
                transform: `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${extraScale})`,
                transformOrigin: 'center center',
                pointerEvents: 'none',
                ...style,
            }}
        >
            {children}
        </AbsoluteFill>
    );
};