import React, { useEffect, useRef } from 'react'
import { Modal, View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native'
import { CharacterData } from '../data/characters'
import { getRankForLevel } from '../data/ranks'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

export interface LevelUpInfo {
  level: number
  isRankUp: boolean
}

interface Props {
  levelUp: LevelUpInfo | null
  character: CharacterData
  onDismiss: () => void
}

export function LevelUpModal({ levelUp, character, onDismiss }: Props) {
  const scaleAnim  = useRef(new Animated.Value(0.75)).current
  const opacityAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (levelUp) {
      Animated.parallel([
        Animated.spring(scaleAnim,  { toValue: 1, useNativeDriver: true, tension: 45, friction: 7 }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start()
    } else {
      scaleAnim.setValue(0.75)
      opacityAnim.setValue(0)
    }
  }, [levelUp])

  if (!levelUp) return null

  const rank = getRankForLevel(levelUp.level)

  return (
    <Modal transparent visible animationType="none" onRequestClose={onDismiss}>
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.card,
            levelUp.isRankUp && styles.cardRankUp,
            { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
          ]}
        >
          <Text style={styles.guildLabel}>— Серебряный Клык —</Text>

          {levelUp.isRankUp ? (
            <>
              <Text style={styles.bigEmoji}>{rank.icon}</Text>
              <Text style={styles.rankUpBadge}>НОВЫЙ РАНГ</Text>
              <Text style={[styles.rankName, { color: character.accentColor }]}>{rank.name}</Text>
            </>
          ) : (
            <Text style={styles.bigEmoji}>⬆️</Text>
          )}

          <Text style={styles.levelLine}>Уровень {levelUp.level}</Text>
          <View style={styles.divider} />
          <Text style={styles.quote}>«{character.quotes.levelUp}»</Text>
          <Text style={[styles.charName, { color: character.accentColor }]}>— {character.name}</Text>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: character.accentColor }]}
            onPress={onDismiss}
            activeOpacity={0.75}
          >
            <Text style={styles.buttonText}>Вперёд</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.borderBronze,
    borderRadius: 14,
    padding: Spacing.xl,
    alignItems: 'center',
    maxWidth: 320,
    width: '85%',
    elevation: 10,
  },
  cardRankUp: {
    borderColor: Colors.gold,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 24,
  },
  guildLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    letterSpacing: 3,
    marginBottom: Spacing.md,
  },
  bigEmoji: {
    fontSize: 52,
    marginBottom: Spacing.sm,
  },
  rankUpBadge: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeTiny,
    letterSpacing: 4,
    marginBottom: Spacing.xs,
  },
  rankName: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeTitle,
    marginBottom: Spacing.xs,
  },
  levelLine: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeSubtitle,
    marginBottom: Spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderBronze,
    width: '80%',
    marginBottom: Spacing.md,
  },
  quote: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: Typography.sizeBody,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.sm,
  },
  charName: {
    fontFamily: Typography.fontBodyBold,
    fontSize: Typography.sizeSmall,
    marginBottom: Spacing.xl,
  },
  button: {
    borderRadius: 6,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  buttonText: {
    fontFamily: Typography.fontDisplay,
    color: '#fff',
    fontSize: Typography.sizeBody,
    letterSpacing: 1,
  },
})
