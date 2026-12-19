import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaButton, DivaInput, OnboardingHeader } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useOnboarding } from '@/context/OnboardingContext';
import { useTheme } from '@/hooks/use-theme';

/**
 * Diva — Onboarding 4: Criar Conta
 */
export default function OnboardingSignupScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { state, setName, setWhatsapp } = useOnboarding();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <OnboardingHeader step={3} />

          <View style={styles.copyBlock}>
            <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
              Quase lá, Diva.
            </ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Crie sua conta rápida para salvar ofertas e agendar com segurança.
            </ThemedText>
          </View>

          <View style={styles.socialGroup}>
            <DivaButton
              label="Continuar com Google"
              variant="secondary"
              fullWidth
              leftIcon={<MaterialIcons name="account-circle" size={18} color={theme.primary} />}
              onPress={() => router.push('/onboarding/ready')}
            />
            <DivaButton
              label="Continuar com Apple"
              variant="secondary"
              fullWidth
              leftIcon={<MaterialIcons name="phone-iphone" size={18} color={theme.primary} />}
              onPress={() => router.push('/onboarding/ready')}
            />
          </View>

          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: theme.outlineVariant }]} />
            <ThemedText type="labelSm" style={{ color: theme.secondary }}>
              ou com seu WhatsApp
            </ThemedText>
            <View style={[styles.dividerLine, { backgroundColor: theme.outlineVariant }]} />
          </View>

          <View style={styles.form}>
            <DivaInput
              label="Como podemos te chamar?"
              value={state.name}
              onChangeText={setName}
              placeholder="Ex.: Mariana Silva"
              autoCapitalize="words"
            />
            <DivaInput
              label="WhatsApp"
              value={state.whatsapp}
              onChangeText={setWhatsapp}
              placeholder="(11) 99999-9999"
              keyboardType="phone-pad"
              hint="Enviaremos um código rápido de confirmação sem spam."
              leftIcon={<MaterialIcons name="chat" size={18} color={theme.secondary} />}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <DivaButton
            label="Ver ofertas perto de mim"
            fullWidth
            leftIcon={<MaterialIcons name="auto-awesome" size={18} color={theme.onPrimary} />}
            onPress={() => router.push('/onboarding/verify')}
          />
          <ThemedText type="bodyMd" themeColor="onSurfaceVariant" style={styles.legalText}>
            Ao continuar, você concorda com os Termos de Uso e Política de Privacidade do Diva.
          </ThemedText>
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
  socialGroup: {
    gap: Spacing.gutterSm,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutterMd,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  form: {
    gap: Spacing.gutterMd,
  },
  footer: {
    gap: Spacing.gutterSm,
    paddingTop: Spacing.gutterMd,
  },
  legalText: {
    textAlign: 'center',
  },
});
