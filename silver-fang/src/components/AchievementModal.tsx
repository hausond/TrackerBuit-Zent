import React, { useEffect, useRef } from 'react'
import { Modal, View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native'
import { Achievement } from '../data/achievements'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { OrnamentDivider } from './OrnamentDivider'

interface Props {
  achievement: Achievement | null
  unlockedDate?: string | null
  locked?: boolean
  onDismiss: () => void
}

export function AchievementModal({
  achievement,
  unlockedDate,
  locked = false,
  onDismiss,
}: Props) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current
  const opacityAnim = useRef(new Animated.Value(0)).current
  const iconScale = useRef(new Animated.Value(0.5)).current

  useEffect(() => {
    if (achievement) {
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 50, friction: 8 }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start()

      if (!locked) {
        iconScale.setValue(0.5)
        Animated.sequence([
          Animated.timing(iconScale, {
            toValue: 1.15,
            duration: 320,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.spring(iconScale, {
            toValue: 1,
            friction: 5,
            tension: 80,
            useNativeDriver: true,
          }),
        ]).start()
      } else {
        iconScale.setValue(1)
      }
    } else {
      scaleAnim.setValue(0.8)
      opacityAnim.setValue(0)
      iconScale.setValue(0.5)
    }
  }, [achievement, locked, opacityAnim, scaleAnim, iconScale])

  if (!achievement) return null

  const formattedDate = unlockedDate
    ? new Date(unlockedDate).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null

  return (
    <Modal transparent visible={!!achievement} onRequestClose={onDismiss}>
      <View style={styles.overlay}>
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }], opacity: opacityAnim }]}>
          <Text style={styles.guildLabel}>Серебряный Клык</Text>
          <Animated.Text style={[styles.icon, { transform: [{ scale: iconScale }] }]}>
            {achievement.icon}
          </Animated.Text>
          <Text style={styles.title}>{achievement.name}</Text>
          <OrnamentDivider accentColor={Colors.gold} compact />
          <Text style={styles.loreText}>{achievement.loreText}</Text>

          {locked ? (
            <Text style={styles.lockedText}>🔒 Ещё не разблокировано</Text>
          ) : formattedDate ? (
            <Text style={styles.dateText}>Получено: {formattedDate}</Text>
          ) : (
            <Text style={styles.dateText}>Получено сегодня</Text>
          )}

          <TouchableOpacity style={styles.button} onPress={onDismiss} activeOpacity={0.7}>
            <Text style={styles.buttonText}>{locked ? 'Назад' : 'Принять'}</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  card: {
    backgroundColor: '#4b3620',
    borderWidth: 2,
    borderColor: Colors.gold,
    borderRadius: 18,
    padding: Spacing.xl,
    alignItems: 'center',
    maxWidth: 340,
    width: '100%',
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 10,
  },
  guildLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  icon: {
    fontSize: 48,
    marginTop: Spacing.sm,
  },
  title: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeTitle,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  loreText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: Typography.sizeBody,
    textAlign: 'center',
    lineHeight: 24,
  },
  lockedText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    marginTop: Spacing.lg,
  },
  dateText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.goldDim,
    fontSize: Typography.sizeSmall,
    marginTop: Spacing.lg,
    textAlign: 'center',
  },
  button: {
    backgroundColor: Colors.gold,
    borderRadius: 8,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    marginTop: Spacing.xl,
  },
  buttonText: {
    fontFamily: Typography.fontDisplay,
    color: Colors.background,
    fontSize: Typography.sizeBody,
    letterSpacing: 1,
  },
})
