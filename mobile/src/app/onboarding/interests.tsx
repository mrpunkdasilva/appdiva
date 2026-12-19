import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaButton, DivaChip, OnboardingHeader } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useOnboarding } from '@/context/OnboardingContext';
import { useTheme } from '@/hooks/use-theme';

const INTEREST_OPTIONS = [
  { label: 'Cílios & Sobrancelhas', icon: 'visibility' as const },
  { label: 'Unhas & Manicure', icon: 'spa' as const },
  { label: 'Cabelo & Penteados', icon: 'content-cut' as const },
  { label: 'Bem-estar & Massagem', icon: 'self-improvement' as const },
  { label: 'Estética & Pele', icon: 'face-retouching-natural' as const },
  { label: 'Saúde da Mulher', icon: 'favorite' as const },
  { label: 'Fitness & Personal', icon: 'fitness-center' as const },
  { label: 'Maquiagem & Eventos', icon: 'palette' as const },
];

/**
 * Diva — Onboarding 2: Interesses
 */
export default function OnboardingInterestsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { state, toggleInterest } = useOnboarding();

  const count = state.interests.length;
  const summaryText =
    count === 0
      ? 'Selecione pelo menos 1 interesse ou toque em Pular.'
      : count === 1
        ? '1 interesse selecionado — você pode ajustar quando quiser.'
        : `${count} interesses selecionados — você pode ajustar quando quiser.`;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <OnboardingHeader
            step={1}
            onSkip={() => router.push('/onboarding/modality')}
          />

          <View style={styles.copyBlock}>
            <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
              O que você mais procura por aqui?
            </ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Escolha seus interesses para montarmos uma vitrine com as melhores ofertas perto de você.
            </ThemedText>
          </View>

          <View style={styles.chipsSection}>
            <View style={styles.chipsGrid}>
              {INTEREST_OPTIONS.map((item) => {
                const selected = state.interests.includes(item.label);
                return (
                  <DivaChip
                    key={item.label}
                    label={item.label}
                    selected={selected}
                    onPress={() => toggleInterest(item.label)}
                    icon={
                      <MaterialIcons
                        name={item.icon}
                        size={16}
                        color={selected ? theme.onSecondaryContainer : theme.primary}
                      />
                    }
                  />
                );
              })}
            </View>

            <ThemedText type="bodyMd" themeColor="onSurfaceVariant" style={styles.summary}>
              {summaryText}
            </ThemedText>
          </View>
        </View>

        <View style={styles.footer}>
          <DivaButton
            label="Continuar"
            fullWidth
            leftIcon={<MaterialIcons name="arrow-forward" size={18} color={theme.onPrimary} />}
            onPress={() => router.push('/onboarding/modality')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.pageMargin,
    paddingVertical: Spacing.gutterMd,
    gap: Spacing.gutterLg,
  },
  topSection: {
    gap: Spacing.gutterLg,
  },
  copyBlock: {
    gap: Spacing.gutterSm,
  },
  chipsSection: {
    gap: Spacing.gutterMd,
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.gutterSm,
  },
  summary: {
    fontVariant: ['tabular-nums'],
  },
  footer: {
    paddingTop: Spacing.gutterMd,
  },
});
