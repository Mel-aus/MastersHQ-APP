import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/tokens';

interface Props {
  headers: string[];
  rows: string[][];
  align?: ('left' | 'right')[];
  fontSize?: number;
}

export function DataTable({ headers, rows, align, fontSize = 12 }: Props) {
  const aligns = align ?? headers.map(() => 'left' as const);
  return (
    <View style={styles.table}>
      <View style={[styles.row, styles.headerRow]}>
        {headers.map((h, i) => (
          <Text
            key={i}
            style={[styles.headerCell, { fontSize: fontSize - 1, textAlign: aligns[i] }]}
          >
            {h}
          </Text>
        ))}
      </View>
      {rows.map((r, ri) => (
        <View key={ri} style={styles.row}>
          {r.map((cell, ci) => (
            <Text
              key={ci}
              style={[
                styles.cell,
                { fontSize, textAlign: aligns[ci] },
                ci > 0 && aligns[ci] === 'right' && styles.numeric,
              ]}
            >
              {cell}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  table: { width: '100%' },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    paddingVertical: 6,
  },
  headerRow: { borderBottomColor: colors.divider },
  headerCell: {
    flex: 1,
    color: colors.neutral400,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  cell: { flex: 1, color: colors.text },
  numeric: { fontVariant: ['tabular-nums'] },
});
