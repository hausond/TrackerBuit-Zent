import React from 'react'
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native'
import { Achievement } from '../data/achievements'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'

interface Props {
  achievement: Achievement
  unlocked: boolean
  onPress: () => void
}

export function AchievementBadge({ achievement, unlocked, onPress }: Props) {
  return (
    <TouchableOpacity style={[styles.badge, unlocked ? styles.unlocked : styles.locked]} onPress={onPress} activeOpacity={0.7}>
      <Text style={[styles.icon, !unlocked && styles.lockedIcon]}>
        {unlocked ? achievement.icon : '🔒'}
      </Text>
      <Text style={[styles.name, !unlocked && styles.lockedText]} numberOfLines={2}>
        {unlocked ? achievement.name : '???'}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  badge: {
    width: 80,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    padding: 6,
    margin: 4,
  },
  unlocked: {
    backgroundColor: Colors.surfaceLight,
    borderColor: Colors.gold,
  },
  locked: {
    backgroundColor: Colors.surface,
    borderColor: Colors.textDim,
    opacity: 0.6,
  },
  icon: {
    fontSize: 28,
    marginBottom: 4,
  },
  lockedIcon: {
    opacity: 0.5,
  },
  name: {
    fontFamily: Typography.fontBody,
    color: Colors.text,
    fontSize: Typography.sizeTiny,
    textAlign: 'center',
  },
  lockedText: {
    color: Colors.textDim,
  },
})
