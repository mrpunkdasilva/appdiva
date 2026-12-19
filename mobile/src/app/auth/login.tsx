import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaButton, DivaInput } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Diva — Auth 1: Entrar na conta
 */
export default function AuthLoginScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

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
              Entrar
            </ThemedText>

            <View style={styles.placeholder} />
          </View>

          <View style={styles.copyBlock}>
            <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
              Que bom te ver de volta.
            </ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Entre na sua conta para acompanhar agendamentos e ofertas salvas.
            </ThemedText>
          </View>

          <View style={styles.socialGroup}>
            <DivaButton
              label="Continuar com Google"
              variant="secondary"
              fullWidth
              leftIcon={<MaterialIcons name="account-circle" size={18} color={theme.primary} />}
              onPress={() => router.replace('/(tabs)')}
            />
            <DivaButton
              label="Continuar com Apple"
              variant="secondary"
              fullWidth
              leftIcon={<MaterialIcons name="phone-iphone" size={18} color={theme.primary} />}
              onPress={() => router.replace('/(tabs)')}
            />
          </View>

          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: theme.outlineVariant }]} />
            <ThemedText type="labelSm" style={{ color: theme.secondary }}>
              ou entre com seu e-mail
            </ThemedText>
            <View style={[styles.dividerLine, { backgroundColor: theme.outlineVariant }]} />
          </View>

          <View style={styles.form}>
            <DivaInput
              label="E-mail ou WhatsApp"
              value={identifier}
              onChangeText={setIdentifier}
              placeholder="mariana.silva@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<MaterialIcons name="mail" size={18} color={theme.secondary} />}
            />

            <View style={styles.passwordGroup}>
              <DivaInput
                label="Senha"
                value={password}
                onChangeText={setPassword}
                placeholder="Digite sua senha"
                isPassword
                leftIcon={<MaterialIcons name="lock" size={18} color={theme.secondary} />}
              />

              <View style={styles.forgotRow}>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.textAction,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}>
                  <ThemedText type="labelLg" style={{ color: theme.primary }}>
                    Esqueci minha senha
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <DivaButton
            label="Entrar no Diva"
            fullWidth
            leftIcon={<MaterialIcons name="arrow-forward" size={18} color={theme.onPrimary} />}
            onPress={() => router.replace('/(tabs)')}
          />

          <View style={styles.signupPrompt}>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Ainda não tem conta?
            </ThemedText>
            <Pressable
              onPress={() => router.push('/onboarding/signup')}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.textAction,
                { opacity: pressed ? 0.7 : 1 },
              ]}>
              <ThemedText type="labelLg" style={{ color: theme.primary }}>
                Criar agora
              </ThemedText>
            </Pressable>
          </View>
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
  passwordGroup: {
    gap: Spacing.gutterXs,
  },
  forgotRow: {
    alignItems: 'flex-end',
  },
  textAction: {
    minHeight: 44,
    paddingHorizontal: Spacing.gutterSm,
    justifyContent: 'center',
  },
  footer: {
    gap: Spacing.gutterSm,
    paddingTop: Spacing.gutterMd,
  },
  signupPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.gutterXs,
  },
});
