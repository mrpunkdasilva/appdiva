import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type OnboardingHeaderProps = {
  step: 1 | 2 | 3;
  onSkip?: () => void;
};

/**
 * Shared top bar and 3-step progress indicator for onboarding screens.
 */
export function OnboardingHeader({ step, onSkip }: OnboardingHeaderProps) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={({ pressed }) => [
            styles.backButton,
            {
              backgroundColor: theme.surfaceContainerLow,
              opacity: pressed ? 0.8 : 1,
            },
          ]}>
          <MaterialIcons name="arrow-back" size={22} color={theme.onSurface} />
        </Pressable>

        <ThemedText type="monoMd" style={{ color: theme.secondary }}>
          {`${step} de 3`}
        </ThemedText>

        {onSkip ? (
          <Pressable
            onPress={onSkip}
            accessibilityRole="button"
            style={({ pressed }) => [styles.skipButton, { opacity: pressed ? 0.7 : 1 }]}>
            <ThemedText type="labelLg" style={{ color: theme.secondary }}>
              Pular
            </ThemedText>
          </Pressable>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>

      <View style={styles.progressRow}>
        {[1, 2, 3].map((index) => (
          <View
            key={index}
            style={[
              styles.progressSegment,
              {
                backgroundColor:
                  index <= step ? theme.primary : theme.surfaceContainerHighest,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.gutterMd,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButton: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: Spacing.gutterSm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 44,
    height: 44,
  },
  progressRow: {
    flexDirection: 'row',
    gap: Spacing.gutterXs,
  },
  progressSegment: {
    flex: 1,
    height: 6,
    borderRadius: Radius.full,
  },
});
