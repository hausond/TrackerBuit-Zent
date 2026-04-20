import React, { useEffect, useState } from 'react'
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { CharacterData } from '../data/characters'
import { WorkoutDay } from '../data/byut-program'
import { Meal } from '../data/byut-nutrition'
import { useProgressContext } from '../context/ProgressContext'
import { XPBar } from '../components/XPBar'
import { StreakBadge } from '../components/StreakBadge'
import { CharacterPortrait } from '../components/CharacterPortrait'
import { CharacterQuote } from '../components/CharacterQuote'
import { RunicCheckbox } from '../components/RunicCheckbox'
import { ScrollBanner } from '../components/ScrollBanner'
import { AchievementModal } from '../components/AchievementModal'
import { LevelUpModal } from '../components/LevelUpModal'
import { TabParamList } from '../navigation/TabNavigator'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  character: CharacterData
  workout: WorkoutDay
  meals: Meal[]
}

const MEAL_LABELS: Record<string, string> = {
  breakfast: 'Завтрак',
  lunch: 'Обед',
  dinner: 'Ужин',
  snack: 'Перекус',
}

export function HomeScreen({ character, workout, meals }: Props) {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>()
  const {
    totalXP, currentLevel, rank, xpProgress, xpNeeded,
    todayProgress, newAchievement, dismissAchievement,
    newLevelUp, dismissLevelUp,
    streak, markMeal, markExercise, incrementStreak,
  } = useProgressContext()

  const [showBanner, setShowBanner] = useState(false)
  const [dailyQuote, setDailyQuote] = useState('')

  // Цитата меняется раз в день
  useEffect(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    )
    setDailyQuote(character.dailyQuotes[dayOfYear % character.dailyQuotes.length])
  }, [character.id])

  // Баннер «день выполнен» + серия
  const prevAllDone = React.useRef(false)
  useEffect(() => {
    if (todayProgress?.allDone && !prevAllDone.current) {
      prevAllDone.current = true
      setShowBanner(true)
      incrementStreak()
      const t = setTimeout(() => setShowBanner(false), 3500)
      return () => clearTimeout(t)
    }
  }, [todayProgress?.allDone])

  const workoutDone = todayProgress?.workoutCompleted ?? false
  const mealsCompleted = todayProgress?.mealsCompleted ?? []
  const allMealsDone = mealsCompleted.length >= 4
  const todayXP = todayProgress?.xpEarned ?? 0

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          {/* ── Шапка с портретом и цитатой ── */}
          <View style={styles.header}>
            <CharacterPortrait character={character.id} size={56} />
            <View style={styles.headerQuote}>
              <CharacterQuote character={character} quote={dailyQuote} small />
            </View>
          </View>

          {/* ── XP бар ── */}
          <XPBar
            current={xpProgress}
            needed={xpNeeded}
            level={currentLevel}
            rankName={rank.name}
            rankIcon={rank.icon}
          />

          {/* ── Серия ── */}
          <View style={styles.streakRow}>
            <StreakBadge streak={streak} />
            <Text style={styles.todayXP}>Сегодня: {todayXP} XP</Text>
          </View>

          {/* ── Тренировка ── */}
          <SectionHeader
            title="⚔ Тренировка"
            done={workoutDone}
            onOpen={() => navigation.navigate('Workout')}
            openLabel="Открыть →"
          />
          <View style={styles.card}>
            {workout.type === 'rest' ? (
              <Text style={styles.restText}>
                {workout.dndName} — день отдыха и восстановления.
              </Text>
            ) : (
              <>
                <Text style={[styles.workoutName, { color: character.accentColor }]}>
                  {workout.dndName}
                </Text>
                {workout.exercises.slice(0, 4).map((ex) => (
                  <View key={ex.id} style={styles.exerciseRow}>
                    <RunicCheckbox
                      checked={todayProgress?.exercisesCompleted?.includes(ex.id) ?? false}
                      onPress={() => markExercise(ex.id)}
                      accentColor={character.accentColor}
                      size={22}
                    />
                    <Text
                      style={[
                        styles.exerciseName,
                        (todayProgress?.exercisesCompleted?.includes(ex.id)) && styles.exerciseDone,
                      ]}
                    >
                      {ex.name}
                    </Text>
                    <Text style={styles.exerciseSets}>
                      {ex.sets}×{ex.reps ?? ex.duration}
                    </Text>
                    <Text style={styles.xpHint}>+15</Text>
                  </View>
                ))}
                {workout.exercises.length > 4 && (
                  <Text style={styles.moreExercises}>
                    +{workout.exercises.length - 4} упражнений...
                  </Text>
                )}
                <TouchableOpacity
                  style={[styles.goBtn, workoutDone && styles.goBtnDone]}
                  onPress={() => navigation.navigate('Workout')}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.goBtnText, { color: workoutDone ? Colors.success : character.accentColor }]}>
                    {workoutDone ? '✓ Тренировка завершена' : 'Перейти к тренировке →'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          {/* ── Питание ── */}
          <SectionHeader
            title="🍽 Рацион"
            done={allMealsDone}
            onOpen={() => navigation.navigate('Nutrition')}
            openLabel="Открыть →"
          />
          <View style={styles.card}>
            {meals.map((meal) => {
              const checked = mealsCompleted.includes(meal.id)
              return (
                <View key={meal.id} style={styles.mealRow}>
                  <RunicCheckbox
                    checked={checked}
                    onPress={() => markMeal(meal.id)}
                    accentColor={Colors.success}
                    size={22}
                  />
                  <View style={styles.mealInfo}>
                    <Text style={[styles.mealName, checked && styles.mealDone]}>
                      {meal.dndName}
                    </Text>
                    <Text style={styles.mealMeta}>
                      {MEAL_LABELS[meal.id]} · {meal.nutrition.calories} ккал · +8 XP
                    </Text>
                  </View>
                </View>
              )
            })}
            {allMealsDone && (
              <Text style={styles.allMealsDone}>✓ Весь рацион выполнен! +30 XP бонус</Text>
            )}
          </View>

          {/* ── Итог дня ── */}
          <View style={styles.dayResult}>
            <View>
              <Text style={styles.dayResultLabel}>Заработано сегодня</Text>
              <Text style={styles.dayResultXP}>{todayXP} XP</Text>
            </View>
            {todayProgress?.allDone && (
              <View style={styles.dayCompletedBadge}>
                <Text style={styles.dayCompletedText}>День выполнен!</Text>
              </View>
            )}
          </View>

        </ScrollView>
      </SafeAreaView>

      <ScrollBanner visible={showBanner} xpGained={40} />
      <LevelUpModal levelUp={newLevelUp} character={character} onDismiss={dismissLevelUp} />
      <AchievementModal achievement={newAchievement} onDismiss={dismissAchievement} />
    </View>
  )
}

function SectionHeader({
  title, done, onOpen, openLabel,
}: { title: string; done: boolean; onOpen: () => void; openLabel: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionRight}>
        {done && <Text style={styles.doneMark}>✓ </Text>}
        <TouchableOpacity onPress={onOpen} activeOpacity={0.7}>
          <Text style={styles.openLink}>{openLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  header: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.lg },
  headerQuote: { flex: 1, marginLeft: Spacing.md },

  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
    marginTop: Spacing.sm,
  },
  todayXP: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.gold,
    fontSize: Typography.sizeSmall,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeBody,
    letterSpacing: 0.5,
  },
  sectionRight: { flexDirection: 'row', alignItems: 'center' },
  doneMark: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.success,
    fontSize: Typography.sizeSmall,
  },
  openLink: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.borderBronze,
    fontSize: Typography.sizeSmall,
  },

  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 8,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
  },

  workoutName: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: Typography.sizeSubtitle,
    marginBottom: Spacing.md,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  exerciseName: {
    fontFamily: Typography.fontBody,
    color: Colors.text,
    fontSize: Typography.sizeSmall,
    flex: 1,
    marginLeft: Spacing.sm,
  },
  exerciseDone: {
    color: Colors.textDim,
    textDecorationLine: 'line-through',
  },
  exerciseSets: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
  },
  xpHint: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    marginLeft: Spacing.sm,
    width: 24,
    textAlign: 'right',
  },
  moreExercises: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
    marginTop: 2,
    marginLeft: 30,
  },
  goBtn: {
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 6,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  goBtnDone: { borderColor: Colors.successDim },
  goBtnText: {
    fontFamily: Typography.fontBodyBold,
    fontSize: Typography.sizeSmall,
  },
  restText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeBody,
    textAlign: 'center',
    paddingVertical: Spacing.md,
  },

  mealRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.md },
  mealInfo: { flex: 1, marginLeft: Spacing.md },
  mealName: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.text,
    fontSize: Typography.sizeSmall,
  },
  mealDone: { color: Colors.textDim, textDecorationLine: 'line-through' },
  mealMeta: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
  },
  allMealsDone: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.success,
    fontSize: Typography.sizeSmall,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },

  dayResult: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.borderBronze,
    paddingTop: Spacing.md,
    marginTop: Spacing.sm,
  },
  dayResultLabel: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
  },
  dayResultXP: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeTitle,
  },
  dayCompletedBadge: {
    backgroundColor: Colors.successDim,
    borderRadius: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  dayCompletedText: {
    fontFamily: Typography.fontBodyBold,
    color: '#fff',
    fontSize: Typography.sizeSmall,
  },
})
