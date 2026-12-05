import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { TIMELINE } from '../constants';

export const ZigzagSparks: React.FC = () => {
  const frame = useCurrentFrame();

  // Only visible during Scene 1
  const globalOpacity = interpolate(
    frame,
    [TIMELINE.introFadeStart, TIMELINE.introFadeEnd],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  if (globalOpacity <= 0) {
    return null;
  }

  // Top zig-zag enters from right (~f42) and glides across to left edge (~f155)
  const topProgress = interpolate(frame, [42, 160], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });
  const topX = interpolate(topProgress, [0, 1], [740, -70]);
  const topY = 398 + Math.sin(frame * 0.14) * 5;
  const topOpacity = interpolate(frame, [42, 52, 152, 162], [0, 0.9, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bottom-right zig-zag enters from right (~f58) and drifts slightly left near bottom-right
  const bottomProgress = interpolate(frame, [58, 175], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const bottomX = interpolate(bottomProgress, [0, 1], [735, 622]);
  const bottomY = 1075 + Math.cos(frame * 0.11) * 4;
  const bottomOpacity = interpolate(
    frame,
    [58, 70, 162, 178],
    [0, 0.85, 0.85, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: globalOpacity,
      }}
    >
      {/* Upper drifting W-spark */}
      <svg
        width={68}
        height={32}
        viewBox="0 0 68 32"
        style={{
          position: 'absolute',
          left: topX,
          top: topY,
          opacity: topOpacity,
        }}
      >
        <polyline
          points="3,10 16,24 31,7 45,22 61,6"
          fill="none"
          stroke="#262626"
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Lower-right M-spark */}
      <svg
        width={66}
        height={30}
        viewBox="0 0 66 30"
        style={{
          position: 'absolute',
          left: bottomX,
          top: bottomY,
          opacity: bottomOpacity,
        }}
      >
        <polyline
          points="3,24 18,8 33,22 48,7 62,21"
          fill="none"
          stroke="#262626"
          strokeWidth={3.0}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
