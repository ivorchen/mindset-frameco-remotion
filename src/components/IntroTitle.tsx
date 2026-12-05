import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COLORS, TIMELINE } from '../constants';

interface WordRevealProps {
  text: string;
  startFrame: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  marginLeft?: number;
}

const WordReveal: React.FC<WordRevealProps> = ({
  text,
  startFrame,
  fontSize = 24,
  color = COLORS.ink,
  fontWeight = 600,
  marginLeft = 7,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const translateY = interpolate(progress, [0, 1], [8, 0]);

  return (
    <span
      style={{
        display: 'inline-block',
        opacity: progress,
        transform: `translateY(${translateY}px)`,
        fontSize,
        color,
        fontWeight,
        marginLeft,
        letterSpacing: '-0.02em',
        lineHeight: 1,
      }}
    >
      {text}
    </span>
  );
};

export const IntroTitle: React.FC<{ sansFont: string }> = ({ sansFont }) => {
  const frame = useCurrentFrame();

  // Overall exit fade as the coral brain rises over the title
  const exitOpacity = interpolate(
    frame,
    [TIMELINE.introFadeStart, TIMELINE.introFadeEnd],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  if (exitOpacity <= 0) {
    return null;
  }

  // "our brains" fades from muted gray (0.35) to crisp black (1.0) in the first 0.8s
  const titleOpacity = interpolate(
    frame,
    [TIMELINE.introTextDarkenStart, TIMELINE.introTextDarkenEnd],
    [0.34, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    },
  );

  // Subtle scale-down as it fades behind the coral brain
  const exitScale = interpolate(
    frame,
    [TIMELINE.introFadeStart, TIMELINE.introFadeEnd],
    [1, 0.96],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Gentle micro-hover on the small grayscale brain
  const smallBrainBob = Math.sin(frame * 0.08) * 1.5;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: exitOpacity,
        transform: `scale(${exitScale})`,
        fontFamily: sansFont,
      }}
    >
      {/* Thin metallic vertical pedestal + inverted triangle cap directly below the grayscale brain */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 706,
          bottom: 0,
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: interpolate(
            frame,
            [TIMELINE.introTextDarkenStart, TIMELINE.introTextDarkenEnd],
            [0.5, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          ),
        }}
      >
        <svg width={44} height={24} viewBox="0 0 44 24" style={{ display: 'block' }}>
          <defs>
            <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E9E9E" />
              <stop offset="50%" stopColor="#C8C8C8" />
              <stop offset="100%" stopColor="#8E8E8E" />
            </linearGradient>
          </defs>
          <polygon points="3,0 41,0 22,23" fill="url(#capGrad)" />
        </svg>
        <div
          style={{
            width: 5,
            flex: 1,
            marginTop: -2,
            background:
              'linear-gradient(90deg, #8F8F8F 0%, #C6C6C6 45%, #8A8A8A 100%)',
            boxShadow: '1px 0 3px rgba(0,0,0,0.08)',
          }}
        />
      </div>

      {/* Main lockup: "our" + "br [grayscale brain] ins" */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 565,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 556,
          }}
        >
          {/* "our" perched cleanly above the "r" */}
          <div
            style={{
              position: 'absolute',
              left: 72,
              top: 2,
              fontSize: 32,
              fontWeight: 700,
              color: COLORS.ink,
              letterSpacing: '-0.03em',
              opacity: titleOpacity,
              lineHeight: 1,
            }}
          >
            our
          </div>

          {/* "br" */}
          <span
            style={{
              fontSize: 146,
              fontWeight: 700,
              color: COLORS.ink,
              letterSpacing: '-0.045em',
              lineHeight: 0.95,
              opacity: titleOpacity,
            }}
          >
            br
          </span>

          {/* Small grayscale 3D brain standing in for the letter "a" */}
          <div
            style={{
              width: 158,
              height: 138,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -2,
              marginRight: -2,
              marginTop: 14,
              transform: `translateY(${smallBrainBob}px)`,
            }}
          >
            <Img
              src={staticFile('brain.png')}
              style={{
                width: 156,
                height: 'auto',
                filter:
                  'grayscale(1) brightness(0.76) contrast(1.22) drop-shadow(0 8px 12px rgba(0,0,0,0.14))',
              }}
            />
          </div>

          {/* "ins" */}
          <span
            style={{
              fontSize: 146,
              fontWeight: 700,
              color: COLORS.ink,
              letterSpacing: '-0.045em',
              lineHeight: 0.95,
              opacity: titleOpacity,
            }}
          >
            ins
          </span>
        </div>

        {/* Subtitle: "operates in two distinct modes" */}
        <div
          style={{
            width: 590,
            paddingLeft: 18,
            marginTop: 4,
            display: 'flex',
            alignItems: 'baseline',
          }}
        >
          <WordReveal
            text="operates"
            startFrame={TIMELINE.wordOperates}
            fontSize={27}
            marginLeft={0}
          />
          <WordReveal text="in" startFrame={TIMELINE.wordIn} fontSize={27} />
          <WordReveal text="two" startFrame={TIMELINE.wordTwo} fontSize={27} />
          <WordReveal text="distinct" startFrame={TIMELINE.wordDistinct} fontSize={27} />
          <WordReveal
            text="modes"
            startFrame={TIMELINE.wordModes}
            fontSize={48}
            fontWeight={700}
            color={COLORS.coralAccent}
            marginLeft={9}
          />
        </div>
      </div>
    </div>
  );
};
