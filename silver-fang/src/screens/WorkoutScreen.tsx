import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { WorkoutDay } from '../data/byut-program'
import { CharacterData } from '../data/characters'
import { useProgressContext } from '../context/ProgressContext'
import { WorkoutExercise } from '../components/WorkoutExercise'
import { RestTimer } from '../components/RestTimer'
import { CharacterQuote } from '../components/CharacterQuote'
import { AchievementModal } from '../components/AchievementModal'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  character: CharacterData
  workout: WorkoutDay
}

export function WorkoutScreen({ character, workout }: Props) {
  const { todayProgress, markExercise, completeWorkout, newAchievement, dismissAchievement } = useProgressContext()
  const [showPraiseQuote, setShowPraiseQuote] = useState(false)

  const exercisesCompleted = todayProgress?.exercisesCompleted ?? []
  const workoutDone = todayProgress?.workoutCompleted ?? false

  const completedCount = workout.exercises.filter((e) =>
    exercisesCompleted.includes(e.id)
  ).length
  const allExercisesDone = workout.exercises.length > 0 && completedCount === workout.exercises.length

  const handleFinish = async () => {
    await completeWorkout()
    setShowPraiseQuote(true)
  }

  // День отдыха
  if (workout.type === 'rest') {
    return (
      <View style={styles.root}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.restContainer}>
            <Text style={styles.restEmoji}>🌿</Text>
            <Text style={[styles.restTitle, { color: character.accentColor }]}>
              {workout.dndName}
            </Text>
            <CharacterQuote character={character} quote={character.quotes.dayCompleted} />
          </View>
        </SafeAreaView>
      </View>
    )
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          {/* Заголовок */}
          <Text style={[styles.workoutTitle, { color: character.accentColor }]}>
            {workout.dndName}
          </Text>
          <View style={styles.progressRow}>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${workout.exercises.length > 0 ? (completedCount / workout.exercises.length) * 100 : 0}%` as any,
                    backgroundColor: character.accentColor,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {completedCount}/{workout.exercises.length}
            </Text>
          </View>

          {/* Упражнения */}
          {workout.exercises.map((exercise) => (
            <WorkoutExercise
              key={exercise.id}
              exercise={exercise}
              completed={exercisesCompleted.includes(exercise.id)}
              onComplete={() => markExercise(exercise.id)}
              accentColor={character.accentColor}
            />
          ))}

          {/* Таймер отдыха */}
          <RestTimer />

          {/* Реплика после завершения */}
          {showPraiseQuote && (
            <View style={styles.quoteBlock}>
              <CharacterQuote character={character} quote={character.quotes.praise} />
            </View>
          )}

          {/* Кнопка «Завершить» */}
          {!workoutDone ? (
            <TouchableOpacity
              style={[
                styles.finishBtn,
                { backgroundColor: character.accentColor },
                !allExercisesDone && styles.finishBtnPartial,
              ]}
              onPress={handleFinish}
              activeOpacity={0.8}
            >
              <Text style={styles.finishBtnText}>
                {allExercisesDone ? 'Завершить тренировку' : 'Завершить частично'}
              </Text>
              <Text style={styles.finishBtnXP}>+50 XP</Text>
            </TouchableOpacity>
          ) : (
            <View style={[styles.finishBtn, styles.finishBtnComplete]}>
              <Text style={styles.finishBtnText}>✓ Тренировка завершена!</Text>
            </View>
          )}

        </ScrollView>
      </SafeAreaView>
      <AchievementModal achievement={newAchievement} onDismiss={dismissAchievement} />
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  workoutTitle: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeDisplay,
    textAlign: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.surfaceLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 3 },
  progressText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    width: 32,
    textAlign: 'right',
  },

  quoteBlock: { marginVertical: Spacing.lg },

  finishBtn: {
    borderRadius: 8,
    padding: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  finishBtnPartial: { opacity: 0.75 },
  finishBtnComplete: { backgroundColor: Colors.success },
  finishBtnText: {
    fontFamily: Typography.fontDisplay,
    color: '#fff',
    fontSize: Typography.sizeBody,
    letterSpacing: 0.5,
  },
  finishBtnXP: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.gold,
    fontSize: Typography.sizeSmall,
    marginTop: 2,
  },

  restContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  restEmoji: { fontSize: 60, marginBottom: Spacing.lg },
  restTitle: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeDisplay,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
})
