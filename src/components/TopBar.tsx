import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius } from '../theme/tokens';
import { PhosphorIcon } from './PhosphorIcon';
import { useNavigation } from '../context/NavigationContext';

const LOGO_URL =
  'https://www.mastershq.com.au/wp-content/uploads/2023/12/MastersHQ-logo-BANNER.png';

export function TopBar({ hasUnread = true }: { hasUnread?: boolean }) {
  const insets = useSafeAreaInsets();
  const { setTab } = useNavigation();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 12 }]}>
      <Image source={{ uri: LOGO_URL }} style={styles.logo} resizeMode="contain" />
      <Pressable onPress={() => setTab('home')} style={styles.bell}>
        <PhosphorIcon name="Bell" size={18} color={colors.text} />
        {hasUnread && <View style={styles.dot} />}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral800,
  },
  logo: { height: 32, width: 150 },
  bell: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.neutral700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 6,
    right: 7,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
});
