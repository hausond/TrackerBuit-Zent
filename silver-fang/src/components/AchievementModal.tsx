import React, { useEffect, useRef } from 'react'
import { Modal, View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native'
import { Achievement } from '../data/achievements'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  achievement: Achievement | null
  onDismiss: () => void
}

export function AchievementModal({ achievement, onDismiss }: Props) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current
  const opacityAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (achievement) {
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 50, friction: 8 }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start()
    } else {
      scaleAnim.setValue(0.8)
      opacityAnim.setValue(0)
    }
  }, [achievement])

  if (!achievement) return null

  return (
    <Modal transparent visible={!!achievement} onRequestClose={onDismiss}>
      <View style={styles.overlay}>
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }], opacity: opacityAnim }]}>
          <Text style={styles.guildLabel}>— Серебряный Клык —</Text>
          <Text style={styles.icon}>{achievement.icon}</Text>
          <Text style={styles.title}>{achievement.name}</Text>
          <View style={styles.divider} />
          <Text style={styles.loreText}>{achievement.loreText}</Text>
          <TouchableOpacity style={styles.button} onPress={onDismiss} activeOpacity={0.7}>
            <Text style={styles.buttonText}>Принять</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.gold,
    borderRadius: 12,
    padding: Spacing.xl,
    alignItems: 'center',
    maxWidth: 320,
    width: '85%',
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  guildLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    letterSpacing: 3,
    marginBottom: Spacing.md,
  },
  icon: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  title: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeTitle,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderBronze,
    width: '80%',
    marginBottom: Spacing.md,
  },
  loreText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: Typography.sizeBody,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  button: {
    backgroundColor: Colors.gold,
    borderRadius: 6,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  buttonText: {
    fontFamily: Typography.fontDisplay,
    color: Colors.background,
    fontSize: Typography.sizeBody,
    letterSpacing: 1,
  },
})
