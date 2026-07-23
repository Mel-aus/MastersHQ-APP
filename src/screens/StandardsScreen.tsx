import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/tokens';
import { Card } from '../components/Card';
import { Kicker } from '../components/Kicker';
import { SegmentedControl } from '../components/SegmentedControl';
import { DataTable } from '../components/DataTable';
import { AccordionItem } from '../components/AccordionItem';
import { BulletList } from '../components/BulletList';
import { PhosphorIcon } from '../components/PhosphorIcon';
import { MOVES, STD, standardsDivisionOptions, videoRules, WorkoutDivisionKey } from '../data/content';

export function StandardsScreen() {
  const [sdiv, setSdiv] = useState<WorkoutDivisionKey>('RX');
  const [sage, setSageRaw] = useState(0);
  const [openMove, setOpenMove] = useState<number | null>(null);

  const groups = STD[sdiv];
  const sage_ = Math.min(sage, groups.length - 1);
  const group = groups[sage_];

  const ageOptions = useMemo(() => groups.map((g, i) => ({ key: String(i), label: g.label })), [groups]);

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Standards &amp; divisions</Text>
      <Text style={styles.sub}>Movement standards, loads and video submission rules</Text>

      <Card style={styles.divisionsCard}>
        <Kicker color={colors.accent300} style={{ marginBottom: 8 }}>
          Divisions · male &amp; female
        </Kicker>
        <Text style={styles.divisionLine}>
          <Text style={styles.bold}>RX (Advanced)</Text> — the prescribed standard
        </Text>
        <Text style={styles.divisionLine}>
          <Text style={styles.bold}>Intermediate</Text> — scaling options available
        </Text>
        <Text style={styles.divisionNote}>
          Age brackets: 30–34, 35–39, 40–44, 45–49, 50–54, 55–59, 60–64, 65+. Age category is based on your age on
          Aug 29, 2026 — athletes must be 30+ on that date.
        </Text>
      </Card>

      <Kicker style={{ marginBottom: 10 }}>Loads by division &amp; age</Kicker>
      <View style={{ marginBottom: 8 }}>
        <SegmentedControl
          options={standardsDivisionOptions}
          value={sdiv}
          onChange={(k) => {
            setSdiv(k);
            setSageRaw(0);
          }}
        />
      </View>
      <View style={{ marginBottom: 12 }}>
        <SegmentedControl
          options={ageOptions}
          value={String(sage_)}
          onChange={(k) => setSageRaw(Number(k))}
          pill
          fontSize={11.5}
        />
      </View>

      <Card style={styles.loadsCard}>
        <DataTable
          headers={['Movement', 'Load M / F']}
          rows={group.loads.map(([m, l]) => [m, l])}
          align={['left', 'right']}
          fontSize={12.5}
        />
        <Text style={styles.gymNote}>{group.gym}</Text>
        {group.note && <Text style={styles.ageNote}>{group.note}</Text>}
      </Card>

      <Kicker style={styles.sectionKicker}>Movement standards explained</Kicker>
      <View style={{ gap: 6 }}>
        {MOVES.map(([name, points], i) => {
          const open = openMove === i;
          return (
            <AccordionItem
              key={name}
              open={open}
              onToggle={() => setOpenMove(open ? null : i)}
              headerPadding={{ paddingVertical: 11, paddingHorizontal: 14 }}
              header={<Text style={styles.moveName}>{name}</Text>}
            >
              <BulletList items={points} />
            </AccordionItem>
          );
        })}
      </View>

      <Kicker style={styles.sectionKicker}>Video submission rules</Kicker>
      <Card style={styles.videoCard}>
        {videoRules.map((rule, i) => (
          <View key={i} style={styles.ruleRow}>
            <PhosphorIcon name="Check" size={14} color={colors.accent} style={{ marginTop: 3 }} />
            <Text style={styles.ruleText}>{rule}</Text>
          </View>
        ))}
        <Text style={styles.exemptNote}>
          Athletes completing workouts at an Official MastersHQ Host Gym with a judge present are exempt from the
          video requirement.
        </Text>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  h1: { fontFamily: fonts.heading, fontSize: 22, color: colors.text, marginBottom: 4 },
  sub: { fontSize: 12, color: colors.neutral400, marginBottom: 16 },
  divisionsCard: { padding: 16, marginBottom: 18 },
  divisionLine: { fontSize: 13, color: colors.text, lineHeight: 21 },
  bold: { fontFamily: fonts.bodyMedium },
  divisionNote: { fontSize: 12, color: colors.neutral400, marginTop: 8, lineHeight: 18 },
  loadsCard: { padding: 16, paddingTop: 4, marginBottom: 20 },
  gymNote: { fontSize: 11.5, color: colors.neutral400, marginTop: 10, lineHeight: 17 },
  ageNote: { fontSize: 11.5, color: colors.accent200, marginTop: 6, lineHeight: 17 },
  sectionKicker: { marginTop: 20, marginBottom: 10 },
  moveName: { flex: 1, fontSize: 13, fontFamily: fonts.bodyMedium, color: colors.text },
  videoCard: { padding: 14, paddingHorizontal: 16 },
  ruleRow: { flexDirection: 'row', gap: 8, paddingVertical: 3 },
  ruleText: { flex: 1, fontSize: 12.5, color: colors.neutral300, lineHeight: 18 },
  exemptNote: { fontSize: 11.5, color: colors.neutral400, marginTop: 8, lineHeight: 17 },
});
