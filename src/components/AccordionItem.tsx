import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme/tokens';
import { Card } from './Card';
import { PhosphorIcon } from './PhosphorIcon';

interface Props {
  open: boolean;
  onToggle: () => void;
  header: React.ReactNode;
  children: React.ReactNode;
  headerPadding?: object;
}

export function AccordionItem({ open, onToggle, header, children, headerPadding }: Props) {
  return (
    <Card style={styles.card}>
      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [styles.header, headerPadding, pressed && styles.headerPressed]}
      >
        {header}
        <PhosphorIcon name={open ? 'CaretUp' : 'CaretDown'} size={16} color={colors.neutral500} />
      </Pressable>
      {open && <View style={styles.body}>{children}</View>}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { overflow: 'hidden' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  body: { paddingHorizontal: 16, paddingBottom: 14 },
  headerPressed: { backgroundColor: 'rgba(233,233,237,0.05)' },
});
