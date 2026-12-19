import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaAlertVariant = 'info' | 'success' | 'warning' | 'error';

export type DivaAlertProps = {
  message: string;
  variant?: DivaAlertVariant;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * Contextual feedback alert banner following Diva tonal surfaces.
 */
export function DivaAlert({ message, variant = 'info', icon, style }: DivaAlertProps) {
  const theme = useTheme();

  const paletteMap = {
    info: {
      bg: theme.surfaceContainerLow,
      fg: theme.onSurface,
      border: theme.outlineVariant,
    },
    success: {
      bg: theme.tertiaryContainer,
      fg: theme.onTertiaryContainer,
      border: 'transparent',
    },
    warning: {
      bg: theme.secondaryContainer,
      fg: theme.onSecondaryContainer,
      border: 'transparent',
    },
    error: {
      bg: theme.errorContainer,
      fg: theme.onErrorContainer,
      border: 'transparent',
    },
  } as const;

  const palette = paletteMap[variant];

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.alert,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderWidth: palette.border === 'transparent' ? 0 : 1,
        },
        style,
      ]}>
      {icon}
      <ThemedText type="bodyMd" style={[styles.text, { color: palette.fg }]}>
        {message}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  alert: {
    borderRadius: Radius.lg,
    padding: Spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.gutterSm,
  },
  text: {
    flex: 1,
  },
});
