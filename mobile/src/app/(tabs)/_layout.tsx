import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

import { FontFamilies } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Bottom tab navigation for the main Diva app experience.
 */
export default function TabsLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.secondary,
        tabBarStyle: {
          backgroundColor: theme.surfaceContainerLowest,
          borderTopColor: theme.outlineVariant,
          borderTopWidth: 1,
          paddingTop: 6,
          height: 64,
        },
        tabBarLabelStyle: {
          fontFamily: FontFamilies.bodyBold,
          fontSize: 12,
          marginBottom: 6,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explorar',
          tabBarIcon: ({ focused, size }) => (
            <MaterialIcons
              name="explore"
              size={size}
              color={focused ? theme.primary : theme.secondary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="agenda"
        options={{
          title: 'Agenda',
          tabBarIcon: ({ focused, size }) => (
            <MaterialIcons
              name="calendar-today"
              size={size}
              color={focused ? theme.primary : theme.secondary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favoritas"
        options={{
          title: 'Favoritas',
          tabBarIcon: ({ focused, size }) => (
            <MaterialIcons
              name="favorite"
              size={size}
              color={focused ? theme.primary : theme.secondary}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused, size }) => (
            <MaterialIcons
              name="person"
              size={size}
              color={focused ? theme.primary : theme.secondary}
            />
          ),
        }}
      />
    </Tabs>
  );
}
