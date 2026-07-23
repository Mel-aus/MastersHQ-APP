import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/tokens';

export function BulletList({
  items,
  fontSize = 12.5,
  color = colors.neutral300,
}: {
  items: string[];
  fontSize?: number;
  color?: string;
}) {
  return (
    <View>
      {items.map((item, i) => (
        <View key={i} style={styles.row}>
          <Text style={[styles.bullet, { fontSize }]}>·</Text>
          <Text style={[styles.text, { fontSize, color }]}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, paddingVertical: 2 },
  bullet: { color: colors.accent, lineHeight: 20 },
  text: { flex: 1, lineHeight: 19 },
});
