import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/tokens';
import { Card } from '../components/Card';
import { Tag } from '../components/Tag';
import { Kicker } from '../components/Kicker';
import { LinkButton } from '../components/LinkButton';
import { PhosphorIcon, IconName } from '../components/PhosphorIcon';
import { useAthlete } from '../context/AthleteContext';
import { COMPETITION_CORNER_URL, LEADERBOARD_URL, getMySeason } from '../data/content';

const PROGRESS_COLOR: Record<string, string> = {
  done: colors.neutral400,
  next: colors.accent,
  future: colors.neutral500,
};

export function ProfileScreen() {
  const athlete = useAthlete();
  const mySeason = getMySeason(athlete.division, athlete.ageGroup);

  return (
    <View style={styles.container}>
      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{athlete.initials}</Text>
        </View>
        <View>
          <Text style={styles.name}>{athlete.name}</Text>
          <View style={styles.tagRow}>
            <Tag label={athlete.division} variant="accent" />
            <Tag label={athlete.ageGroup} variant="neutral" />
            <Tag label={athlete.state} variant="outline" />
          </View>
        </View>
      </View>

      <Kicker style={{ marginBottom: 10 }}>My season</Kicker>
      <Card style={styles.seasonCard}>
        {mySeason.map((s) => (
          <View key={s.name} style={styles.seasonRow}>
            <PhosphorIcon name={s.icon as IconName} size={18} color={PROGRESS_COLOR[s.color]} style={{ marginTop: 1 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.seasonName}>{s.name}</Text>
              <Text style={styles.seasonDetail}>{s.detail}</Text>
            </View>
          </View>
        ))}
      </Card>

      {athlete.qualified && (
        <Card tinted tintedBorder style={styles.checkinCard}>
          <Kicker color={colors.accent300} style={{ marginBottom: 6 }}>
            Championship check-in
          </Kicker>
          <Text style={styles.checkinLine}>Friday Aug 28 · {athlete.checkinTime}</Text>
          <Text style={styles.checkinLine}>Seaworks, Williamstown VIC</Text>
          <Text style={styles.checkinSession}>{athlete.compSession}</Text>
        </Card>
      )}

      <LinkButton
        href={COMPETITION_CORNER_URL}
        label="Manage registration"
        variant="secondary"
        block
        style={{ marginBottom: 8 }}
      />
      <LinkButton href={LEADERBOARD_URL} label="View leaderboard" variant="ghost" block />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 18 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent900,
    borderWidth: 1,
    borderColor: colors.accent700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.heading, fontSize: 20, color: colors.accent200 },
  name: { fontFamily: fonts.heading, fontSize: 18, color: colors.text },
  tagRow: { flexDirection: 'row', gap: 6, marginTop: 5 },
  seasonCard: { padding: 16, marginBottom: 16, gap: 14 },
  seasonRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  seasonName: { fontSize: 13, fontFamily: fonts.bodyMedium, color: colors.text },
  seasonDetail: { fontSize: 11.5, color: colors.neutral400, marginTop: 1 },
  checkinCard: { padding: 14, marginBottom: 16 },
  checkinLine: { fontSize: 13, color: colors.text, lineHeight: 20 },
  checkinSession: { fontSize: 12, color: colors.accent200, marginTop: 6 },
});
