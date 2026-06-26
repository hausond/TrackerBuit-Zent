import React, { useEffect, useState } from 'react'
import { View, ActivityIndicator } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack'
import { useCharacter } from '../hooks/useCharacter'
import { ProgressProvider, useProgressContext } from '../context/ProgressContext'
import { CharacterSelectScreen } from '../screens/CharacterSelectScreen'
import { TabNavigator } from './TabNavigator'
import { XpFloatsOverlay } from '../components/XpFloatsOverlay'
import { CharacterData } from '../data/characters'
import { Meal } from '../data/byut-nutrition'
import { storageGet, STORAGE_KEYS } from '../store/storage'
import { BYUT_NUTRITION } from '../data/byut-nutrition'
import { ZENT_NUTRITION } from '../data/zent-nutrition'
import { getWorkoutForDay, WorkoutDay } from '../data/byut-program'
import { getWorkoutForDayZent } from '../data/zent-program'
import { useNotifications } from '../hooks/useNotifications'
import { Colors } from '../theme/colors'
import { getTodayLocal } from '../utils/date'

type RootStackParamList = {
  CharacterSelect: undefined
  Tabs: undefined
}

const Stack = createStackNavigator<RootStackParamList>()

function LoadingScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator color={Colors.gold} size="large" />
    </View>
  )
}

interface TabsHostProps {
  character: CharacterData
  workout: WorkoutDay
  meals: Meal[]
}

function TabsHost({ character, workout, meals }: TabsHostProps) {
  const { xpFloats, dismissXpFloat } = useProgressContext()

  return (
    <View style={{ flex: 1 }}>
      <TabNavigator character={character} workout={workout} meals={meals} />
      <XpFloatsOverlay floats={xpFloats} onDone={dismissXpFloat} />
    </View>
  )
}

export function RootNavigator() {
  const { characterId, character, loading, selectCharacter } = useCharacter()
  const [startDate, setStartDate] = useState<string | null>(null)
  const [dateLoaded, setDateLoaded] = useState(false)

  useNotifications(characterId)

  useEffect(() => {
    if (!characterId) {
      setStartDate(null)
      setDateLoaded(true)
      return
    }

    const loadStartDate = async () => {
      const savedStartDate = await storageGet<string>(STORAGE_KEYS.START_DATE)
      setStartDate(savedStartDate)
      setDateLoaded(true)
    }

    setDateLoaded(false)
    void loadStartDate()
  }, [characterId])

  if (loading || (characterId && !dateLoaded)) {
    return <LoadingScreen />
  }

  const today = getTodayLocal()
  const normalizedStartDate = startDate ?? today
  const workout: WorkoutDay = (
    characterId === 'byut'
      ? getWorkoutForDay(normalizedStartDate, today)
      : getWorkoutForDayZent(normalizedStartDate, today)
  ) ?? {
    dayOfWeek: 6,
    dndName: 'Полный отдых',
    type: 'rest',
    exercises: [],
  }

  const meals = characterId === 'byut' ? BYUT_NUTRITION : ZENT_NUTRITION

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!characterId || !character ? (
        <Stack.Screen name="CharacterSelect">
          {() => <CharacterSelectScreen onSelect={selectCharacter} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen name="Tabs">
          {() => (
            <ProgressProvider characterId={characterId}>
              <TabsHost character={character} workout={workout} meals={meals} />
            </ProgressProvider>
          )}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  )
}
