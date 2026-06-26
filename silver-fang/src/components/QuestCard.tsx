import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Quest } from '../data/weekly-quests'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { DndCard } from './DndCard'

interface Props {
  quest: Quest
  progress: number
  target: number
  completed: boolean
}

export function QuestCard({ quest, progress, target, completed }: Props) {
  const ratio = target > 0 ? Math.min(progress / target, 1) : 0
  const accent = completed ? Colors.success : Colors.gold

  return (
    <DndCard accent={completed ? Colors.success : Colors.bronze} style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconWrap, { borderColor: accent + '70', backgroundColor: accent + '14' }]}>
          <Text style={styles.icon}>{quest.icon}</Text>
        </View>
        <View style={styles.titleBlock}>
          <View style={styles.nameRow}>
            {completed ? <Text style={styles.doneFleur}>❦ </Text> : null}
            <Text style={[styles.name, { color: accent }]}>{quest.name}</Text>
          </View>
          <Text style={styles.description}>{quest.description}</Text>
        </View>
        <Text style={[styles.xp, { color: accent }]}>+{quest.xpReward}</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${ratio * 100}%` as const, backgroundColor: accent }]} />
      </View>
      <Text style={styles.progressText}>
        {completed ? '✓ Выполнено' : `${progress} / ${target}`}
      </Text>
    </DndCard>
  )
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  titleBlock: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doneFleur: {
    color: Colors.success,
    fontSize: 12,
  },
  name: {
    fontFamily: Typography.fontDisplay,
    fontSize: 14,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  description: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 12,
    lineHeight: 17,
  },
  xp: {
    fontFamily: Typography.fontDisplay,
    fontSize: 14,
    letterSpacing: 0.5,
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.background,
    borderRadius: 3,
    marginBottom: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.bronze + '50',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.textMuted,
    fontSize: 10,
    letterSpacing: 1.5,
    textAlign: 'right',
  },
})
