import React from 'react'
import { View, StyleSheet } from 'react-native'
import { XpFloat } from './XpFloat'

export interface XpFloatEntry {
  id: number
  amount: number
  color?: string
}

interface Props {
  floats: XpFloatEntry[]
  onDone: (id: number) => void
}

export function XpFloatsOverlay({ floats, onDone }: Props) {
  return (
    <View style={styles.overlay} pointerEvents="none">
      {floats.map((entry, index) => (
        <XpFloat
          key={entry.id}
          amount={entry.amount}
          color={entry.color}
          offsetIndex={index}
          onDone={() => onDone(entry.id)}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
})
