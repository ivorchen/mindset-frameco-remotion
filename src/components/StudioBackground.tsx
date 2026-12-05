import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, TIMELINE } from '../constants';

const DOT_COLS = 18;
const DOT_ROWS = 26;
const DOT_SPACING = 22;

export const StudioBackground: React.FC = () => {
  const frame = useCurrentFrame();

  // Sweeping arc & dot matrix appear during the Transition 1 -> 2
  const decorOpacity = interpolate(
    frame,
    [TIMELINE.bgDecorFadeInStart, TIMELINE.bgDecorFadeInEnd],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Smooth shift between System 1 (right dots) and System 2 (left dots)
  const scene2To3 = interpolate(
    frame,
    [TIMELINE.brainToSystem2Start, TIMELINE.brainToSystem2End],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Subtle living drift on the sweeping arc
  const arcOffsetX = interpolate(scene2To3, [0, 1], [0, -28]);
  const arcOffsetY = interpolate(scene2To3, [0, 1], [0, 24]);

  // Dot grid moves from right side (System 1) to left-lower side (System 2)
  const dotGridX = interpolate(scene2To3, [0, 1], [350, -30]);
  const dotGridY = interpolate(scene2To3, [0, 1], [230, 380]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 85% 75% at 50% 42%, ${COLORS.bgCenter} 0%, ${COLORS.bgMid} 58%, ${COLORS.bgEdge} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle halftone dot matrix */}
      <div
        style={{
          position: 'absolute',
          left: dotGridX,
          top: dotGridY,
          opacity: decorOpacity,
          maskImage:
            'radial-gradient(ellipse 70% 65% at 50% 50%, black 25%, transparent 95%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 65% at 50% 50%, black 25%, transparent 95%)',
        }}
      >
        <svg
          width={DOT_COLS * DOT_SPACING}
          height={DOT_ROWS * DOT_SPACING}
          viewBox={`0 0 ${DOT_COLS * DOT_SPACING} ${DOT_ROWS * DOT_SPACING}`}
        >
          {Array.from({ length: DOT_ROWS }).map((_, r) =>
            Array.from({ length: DOT_COLS }).map((__, c) => (
              <circle
                key={`${r}-${c}`}
                cx={c * DOT_SPACING + DOT_SPACING / 2}
                cy={r * DOT_SPACING + DOT_SPACING / 2}
                r={2.0}
                fill={COLORS.dotColor}
              />
            )),
          )}
        </svg>
      </div>

      {/* Large sweeping architectural gray arc */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: decorOpacity,
          transform: `translate(${arcOffsetX}px, ${arcOffsetY}px)`,
        }}
      >
        <path
          d="M -110 -40 C 170 210, 370 590, 485 950 C 540 1120, 640 1245, 780 1330"
          fill="none"
          stroke={COLORS.arcStroke}
          strokeWidth={64}
          strokeLinecap="round"
        />
      </svg>
    </AbsoluteFill>
  );
};
