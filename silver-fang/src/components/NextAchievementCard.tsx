import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Achievement } from '../data/achievements'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { DndCard } from './DndCard'

interface Props {
  achievement: Achievement
  progress: number
  target: number
  hint?: string
}

export function NextAchievementCard({ achievement, progress, target, hint }: Props) {
  const ratio = target > 0 ? Math.min(progress / target, 1) : 0
  return (
    <DndCard accent={Colors.bronze} style={styles.card}>
      <Text style={styles.label}>СЛЕДУЮЩЕЕ ДОСТИЖЕНИЕ</Text>
      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{achievement.icon}</Text>
        </View>
        <View style={styles.textCol}>
          <Text style={styles.name}>{achievement.name}</Text>
          {hint ? <Text style={styles.hint}>{hint}</Text> : null}
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${ratio * 100}%` as any }]} />
          </View>
          <Text style={styles.progress}>
            {progress} / {target}
          </Text>
        </View>
      </View>
    </DndCard>
  )
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 14,
  },
  label: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 9,
    letterSpacing: 3,
    color: Colors.goldDim,
    marginBottom: 10,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 1,
    borderColor: Colors.bronze + '60',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 28,
    opacity: 0.5,
  },
  textCol: {
    flex: 1,
  },
  name: {
    fontFamily: Typography.fontDisplay,
    fontSize: 14,
    color: Colors.text,
    marginBottom: 4,
  },
  hint: {
    fontFamily: Typography.fontBodyItalic,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 6,
  },
  track: {
    height: 5,
    backgroundColor: Colors.background,
    borderRadius: 2,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.bronze + '50',
    marginBottom: 4,
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.gold,
  },
  progress: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
})
