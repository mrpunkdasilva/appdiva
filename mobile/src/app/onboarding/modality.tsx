import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaButton, DivaInput, OnboardingHeader } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useOnboarding, type ServiceModality } from '@/context/OnboardingContext';
import { useTheme } from '@/hooks/use-theme';

const MODALITY_OPTIONS: {
  id: ServiceModality;
  title: string;
  description: string;
  icon: 'home' | 'storefront' | 'swap-horiz';
}[] = [
  {
    id: 'home',
    title: 'Em domicílio',
    description: 'A Diva Pro vai até a sua casa com horário marcado.',
    icon: 'home',
  },
  {
    id: 'studio',
    title: 'No espaço da Diva Pro',
    description: 'Atendimento no estúdio ou consultório da profissional.',
    icon: 'storefront',
  },
  {
    id: 'both',
    title: 'Tanto faz (ambos)',
    description: 'Quero ver todas as ofertas disponíveis na minha região.',
    icon: 'swap-horiz',
  },
];

/**
 * Diva — Onboarding 3: Modalidade e Local
 */
export default function OnboardingModalityScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { state, setModality, setLocation } = useOnboarding();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <OnboardingHeader
            step={2}
            onSkip={() => router.push('/onboarding/signup')}
          />

          <View style={styles.copyBlock}>
            <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
              Onde você prefere ser atendida?
            </ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Defina sua preferência inicial e região para filtrarmos as ofertas disponíveis.
            </ThemedText>
          </View>

          <View style={styles.radioList} accessibilityRole="radiogroup">
            {MODALITY_OPTIONS.map((option) => {
              const selected = state.modality === option.id;
              return (
                <Pressable
                  key={option.id}
                  onPress={() => setModality(option.id)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  style={({ pressed }) => [
                    styles.radioCard,
                    {
                      backgroundColor: selected
                        ? theme.surfaceContainerLow
                        : theme.surfaceContainerLowest,
                      borderColor: selected ? theme.primary : theme.outlineVariant,
                      borderWidth: selected ? 2 : 1,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}>
                  <View style={styles.radioLeft}>
                    <View
                      style={[
                        styles.radioIconCircle,
                        {
                          backgroundColor: selected
                            ? theme.primary
                            : theme.secondaryContainer,
                        },
                      ]}>
                      <MaterialIcons
                        name={option.icon}
                        size={18}
                        color={selected ? theme.onPrimary : theme.onSecondaryContainer}
                      />
                    </View>
                    <View style={styles.radioCopy}>
                      <ThemedText type="titleMd">{option.title}</ThemedText>
                      <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
                        {option.description}
                      </ThemedText>
                    </View>
                  </View>

                  <MaterialIcons
                    name={selected ? 'check-circle' : 'radio-button-unchecked'}
                    size={22}
                    color={selected ? theme.primary : theme.outline}
                  />
                </Pressable>
              );
            })}
          </View>

          <DivaInput
            label="Seu bairro ou cidade"
            value={state.location}
            onChangeText={setLocation}
            placeholder="Ex.: Pinheiros, São Paulo"
            hint="Usamos apenas para mostrar ofertas próximas."
            leftIcon={<MaterialIcons name="location-on" size={20} color={theme.secondary} />}
          />
        </View>

        <View style={styles.footer}>
          <DivaButton
            label="Continuar"
            fullWidth
            leftIcon={<MaterialIcons name="arrow-forward" size={18} color={theme.onPrimary} />}
            onPress={() => router.push('/onboarding/signup')}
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
  radioList: {
    gap: Spacing.gutterSm,
  },
  radioCard: {
    borderRadius: Radius.lg,
    padding: Spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.gutterMd,
  },
  radioLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.gutterMd,
  },
  radioIconCircle: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCopy: {
    flex: 1,
    gap: Spacing.gutterXs,
  },
  footer: {
    paddingTop: Spacing.gutterMd,
  },
});
