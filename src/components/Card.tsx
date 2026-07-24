import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radius } from '../theme/tokens';

interface Props extends ViewProps {
  tinted?: boolean;
  tintedBorder?: boolean;
}

export function Card({ style, tinted, tintedBorder, children, ...rest }: Props) {
  return (
    <View
      style={[
        styles.base,
        tinted && styles.tinted,
        tintedBorder && styles.tintedBorder,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderColor: colors.neutral800,
    borderRadius: radius.md,
  },
  tinted: {
    backgroundColor: colors.accent900,
  },
  tintedBorder: {
    borderColor: colors.accent700,
  },
});
