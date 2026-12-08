/* HDS Design Tokens — TypeScript constants
 * 출처: Figma 🖤 HDS (ACoyfy1EcWnzwBDPZ39vIz), 2026-12-08 동기화 — CSS 토큰과 같은 값
 */

export const spacing = {
  1:  '2px',
  2:  '4px',
  3:  '6px',
  4:  '8px',
  6:  '12px',
  8:  '16px',
  10: '20px',
  12: '24px',
  16: '32px',
  20: '40px',
  24: '48px',
  32: '64px',
  40: '80px',
  48: '96px',
  50: '100px',
} as const;

export const radius = {
  none:  '0px',
  xs:    '4px',
  sm:    '8px',
  md:    '12px',
  lg:    '16px',
  xl:    '20px',
  '2xl': '32px',
  '3xl': '40px',
  full:  '900px',
} as const;

export const border = {
  1: '1px',
  2: '2px',
  3: '3px',
  4: '4px',
} as const;

/** 라이트 모드 값. 다크 모드는 CSS 변수(--shadow-*)를 쓰세요 */
export const shadow = {
  xs:  '0px 1px 4px 0px rgba(0, 0, 0, 0.05)',
  sm:  '0px 1px 4px 0px rgba(0, 0, 0, 0.05), 0px 1px 4px 0px rgba(0, 0, 0, 0.1)',
  md:  '0px 1px 4px -1px rgba(0, 0, 0, 0.05), 0px 4px 4px -1px rgba(0, 0, 0, 0.1)',
  lg:  '0px 4px 4px -4px rgba(0, 0, 0, 0.05), 0px 16px 32px -4px rgba(0, 0, 0, 0.1)',
  xl:  '0px 4px 4px -4px rgba(0, 0, 0, 0.05), 0px 16px 16px -8px rgba(0, 0, 0, 0.1)',
  '2xl': '0px 16px 32px -8px rgba(0, 0, 0, 0.4)',
  feedback: '0px 4px 8px 0px rgba(0, 0, 0, 0.2)',
} as const;

export const fontSize = {
  xs:    '12px',
  sm:    '14px',
  base:  '16px',
  lg:    '18px',
  xl:    '20px',
  '2xl': '24px',
  '3xl': '28px',
  '4xl': '32px',
  '5xl': '40px',
  '6xl': '48px',
  '7xl': '64px',
  12: '12px',
  14: '14px',
  16: '16px',
  18: '18px',
  20: '20px',
  24: '24px',
  28: '28px',
  32: '32px',
  40: '40px',
  48: '48px',
  64: '64px',
} as const;

export const fontWeight = {
  normal:   400,
  regular:  400, // 이전 이름
  medium:   500,
  semibold: 600,
  bold:     700,
  black:    900,
} as const;

export const letterSpacing = {
  tighter: '-0.7px', // heading-*
  tight:   '-0.5px', // body-*
  normal:  '0px',
  12: '-0.0417em',
  14: '-0.0357em',
  16: '-0.0313em',
  18: '-0.0278em',
  20: '-0.035em',
  24: '-0.0292em',
  28: '-0.025em',
  32: '-0.0219em',
  40: '-0.0175em',
  48: '-0.0146em',
  64: '-0.0109em',
} as const;

export const breakpoint = {
  xsmall:  375,
  small:   768,
  medium:  1024,
  large:   1440,
  xlarge:  2500,
} as const;

export const fontFamily = {
  default: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif",
  number:  "'SUIT', 'Pretendard', sans-serif",
} as const;

/** Liquid — 브레이크포인트별 레이아웃 값(px) */
export const liquid = {
  xlarge: { containerGutter: 16, containerPadding: 32, compPadding: 20, logoSpace: 20, iconSpace: 16, sidebarView: true,  sidebarState: 'open',  searchInput: true },
  large:  { containerGutter: 16, containerPadding: 32, compPadding: 20, logoSpace: 20, iconSpace: 16, sidebarView: true,  sidebarState: 'close', searchInput: true },
  medium: { containerGutter: 12, containerPadding: 24, compPadding: 20, logoSpace: 20, iconSpace: 16, sidebarView: false, sidebarState: 'open',  searchInput: false },
  small:  { containerGutter: 12, containerPadding: 24, compPadding: 20, logoSpace: 12, iconSpace: 8,  sidebarView: false, sidebarState: 'open',  searchInput: false },
  xsmall: { containerGutter: 12, containerPadding: 12, compPadding: 20, logoSpace: 12, iconSpace: 8,  sidebarView: false, sidebarState: 'open',  searchInput: false },
} as const;

export const iconSize = { 12: '12px', 16: '16px', 20: '20px', 24: '24px', 32: '32px', 48: '48px' } as const;
export const buttonHeight = { 24: '24px', 28: '28px', 32: '32px', 40: '40px', 48: '48px', 56: '56px', 60: '60px', 72: '72px', 80: '80px' } as const;
