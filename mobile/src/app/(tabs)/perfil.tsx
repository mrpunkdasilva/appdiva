import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaBadge, DivaButton, DivaCard, DivaLogo } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useOnboarding } from '@/context/OnboardingContext';
import { useTheme } from '@/hooks/use-theme';

export default function PerfilScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { state } = useOnboarding();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <DivaLogo size={88} />
          <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
            {state.name || 'Mariana Silva'}
          </ThemedText>
          <DivaBadge label={state.location || 'Pinheiros, São Paulo'} variant="status" />
        </View>

        <DivaCard>
          <ThemedText type="titleMd">Preferências salvas</ThemedText>
          <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
            Interesses: {state.interests.join(', ') || 'Nenhum selecionado'}
          </ThemedText>
          <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
            WhatsApp: {state.whatsapp || '(11) 99999-9999'}
          </ThemedText>
        </DivaCard>

        <View style={styles.actions}>
          <DivaButton
            label="Rever onboarding"
            variant="secondary"
            fullWidth
            onPress={() => router.replace('/onboarding/welcome')}
          />
          <DivaButton
            label="Entrar com outra conta"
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
  safe: { flex: 1 },
  container: {
    padding: Spacing.gutterMd,
    gap: Spacing.gutterLg,
  },
  header: {
    alignItems: 'center',
    gap: Spacing.gutterSm,
  },
  actions: {
    gap: Spacing.gutterSm,
  },
});
