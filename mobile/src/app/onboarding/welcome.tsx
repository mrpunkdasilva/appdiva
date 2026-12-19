import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaBadge, DivaButton, DivaLogo } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Diva — Onboarding 1: Boas-vindas
 */
export default function OnboardingWelcomeScreen() {
  const theme = useTheme();
  const router = useRouter();

  const highlights = [
    {
      icon: 'local-offer' as const,
      text: 'Ofertas com preço e horário na hora',
    },
    {
      icon: 'home-work' as const,
      text: 'Em domicílio ou no espaço da Diva Pro',
    },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <View style={styles.headerRow}>
            <ThemedText type="labelSm" style={[styles.brandLabel, { color: theme.secondary }]}>
              DIVA
            </ThemedText>
            <DivaBadge label="Ecossistema feminino" variant="status" />
          </View>

          <DivaLogo size={172} />

          <View style={styles.copyBlock}>
            <ThemedText type="displayLgMobile" style={{ color: theme.primary }}>
              Todo o universo feminino em um só lugar.
            </ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Ofertas de beleza, bem-estar e saúde feitas por divas para divas.
            </ThemedText>
          </View>

          <View style={styles.highlightsList}>
            {highlights.map((item) => (
              <View
                key={item.text}
                style={[
                  styles.highlightCard,
                  {
                    backgroundColor: theme.surfaceContainerLow,
                    borderColor: theme.outlineVariant,
                  },
                ]}>
                <View
                  style={[
                    styles.highlightIcon,
                    { backgroundColor: theme.secondaryContainer },
                  ]}>
                  <MaterialIcons
                    name={item.icon}
                    size={18}
                    color={theme.onSecondaryContainer}
                  />
                </View>
                <ThemedText type="bodyMd" style={styles.highlightText}>
                  {item.text}
                </ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <DivaButton
            label="Começar"
            fullWidth
            leftIcon={<MaterialIcons name="arrow-forward" size={18} color={theme.onPrimary} />}
            onPress={() => router.push('/onboarding/interests')}
          />
          <DivaButton
            label="Já tenho conta"
            variant="secondary"
            fullWidth
            onPress={() => router.push('/auth/login')}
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
    gap: Spacing.gutterMd,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLabel: {
    letterSpacing: 2,
  },
  copyBlock: {
    gap: Spacing.gutterSm,
  },
  highlightsList: {
    gap: Spacing.gutterSm,
    paddingTop: Spacing.gutterXs,
  },
  highlightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutterMd,
    borderRadius: Radius.lg,
    borderWidth: 1,
    paddingHorizontal: Spacing.gutterMd,
    paddingVertical: 12,
  },
  highlightIcon: {
    width: 36,
    height: 36,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightText: {
    flex: 1,
  },
  footer: {
    gap: Spacing.gutterSm,
    paddingTop: Spacing.gutterMd,
  },
});
