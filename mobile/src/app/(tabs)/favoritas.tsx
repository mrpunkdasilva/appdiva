import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaButton, DivaCard } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function FavoritasScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]} edges={['top']}>
      <View style={styles.container}>
        <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
          Favoritas
        </ThemedText>

        <DivaCard>
          <View style={[styles.iconBadge, { backgroundColor: theme.secondaryContainer }]}>
            <MaterialIcons name="favorite-border" size={24} color={theme.onSecondaryContainer} />
          </View>
          <ThemedText type="titleLg">Suas profissionais favoritas</ThemedText>
          <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
            Salve ofertas e Diva Pros que você gostou para agendar rapidamente sempre que precisar.
          </ThemedText>
          <DivaButton label="Explorar ofertas" onPress={() => router.navigate('/(tabs)')} />
        </DivaCard>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    padding: Spacing.gutterMd,
    gap: Spacing.gutterLg,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
