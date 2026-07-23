import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius } from '../theme/tokens';
import type { Countdown } from '../hooks/useCountdown';

const CELLS: { key: keyof Countdown; label: string }[] = [
  { key: 'd', label: 'days' },
  { key: 'h', label: 'hrs' },
  { key: 'm', label: 'min' },
  { key: 's', label: 'sec' },
];

export function CountdownGrid({ cd }: { cd: Countdown }) {
  return (
    <View style={styles.row}>
      {CELLS.map((c) => (
        <LinearGradient
          key={c.key}
          colors={[colors.neutral800, colors.neutral900]}
          style={styles.cell}
        >
          <Text style={styles.value}>{cd[c.key]}</Text>
          <Text style={styles.label}>{c.label}</Text>
        </LinearGradient>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, marginTop: 16 },
  cell: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.neutral700,
    borderRadius: radius.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
  value: {
    fontSize: 22,
    fontWeight: '500',
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: 10,
    color: colors.neutral400,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 2,
  },
});
