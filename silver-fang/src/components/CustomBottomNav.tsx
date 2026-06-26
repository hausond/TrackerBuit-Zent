import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { CharacterData } from '../data/characters'

const TAB_META: Record<string, { emoji: string; label: string }> = {
  Home: { emoji: '🏰', label: 'Главная' },
  Workout: { emoji: '⚔️', label: 'Тренировка' },
  Nutrition: { emoji: '🍽️', label: 'Рацион' },
  Quests: { emoji: '🗺️', label: 'Квесты' },
  Profile: { emoji: '🛡️', label: 'Профиль' },
}

interface Route {
  key: string
  name: string
}

interface NavState {
  index: number
  routes: Route[]
}

interface Props {
  state: NavState
  navigation: { navigate: (name: string) => void }
  character?: CharacterData
}

export function CustomBottomNav({ state, navigation, character }: Props) {
  const accent = character?.accentColor ?? Colors.gold
  return (
    <View style={styles.bar}>
      {state.routes.map((route, index) => {
        const meta = TAB_META[route.name] ?? { emoji: '•', label: route.name }
        const focused = state.index === index

        const onPress = () => {
          if (focused) return
          navigation.navigate(route.name)
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tab}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.emoji,
                {
                  opacity: focused ? 1 : 0.5,
                  textShadowColor: focused ? accent : 'transparent',
                },
              ]}
            >
              {meta.emoji}
            </Text>
            <Text
              style={[
                styles.label,
                { color: focused ? accent : Colors.textDim },
              ]}
            >
              {meta.label}
            </Text>
            {focused ? (
              <View style={[styles.underline, { backgroundColor: accent }]} />
            ) : null}
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopColor: Colors.bronze + '55',
    borderTopWidth: 1,
    paddingBottom: 10,
    paddingTop: 6,
    minHeight: 64,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    position: 'relative',
  },
  emoji: {
    fontSize: 20,
    textShadowRadius: 8,
    textShadowOffset: { width: 0, height: 0 },
  },
  label: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 9,
    letterSpacing: 1.2,
    marginTop: 2,
  },
  underline: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    width: '40%',
    borderRadius: 1,
  },
})
