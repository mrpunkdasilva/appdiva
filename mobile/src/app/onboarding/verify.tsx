import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaButton, DivaInput } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { FontFamilies, Radius, Spacing } from '@/constants/theme';
import { useOnboarding } from '@/context/OnboardingContext';
import { useTheme } from '@/hooks/use-theme';

/**
 * Diva — Onboarding 5: Verificar WhatsApp
 */
export default function OnboardingVerifyScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { state } = useOnboarding();
  const [code, setCode] = useState('482910');
  const [secondsLeft, setSecondsLeft] = useState(42);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const formattedSeconds = String(secondsLeft).padStart(2, '0');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <View style={styles.headerRow}>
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

            <ThemedText type="labelSm" style={{ color: theme.secondary }}>
              Confirmação
            </ThemedText>

            <View style={styles.placeholder} />
          </View>

          <View style={styles.copyBlock}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: theme.secondaryContainer },
              ]}>
              <MaterialIcons
                name="mark-chat-read"
                size={24}
                color={theme.onSecondaryContainer}
              />
            </View>

            <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
              Confirme seu código
            </ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Enviamos um código de 6 dígitos para o seu WhatsApp{' '}
              <ThemedText type="titleMd" style={styles.tabular}>
                {state.whatsapp || '(11) 99999-9999'}
              </ThemedText>
              .
            </ThemedText>
          </View>

          <View style={styles.form}>
            <DivaInput
              label="Código de verificação"
              value={code}
              onChangeText={setCode}
              maxLength={6}
              keyboardType="number-pad"
              placeholder="000000"
              hint="Você pode colar o código recebido diretamente aqui."
              style={[styles.otpInput, { color: theme.primary }]}
            />

            <View
              style={[
                styles.resendCard,
                {
                  backgroundColor: theme.surfaceContainerLow,
                  borderColor: theme.outlineVariant,
                },
              ]}>
              <View style={styles.resendLeft}>
                <MaterialIcons name="schedule" size={18} color={theme.secondary} />
                <ThemedText type="bodyMd" themeColor="onSurfaceVariant" style={styles.tabular}>
                  {secondsLeft > 0
                    ? `Reenviar em 00:${formattedSeconds}`
                    : 'Você já pode reenviar o código'}
                </ThemedText>
              </View>

              <Pressable
                onPress={() => router.back()}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.changeButton,
                  { opacity: pressed ? 0.7 : 1 },
                ]}>
                <ThemedText type="labelLg" style={{ color: theme.primary }}>
                  Alterar
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <DivaButton
            label="Confirmar e entrar"
            fullWidth
            leftIcon={<MaterialIcons name="arrow-forward" size={18} color={theme.onPrimary} />}
            onPress={() => router.push('/onboarding/ready')}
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
  backButton: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 44,
    height: 44,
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
  form: {
    gap: Spacing.gutterMd,
  },
  otpInput: {
    fontFamily: FontFamilies.mono,
    fontSize: 20,
    letterSpacing: 6,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  resendCard: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.gutterMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.gutterMd,
  },
  resendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutterSm,
    flex: 1,
  },
  changeButton: {
    minHeight: 44,
    paddingHorizontal: Spacing.gutterMd,
    justifyContent: 'center',
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
  footer: {
    paddingTop: Spacing.gutterMd,
  },
});
