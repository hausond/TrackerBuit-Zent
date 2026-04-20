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

  return (
    <DndCard style={[styles.card, completed && styles.completedCard]}>
      <View style={styles.header}>
        <Text style={styles.icon}>{quest.icon}</Text>
        <View style={styles.titleBlock}>
          <Text style={[styles.name, completed && styles.completedName]}>{quest.name}</Text>
          <Text style={styles.description}>{quest.description}</Text>
        </View>
        <Text style={styles.xp}>+{quest.xpReward} XP</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${ratio * 100}%` as any, backgroundColor: completed ? Colors.success : Colors.gold }]} />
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
  completedCard: {
    borderColor: Colors.success,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  icon: {
    fontSize: 24,
    marginRight: Spacing.sm,
  },
  titleBlock: {
    flex: 1,
  },
  name: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.gold,
    fontSize: Typography.sizeSmall,
    marginBottom: 2,
  },
  completedName: {
    color: Colors.success,
  },
  description: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
  },
  xp: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.xpColor,
    fontSize: Typography.sizeSmall,
    marginLeft: Spacing.sm,
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.surfaceLight,
    borderRadius: 3,
    marginBottom: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
    textAlign: 'right',
  },
})
