import { Image } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaLogoProps = {
  size?: number;
  framed?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Displays the Diva silhouette logo (Option 62) with optional editorial framing.
 */
export function DivaLogo({ size = 140, framed = true, style }: DivaLogoProps) {
  const theme = useTheme();

  if (!framed) {
    return (
      <Image
        source={require('@/assets/images/diva-logo.jpg')}
        style={{ width: size, height: size, borderRadius: Radius.lg }}
        contentFit="contain"
        accessibilityLabel="Logotipo Diva"
      />
    );
  }

  return (
    <View
      style={[
        styles.frame,
        {
          backgroundColor: theme.surfaceContainerLow,
          borderColor: theme.outlineVariant,
        },
        style,
      ]}>
      <Image
        source={require('@/assets/images/diva-logo.jpg')}
        style={{ width: size, height: size, borderRadius: Radius.md }}
        contentFit="contain"
        accessibilityLabel="Logotipo Diva"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderWidth: 1,
    borderRadius: Radius.xl,
    padding: Spacing.gutterMd,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
