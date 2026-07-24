import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../theme/tokens';
import { PhosphorIcon } from './PhosphorIcon';

type Variant = 'primary' | 'secondary' | 'ghost';

interface Props {
  href: string;
  label: string;
  variant?: Variant;
  block?: boolean;
  style?: object;
}

// Buttons are outlined, never solid-filled — see nocturne-styles.css .btn-*.
export function LinkButton({ href, label, variant = 'primary', block, style }: Props) {
  return (
    <Pressable
      onPress={() => Linking.openURL(href)}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        block && styles.block,
        pressed && (variant === 'secondary' ? styles.secondaryPressed : styles.tintPressed),
        style,
      ]}
    >
      <View style={styles.content}>
        <Text
          style={[
            styles.label,
            variant === 'secondary' ? { color: colors.text } : { color: colors.accent },
          ]}
        >
          {label}
        </Text>
        <PhosphorIcon name="ArrowSquareOut" size={14} color={variant === 'secondary' ? colors.text : colors.accent} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { fontFamily: fonts.heading, fontSize: 14 },
  primary: { borderWidth: 1, borderColor: colors.accent, backgroundColor: 'transparent' },
  secondary: { borderWidth: 1, borderColor: colors.neutral700, backgroundColor: 'transparent' },
  ghost: { borderWidth: 0, backgroundColor: 'transparent' },
  block: { width: '100%' },
  tintPressed: { backgroundColor: 'rgba(145,132,217,0.14)' },
  secondaryPressed: { backgroundColor: 'rgba(233,233,237,0.07)' },
});
