import React from 'react'
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native'
import { Colors } from '../theme/colors'
import { Spacing } from '../theme/spacing'

interface Props {
  children: React.ReactNode
  style?: StyleProp<ViewStyle>
  accent?: string
  padding?: number
}

export function DndCard({ children, style, accent, padding }: Props) {
  const accentColor = accent ?? Colors.bronze
  return (
    <View
      style={[
        styles.card,
        { borderColor: accentColor + '80' },
        padding !== undefined ? { padding } : null,
        style,
      ]}
    >
      <CornerOrnament position="topLeft" color={accentColor} />
      <CornerOrnament position="topRight" color={accentColor} />
      <CornerOrnament position="bottomLeft" color={accentColor} />
      <CornerOrnament position="bottomRight" color={accentColor} />
      {children}
    </View>
  )
}

type Pos = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'

function CornerOrnament({ position, color }: { position: Pos; color: string }) {
  const base: ViewStyle = {
    position: 'absolute',
    width: 10,
    height: 10,
  }
  const style: ViewStyle = { ...base }
  if (position === 'topLeft') {
    style.top = 5
    style.left = 5
    style.borderTopWidth = 1
    style.borderLeftWidth = 1
  } else if (position === 'topRight') {
    style.top = 5
    style.right = 5
    style.borderTopWidth = 1
    style.borderRightWidth = 1
  } else if (position === 'bottomLeft') {
    style.bottom = 5
    style.left = 5
    style.borderBottomWidth = 1
    style.borderLeftWidth = 1
  } else {
    style.bottom = 5
    style.right = 5
    style.borderBottomWidth = 1
    style.borderRightWidth = 1
  }
  style.borderColor = color
  return <View style={style} pointerEvents="none" />
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderRadius: 8,
    padding: Spacing.lg,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 4,
  },
})
