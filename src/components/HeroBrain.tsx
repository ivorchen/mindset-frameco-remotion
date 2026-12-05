import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { TIMELINE } from '../constants';

export const HeroBrain: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < TIMELINE.coralRiseStart) {
    return null;
  }

  // Phase 1: Rise up from below the intro text to center (f146 -> f186)
  const riseProgress = interpolate(
    frame,
    [TIMELINE.coralRiseStart, TIMELINE.coralRiseEnd],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  // Phase 2: Scale up & glide down-right into System 1 corner crop (f192 -> f226)
  const toSystem1 = interpolate(
    frame,
    [TIMELINE.brainToSystem1Start, TIMELINE.brainToSystem1End],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Phase 3: Glide diagonally across from bottom-right to upper-left for System 2 (f346 -> f378)
  const toSystem2 = interpolate(
    frame,
    [TIMELINE.brainToSystem2Start, TIMELINE.brainToSystem2End],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Center coordinates of the brain across all 3 phases:
  // Rise: (360, 860) -> (360, 610)
  // System 1: (360, 610) -> (545, 920) [right lobe cleanly cropped off right edge]
  // System 2: (545, 920) -> (115, 485) [left frontal lobe cleanly cropped off left edge]
  const baseX =
    360 +
    interpolate(toSystem1, [0, 1], [0, 185]) +
    interpolate(toSystem2, [0, 1], [0, -430]);

  const baseY =
    interpolate(riseProgress, [0, 1], [860, 610]) +
    interpolate(toSystem1, [0, 1], [0, 310]) +
    interpolate(toSystem2, [0, 1], [0, -435]);

  // Width grows from 340px -> 420px during rise, then expands to 760px for System 1 & 2
  const width =
    interpolate(riseProgress, [0, 1], [340, 415]) +
    interpolate(toSystem1, [0, 1], [0, 355]);

  const opacity = interpolate(
    frame,
    [TIMELINE.coralRiseStart, TIMELINE.coralRiseStart + 14],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Subtle organic floating breath once settled
  const floatY = Math.sin(frame * 0.045) * 5;
  const floatScale = 1 + Math.sin(frame * 0.035) * 0.008;

  return (
    <div
      style={{
        position: 'absolute',
        left: baseX,
        top: baseY + floatY,
        transform: `translate(-50%, -50%) scale(${floatScale})`,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <Img
        src={staticFile('brain.png')}
        style={{
          width,
          height: 'auto',
          display: 'block',
          filter: 'drop-shadow(0 22px 28px rgba(175, 58, 45, 0.16))',
        }}
      />
    </div>
  );
};
