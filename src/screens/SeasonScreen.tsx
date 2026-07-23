import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/tokens';
import { Card } from '../components/Card';
import { Tag } from '../components/Tag';
import { AccordionItem } from '../components/AccordionItem';
import { BulletList } from '../components/BulletList';
import { PhosphorIcon, IconName } from '../components/PhosphorIcon';
import { LinkButton } from '../components/LinkButton';
import { COMPETITION_CORNER_URL, stageDefs } from '../data/content';

export function SeasonScreen() {
  const [openStage, setOpenStage] = useState<number | null>(2);

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>2026 Championship Series</Text>
      <Text style={styles.sub}>Individual · RX &amp; Intermediate · 5-year age brackets, 30–65+</Text>

      <View style={{ gap: 12 }}>
        {stageDefs.map((stage, i) => {
          const open = openStage === i;
          const icon: IconName = stage.done ? 'Check' : i === 2 ? 'FlagCheckered' : 'GlobeHemisphereWest';
          const ringColor = stage.done ? colors.neutral600 : colors.accent;
          const tagVariant = stage.done ? 'neutral' : 'accent';
          return (
            <AccordionItem
              key={stage.name}
              open={open}
              onToggle={() => setOpenStage(open ? null : i)}
              header={
                <>
                  <View style={[styles.ring, { borderColor: ringColor }]}>
                    <PhosphorIcon name={icon} size={15} color={ringColor} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stageName}>{stage.name}</Text>
                    <Text style={styles.stageDates}>{stage.dates}</Text>
                  </View>
                  <Tag label={stage.status} variant={tagVariant} />
                </>
              }
            >
              <View style={{ paddingLeft: 42 }}>
                <BulletList items={stage.lines} />
              </View>
            </AccordionItem>
          );
        })}
      </View>

      <Card style={styles.regCard}>
        <Text style={styles.regTitle}>Registration &amp; scores</Text>
        <Text style={styles.regBody}>
          All registrations, score submission and leaderboards run through Competition Corner. Online Qualifier entry
          $39.95.
        </Text>
        <LinkButton href={COMPETITION_CORNER_URL} label="Open Competition Corner" variant="primary" block />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  h1: { fontFamily: fonts.heading, fontSize: 22, color: colors.text, marginBottom: 4 },
  sub: { fontSize: 12.5, color: colors.neutral400, marginBottom: 18 },
  ring: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageName: { fontSize: 14, fontFamily: fonts.bodyMedium, color: colors.text },
  stageDates: { fontSize: 11.5, color: colors.neutral400, marginTop: 2 },
  regCard: { marginTop: 16, padding: 16 },
  regTitle: { fontSize: 13.5, fontFamily: fonts.bodyMedium, color: colors.text, marginBottom: 4 },
  regBody: { fontSize: 12, color: colors.neutral400, lineHeight: 18, marginBottom: 12 },
});
