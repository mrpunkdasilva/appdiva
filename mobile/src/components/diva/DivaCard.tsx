import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaCardVariant = 'elevated' | 'action';

export type DivaCardProps = {
  children: React.ReactNode;
  variant?: DivaCardVariant;
  style?: StyleProp<ViewStyle>;
};

/**
 * Tonal surface container with subtle outline border following Diva elevation rules.
 */
export function DivaCard({ children, variant = 'elevated', style }: DivaCardProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor:
            variant === 'action' ? theme.surfaceContainerLow : theme.surfaceContainerLowest,
          borderColor: theme.outlineVariant,
        },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.gutterLg,
    gap: Spacing.gutterMd,
  },
});
