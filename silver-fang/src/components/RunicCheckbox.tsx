import React from 'react'
import { TouchableOpacity, StyleSheet, Animated, View } from 'react-native'
import { Colors } from '../theme/colors'

interface Props {
  checked: boolean
  onPress: () => void
  size?: number
  accentColor?: string
}

export function RunicCheckbox({ checked, onPress, size = 26, accentColor }: Props) {
  const accent = accentColor ?? Colors.gold

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, { width: size, height: size, borderColor: checked ? accent : Colors.borderBronze, backgroundColor: checked ? accent : Colors.surface }]}
      activeOpacity={0.7}
    >
      {checked && (
        <View style={styles.innerCheck}>
          {/* Руническая отметка */}
          <View style={[styles.checkLine1, { backgroundColor: Colors.background }]} />
          <View style={[styles.checkLine2, { backgroundColor: Colors.background }]} />
        </View>
      )}
      {!checked && (
        <>
          <View style={[styles.runeTopLeft, { borderColor: Colors.borderBronze }]} />
          <View style={[styles.runeBottomRight, { borderColor: Colors.borderBronze }]} />
        </>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  innerCheck: {
    width: '60%',
    height: '60%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  checkLine1: {
    position: 'absolute',
    width: 2,
    height: '100%',
    transform: [{ rotate: '45deg' }],
  },
  checkLine2: {
    position: 'absolute',
    width: 2,
    height: '100%',
    transform: [{ rotate: '-45deg' }],
  },
  runeTopLeft: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 5,
    height: 5,
    borderTopWidth: 1,
    borderLeftWidth: 1,
  },
  runeBottomRight: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 5,
    height: 5,
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },
})
