import { TextStyle } from 'react-native'

export const Typography = {
  fontDisplay: 'Cinzel_700Bold',
  fontDisplayRegular: 'Cinzel_400Regular',
  fontBody: 'CrimsonText_400Regular',
  fontBodyItalic: 'CrimsonText_400Italic',
  fontBodyBold: 'CrimsonText_600SemiBold',

  sizeDisplay: 28,
  sizeTitle: 22,
  sizeSubtitle: 18,
  sizeBody: 16,
  sizeSmall: 14,
  sizeTiny: 12,
}

export const TextPresets: Record<string, TextStyle> = {
  sectionLabel: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 9,
    letterSpacing: 3,
    color: '#a08020',
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontFamily: Typography.fontDisplay,
    fontSize: 19,
    letterSpacing: 1,
    color: '#f0c040',
  },
  bodyItalic: {
    fontFamily: Typography.fontBodyItalic,
    fontSize: 14,
    color: '#9a8060',
    fontStyle: 'italic',
  },
  bodyText: {
    fontFamily: Typography.fontBody,
    fontSize: 14,
    color: '#e8d5b0',
  },
  statValue: {
    fontFamily: Typography.fontDisplay,
    fontSize: 22,
    color: '#f0c040',
  },
  statLabel: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 8,
    letterSpacing: 2,
    color: '#a08020',
    textTransform: 'uppercase',
  },
}
