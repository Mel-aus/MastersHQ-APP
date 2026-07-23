import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/tokens';
import { PhosphorIcon, IconName } from './PhosphorIcon';
import { useNavigation, TabKey } from '../context/NavigationContext';

const TABS: { key: TabKey; icon: IconName; label: string }[] = [
  { key: 'home', icon: 'House', label: 'Home' },
  { key: 'season', icon: 'CalendarDots', label: 'Season' },
  { key: 'workouts', icon: 'Barbell', label: 'Workouts' },
  { key: 'standards', icon: 'ListChecks', label: 'Standards' },
  { key: 'profile', icon: 'User', label: 'Profile' },
];

export function TabBar() {
  const insets = useSafeAreaInsets();
  const { tab, setTab } = useNavigation();

  return (
    <BlurView intensity={40} tint="dark" style={[styles.wrap, { paddingBottom: insets.bottom + 10 }]}>
      {TABS.map((t) => {
        const active = tab === t.key;
        const color = active ? colors.accent : colors.neutral400;
        return (
          <Pressable key={t.key} onPress={() => setTab(t.key)} style={styles.btn}>
            <PhosphorIcon name={t.icon} size={21} color={color} weight={active ? 'fill' : 'regular'} />
            <Text style={[styles.label, { color }]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.neutral800,
    backgroundColor: 'rgba(22,24,38,0.82)',
    overflow: 'hidden',
  },
  btn: { flex: 1, alignItems: 'center', gap: 3, paddingVertical: 6 },
  label: { fontSize: 9.5, letterSpacing: 0.2 },
});
