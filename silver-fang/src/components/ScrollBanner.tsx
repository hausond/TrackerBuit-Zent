import React, { useEffect, useRef } from 'react'
import { Animated, Text, StyleSheet, View } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  visible: boolean
  xpGained?: number
}

export function ScrollBanner({ visible, xpGained }: Props) {
  const translateY = useRef(new Animated.Value(100)).current
  const opacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true, tension: 60, friction: 10 }),
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start()
    } else {
      Animated.parallel([
        Animated.timing(translateY, { toValue: 100, duration: 300, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start()
    }
  }, [visible])

  return (
    <Animated.View style={[styles.banner, { transform: [{ translateY }], opacity }]}>
      <Text style={styles.checkmark}>✓</Text>
      <View>
        <Text style={styles.title}>Задание дня выполнено!</Text>
        {xpGained && <Text style={styles.xp}>+{xpGained} XP бонус</Text>}
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    bottom: 80,
    left: Spacing.lg,
    right: Spacing.lg,
    backgroundColor: Colors.success,
    borderRadius: 10,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
  checkmark: {
    fontSize: 28,
    color: '#fff',
    marginRight: Spacing.md,
  },
  title: {
    fontFamily: Typography.fontDisplay,
    color: '#fff',
    fontSize: Typography.sizeBody,
  },
  xp: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.gold,
    fontSize: Typography.sizeSmall,
  },
})
