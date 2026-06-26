import React from 'react'
import { Animated, StyleSheet, Text } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { useXpFloat } from '../theme/animations'

interface Props {
  amount: number
  color?: string
  offsetIndex?: number
  onDone?: () => void
}

export function XpFloat({ amount, color, offsetIndex = 0, onDone }: Props) {
  const col = color ?? Colors.gold
  const anim = useXpFloat(1200, onDone)

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.float,
        { bottom: 110 + offsetIndex * 28, shadowColor: col },
        anim.style,
      ]}
    >
      <Text style={[styles.text, { color: col, textShadowColor: col }]}>
        +{amount} XP
      </Text>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  float: {
    position: 'absolute',
    right: 24,
    zIndex: 400,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
  },
  text: {
    fontFamily: Typography.fontDisplay,
    fontSize: 18,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
})
