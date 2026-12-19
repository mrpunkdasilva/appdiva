import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DivaInputProps = TextInputProps & {
  label?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  isPassword?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
};

/**
 * Styled text input following the Diva Design System with optional icon and password toggle.
 */
export function DivaInput({
  label,
  hint,
  leftIcon,
  isPassword = false,
  containerStyle,
  style,
  ...rest
}: DivaInputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(isPassword);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <ThemedText type="labelLg" style={{ color: theme.onSurface }}>
          {label}
        </ThemedText>
      ) : null}

      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: theme.surfaceContainerLowest,
            borderColor: focused ? theme.primary : theme.outlineVariant,
            borderWidth: focused ? 1.5 : 1,
          },
        ]}>
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}

        <TextInput
          placeholderTextColor={theme.outline}
          secureTextEntry={hidden}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          style={[
            styles.input,
            { color: theme.onSurface },
            style,
          ]}
          {...rest}
        />

        {isPassword ? (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Mostrar senha' : 'Ocultar senha'}
            style={styles.eyeButton}>
            <MaterialIcons
              name={hidden ? 'visibility' : 'visibility-off'}
              size={20}
              color={theme.secondary}
            />
          </Pressable>
        ) : null}
      </View>

      {hint ? (
        <ThemedText type="bodyMd" themeColor="onSurfaceVariant">
          {hint}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.gutterXs,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.default,
    paddingHorizontal: Spacing.gutterMd,
    minHeight: 48,
    gap: Spacing.gutterSm,
  },
  leftIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    ...Typography.bodyMd,
  },
  eyeButton: {
    padding: Spacing.gutterXs,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
