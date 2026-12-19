import { Pressable, StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaButtonVariant = 'primary' | 'secondary' | 'outline';

export type DivaButtonProps = Omit<PressableProps, 'style'> & {
  label: string;
  variant?: DivaButtonVariant;
  leftIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Pill-shaped action button following the Diva Design System.
 */
export function DivaButton({
  label,
  variant = 'primary',
  leftIcon,
  fullWidth = false,
  disabled,
  style,
  ...rest
}: DivaButtonProps) {
  const theme = useTheme();

  const isPrimary = variant === 'primary';
  const backgroundColor = isPrimary ? theme.primary : theme.surfaceContainerLowest;
  const textColor = isPrimary ? theme.onPrimary : theme.primary;

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        fullWidth && styles.fullWidth,
        {
          backgroundColor: pressed && isPrimary ? theme.primaryContainer : backgroundColor,
          borderColor: isPrimary ? 'transparent' : theme.outlineVariant,
          borderWidth: isPrimary ? 0 : 1,
          opacity: disabled ? 0.5 : pressed ? 0.92 : 1,
        },
        style,
      ]}
      {...rest}>
      {leftIcon}
      <ThemedText type="labelLg" style={{ color: textColor }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.gutterSm,
    paddingHorizontal: Spacing.gutterLg,
    paddingVertical: 13,
    borderRadius: Radius.full,
    minHeight: 48,
  },
  fullWidth: {
    width: '100%',
  },
});
