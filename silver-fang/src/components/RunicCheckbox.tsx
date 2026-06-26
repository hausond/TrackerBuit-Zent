import React, { useEffect, useRef } from 'react'
import { TouchableOpacity, StyleSheet, View, Animated } from 'react-native'
import { Colors } from '../theme/colors'

interface Props {
  checked: boolean
  onPress: () => void
  size?: number
  accentColor?: string
}

export function RunicCheckbox({ checked, onPress, size = 22, accentColor }: Props) {
  const accent = accentColor ?? Colors.success
  const anim = useRef(new Animated.Value(checked ? 1 : 0)).current

  useEffect(() => {
    Animated.timing(anim, {
      toValue: checked ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start()
  }, [checked, anim])

  const borderColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.bronze, accent],
  })
  const bgColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.bronze + '10', accent + '30'],
  })
  const innerScale = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  })

  const corners = [
    { top: -2.5, left: -2.5 },
    { top: -2.5, right: -2.5 },
    { bottom: -2.5, left: -2.5 },
    { bottom: -2.5, right: -2.5 },
  ]

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.hitbox}>
      <Animated.View
        style={[
          styles.diamond,
          {
            width: size,
            height: size,
            borderColor,
            backgroundColor: bgColor,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.inner,
            {
              backgroundColor: accent,
              transform: [{ scale: innerScale }],
            },
          ]}
        />
        {!checked &&
          corners.map((pos, idx) => (
            <View
              key={idx}
              style={[
                styles.cornerDot,
                pos,
                { borderColor: Colors.bronze + '80', backgroundColor: Colors.background },
              ]}
            />
          ))}
      </Animated.View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  hitbox: {
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diamond: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    transform: [{ rotate: '45deg' }],
  },
  inner: {
    width: 9,
    height: 9,
    borderRadius: 1,
  },
  cornerDot: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderWidth: 1,
  },
})
