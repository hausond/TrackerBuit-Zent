import React, { useEffect, useState } from 'react'
import { View, ActivityIndicator } from 'react-native'
import { useCharacter } from '../hooks/useCharacter'
import { ProgressProvider } from '../context/ProgressContext'
import { CharacterSelectScreen } from '../screens/CharacterSelectScreen'
import { TabNavigator } from './TabNavigator'
import { storageGet, STORAGE_KEYS } from '../store/storage'
import { BYUT_NUTRITION } from '../data/byut-nutrition'
import { ZENT_NUTRITION } from '../data/zent-nutrition'
import { getWorkoutForDay } from '../data/byut-program'
import { getWorkoutForDayZent } from '../data/zent-program'
import { WorkoutDay } from '../data/byut-program'
import { useNotifications } from '../hooks/useNotifications'
import { Colors } from '../theme/colors'

export function RootNavigator() {
  const { characterId, character, loading, selectCharacter } = useCharacter()
  const [startDate, setStartDate] = useState<string | null>(null)
  const [dateLoaded, setDateLoaded] = useState(false)

  useNotifications(characterId)

  useEffect(() => {
    if (characterId) {
      storageGet<string>(STORAGE_KEYS.START_DATE).then((d) => {
        setStartDate(d)
        setDateLoaded(true)
      })
    }
  }, [characterId])

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={Colors.gold} size="large" />
      </View>
    )
  }

  if (!characterId || !character) {
    return <CharacterSelectScreen onSelect={selectCharacter} />
  }

  if (!dateLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={Colors.gold} size="large" />
      </View>
    )
  }

  const today = new Date().toISOString().split('T')[0]
  const sd = startDate ?? today

  const workout: WorkoutDay = (
    characterId === 'byut'
      ? getWorkoutForDay(sd, today)
      : getWorkoutForDayZent(sd, today)
  ) ?? { dayOfWeek: 6, dndName: 'Полный отдых', type: 'rest', exercises: [] }

  const meals = characterId === 'byut' ? BYUT_NUTRITION : ZENT_NUTRITION

  return (
    <ProgressProvider characterId={characterId}>
      <TabNavigator character={character} workout={workout} meals={meals} />
    </ProgressProvider>
  )
}
