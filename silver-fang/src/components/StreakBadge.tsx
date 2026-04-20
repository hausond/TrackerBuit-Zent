import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'

interface Props {
  streak: number
}

export function StreakBadge({ streak }: Props) {
  if (streak === 0) return null
  return (
    <View style={styles.container}>
      <Text style={styles.fire}>🔥</Text>
      <Text style={styles.text}>{streak} {getDayWord(streak)} подряд</Text>
    </View>
  )
}

function getDayWord(n: number): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 14) return 'дней'
  if (mod10 === 1) return 'день'
  if (mod10 >= 2 && mod10 <= 4) return 'дня'
  return 'дней'
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceLight,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.streakColor,
  },
  fire: {
    fontSize: 16,
    marginRight: 4,
  },
  text: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.streakColor,
    fontSize: Typography.sizeSmall,
  },
})
