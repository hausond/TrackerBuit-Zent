import React from 'react'
import { View, StyleSheet, ViewStyle } from 'react-native'
import { Colors } from '../theme/colors'
import { Spacing } from '../theme/spacing'

interface Props {
  children: React.ReactNode
  style?: ViewStyle
  accent?: string
}

export function DndCard({ children, style, accent }: Props) {
  return (
    <View style={[styles.card, accent ? { borderColor: accent } : undefined, style]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 8,
    padding: Spacing.lg,
    shadowColor: Colors.borderBronze,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
})
