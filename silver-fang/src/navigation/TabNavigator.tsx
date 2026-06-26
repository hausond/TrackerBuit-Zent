import React from 'react'
import { createMaterialTopTabNavigator, MaterialTopTabBarProps } from '@react-navigation/material-top-tabs'
import { CharacterData } from '../data/characters'
import { WorkoutDay } from '../data/byut-program'
import { Meal } from '../data/byut-nutrition'
import { HomeScreen } from '../screens/HomeScreen'
import { WorkoutScreen } from '../screens/WorkoutScreen'
import { NutritionScreen } from '../screens/NutritionScreen'
import { QuestsScreen } from '../screens/QuestsScreen'
import { ProfileScreen } from '../screens/ProfileScreen'
import { CustomBottomNav } from '../components/CustomBottomNav'

export type TabParamList = {
  Home: undefined
  Workout: undefined
  Nutrition: undefined
  Quests: undefined
  Profile: undefined
}

const Tab = createMaterialTopTabNavigator<TabParamList>()

interface Props {
  character: CharacterData
  workout: WorkoutDay
  meals: Meal[]
}

export function TabNavigator({ character, workout, meals }: Props) {
  return (
    <Tab.Navigator
      tabBarPosition="bottom"
      initialRouteName="Home"
      screenOptions={{
        swipeEnabled: true,
        animationEnabled: true,
        lazy: false,
      }}
      tabBar={(props: MaterialTopTabBarProps) => (
        <CustomBottomNav state={props.state} navigation={props.navigation} character={character} />
      )}
    >
      <Tab.Screen name="Home">
        {() => <HomeScreen character={character} workout={workout} meals={meals} />}
      </Tab.Screen>

      <Tab.Screen name="Workout">
        {() => <WorkoutScreen character={character} workout={workout} />}
      </Tab.Screen>

      <Tab.Screen name="Nutrition">
        {() => <NutritionScreen character={character} meals={meals} />}
      </Tab.Screen>

      <Tab.Screen name="Quests">
        {() => <QuestsScreen character={character} />}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {() => <ProfileScreen character={character} />}
      </Tab.Screen>
    </Tab.Navigator>
  )
}
