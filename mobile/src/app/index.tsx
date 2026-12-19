import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  DivaAlert,
  DivaBadge,
  DivaButton,
  DivaCard,
  DivaChip,
  DivaLogo,
} from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const CATEGORIES = [
  'Todas',
  'Cílios & Sobrancelhas',
  'Manicure',
  'Cabelo',
  'Bem-estar',
] as const;

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + Spacing.gutterMd,
          paddingBottom: insets.bottom + BottomTabInset + Spacing.gutterLg,
        },
      ]}>
      <View style={styles.inner}>
        {/* Editorial hero with Diva Option 62 silhouette logo */}
        <View style={styles.hero}>
          <DivaLogo size={132} />
          <ThemedText
            type="displayLgMobile"
            style={[styles.heroTitle, { color: theme.primary }]}>
            Todo o universo feminino em um só lugar.
          </ThemedText>
          <ThemedText
            type="bodyMd"
            themeColor="onSurfaceVariant"
            style={styles.heroSubtitle}>
            Encontre ofertas de cílios, manicure, bem-estar e saúde perto de você — em
            domicílio ou no espaço da Diva Pro.
          </ThemedText>
          <View style={styles.heroActions}>
            <DivaButton
              label="Explorar ofertas"
              fullWidth
              leftIcon={
                <MaterialIcons name="auto-awesome" size={18} color={theme.onPrimary} />
              }
              onPress={() => router.push('/explore')}
            />
            <DivaButton
              label="Quero ser Diva Pro"
              variant="secondary"
              fullWidth
              onPress={() => router.push('/explore')}
            />
          </View>
        </View>

        {/* Category filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
          {CATEGORIES.map((category) => (
            <DivaChip
              key={category}
              label={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </ScrollView>

        {/* Sample featured offer card */}
        <DivaCard variant="action">
          <View style={styles.badgesRow}>
            <DivaBadge
              label="Em domicílio"
              variant="status"
              icon={<MaterialIcons name="home" size={12} color={theme.onSecondaryContainer} />}
            />
            <DivaBadge
              label="Verificada"
              variant="success"
              icon={
                <MaterialIcons name="verified" size={12} color={theme.onTertiaryContainer} />
              }
            />
          </View>

          <View style={styles.cardHeader}>
            <ThemedText type="titleLg">Manicure + Pedicure em Gel</ThemedText>
            <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
              Por Camila R. · Diva Pro em Pinheiros
            </ThemedText>
          </View>

          <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
            Combo completo com higienização e esmaltação em gel no conforto da sua casa.
          </ThemedText>

          <View style={styles.cardFooter}>
            <View>
              <ThemedText type="titleMd" style={[styles.price, { color: theme.primary }]}>
                R$ 115,00
              </ThemedText>
              <ThemedText type="monoMd" themeColor="onSurfaceVariant">
                60 min · Hoje
              </ThemedText>
            </View>
            <DivaButton label="Agendar" onPress={() => router.push('/explore')} />
          </View>
        </DivaCard>

        <DivaAlert
          variant="info"
          message="Seu endereço completo só é liberado para a Diva Pro após a confirmação."
          icon={<MaterialIcons name="info-outline" size={20} color={theme.primary} />}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.gutterMd,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.gutterLg,
  },
  hero: {
    alignItems: 'center',
    gap: Spacing.gutterMd,
    paddingTop: Spacing.gutterSm,
  },
  heroTitle: {
    textAlign: 'center',
  },
  heroSubtitle: {
    textAlign: 'center',
    maxWidth: 340,
  },
  heroActions: {
    width: '100%',
    gap: Spacing.gutterSm,
    marginTop: Spacing.gutterXs,
  },
  chipsRow: {
    gap: Spacing.gutterSm,
    paddingVertical: Spacing.gutterXs,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.gutterSm,
  },
  cardHeader: {
    gap: Spacing.gutterXs,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.gutterXs,
  },
  price: {
    fontVariant: ['tabular-nums'],
  },
});
