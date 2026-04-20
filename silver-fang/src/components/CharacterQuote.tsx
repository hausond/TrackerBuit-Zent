import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { CharacterData } from '../data/characters'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  character: CharacterData
  quote: string
  small?: boolean
}

export function CharacterQuote({ character, quote, small }: Props) {
  const accentColor = character.accentColor

  return (
    <View style={[styles.container, { borderLeftColor: accentColor }]}>
      <Text style={[styles.characterName, { color: accentColor }, small && styles.nameSmall]}>
        {character.name}:
      </Text>
      <Text style={[styles.quote, small && styles.quoteSmall]}>«{quote}»</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 3,
    paddingLeft: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  characterName: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: Typography.sizeSmall,
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  nameSmall: {
    fontSize: Typography.sizeTiny,
  },
  quote: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: Typography.sizeBody,
    lineHeight: 22,
  },
  quoteSmall: {
    fontSize: Typography.sizeSmall,
    lineHeight: 18,
  },
})
