import React from 'react'
import { View, StyleSheet, Animated } from 'react-native'
import { usePulse } from '../theme/animations'

interface Props {
  count?: number
  style?: object
}

export function StarField({ count = 28, style }: Props) {
  return (
    <View style={[styles.field, style]} pointerEvents="none">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} seed={i} />
      ))}
    </View>
  )
}

function Star({ seed }: { seed: number }) {
  const left = ((seed * 37 + 11) % 100) + '%'
  const top = ((seed * 71 + 23) % 100) + '%'
  const duration = 1600 + ((seed * 97) % 1800)
  const size = 1 + ((seed * 13) % 3)
  const pulse = usePulse(0.25, 1, duration)

  return (
    <Animated.View
      style={[
        styles.star,
        {
          left: left as any,
          top: top as any,
          width: size,
          height: size,
          borderRadius: size / 2,
          opacity: pulse,
        },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  field: {
    ...StyleSheet.absoluteFillObject,
  },
  star: {
    position: 'absolute',
    backgroundColor: '#f0c040',
  },
})
