import MaterialIcons from '@expo/vector-icons/MaterialIcons';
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
import { BottomTabInset, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function DesignSystemScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const swatches = [
    { name: 'Primary', hex: theme.primary },
    { name: 'Primary Container', hex: theme.primaryContainer },
    { name: 'Secondary', hex: theme.secondary },
    { name: 'Secondary Container', hex: theme.secondaryContainer },
    { name: 'Accent', hex: theme.accent },
    { name: 'Surface Low', hex: theme.surfaceContainerLow },
  ];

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
        <View style={styles.header}>
          <DivaLogo size={96} />
          <ThemedText type="headlineLgMobile" style={{ color: theme.primary }}>
            Diva — Editorial Self-Care
          </ThemedText>
          <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
            Sistema visual acolhedor em ameixa profundo e marfim quente, extraído do Stitch.
          </ThemedText>
        </View>

        {/* Color palette */}
        <DivaCard>
          <ThemedText type="titleLg">Paleta de Cores</ThemedText>
          <View style={styles.swatchGrid}>
            {swatches.map((swatch) => (
              <View key={swatch.name} style={styles.swatchItem}>
                <View
                  style={[
                    styles.swatchBox,
                    {
                      backgroundColor: swatch.hex,
                      borderColor: theme.outlineVariant,
                    },
                  ]}
                />
                <ThemedText type="labelSm">{swatch.name}</ThemedText>
                <ThemedText type="monoMd" themeColor="onSurfaceVariant">
                  {swatch.hex}
                </ThemedText>
              </View>
            ))}
          </View>
        </DivaCard>

        {/* Typography */}
        <DivaCard>
          <ThemedText type="titleLg">Tipografia</ThemedText>
          <ThemedText type="displayLgMobile" style={{ color: theme.primary }}>
            Cormorant Garamond
          </ThemedText>
          <ThemedText type="bodyLg">Lato — Leitura fluida e controles em português.</ThemedText>
          <ThemedText type="monoMd" themeColor="onSurfaceVariant">
            Spline Sans Mono · R$ 120,00 · 30 min
          </ThemedText>
        </DivaCard>

        {/* Buttons */}
        <DivaCard>
          <ThemedText type="titleLg">Botões</ThemedText>
          <View style={styles.stack}>
            <DivaButton label="Explorar ofertas" />
            <DivaButton label="Quero ser Diva Pro" variant="secondary" />
            <DivaButton
              label="Ver ofertas perto de mim"
              leftIcon={
                <MaterialIcons name="auto-awesome" size={18} color={theme.onPrimary} />
              }
            />
          </View>
        </DivaCard>

        {/* Badges & Chips */}
        <DivaCard>
          <ThemedText type="titleLg">Badges &amp; Chips</ThemedText>
          <View style={styles.wrapRow}>
            <DivaBadge label="Em domicílio" variant="status" />
            <DivaBadge label="Verificada" variant="success" />
            <DivaBadge label="Janela livre" variant="warning" />
            <DivaBadge label="Esgotado" variant="error" />
            <DivaBadge label="3" variant="numeric" />
          </View>
          <View style={styles.wrapRow}>
            <DivaChip label="Cílios & Sobrancelhas" selected />
            <DivaChip
              label="Em domicílio"
              icon={<MaterialIcons name="home" size={16} color={theme.primary} />}
            />
          </View>
        </DivaCard>

        {/* Alerts */}
        <View style={styles.stack}>
          <DivaAlert
            variant="info"
            message="Seu endereço completo só é liberado para a Diva Pro após a confirmação."
            icon={<MaterialIcons name="info-outline" size={20} color={theme.primary} />}
          />
          <DivaAlert
            variant="success"
            message="Identidade verificada. Seu selo Diva Segura já está ativo no perfil."
            icon={
              <MaterialIcons
                name="verified-user"
                size={20}
                color={theme.onTertiaryContainer}
              />
            }
          />
        </View>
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
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: Spacing.gutterLg,
  },
  header: {
    alignItems: 'center',
    gap: Spacing.gutterSm,
  },
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.gutterMd,
  },
  swatchItem: {
    width: '46%',
    gap: Spacing.gutterXs,
  },
  swatchBox: {
    height: 44,
    borderRadius: Radius.default,
    borderWidth: 1,
  },
  stack: {
    gap: Spacing.gutterSm,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.gutterSm,
  },
});
