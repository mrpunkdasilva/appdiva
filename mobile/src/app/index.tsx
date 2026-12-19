import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaLogo } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Diva — Splash (Carregamento Inicial)
 */
export default function SplashRoute() {
  const theme = useTheme();
  const router = useRouter();
  const pulse = useSharedValue(0.4);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 750 }), -1, true);
    const timer = setTimeout(() => {
      router.replace('/onboarding/welcome');
    }, 1500);
    return () => clearTimeout(timer);
  }, [pulse, router]);

  const barStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
  }));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.surface }]}>
      <Pressable
        style={styles.inner}
        onPress={() => router.replace('/onboarding/welcome')}
        accessibilityRole="button"
        accessibilityLabel="Continuar para boas-vindas">
        <View style={styles.spacer} />

        <View style={styles.brandBlock}>
          <DivaLogo size={184} />
          <ThemedText type="displayLgMobile" style={{ color: theme.primary }}>
            Diva
          </ThemedText>
        </View>

        <View style={styles.statusBlock}>
          <View
            style={[
              styles.progressTrack,
              { backgroundColor: theme.surfaceContainerHigh },
            ]}>
            <Animated.View
              style={[
                styles.progressFill,
                { backgroundColor: theme.primary },
                barStyle,
              ]}
            />
          </View>
          <ThemedText type="labelSm" style={{ color: theme.secondary }}>
            Preparando seu espaço
          </ThemedText>
        </View>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.pageMargin,
    paddingVertical: Spacing.gutterLg,
  },
  spacer: {
    height: 24,
  },
  brandBlock: {
    alignItems: 'center',
    gap: Spacing.gutterMd,
  },
  statusBlock: {
    alignItems: 'center',
    gap: Spacing.gutterSm,
    paddingBottom: Spacing.gutterMd,
  },
  progressTrack: {
    width: 96,
    height: 6,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    width: '55%',
    height: '100%',
    borderRadius: Radius.full,
  },
});
