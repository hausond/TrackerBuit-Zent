import React from 'react'
import {
  Modal,
  View,
  Text,
  TouchableWithoutFeedback,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native'
import { CHARACTERS, CharacterId } from '../data/characters'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { CharacterPortrait } from './CharacterPortrait'
import { useFadeIn, useSlideUp } from '../theme/animations'

interface Props {
  character: CharacterId | null
  quote: string | null
  visible: boolean
  onClose: () => void
  ctaLabel?: string
  onCta?: () => void
}

export function CharacterQuotePopup({
  character,
  quote,
  visible,
  onClose,
  ctaLabel,
  onCta,
}: Props) {
  if (!character || !quote) return null
  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <PopupInner
              character={character}
              quote={quote}
              ctaLabel={ctaLabel}
              onCta={onCta}
              onClose={onClose}
            />
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )
}

function PopupInner({
  character,
  quote,
  ctaLabel,
  onCta,
  onClose,
}: {
  character: CharacterId
  quote: string
  ctaLabel?: string
  onCta?: () => void
  onClose: () => void
}) {
  const char = CHARACTERS[character]
  const fade = useFadeIn(200)
  const slide = useSlideUp(24, 300)
  return (
    <Animated.View
      style={[
        styles.card,
        { borderColor: char.accentColor + '80', shadowColor: char.accentColor },
        fade.style,
        slide.style,
      ]}
    >
      <View style={styles.row}>
        <CharacterPortrait character={character} size={52} usePhoto={false} showLabel={false} />
        <View style={styles.textCol}>
          <Text style={[styles.titleLine, { color: char.accentColor }]}>
            {char.name.toUpperCase()} · {char.className.toUpperCase()}
          </Text>
          <Text style={styles.quote}>«{quote}»</Text>
        </View>
      </View>

      {ctaLabel && onCta ? (
        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.declineBtn} onPress={onClose} activeOpacity={0.7}>
            <Text style={styles.declineBtnText}>Назад</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.acceptBtn, { backgroundColor: char.accentColor }]}
            onPress={onCta}
            activeOpacity={0.8}
          >
            <Text style={styles.acceptBtnText}>{ctaLabel}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.hint}>нажмите, чтобы закрыть</Text>
      )}
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderRadius: 12,
    padding: 20,
    maxWidth: 380,
    width: '100%',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 40,
    elevation: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  textCol: {
    flex: 1,
    paddingTop: 4,
  },
  titleLine: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 8,
  },
  quote: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  hint: {
    marginTop: 12,
    textAlign: 'right',
    color: Colors.textDim,
    fontSize: 11,
    fontFamily: Typography.fontBody,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
    justifyContent: 'flex-end',
  },
  declineBtn: {
    borderWidth: 1,
    borderColor: Colors.bronze + '70',
    borderRadius: 8,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  declineBtnText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: 13,
  },
  acceptBtn: {
    borderRadius: 8,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  acceptBtnText: {
    fontFamily: Typography.fontDisplay,
    color: '#fff',
    fontSize: 13,
    letterSpacing: 0.5,
  },
})
