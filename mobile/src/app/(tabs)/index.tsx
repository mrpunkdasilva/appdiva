import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DivaButton, DivaChip } from '@/components/diva';
import { ThemedText } from '@/components/themed-text';
import { MaxContentWidth, Radius, Spacing, Typography } from '@/constants/theme';
import { useOnboarding } from '@/context/OnboardingContext';
import { useTheme } from '@/hooks/use-theme';

interface OfferItem {
  id: string;
  category: string;
  modality: 'home' | 'studio';
  modalityLabel: string;
  duration: string;
  title: string;
  professional: string;
  price: string;
  schedule: string;
  isToday: boolean;
  image: number;
}

const OFFERS: OfferItem[] = [
  {
    id: 'lashes-1',
    category: 'Cílios',
    modality: 'home',
    modalityLabel: 'Cílios · Em domicílio',
    duration: '1h30',
    title: 'Extensão de Cílios Volume Brasileiro',
    professional: 'Por Camila Ribeiro',
    price: 'R$ 135,00',
    schedule: 'Hoje às 16:30',
    isToday: true,
    image: require('@/assets/images/stitch/offer-lashes.jpg'),
  },
  {
    id: 'nails-1',
    category: 'Unhas',
    modality: 'home',
    modalityLabel: 'Unhas · Em domicílio',
    duration: '1h15',
    title: 'Manicure & Pedicure Gel',
    professional: 'Por Juliana Mendes',
    price: 'R$ 115,00',
    schedule: 'Amanhã às 10:00',
    isToday: false,
    image: require('@/assets/images/stitch/offer-nails.jpg'),
  },
];

/**
 * Diva — App Home (Vitrine de Ofertas)
 */
export default function AppHomeScreen() {
  const theme = useTheme();
  const { state } = useOnboarding();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterHome, setFilterHome] = useState(true);
  const [filterStudio, setFilterStudio] = useState(false);
  const [filterToday, setFilterToday] = useState(false);

  const filteredOffers = useMemo(() => {
    return OFFERS.filter((offer) => {
      if (filterToday && !offer.isToday) return false;
      if (filterHome && !filterStudio && offer.modality !== 'home') return false;
      if (filterStudio && !filterHome && offer.modality !== 'studio') return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          offer.title.toLowerCase().includes(q) ||
          offer.professional.toLowerCase().includes(q) ||
          offer.category.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [filterHome, filterStudio, filterToday, searchQuery]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.surface }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.inner}>
          {/* Top location & notifications header */}
          <View style={styles.header}>
            <View style={styles.locationBlock}>
              <ThemedText type="labelSm" style={{ color: theme.secondary }}>
                Atendimento em
              </ThemedText>
              <Pressable
                accessibilityRole="button"
                style={styles.locationButton}>
                <MaterialIcons name="location-on" size={18} color={theme.primary} />
                <ThemedText type="titleMd" style={{ color: theme.primary }}>
                  {state.location || 'Pinheiros, São Paulo'}
                </ThemedText>
                <MaterialIcons name="expand-more" size={18} color={theme.primary} />
              </Pressable>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notificações"
              style={({ pressed }) => [
                styles.notifButton,
                {
                  backgroundColor: theme.surfaceContainerLow,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}>
              <MaterialIcons name="notifications-none" size={22} color={theme.onSurface} />
            </Pressable>
          </View>

          {/* Search and modality filters */}
          <View style={styles.searchSection}>
            <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
              Ofertas perto de você
            </ThemedText>

            <View
              style={[
                styles.searchBar,
                {
                  backgroundColor: theme.surfaceContainerLowest,
                  borderColor: theme.outlineVariant,
                },
              ]}>
              <MaterialIcons name="search" size={20} color={theme.secondary} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Buscar cílios, manicure, massagem..."
                placeholderTextColor={theme.outline}
                style={[styles.searchInput, { color: theme.onSurface }]}
              />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}>
              <DivaChip
                label="Em domicílio"
                selected={filterHome}
                onPress={() => setFilterHome((prev) => !prev)}
                icon={
                  <MaterialIcons
                    name="home"
                    size={16}
                    color={filterHome ? theme.onSecondaryContainer : theme.primary}
                  />
                }
              />
              <DivaChip
                label="No local"
                selected={filterStudio}
                onPress={() => setFilterStudio((prev) => !prev)}
                icon={
                  <MaterialIcons
                    name="storefront"
                    size={16}
                    color={filterStudio ? theme.onSecondaryContainer : theme.primary}
                  />
                }
              />
              <DivaChip
                label="Hoje"
                selected={filterToday}
                onPress={() => setFilterToday((prev) => !prev)}
              />
            </ScrollView>
          </View>

          {/* Featured offers list */}
          <View style={styles.offersList}>
            {filteredOffers.length === 0 ? (
              <View
                style={[
                  styles.emptyBox,
                  {
                    backgroundColor: theme.surfaceContainerLow,
                    borderColor: theme.outlineVariant,
                  },
                ]}>
                <ThemedText type="titleMd">Nenhuma oferta com esse filtro</ThemedText>
                <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
                  Tente ajustar os filtros de modalidade ou horário para ver mais opções.
                </ThemedText>
              </View>
            ) : (
              filteredOffers.map((offer) => (
                <View
                  key={offer.id}
                  style={[
                    styles.offerCard,
                    {
                      backgroundColor: theme.surfaceContainerLow,
                      borderColor: theme.outlineVariant,
                    },
                  ]}>
                  <Image
                    source={offer.image}
                    style={styles.offerImage}
                    contentFit="cover"
                    accessibilityLabel={offer.title}
                  />

                  <View style={styles.offerBody}>
                    <View style={styles.offerMetaRow}>
                      <ThemedText type="labelSm" style={{ color: theme.secondary }}>
                        {offer.modalityLabel}
                      </ThemedText>
                      <ThemedText type="monoMd" style={{ color: theme.secondary }}>
                        {offer.duration}
                      </ThemedText>
                    </View>

                    <ThemedText type="titleMd">{offer.title}</ThemedText>
                    <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
                      {offer.professional}
                    </ThemedText>

                    <View
                      style={[
                        styles.offerFooter,
                        { borderTopColor: theme.outlineVariant },
                      ]}>
                      <View>
                        <ThemedText
                          type="titleMd"
                          style={[styles.tabular, { color: theme.primary }]}>
                          {offer.price}
                        </ThemedText>
                        <ThemedText
                          type="bodyMd"
                          themeColor="onSurfaceVariant"
                          style={styles.tabular}>
                          {offer.schedule}
                        </ThemedText>
                      </View>

                      <DivaButton label="Agendar" onPress={() => {}} />
                    </View>
                  </View>
                </View>
              ))
            )}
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
    paddingHorizontal: Spacing.gutterMd,
    paddingTop: Spacing.gutterMd,
    paddingBottom: Spacing.gutterXl,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.gutterLg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.gutterSm,
  },
  locationBlock: {
    gap: 2,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchSection: {
    gap: Spacing.gutterMd,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutterSm,
    borderWidth: 1,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.gutterMd,
    minHeight: 48,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    ...Typography.bodyMd,
  },
  filterRow: {
    gap: Spacing.gutterXs,
  },
  offersList: {
    gap: Spacing.gutterMd,
  },
  offerCard: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  offerImage: {
    width: '100%',
    height: 136,
  },
  offerBody: {
    padding: Spacing.gutterMd,
    gap: Spacing.gutterXs,
  },
  offerMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  offerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    marginTop: Spacing.gutterSm,
    paddingTop: Spacing.gutterSm,
  },
  emptyBox: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.gutterLg,
    gap: Spacing.gutterXs,
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
});
