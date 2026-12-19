/**
 * Diva — Editorial Self-Care Design System tokens.
 * Defines colors, typography, spacing, border radii, and motion curves
 * for both light and dark themes.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const DivaPalette = {
  accent: '#C86D58',
} as const;

export const Colors = {
  light: {
    // Core Diva Design System tokens
    primary: '#1F0010',
    onPrimary: '#FFFFFF',
    primaryContainer: '#3D1128',
    onPrimaryContainer: '#F8B3CF',
    secondary: '#725762',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#FED9E6',
    onSecondaryContainer: '#4F2037',
    tertiary: '#2A4F28',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#C2EEB9',
    onTertiaryContainer: '#133814',
    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#93000A',
    background: '#FFF8F8',
    onBackground: '#1F1A1C',
    surface: '#FFF8F8',
    surfaceDim: '#E2D7D9',
    surfaceBright: '#FFF8F8',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#FCF1F3',
    surfaceContainer: '#F7EBED',
    surfaceContainerHigh: '#F1E5E8',
    surfaceContainerHighest: '#EBE0E2',
    onSurface: '#1F1A1C',
    surfaceVariant: '#F1DEE3',
    onSurfaceVariant: '#504348',
    outline: '#827378',
    outlineVariant: '#D4C2C7',
    inverseSurface: '#352F31',
    inverseOnSurface: '#F9EEF0',
    inversePrimary: '#F8B3CF',
    accent: DivaPalette.accent,

    // Legacy template aliases for compatibility
    text: '#1F1A1C',
    textSecondary: '#504348',
    backgroundElement: '#F7EBED',
    backgroundSelected: '#FED9E6',
  },
  dark: {
    // Core Diva Design System tokens
    primary: '#F8B3CF',
    onPrimary: '#4F2037',
    primaryContainer: '#3D1128',
    onPrimaryContainer: '#FFD8E6',
    secondary: '#E0BDCA',
    onSecondary: '#412A33',
    secondaryContainer: '#5C424C',
    onSecondaryContainer: '#FED9E6',
    tertiary: '#A7D29F',
    onTertiary: '#133814',
    tertiaryContainer: '#2A4F28',
    onTertiaryContainer: '#C2EEB9',
    error: '#FFB4AB',
    onError: '#690005',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',
    background: '#171214',
    onBackground: '#EBE0E2',
    surface: '#171214',
    surfaceDim: '#171214',
    surfaceBright: '#3E3839',
    surfaceContainerLowest: '#120D0F',
    surfaceContainerLow: '#1F1A1C',
    surfaceContainer: '#241E20',
    surfaceContainerHigh: '#2E282A',
    surfaceContainerHighest: '#393335',
    onSurface: '#EBE0E2',
    surfaceVariant: '#504348',
    onSurfaceVariant: '#D4C2C7',
    outline: '#9D8C92',
    outlineVariant: '#504348',
    inverseSurface: '#EBE0E2',
    inverseOnSurface: '#352F31',
    inversePrimary: '#854D66',
    accent: DivaPalette.accent,

    // Legacy template aliases for compatibility
    text: '#EBE0E2',
    textSecondary: '#D4C2C7',
    backgroundElement: '#241E20',
    backgroundSelected: '#5C424C',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const FontFamilies = {
  display: 'CormorantGaramond_600SemiBold',
  displayMedium: 'CormorantGaramond_500Medium',
  displayBold: 'CormorantGaramond_700Bold',
  body: 'Lato_400Regular',
  bodyBold: 'Lato_700Bold',
  mono: 'SplineSansMono_500Medium',
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: FontFamilies.body,
    serif: FontFamilies.display,
    rounded: FontFamilies.body,
    mono: FontFamilies.mono,
  },
  default: {
    sans: FontFamilies.body,
    serif: FontFamilies.display,
    rounded: FontFamilies.body,
    mono: FontFamilies.mono,
  },
  web: {
    sans: '"Lato", sans-serif',
    serif: '"Cormorant Garamond", serif',
    rounded: '"Lato", sans-serif',
    mono: '"Spline Sans Mono", monospace',
  },
});

export const Typography = {
  displayLg: {
    fontFamily: FontFamilies.display,
    fontSize: 56,
    lineHeight: 64,
    letterSpacing: -0.5,
  },
  displayLgMobile: {
    fontFamily: FontFamilies.display,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.25,
  },
  headlineLg: {
    fontFamily: FontFamilies.display,
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -0.25,
  },
  headlineLgMobile: {
    fontFamily: FontFamilies.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0,
  },
  headlineMd: {
    fontFamily: FontFamilies.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0,
  },
  titleLg: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 0,
  },
  titleMd: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  bodyLg: {
    fontFamily: FontFamilies.body,
    fontSize: 18,
    lineHeight: 28,
    letterSpacing: 0,
  },
  bodyMd: {
    fontFamily: FontFamilies.body,
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: 0.15,
  },
  labelLg: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.25,
  },
  labelSm: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.4,
  },
  monoMd: {
    fontFamily: FontFamilies.mono,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
  },
} as const;

export const Spacing = {
  // Diva Design System spacing tokens
  gutterXs: 4,
  gutterSm: 8,
  gutterMd: 16,
  gutterLg: 24,
  gutterXl: 32,
  section: 64,
  pageMargin: 24,

  // Legacy template aliases
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 6,
  default: 12,
  md: 16,
  lg: 20,
  xl: 28,
  full: 9999,
} as const;

export const Motion = {
  stateChangeDuration: 120,
  surfaceEnterDuration: 260,
  surfaceExitDuration: 160,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
