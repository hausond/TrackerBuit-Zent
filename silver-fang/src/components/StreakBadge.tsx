import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'

interface Props {
  streak: number
  compact?: boolean
}

export function StreakBadge({ streak, compact = false }: Props) {
  if (streak === 0) return null
  return (
    <View style={styles.container}>
      <Text style={styles.fire}>🔥</Text>
      <Text style={styles.number}>{streak}</Text>
      {!compact && <Text style={styles.text}>{getDayWord(streak)} подряд</Text>}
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
    backgroundColor: Colors.streak + '1a',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.streak + '60',
    gap: 5,
  },
  fire: {
    fontSize: 13,
  },
  number: {
    fontFamily: Typography.fontDisplay,
    color: Colors.streak,
    fontSize: 13,
  },
  text: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: 11,
  },
})
