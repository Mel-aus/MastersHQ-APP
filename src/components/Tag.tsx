import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../theme/tokens';

type Variant = 'accent' | 'neutral' | 'outline';

const variantStyles: Record<Variant, { box: object; text: object }> = {
  accent: {
    box: { backgroundColor: colors.accent800 },
    text: { color: colors.accent100 },
  },
  neutral: {
    box: { backgroundColor: colors.neutral800 },
    text: { color: colors.neutral100 },
  },
  outline: {
    box: { borderWidth: 1, borderColor: colors.accent, backgroundColor: 'transparent' },
    text: { color: colors.accent },
  },
};

export function Tag({ label, variant, fontSize = 10 }: { label: string; variant: Variant; fontSize?: number }) {
  const v = variantStyles[variant];
  return (
    <View style={[styles.base, v.box]}>
      <Text style={[styles.text, v.text, { fontSize }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md * 0.75,
    paddingVertical: 3,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: fonts.body,
    letterSpacing: 0.2,
  },
});
