import React, { useState } from 'react'
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Dimensions,
  ImageBackground, StatusBar,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CharacterId, CHARACTERS } from '../data/characters'
import { CharacterPortrait } from '../components/CharacterPortrait'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

const { width } = Dimensions.get('window')

interface Props {
  onSelect: (id: CharacterId) => void
}

export function CharacterSelectScreen({ onSelect }: Props) {
  const [dialogChar, setDialogChar] = useState<CharacterId | null>(null)

  const handleCardPress = (id: CharacterId) => {
    setDialogChar(id)
  }

  const handleAccept = () => {
    if (dialogChar) {
      onSelect(dialogChar)
    }
    setDialogChar(null)
  }

  const char = dialogChar ? CHARACTERS[dialogChar] : null

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Заголовок */}
          <View style={styles.titleBlock}>
            <Text style={styles.guild}>⚔ СЕРЕБРЯНЫЙ КЛЫК ⚔</Text>
            <Text style={styles.title}>Выбери своего наставника</Text>
            <View style={styles.titleDivider} />
            <Text style={styles.subtitle}>Твой наставник определит твой путь. Выбор — навсегда.</Text>
          </View>

          {/* Карточки персонажей */}
          <View style={styles.cards}>
            {(['byut', 'zent'] as CharacterId[]).map((id) => {
              const c = CHARACTERS[id]
              return (
                <TouchableOpacity
                  key={id}
                  style={[styles.charCard, { borderColor: c.accentColor }]}
                  onPress={() => handleCardPress(id)}
                  activeOpacity={0.85}
                >
                  <CharacterPortrait character={id} size={110} style={styles.portrait} />
                  <View style={[styles.classTag, { backgroundColor: c.accentColor }]}>
                    <Text style={styles.classText}>{c.className}</Text>
                  </View>
                  <Text style={[styles.charName, { color: c.accentColor }]}>{c.name}</Text>
                  <Text style={styles.charRace}>{c.race}</Text>
                  <View style={styles.loreDivider} />
                  <Text style={styles.charLore}>{c.shortLore}</Text>
                </TouchableOpacity>
              )
            })}
          </View>

          {/* Предупреждение */}
          <View style={styles.warning}>
            <Text style={styles.warningText}>
              Этот выбор нельзя отменить. Твой наставник будет сопровождать тебя весь путь.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Диалог персонажа */}
      {char && (
        <Modal transparent visible={!!dialogChar} onRequestClose={() => setDialogChar(null)}>
          <View style={styles.dialogOverlay}>
            <View style={[styles.dialogBox, { borderColor: char.accentColor }]}>
              <CharacterPortrait character={dialogChar!} size={70} style={styles.dialogPortrait} />
              <Text style={[styles.dialogName, { color: char.accentColor }]}>{char.name}</Text>
              <View style={styles.dialogDivider} />
              <Text style={styles.dialogQuote}>«{char.quotes.greeting}»</Text>
              <View style={styles.dialogButtons}>
                <TouchableOpacity style={styles.declineBtn} onPress={() => setDialogChar(null)} activeOpacity={0.7}>
                  <Text style={styles.declineBtnText}>Назад</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.acceptBtn, { backgroundColor: char.accentColor }]} onPress={handleAccept} activeOpacity={0.7}>
                  <Text style={styles.acceptBtnText}>Принять контракт</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  titleBlock: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  guild: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    letterSpacing: 4,
    marginBottom: Spacing.sm,
  },
  title: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeDisplay,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  titleDivider: {
    height: 1,
    width: 120,
    backgroundColor: Colors.borderBronze,
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    textAlign: 'center',
    maxWidth: 280,
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  charCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderRadius: 10,
    padding: Spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  portrait: {
    marginBottom: Spacing.sm,
  },
  classTag: {
    borderRadius: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    marginBottom: Spacing.sm,
  },
  classText: {
    fontFamily: Typography.fontDisplayRegular,
    color: '#fff',
    fontSize: Typography.sizeTiny,
    letterSpacing: 1,
  },
  charName: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeSubtitle,
    marginBottom: 2,
  },
  charRace: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
    marginBottom: Spacing.sm,
  },
  loreDivider: {
    height: 1,
    backgroundColor: Colors.borderBronze,
    width: '100%',
    marginBottom: Spacing.sm,
    opacity: 0.5,
  },
  charLore: {
    fontFamily: Typography.fontBody,
    color: Colors.text,
    fontSize: Typography.sizeTiny,
    textAlign: 'center',
    lineHeight: 16,
  },
  warning: {
    marginTop: Spacing.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 6,
  },
  warningText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
    textAlign: 'center',
  },
  // Dialog
  dialogOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialogBox: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderRadius: 12,
    padding: Spacing.xl,
    alignItems: 'center',
    width: '85%',
    maxWidth: 340,
  },
  dialogPortrait: {
    marginBottom: Spacing.md,
  },
  dialogName: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeTitle,
    marginBottom: Spacing.sm,
  },
  dialogDivider: {
    height: 1,
    backgroundColor: Colors.borderBronze,
    width: '80%',
    marginBottom: Spacing.md,
  },
  dialogQuote: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: Typography.sizeBody,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  dialogButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  declineBtn: {
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 6,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  declineBtnText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
  },
  acceptBtn: {
    borderRadius: 6,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  acceptBtnText: {
    fontFamily: Typography.fontDisplay,
    color: '#fff',
    fontSize: Typography.sizeSmall,
    letterSpacing: 0.5,
  },
})
