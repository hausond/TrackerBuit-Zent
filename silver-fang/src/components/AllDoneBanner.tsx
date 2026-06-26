import React from 'react'
import { View, Text, StyleSheet, Animated } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { useSlideUp } from '../theme/animations'

interface Props {
  quote?: string
}

export function AllDoneBanner({ quote }: Props) {
  const anim = useSlideUp(20, 350)
  return (
    <Animated.View style={[styles.banner, anim.style]}>
      <Text style={styles.title}>⚔  ЛЕГЕНДА ДНЯ ВЫПОЛНЕНА  ⚔</Text>
      {quote ? <Text style={styles.quote}>«{quote}»</Text> : null}
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  banner: {
    borderWidth: 1,
    borderColor: Colors.success + '80',
    backgroundColor: Colors.success + '18',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    shadowColor: Colors.success,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 3,
  },
  title: {
    fontFamily: Typography.fontDisplay,
    fontSize: 13,
    letterSpacing: 2,
    color: Colors.success,
    textAlign: 'center',
  },
  quote: {
    marginTop: 6,
    fontFamily: Typography.fontBodyItalic,
    fontSize: 13,
    color: Colors.text,
    textAlign: 'center',
  },
})
