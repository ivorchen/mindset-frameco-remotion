import React from 'react';
import { Composition } from 'remotion';
import { MindsetFrameCo } from './MindsetFrameCo';
import { VIDEO_CONFIG } from './constants';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MindsetFrameCo"
      component={MindsetFrameCo}
      durationInFrames={VIDEO_CONFIG.durationInFrames}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
