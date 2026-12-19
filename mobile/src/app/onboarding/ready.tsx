import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaBadge, DivaButton } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useOnboarding } from '@/context/OnboardingContext';
import { useTheme } from '@/hooks/use-theme';

/**
 * Diva — Onboarding 6: Tudo Pronto
 */
export default function OnboardingReadyScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { state } = useOnboarding();

  const firstName = state.name.trim().split(/\s+/)[0] || 'Diva';
  const interestsSummary =
    state.interests.length > 0
      ? state.interests.slice(0, 3).join(', ')
      : 'Beleza, Unhas & Bem-estar';

  const modalityLabel =
    state.modality === 'home'
      ? 'Atendimento em domicílio'
      : state.modality === 'studio'
        ? 'No espaço da Diva Pro'
        : 'Em domicílio e no local';

  const summaryItems = [
    { icon: 'spa' as const, text: interestsSummary },
    { icon: 'home' as const, text: modalityLabel },
    { icon: 'location-on' as const, text: state.location || 'Pinheiros, São Paulo' },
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
            <DivaBadge label="Conta confirmada" variant="success" />
          </View>

          <View style={styles.copyBlock}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: theme.secondaryContainer },
              ]}>
              <MaterialIcons
                name="auto-awesome"
                size={24}
                color={theme.onSecondaryContainer}
              />
            </View>

            <ThemedText type="displayLgMobile" style={{ color: theme.primary }}>
              {`Tudo pronto, ${firstName}.`}
            </ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Separamos ofertas de Diva Pros verificadas perto de você com base nas suas escolhas.
            </ThemedText>
          </View>

          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: theme.surfaceContainerLow,
                borderColor: theme.outlineVariant,
              },
            ]}>
            <View style={styles.summaryHeader}>
              <ThemedText type="titleMd">Sua vitrine</ThemedText>
              <ThemedText type="monoMd" style={{ color: theme.secondary }}>
                14 ofertas
              </ThemedText>
            </View>

            <View style={styles.summaryList}>
              {summaryItems.map((item) => (
                <View key={item.text} style={styles.summaryRow}>
                  <MaterialIcons name={item.icon} size={18} color={theme.primary} />
                  <ThemedText type="bodyMd" themeColor="onSurfaceVariant" style={styles.summaryText}>
                    {item.text}
                  </ThemedText>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <DivaButton
            label="Entrar no Diva"
            fullWidth
            leftIcon={<MaterialIcons name="explore" size={18} color={theme.onPrimary} />}
            onPress={() => router.replace('/(tabs)')}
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
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCard: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.gutterLg,
    gap: Spacing.gutterMd,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryList: {
    gap: Spacing.gutterSm,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutterSm,
  },
  summaryText: {
    flex: 1,
  },
  footer: {
    paddingTop: Spacing.gutterMd,
  },
});
