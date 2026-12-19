import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaChipProps = {
  label: string;
  selected?: boolean;
  icon?: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

/**
 * Interactive filter or modality chip from the Diva Design System.
 */
export function DivaChip({ label, selected = false, icon, onPress, style }: DivaChipProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected
            ? theme.secondaryContainer
            : theme.surfaceContainerLowest,
          borderColor: selected ? 'transparent' : theme.outlineVariant,
          borderWidth: selected ? 0 : 1,
          opacity: pressed ? 0.85 : 1,
        },
        style,
      ]}>
      {icon}
      <ThemedText
        type="labelSm"
        style={{
          color: selected ? theme.onSecondaryContainer : theme.onSurface,
        }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutterXs,
    paddingHorizontal: Spacing.gutterMd,
    paddingVertical: Spacing.gutterSm,
    borderRadius: Radius.full,
  },
});
