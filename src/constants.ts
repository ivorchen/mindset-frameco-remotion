export const VIDEO_CONFIG = {
  width: 720,
  height: 1280,
  fps: 60,
  durationInFrames: 592,
} as const;

export const COLORS = {
  bgCenter: '#F6F6F6',
  bgMid: '#EFEFEF',
  bgEdge: '#E5E5E5',
  ink: '#0C0C0C',
  inkMuted: '#4A4A4A',
  coralAccent: '#E86C70',
  pedestalTop: '#A4A4A4',
  pedestalLight: '#CFCFCF',
  arcStroke: 'rgba(198, 198, 198, 0.58)',
  dotColor: 'rgba(158, 158, 158, 0.5)',
} as const;

export const TIMELINE = {
  // Scene 1: Intro ("our brains / operates in two distinct modes")
  introTextDarkenStart: 0,
  introTextDarkenEnd: 44,
  wordOperates: 56,
  wordIn: 74,
  wordTwo: 82,
  wordDistinct: 100,
  wordModes: 116,

  // Transition 1 -> 2: Coral brain rises & scales into System 1
  coralRiseStart: 134,
  coralRiseEnd: 172,
  introFadeStart: 146,
  introFadeEnd: 168,
  bgDecorFadeInStart: 152,
  bgDecorFadeInEnd: 180,
  brainToSystem1Start: 176,
  brainToSystem1End: 210,

  // Scene 2: System 1 bullets
  s1Fast: 212,
  s1Automatic: 240,
  s1Unconscious: 292,
  s1ExitStart: 332,
  s1ExitEnd: 346,

  // Transition 2 -> 3: Brain glides diagonally from bottom-right to top-left
  brainToSystem2Start: 336,
  brainToSystem2End: 368,

  // Scene 3: System 2 bullets
  s2Slow: 380,
  s2Conscious: 422,
  s2Effortfull: 482,
} as const;
