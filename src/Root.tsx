import React from 'react';
import { Composition } from 'remotion';
import { MainVideo, TRANSITION_FRAMES } from './MainVideo';
import { FPS, getTotalFrames } from './scenes/timing';

export const RemotionRoot: React.FC = () => {
    return (
        <Composition
            id="MainVideo"
            component={MainVideo}
            durationInFrames={getTotalFrames(TRANSITION_FRAMES)}
            fps={FPS}
            width={1080}
            height={1920}
        />
    );
};