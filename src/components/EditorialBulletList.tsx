import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../constants';

export interface BulletItem {
  label: string;
  startFrame: number;
}

interface EditorialBulletListProps {
  items: BulletItem[];
  left: number;
  top: number;
  serifFont: string;
  exitStartFrame?: number;
  exitEndFrame?: number;
}

export const EditorialBulletList: React.FC<EditorialBulletListProps> = ({
  items,
  left,
  top,
  serifFont,
  exitStartFrame,
  exitEndFrame,
}) => {
  const frame = useCurrentFrame();

  const exitOpacity =
    exitStartFrame !== undefined && exitEndFrame !== undefined
      ? interpolate(frame, [exitStartFrame, exitEndFrame], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.quad),
        })
      : 1;

  const exitTranslateY =
    exitStartFrame !== undefined && exitEndFrame !== undefined
      ? interpolate(frame, [exitStartFrame, exitEndFrame], [0, -14], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.quad),
        })
      : 0;

  if (exitOpacity <= 0) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        opacity: exitOpacity,
        transform: `translateY(${exitTranslateY}px)`,
        fontFamily: serifFont,
      }}
    >
      {items.map((item) => {
        const progress = interpolate(
          frame,
          [item.startFrame, item.startFrame + 20],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          },
        );
        const y = interpolate(progress, [0, 1], [16, 0]);
        const blur = interpolate(progress, [0, 1], [5, 0]);

        return (
          <div
            key={item.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              opacity: progress,
              transform: `translateY(${y}px)`,
              filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: COLORS.ink,
                display: 'inline-block',
                flexShrink: 0,
                marginTop: 4,
              }}
            />
            <span
              style={{
                fontSize: 72,
                fontStyle: 'italic',
                fontWeight: 400,
                color: COLORS.ink,
                letterSpacing: '-0.015em',
                lineHeight: 1.12,
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
