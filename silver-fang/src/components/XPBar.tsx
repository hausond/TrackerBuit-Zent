import React, { useEffect, useRef } from 'react'
import { View, Text, StyleSheet, Animated } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  current: number
  needed: number
  level: number
  rankName: string
  rankIcon: string
}

export function XPBar({ current, needed, level, rankName, rankIcon }: Props) {
  const animWidth = useRef(new Animated.Value(0)).current
  const ratio = needed > 0 ? Math.min(current / needed, 1) : 0

  useEffect(() => {
    Animated.timing(animWidth, {
      toValue: ratio,
      duration: 600,
      useNativeDriver: false,
    }).start()
  }, [ratio])

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.rankText}>{rankIcon} {rankName} · Ур. {level}</Text>
        <Text style={styles.xpText}>{current} / {needed} XP</Text>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: animWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
        {/* Засечки */}
        {[0.25, 0.5, 0.75].map((tick) => (
          <View key={tick} style={[styles.tick, { left: `${tick * 100}%` as any }]} />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  rankText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.gold,
    fontSize: Typography.sizeSmall,
  },
  xpText: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
  },
  track: {
    height: 12,
    backgroundColor: Colors.surfaceLight,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    overflow: 'hidden',
    position: 'relative',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.gold,
    borderRadius: 6,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  tick: {
    position: 'absolute',
    top: 0,
    width: 1,
    height: '100%',
    backgroundColor: Colors.background,
    opacity: 0.4,
  },
})
