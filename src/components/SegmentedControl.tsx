import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../theme/tokens';

export interface SegmentOption<T extends string> {
  key: T;
  label: string;
}

interface Props<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (key: T) => void;
  pill?: boolean;
  fontSize?: number;
}

// Mirrors the prototype's `segBtn(active)` helper: accent border + tinted
// fill + accent-200 text when active, neutral-700 border otherwise.
export function SegmentedControl<T extends string>({ options, value, onChange, pill, fontSize = 12 }: Props<T>) {
  return (
    <View style={styles.row}>
      {options.map((opt) => {
        const active = opt.key === value;
        return (
          <Pressable
            key={opt.key}
            onPress={() => onChange(opt.key)}
            style={({ pressed }) => [
              styles.btn,
              pill && styles.pill,
              {
                borderColor: active || pressed ? colors.accent : colors.neutral700,
                backgroundColor: active ? colors.accent900 : 'transparent',
                opacity: pressed && !active ? 0.85 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                { fontSize, color: active ? colors.accent200 : colors.neutral300 },
              ]}
              numberOfLines={1}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 },
  btn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: { borderRadius: 999, paddingVertical: 6 },
  label: { fontFamily: fonts.bodyMedium },
});
