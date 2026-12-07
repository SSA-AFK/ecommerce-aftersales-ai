import React from 'react';
import { Composition } from 'remotion';
import { WalkthroughComposition, TOTAL_DURATION_FRAMES, FPS, WIDTH, HEIGHT } from './WalkthroughComposition';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="WalkthroughComposition"
      component={WalkthroughComposition}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
