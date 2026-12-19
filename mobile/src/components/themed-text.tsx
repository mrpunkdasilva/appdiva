import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaTextVariant =
  | 'displayLg'
  | 'displayLgMobile'
  | 'headlineLg'
  | 'headlineLgMobile'
  | 'headlineMd'
  | 'titleLg'
  | 'titleMd'
  | 'bodyLg'
  | 'bodyMd'
  | 'labelLg'
  | 'labelSm'
  | 'monoMd'
  // Legacy template variants
  | 'default'
  | 'title'
  | 'small'
  | 'smallBold'
  | 'subtitle'
  | 'link'
  | 'linkPrimary'
  | 'code';

export type ThemedTextProps = TextProps & {
  type?: DivaTextVariant;
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'bodyMd', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const defaultColor = type === 'linkPrimary' ? theme.primary : theme[themeColor ?? 'onSurface'];

  return <Text style={[{ color: defaultColor }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  displayLg: Typography.displayLg,
  displayLgMobile: Typography.displayLgMobile,
  headlineLg: Typography.headlineLg,
  headlineLgMobile: Typography.headlineLgMobile,
  headlineMd: Typography.headlineMd,
  titleLg: Typography.titleLg,
  titleMd: Typography.titleMd,
  bodyLg: Typography.bodyLg,
  bodyMd: Typography.bodyMd,
  labelLg: Typography.labelLg,
  labelSm: Typography.labelSm,
  monoMd: {
    ...Typography.monoMd,
    fontVariant: ['tabular-nums'],
  },

  // Legacy template variants mapped to Diva typography
  small: Typography.labelSm,
  smallBold: {
    ...Typography.labelLg,
  },
  default: Typography.bodyMd,
  title: Typography.displayLgMobile,
  subtitle: Typography.headlineMd,
  link: {
    ...Typography.labelLg,
    textDecorationLine: 'underline',
  },
  linkPrimary: {
    ...Typography.labelLg,
  },
  code: {
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: '700' }) ?? '500',
    fontSize: 12,
  },
});
