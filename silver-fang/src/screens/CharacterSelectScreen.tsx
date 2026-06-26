import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CharacterId, CHARACTERS } from '../data/characters'
import { CharacterPortrait } from '../components/CharacterPortrait'
import { OrnamentDivider } from '../components/OrnamentDivider'
import { StarField } from '../components/StarField'
import { CharacterQuotePopup } from '../components/CharacterQuotePopup'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { useFadeIn, useSlideUp } from '../theme/animations'

const { width } = Dimensions.get('window')

interface Props {
  onSelect: (id: CharacterId) => void
}

export function CharacterSelectScreen({ onSelect }: Props) {
  const [selectedChar, setSelectedChar] = useState<CharacterId | null>(null)
  const [popupChar, setPopupChar] = useState<CharacterId | null>(null)
  const fade = useFadeIn(300)
  const slide = useSlideUp(20, 400)

  const handleCardTap = (id: CharacterId) => {
    setSelectedChar(id)
    setTimeout(() => setPopupChar(id), 180)
  }

  const handleAccept = () => {
    if (selectedChar) {
      onSelect(selectedChar)
    }
    setPopupChar(null)
  }

  const popupCharacter = popupChar ? CHARACTERS[popupChar] : null

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <StarField count={28} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Animated.View style={[styles.titleBlock, fade.style, slide.style]}>
            <Text style={styles.guild}>Гильдия Серебряный Клык</Text>
            <Text style={styles.title}>Выбери своего наставника</Text>
            <OrnamentDivider compact />
            <Text style={styles.subtitle}>
              Контракт заключается один раз. Выбери того, чьим голосом будет звучать весь твой путь.
            </Text>
          </Animated.View>

          <View style={styles.cards}>
            {(['byut', 'zent'] as CharacterId[]).map((id) => {
              const item = CHARACTERS[id]
              const isSelected = selectedChar === id

              return (
                <TouchableOpacity
                  key={id}
                  onPress={() => handleCardTap(id)}
                  activeOpacity={0.85}
                  style={[
                    styles.charCard,
                    {
                      borderColor: isSelected ? item.accentColor : Colors.bronze + '60',
                      shadowColor: isSelected ? item.accentColor : '#000',
                      shadowOpacity: isSelected ? 0.5 : 0.35,
                      shadowRadius: isSelected ? 16 : 8,
                      backgroundColor: isSelected ? item.accentColor + '14' : 'rgba(45, 31, 14, 0.92)',
                    },
                  ]}
                >
                  <CharacterPortrait character={id} size={120} showLabel={false} />
                  <View style={[styles.classTag, { backgroundColor: item.accentColor }]}>
                    <Text style={styles.classText}>{item.className}</Text>
                  </View>
                  <Text style={[styles.charName, { color: item.accentColor }]}>{item.name}</Text>
                  <Text style={styles.charRace}>{item.race}</Text>
                  <OrnamentDivider compact accentColor={item.accentColor} />
                  <Text style={styles.charLore} numberOfLines={3}>
                    {item.shortLore}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </View>

          <View style={styles.warning}>
            <Text style={styles.warningText}>
              Выбор сохраняется в приложении и после первого контракта экран больше не откроется сам по себе.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>

      {popupCharacter && (
        <CharacterQuotePopup
          character={popupChar}
          quote={popupCharacter.quotes.greeting}
          visible={!!popupChar}
          onClose={() => {
            setPopupChar(null)
            setSelectedChar(null)
          }}
          ctaLabel="Принять контракт"
          onCta={handleAccept}
        />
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
    fontSize: 10,
    letterSpacing: 4,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 26,
    letterSpacing: 1,
    textAlign: 'center',
    lineHeight: 32,
    textShadowColor: Colors.gold + '50',
    textShadowRadius: 14,
    textShadowOffset: { width: 0, height: 0 },
  },
  subtitle: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 22,
    marginTop: 4,
  },
  cards: {
    flexDirection: width < 380 ? 'column' : 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  charCard: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 14,
    padding: Spacing.md,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  classTag: {
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  classText: {
    fontFamily: Typography.fontDisplayRegular,
    color: '#fff',
    fontSize: 10,
    letterSpacing: 1.5,
  },
  charName: {
    fontFamily: Typography.fontDisplay,
    fontSize: 20,
    marginBottom: 2,
  },
  charRace: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 12,
  },
  charLore: {
    fontFamily: Typography.fontBody,
    color: Colors.text,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    minHeight: 56,
  },
  warning: {
    marginTop: Spacing.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.bronze + '55',
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  warningText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
})
