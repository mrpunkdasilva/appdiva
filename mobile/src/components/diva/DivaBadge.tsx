import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaBadgeVariant = 'status' | 'success' | 'warning' | 'error' | 'numeric';

export type DivaBadgeProps = {
  label: string;
  variant?: DivaBadgeVariant;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * Compact pill badge for service modality, verification status, or numeric counters.
 */
export function DivaBadge({ label, variant = 'status', icon, style }: DivaBadgeProps) {
  const theme = useTheme();

  const paletteMap = {
    status: {
      bg: theme.secondaryContainer,
      fg: theme.onSecondaryContainer,
    },
    success: {
      bg: theme.tertiaryContainer,
      fg: theme.onTertiaryContainer,
    },
    warning: {
      bg: theme.surfaceContainerHigh,
      fg: theme.primary,
    },
    error: {
      bg: theme.errorContainer,
      fg: theme.onErrorContainer,
    },
    numeric: {
      bg: theme.primary,
      fg: theme.onPrimary,
    },
  } as const;

  const palette = paletteMap[variant];

  return (
    <View
      accessibilityRole="text"
      style={[
        styles.badge,
        variant === 'numeric' && styles.numeric,
        { backgroundColor: palette.bg },
        style,
      ]}>
      {icon}
      <ThemedText
        type="labelSm"
        style={[
          { color: palette.fg },
          variant === 'numeric' && styles.tabular,
        ]}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Spacing.gutterXs,
    paddingHorizontal: Spacing.gutterSm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  numeric: {
    minWidth: 24,
    height: 24,
    paddingHorizontal: 6,
    justifyContent: 'center',
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
});
