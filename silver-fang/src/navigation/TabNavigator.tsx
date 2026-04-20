import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Text, View, StyleSheet } from 'react-native'
import { CharacterData } from '../data/characters'
import { WorkoutDay } from '../data/byut-program'
import { Meal } from '../data/byut-nutrition'
import { HomeScreen } from '../screens/HomeScreen'
import { WorkoutScreen } from '../screens/WorkoutScreen'
import { NutritionScreen } from '../screens/NutritionScreen'
import { QuestsScreen } from '../screens/QuestsScreen'
import { ProfileScreen } from '../screens/ProfileScreen'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'

export type TabParamList = {
  Home: undefined
  Workout: undefined
  Nutrition: undefined
  Quests: undefined
  Profile: undefined
}

const Tab = createBottomTabNavigator<TabParamList>()

interface Props {
  character: CharacterData
  workout: WorkoutDay
  meals: Meal[]
}

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={styles.tabIcon}>
      <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>{emoji}</Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{label}</Text>
    </View>
  )
}

export function TabNavigator({ character, workout, meals }: Props) {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, tabBarStyle: styles.tabBar, tabBarShowLabel: false }}
    >
      <Tab.Screen
        name="Home"
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📜" label="Квест" focused={focused} /> }}
      >
        {() => <HomeScreen character={character} workout={workout} meals={meals} />}
      </Tab.Screen>

      <Tab.Screen
        name="Workout"
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="⚔️" label="Тренировка" focused={focused} /> }}
      >
        {() => <WorkoutScreen character={character} workout={workout} />}
      </Tab.Screen>

      <Tab.Screen
        name="Nutrition"
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🍽️" label="Рацион" focused={focused} /> }}
      >
        {() => <NutritionScreen character={character} meals={meals} />}
      </Tab.Screen>

      <Tab.Screen
        name="Quests"
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🗺️" label="Квесты" focused={focused} /> }}
      >
        {() => <QuestsScreen character={character} />}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🛡️" label="Профиль" focused={focused} /> }}
      >
        {() => <ProfileScreen character={character} />}
      </Tab.Screen>
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopColor: Colors.borderBronze,
    borderTopWidth: 1,
    height: 64,
    paddingBottom: 8,
    paddingTop: 4,
  },
  tabIcon: { alignItems: 'center', justifyContent: 'center', paddingTop: 4 },
  tabEmoji: { fontSize: 20, opacity: 0.45 },
  tabEmojiActive: { opacity: 1 },
  tabLabel: { fontFamily: Typography.fontBody, color: Colors.textDim, fontSize: 9, marginTop: 2 },
  tabLabelActive: { color: Colors.gold },
})
