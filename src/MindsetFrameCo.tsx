import React from 'react';
import { AbsoluteFill } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { COLORS, TIMELINE } from './constants';
import { StudioBackground } from './components/StudioBackground';
import { ZigzagSparks } from './components/ZigzagSparks';
import { IntroTitle } from './components/IntroTitle';
import { HeroBrain } from './components/HeroBrain';
import { EditorialBulletList } from './components/EditorialBulletList';

const { fontFamily: interFont } = loadInter('normal', {
  weights: ['400', '600', '700'],
  subsets: ['latin'],
});

const { fontFamily: playfairFont } = loadPlayfair('italic', {
  weights: ['400', '500'],
  subsets: ['latin'],
});

export const MindsetFrameCo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Layer 1: Studio radial backdrop + sweeping architectural arc + dot matrix */}
      <StudioBackground />

      {/* Layer 2: Floating zig-zag vector sparks (Scene 1) */}
      <ZigzagSparks />

      {/* Layer 3: Intro lockup ("our brains / operates in two distinct modes") + pedestal */}
      <IntroTitle sansFont={interFont} />

      {/* Layer 4: Hero coral-red 3D brain across Transition 1->2, System 1, and System 2 */}
      <HeroBrain />

      {/* Layer 5: System 1 editorial italic serif list */}
      <EditorialBulletList
        left={52}
        top={224}
        serifFont={playfairFont}
        exitStartFrame={TIMELINE.s1ExitStart}
        exitEndFrame={TIMELINE.s1ExitEnd}
        items={[
          { label: 'Fast', startFrame: TIMELINE.s1Fast },
          { label: 'Automatic', startFrame: TIMELINE.s1Automatic },
          { label: 'Unconscious', startFrame: TIMELINE.s1Unconscious },
        ]}
      />

      {/* Layer 6: System 2 editorial italic serif list */}
      <EditorialBulletList
        left={296}
        top={796}
        serifFont={playfairFont}
        items={[
          { label: 'Slow', startFrame: TIMELINE.s2Slow },
          { label: 'Conscious', startFrame: TIMELINE.s2Conscious },
          { label: 'Effortfull', startFrame: TIMELINE.s2Effortfull },
        ]}
      />

      {/* Layer 7: Persistent top-right creator watermark */}
      <div
        style={{
          position: 'absolute',
          right: 92,
          top: 262,
          fontFamily: interFont,
          fontSize: 22,
          fontWeight: 700,
          color: COLORS.ink,
          letterSpacing: '-0.02em',
        }}
      >
        @frameco
      </div>
    </AbsoluteFill>
  );
};
