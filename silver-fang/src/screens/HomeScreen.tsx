import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs'
import { CharacterData } from '../data/characters'
import { WorkoutDay } from '../data/byut-program'
import { Meal } from '../data/byut-nutrition'
import { useProgressContext } from '../context/ProgressContext'
import { XPBar } from '../components/XPBar'
import { StreakBadge } from '../components/StreakBadge'
import { CharacterPortrait } from '../components/CharacterPortrait'
import { RunicCheckbox } from '../components/RunicCheckbox'
import { AchievementModal } from '../components/AchievementModal'
import { LevelUpModal } from '../components/LevelUpModal'
import { OrnamentDivider } from '../components/OrnamentDivider'
import { DndCard } from '../components/DndCard'
import { AllDoneBanner } from '../components/AllDoneBanner'
import { TabParamList } from '../navigation/TabNavigator'
import { formatExerciseVolume } from '../data/program-utils'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { XP_ALL_DONE_BONUS, XP_ALL_MEALS_BONUS, XP_MEAL } from '../data/xp'
import { useFocusSlideUp } from '../theme/animations'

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

function getWorkoutGoalText(workout: WorkoutDay) {
  if (workout.type === 'rest') {
    return 'Отдохни, закрой рацион и удержи ритм.'
  }

  if (workout.type === 'recovery') {
    return `Спокойно закрой день «${workout.dndName}»: мобильность, дыхание и мягкое движение.`
  }

  if (workout.type === 'light') {
    return `Сделай лёгкую активность «${workout.dndName}» и удержи темп без перегруза.`
  }

  return `Закрой тренировку «${workout.dndName}» и отметь весь рацион.`
}

export function HomeScreen({ character, workout, meals }: Props) {
  const navigation = useNavigation<MaterialTopTabNavigationProp<TabParamList>>()
  const {
    totalXP,
    currentLevel,
    rank,
    xpProgress,
    xpNeeded,
    todayProgress,
    newAchievement,
    newAchievementDate,
    dismissAchievement,
    newLevelUp,
    dismissLevelUp,
    streak,
    markMeal,
    markExercise,
  } = useProgressContext()

  const [dailyQuote, setDailyQuote] = useState('')

  useEffect(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    )
    setDailyQuote(character.dailyQuotes[dayOfYear % character.dailyQuotes.length])
  }, [character.id])

  const workoutDone = todayProgress?.workoutCompleted ?? workout.type === 'rest'
  const mealsCompleted = todayProgress?.mealsCompleted ?? []
  const allMealsDone = mealsCompleted.length === 4
  const todayXP = todayProgress?.xpEarned ?? 0
  const completedCount = workout.exercises.filter((exercise) =>
    todayProgress?.exercisesCompleted?.includes(exercise.id)
  ).length
  const workoutFocus = workout.focus
  const workoutNotes = workout.notes ?? []
  const focusAnim = useFocusSlideUp()

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
         <Animated.View style={focusAnim.style}>
          <View style={styles.header}>
            <CharacterPortrait character={character.id} size={56} showLabel={false} />
            <View style={styles.headerCol}>
              <Text style={[styles.heroName, { color: character.accentColor }]}>{character.name}</Text>
              <Text style={styles.heroQuote}>«{dailyQuote}»</Text>
            </View>
          </View>

          <View style={styles.streakRow}>
            <StreakBadge streak={streak} />
            <View style={styles.miniXp}>
              <XPBar
                current={xpProgress}
                needed={xpNeeded}
                level={currentLevel}
                rankName={rank.name}
                rankIcon={rank.icon}
                color={character.accentColor}
                showLabel={false}
                height={8}
                compact
              />
            </View>
          </View>

          {todayProgress?.allDone ? (
            <View style={styles.bannerWrap}>
              <AllDoneBanner quote={character.quotes.dayCompleted} />
            </View>
          ) : null}

          <DndCard accent={character.accentColor} style={styles.scrollCard}>
            <Text style={styles.scrollEyebrow}>Свиток гильдии</Text>
            <Text style={styles.scrollTitle}>Задание дня</Text>
            <OrnamentDivider accentColor={character.accentColor} compact />

            <Text style={styles.scrollGoal}>{getWorkoutGoalText(workout)}</Text>

            <View style={styles.scrollStats}>
              <SummaryPill
                label="Тренировка"
                value={workout.type === 'rest' ? 'Отдых' : `${completedCount}/${workout.exercises.length}`}
                done={workoutDone}
              />
              <SummaryPill
                label="Рацион"
                value={`${mealsCompleted.length}/4`}
                done={allMealsDone}
              />
              <SummaryPill
                label="Бонус дня"
                value={`+${XP_ALL_DONE_BONUS} XP`}
                done={todayProgress?.allDone ?? false}
              />
            </View>
          </DndCard>

          <SectionHeader
            title="⚔ ТРЕНИРОВКА"
            done={workoutDone}
            onOpen={() => navigation.navigate('Workout')}
            openLabel="ОТКРЫТЬ"
          />
          <DndCard style={styles.subCard}>
            {workout.type === 'rest' ? (
              <>
                <Text style={styles.restText}>{workoutFocus ?? `${workout.dndName} — сегодня восстановление.`}</Text>
                {workoutNotes[0] ? <Text style={styles.restSubtext}>{workoutNotes[0]}</Text> : null}
              </>
            ) : (
              <>
                <Text style={[styles.workoutName, { color: character.accentColor }]}>
                  {workout.dndName}
                </Text>
                {workoutFocus ? <Text style={styles.workoutFocus}>{workoutFocus}</Text> : null}
                {workout.exercises.slice(0, 4).map((exercise) => {
                  const checked = todayProgress?.exercisesCompleted?.includes(exercise.id) ?? false
                  return (
                    <View key={exercise.id} style={styles.exerciseRow}>
                      <RunicCheckbox
                        checked={checked}
                        onPress={() => markExercise(exercise.id)}
                        accentColor={character.accentColor}
                        size={22}
                      />
                      <View style={styles.exerciseTextCol}>
                        <Text style={[styles.exerciseName, checked && styles.exerciseDone]}>
                          {exercise.name}
                        </Text>
                        <Text style={styles.exerciseSets}>{formatExerciseVolume(exercise)}</Text>
                      </View>
                      <Text style={styles.xpHint}>+15</Text>
                    </View>
                  )
                })}
                {workout.exercises.length > 4 && (
                  <Text style={styles.moreExercises}>+{workout.exercises.length - 4} упражнений...</Text>
                )}
                <TouchableOpacity
                  style={[styles.goBtn, { borderColor: workoutDone ? Colors.success : character.accentColor + '90' }]}
                  onPress={() => navigation.navigate('Workout')}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.goBtnText, { color: workoutDone ? Colors.success : character.accentColor }]}>
                    {workoutDone ? '✓ Тренировка завершена' : 'Перейти к тренировке'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </DndCard>

          <SectionHeader
            title="🍽 РАЦИОН"
            done={allMealsDone}
            onOpen={() => navigation.navigate('Nutrition')}
            openLabel="ОТКРЫТЬ"
          />
          <DndCard style={styles.subCard}>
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
                    <Text style={[styles.mealName, checked && styles.mealDone]}>{meal.dndName}</Text>
                    <Text style={styles.mealMeta}>
                      {MEAL_LABELS[meal.id]} · {meal.nutrition.calories} ккал · +{XP_MEAL} XP
                    </Text>
                  </View>
                </View>
              )
            })}
            {allMealsDone && (
              <Text style={styles.allMealsDone}>✓ Весь рацион выполнен! +{XP_ALL_MEALS_BONUS} XP бонус</Text>
            )}
          </DndCard>

          <View style={styles.dayResult}>
            <View>
              <Text style={styles.dayResultLabel}>ЗАРАБОТАНО СЕГОДНЯ</Text>
              <Text style={[styles.dayResultXP, { color: character.accentColor }]}>+{todayXP} XP</Text>
            </View>
            <Text style={styles.totalXPText}>Всего: {totalXP} XP</Text>
          </View>
         </Animated.View>
        </ScrollView>
      </SafeAreaView>

      <LevelUpModal levelUp={newLevelUp} character={character} onDismiss={dismissLevelUp} />
      <AchievementModal
        achievement={newAchievement}
        unlockedDate={newAchievementDate}
        onDismiss={dismissAchievement}
      />
    </View>
  )
}

function SectionHeader({
  title,
  done,
  onOpen,
  openLabel,
}: {
  title: string
  done: boolean
  onOpen: () => void
  openLabel: string
}) {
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

function SummaryPill({ label, value, done }: { label: string; value: string; done: boolean }) {
  return (
    <View
      style={[
        styles.summaryPill,
        {
          borderColor: done ? Colors.success + '90' : Colors.bronze + '50',
          backgroundColor: done ? Colors.success + '14' : 'rgba(0,0,0,0.18)',
        },
      ]}
    >
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={[styles.summaryValue, { color: done ? Colors.success : Colors.text }]}>{value}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  headerCol: { flex: 1 },
  heroName: {
    fontFamily: Typography.fontDisplay,
    fontSize: 18,
    letterSpacing: 1,
  },
  heroQuote: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },

  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  miniXp: { flex: 1 },

  bannerWrap: { marginBottom: Spacing.md },

  scrollCard: { marginBottom: Spacing.lg },
  scrollEyebrow: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 3,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  scrollTitle: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 20,
    textAlign: 'center',
    letterSpacing: 1,
    marginTop: 2,
    marginBottom: 4,
  },
  scrollGoal: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: Spacing.sm,
  },
  scrollStats: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  summaryPill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: Spacing.sm,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  summaryLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.textMuted,
    fontSize: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  summaryValue: {
    fontFamily: Typography.fontDisplay,
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 13,
    letterSpacing: 2,
  },
  sectionRight: { flexDirection: 'row', alignItems: 'center' },
  doneMark: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.success,
    fontSize: 13,
  },
  openLink: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 10,
    letterSpacing: 2,
  },

  subCard: { marginBottom: Spacing.md },

  workoutName: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 16,
    marginBottom: 4,
  },
  workoutFocus: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 12,
    marginBottom: Spacing.sm,
    lineHeight: 17,
  },

  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: Spacing.sm,
  },
  exerciseTextCol: { flex: 1 },
  exerciseName: {
    fontFamily: Typography.fontBody,
    color: Colors.text,
    fontSize: 14,
  },
  exerciseDone: {
    color: Colors.textDim,
    textDecorationLine: 'line-through',
  },
  exerciseSets: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: 11,
    marginTop: 1,
  },
  xpHint: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 10,
    letterSpacing: 1,
    width: 28,
    textAlign: 'right',
  },
  moreExercises: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
    marginLeft: 30,
  },
  goBtn: {
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  goBtnText: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 11,
    letterSpacing: 2,
  },
  restText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    paddingTop: Spacing.sm,
    lineHeight: 20,
  },
  restSubtext: {
    fontFamily: Typography.fontBody,
    color: Colors.textDim,
    fontSize: 12,
    textAlign: 'center',
    marginTop: Spacing.sm,
    lineHeight: 18,
  },

  mealRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: Spacing.md,
  },
  mealInfo: { flex: 1 },
  mealName: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.text,
    fontSize: 14,
  },
  mealDone: { color: Colors.textDim, textDecorationLine: 'line-through' },
  mealMeta: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: 11,
    marginTop: 1,
  },
  allMealsDone: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.success,
    fontSize: 11,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },

  dayResult: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: Colors.bronze + '50',
    paddingTop: Spacing.md,
    marginTop: Spacing.md,
  },
  dayResultLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 2,
  },
  dayResultXP: {
    fontFamily: Typography.fontDisplay,
    fontSize: 24,
    marginTop: 2,
  },
  totalXPText: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: 12,
  },
})
