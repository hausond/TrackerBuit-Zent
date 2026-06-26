import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Achievement } from '../data/achievements'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'

interface Props {
  achievements: Achievement[]
  unlockedIds: string[]
  onPress?: (achievement: Achievement) => void
}

export function AchievementGrid({ achievements, unlockedIds, onPress }: Props) {
  return (
    <View style={styles.grid}>
      {achievements.map((achievement) => {
        const unlocked = unlockedIds.includes(achievement.id)
        return (
          <TouchableOpacity
            key={achievement.id}
            activeOpacity={unlocked ? 0.7 : 1}
            onPress={unlocked && onPress ? () => onPress(achievement) : undefined}
            style={[
              styles.cell,
              {
                borderColor: unlocked ? Colors.gold : Colors.bronze + '40',
                backgroundColor: unlocked ? Colors.gold + '10' : Colors.surfaceLight,
                shadowColor: unlocked ? Colors.gold : undefined,
                shadowOpacity: unlocked ? 0.4 : 0,
                shadowRadius: unlocked ? 10 : 0,
                shadowOffset: { width: 0, height: 0 },
              },
            ]}
          >
            <Text
              style={[
                styles.icon,
                { opacity: unlocked ? 1 : 0.3 },
              ]}
            >
              {achievement.icon}
            </Text>
            <Text
              style={[
                styles.name,
                { color: unlocked ? Colors.gold : Colors.textDim },
              ]}
              numberOfLines={2}
            >
              {unlocked ? achievement.name : '???'}
            </Text>
            {!unlocked && (
              <View style={styles.lockOverlay} pointerEvents="none">
                <Text style={styles.lock}>🔒</Text>
              </View>
            )}
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cell: {
    width: '31%',
    aspectRatio: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  icon: {
    fontSize: 28,
    marginBottom: 4,
  },
  name: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 8,
    letterSpacing: 1,
    textAlign: 'center',
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26,18,8,0.55)',
    borderRadius: 8,
  },
  lock: {
    fontSize: 18,
    opacity: 0.9,
  },
})
