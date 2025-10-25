export { colors, type ColorScheme, type ColorToken } from './colors';
export { typography, type TypographyVariant } from './typography';
export { spacing, borderRadius, hitSlop, type Spacing, type BorderRadius } from './spacing';

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  hitSlop,
} as const;

export type Theme = typeof theme;
