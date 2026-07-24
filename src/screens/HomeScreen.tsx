import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../theme/tokens';
import { Kicker } from '../components/Kicker';
import { Card } from '../components/Card';
import { CountdownGrid } from '../components/CountdownGrid';
import { PhosphorIcon, IconName } from '../components/PhosphorIcon';
import { useCountdown } from '../hooks/useCountdown';
import { useAthlete } from '../context/AthleteContext';
import { useNavigation } from '../context/NavigationContext';
import { CHAMPIONSHIP_START_ISO, notifications } from '../data/content';

const QUICK_LINKS: { icon: IconName; label: string; tab: 'workouts' | 'standards' | 'season' }[] = [
  { icon: 'Barbell', label: 'Workouts', tab: 'workouts' },
  { icon: 'ListChecks', label: 'Standards', tab: 'standards' },
  { icon: 'CalendarDots', label: 'Schedule', tab: 'season' },
];

export function HomeScreen() {
  const cd = useCountdown(CHAMPIONSHIP_START_ISO);
  const { division, ageGroup, qualified, checkinTime } = useAthlete();
  const { setTab } = useNavigation();

  return (
    <View>
      <View style={styles.hero}>
        <Kicker color={colors.accent300}>Next stage · Final</Kicker>
        <Text style={styles.h1}>MastersHQ Championship 2026</Text>
        <View style={styles.locationRow}>
          <PhosphorIcon name="MapPin" size={14} color={colors.neutral300} />
          <Text style={styles.locationText}>Seaworks Williamstown · Aug 29–30</Text>
        </View>
        <CountdownGrid cd={cd} />
      </View>

      {qualified && (
        <Card tinted tintedBorder style={styles.qualifiedBanner}>
          <PhosphorIcon name="SealCheck" size={20} color={colors.accent} weight="fill" style={styles.qualifiedIcon} />
          <View style={{ flex: 1 }}>
            <Text style={styles.qualifiedTitle}>
              You're qualified — {division} {ageGroup}
            </Text>
            <Text style={styles.qualifiedSub}>Athlete check-in Friday Aug 28 · {checkinTime}</Text>
          </View>
        </Card>
      )}

      <View style={styles.quickLinks}>
        {QUICK_LINKS.map((q) => (
          <Pressable
            key={q.tab}
            onPress={() => setTab(q.tab)}
            style={({ pressed }) => [styles.quickBtn, pressed && { borderColor: colors.accent }]}
          >
            <PhosphorIcon name={q.icon} size={20} color={colors.accent} />
            <Text style={styles.quickLabel}>{q.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.latestSection}>
        <Kicker style={{ marginBottom: 10 }}>Latest</Kicker>
        <View style={{ gap: 8 }}>
          {notifications.map((n, i) => (
            <Card key={i} style={styles.notifCard}>
              <PhosphorIcon name={n.icon as IconName} size={18} color={colors.accent} style={{ marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.notifTitle}>{n.title}</Text>
                <Text style={styles.notifBody}>{n.body}</Text>
              </View>
              <Text style={styles.notifTime}>{n.time}</Text>
            </Card>
          ))}
        </View>
      </View>

      <Text style={styles.footer}>#mastershq · #dontbeoldbeepic</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 20, paddingTop: 20 },
  h1: {
    fontFamily: fonts.heading,
    fontSize: 26,
    lineHeight: 30,
    color: colors.text,
    marginTop: 8,
    marginBottom: 4,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  locationText: { fontSize: 13, color: colors.neutral300 },
  qualifiedBanner: {
    marginHorizontal: 20,
    marginTop: 16,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  qualifiedIcon: { marginTop: 1 },
  qualifiedTitle: { fontSize: 13.5, fontFamily: fonts.bodyMedium, color: colors.text },
  qualifiedSub: { fontSize: 12, color: colors.accent200, marginTop: 2 },
  quickLinks: { flexDirection: 'row', gap: 8, marginHorizontal: 20, marginTop: 16 },
  quickBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.neutral700,
    borderRadius: radius.md,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 6,
  },
  quickLabel: { fontSize: 11.5, color: colors.text },
  latestSection: { paddingHorizontal: 20, paddingTop: 22 },
  notifCard: { flexDirection: 'row', gap: 12, padding: 13, alignItems: 'flex-start' },
  notifTitle: { fontSize: 13, fontFamily: fonts.bodyMedium, color: colors.text, lineHeight: 17 },
  notifBody: { fontSize: 12, color: colors.neutral400, marginTop: 2, lineHeight: 16 },
  notifTime: { fontSize: 10.5, color: colors.neutral500 },
  footer: { padding: 20, fontSize: 11, color: colors.neutral500, textAlign: 'center' },
});
