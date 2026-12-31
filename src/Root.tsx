import React from 'react';
import { Composition } from 'remotion';
import { PromoConceptA, PromoConceptB, PromoConceptC } from './components/promo';
import { PROMO_DURATION_FRAMES } from './library/promoTiming';
import { PROMO_B_DURATION_FRAMES } from './library/promoBTiming';
import { PROMO_C_DURATION_FRAMES } from './library/promoCTiming';
import {
    getPromoDurationFrames,
    MainVideo,
    TRANSITION_FRAMES,
} from './MainVideo';
import { FPS, getTotalFrames } from './scenes/timing';

export const RemotionRoot: React.FC = () => {
    const mainFrames =
        getTotalFrames(TRANSITION_FRAMES) + getPromoDurationFrames();

    return (
        <>
            <Composition
                id="MainVideo"
                component={MainVideo}
                durationInFrames={mainFrames}
                fps={FPS}
                width={1080}
                height={1920}
            />
            <Composition
                id="PromoMenikahBersama"
                component={PromoConceptA}
                durationInFrames={PROMO_DURATION_FRAMES}
                fps={FPS}
                width={1080}
                height={1920}
            />
            <Composition
                id="PromoConceptB"
                component={PromoConceptB}
                durationInFrames={PROMO_B_DURATION_FRAMES}
                fps={FPS}
                width={1080}
                height={1920}
            />
            <Composition
                id="PromoConceptC"
                component={PromoConceptC}
                durationInFrames={PROMO_C_DURATION_FRAMES}
                fps={FPS}
                width={1080}
                height={1920}
            />
        </>
    );
};
