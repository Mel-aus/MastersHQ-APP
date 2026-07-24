import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/tokens';
import { Card } from '../components/Card';
import { SegmentedControl } from '../components/SegmentedControl';
import { BulletList } from '../components/BulletList';
import { DataTable } from '../components/DataTable';
import { PhosphorIcon } from '../components/PhosphorIcon';
import { getWorkouts, workoutDivisionOptions, WorkoutDivisionKey } from '../data/content';

export function WorkoutsScreen() {
  const [wdiv, setWdiv] = useState<WorkoutDivisionKey>('RX');
  const workouts = getWorkouts(wdiv);

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Online Qualifier workouts</Text>
      <Text style={styles.sub}>Released Jan 16 · Scores closed Jan 31, 10pm AEST</Text>

      <View style={{ marginBottom: 16 }}>
        <SegmentedControl options={workoutDivisionOptions} value={wdiv} onChange={setWdiv} />
      </View>

      <View style={{ gap: 12 }}>
        {workouts.map((w) => (
          <Card key={w.code} style={styles.card}>
            <View style={styles.codeRow}>
              <Text style={styles.code}>{w.code}</Text>
              <Text style={styles.cap}>{w.cap}</Text>
            </View>
            <Text style={styles.format}>{w.format}</Text>
            <BulletList items={w.moves} fontSize={13} color={colors.text} />
            {w.hasLoads && w.loads && (
              <View style={{ marginTop: 10 }}>
                <DataTable headers={['Age', w.colA ?? '', w.colB ?? '']} rows={w.loads.map((r) => [r.g, r.a, r.b])} />
              </View>
            )}
            {w.note && (
              <View style={styles.noteRow}>
                <PhosphorIcon name="Info" size={13} color={colors.accent} />
                <Text style={styles.note}>{w.note}</Text>
              </View>
            )}
            <View style={styles.linkRow}>
              <Pressable style={styles.link} onPress={() => Linking.openURL(w.brief)}>
                <PhosphorIcon name="FileText" size={14} color={colors.accent300} />
                <Text style={styles.linkText}>Brief</Text>
              </Pressable>
              <Pressable style={styles.link} onPress={() => Linking.openURL(w.card)}>
                <PhosphorIcon name="ClipboardText" size={14} color={colors.accent300} />
                <Text style={styles.linkText}>Scorecard</Text>
              </Pressable>
              <Pressable style={styles.link} onPress={() => Linking.openURL(w.timer)}>
                <PhosphorIcon name="Timer" size={14} color={colors.accent300} />
                <Text style={styles.linkText}>WeTime timer</Text>
              </Pressable>
            </View>
          </Card>
        ))}
      </View>

      <Text style={styles.footerNote}>
        Scaled athletes may not place higher than an Intermediate athlete who completes the prescribed version.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  h1: { fontFamily: fonts.heading, fontSize: 22, color: colors.text, marginBottom: 4 },
  sub: { fontSize: 12, color: colors.neutral400, marginBottom: 14 },
  card: { padding: 16 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 },
  code: { fontFamily: fonts.heading, fontSize: 16, color: colors.accent300 },
  cap: { fontSize: 11, color: colors.neutral400 },
  format: { fontSize: 12, color: colors.neutral400, marginBottom: 8 },
  noteRow: { flexDirection: 'row', gap: 6, marginTop: 8, alignItems: 'flex-start' },
  note: { flex: 1, fontSize: 11.5, color: colors.neutral400, lineHeight: 17 },
  linkRow: { flexDirection: 'row', gap: 14, marginTop: 12 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  linkText: { fontSize: 12, color: colors.accent300 },
  footerNote: { marginTop: 14, fontSize: 11.5, color: colors.neutral500, lineHeight: 17 },
});
