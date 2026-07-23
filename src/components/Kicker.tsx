import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme/tokens';

export function Kicker({
  children,
  color = colors.neutral400,
  style,
}: {
  children: React.ReactNode;
  color?: string;
  style?: object;
}) {
  return <Text style={[styles.text, { color }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});
