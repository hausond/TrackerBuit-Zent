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
import { WorkoutDay, WorkoutSupportStep } from '../data/byut-program'
import { formatSupportStepVolume } from '../data/program-utils'
import { CharacterData } from '../data/characters'
import { useProgressContext } from '../context/ProgressContext'
import { WorkoutExercise } from '../components/WorkoutExercise'
import { RestTimer } from '../components/RestTimer'
import { CharacterQuote } from '../components/CharacterQuote'
import { AchievementModal } from '../components/AchievementModal'
import { OrnamentDivider } from '../components/OrnamentDivider'
import { DndCard } from '../components/DndCard'
import { WeekStrip, WeekDay } from '../components/WeekStrip'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { XP_WORKOUT_COMPLETE } from '../data/xp'
import { useFocusSlideUp } from '../theme/animations'

interface Props {
  character: CharacterData
  workout: WorkoutDay
}

const TYPE_LABELS: Record<WorkoutDay['type'], string> = {
  workout: 'Тренировка',
  recovery: 'Восстановление',
  light: 'Лёгкая активность',
  rest: 'Отдых',
}

const DAY_OF_WEEK_LABELS = [
  'Понедельник',
  'Вторник',
  'Среда',
  'Четверг',
  'Пятница',
  'Суббота',
  'Воскресенье',
]

const SHORT_DAY_LABELS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС']

function getDefaultFocus(workout: WorkoutDay) {
  if (workout.type === 'recovery') {
    return 'Мягкое восстановление, подвижность и спокойное возвращение к ритму.'
  }

  if (workout.type === 'light') {
    return 'Спокойная активность без перегруза и без погони за темпом.'
  }

  if (workout.type === 'rest') {
    return 'Полный отдых и восстановление без обязательной нагрузки.'
  }

  return 'Спокойная работа по плану без срыва техники.'
}

function getCompletionLabel(workout: WorkoutDay, allExercisesDone: boolean) {
  if (workout.type === 'recovery') return 'Завершить восстановление'
  if (workout.type === 'light') return 'Завершить активность'
  return allExercisesDone ? 'Завершить тренировку' : 'Завершить частично'
}

function getCompletedLabel(workout: WorkoutDay) {
  if (workout.type === 'recovery') return '✓ Восстановление завершено'
  if (workout.type === 'light') return '✓ Активность завершена'
  return '✓ Тренировка завершена'
}

function buildWeekDays(todayDayOfWeek: number, workoutDone: boolean): WeekDay[] {
  return SHORT_DAY_LABELS.map((label, index) => {
    if (index === todayDayOfWeek) {
      return { label, state: workoutDone ? 'done' : 'today' }
    }
    return { label, state: index < todayDayOfWeek ? 'empty' : 'future' }
  })
}

export function WorkoutScreen({ character, workout }: Props) {
  const {
    todayProgress,
    markExercise,
    toggleWorkoutCompletion,
    newAchievement,
    newAchievementDate,
    dismissAchievement,
  } = useProgressContext()
  const [showPraiseQuote, setShowPraiseQuote] = useState(false)

  const exercisesCompleted = todayProgress?.exercisesCompleted ?? []
  const workoutDone = todayProgress?.workoutCompleted ?? false
  const completedCount = workout.exercises.filter((exercise) => exercisesCompleted.includes(exercise.id)).length
  const allExercisesDone = workout.exercises.length > 0 && completedCount === workout.exercises.length
  const canFinishWorkout = workout.exercises.length === 0 || completedCount > 0
  const workoutNotes = workout.notes ?? []
  const warmup = workout.warmup ?? []
  const cooldown = workout.cooldown ?? []
  const focusText = workout.focus ?? getDefaultFocus(workout)
  const restText = workout.restBetweenSets ?? 'По самочувствию'
  const dayLabel = DAY_OF_WEEK_LABELS[workout.dayOfWeek] ?? 'День программы'
  const metaLabels = [
    dayLabel,
    workout.programCycle ? `Цикл ${workout.programCycle}` : null,
    workout.programWeek ? `Неделя ${workout.programWeek}` : null,
    TYPE_LABELS[workout.type],
  ].filter((entry): entry is string => !!entry)
  const shouldShowTimer = workout.exercises.some(
    (exercise) => exercise.sets > 1 || /сек/i.test(exercise.duration ?? '')
  )

  const weekDays = buildWeekDays(workout.dayOfWeek, workoutDone || workout.type === 'rest')
  const focusAnim = useFocusSlideUp()

  useEffect(() => {
    if (!workoutDone) {
      setShowPraiseQuote(false)
    }
  }, [workoutDone])

  const handleFinish = async () => {
    if (!workoutDone && !canFinishWorkout) return
    await toggleWorkoutCompletion()
    setShowPraiseQuote(!workoutDone)
  }

  const renderWeekHeader = () => (
    <View style={styles.weekBlock}>
      <Text style={styles.weekLabel}>НЕДЕЛЯ ПОХОДА</Text>
      <WeekStrip
        days={weekDays}
        activeIndex={workout.dayOfWeek}
        onSelect={() => {}}
        characterColor={character.accentColor}
      />
    </View>
  )

  if (workout.type === 'rest') {
    return (
      <View style={styles.root}>
        <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
        <SafeAreaView style={styles.safe}>
          <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
           <Animated.View style={focusAnim.style}>
            {renderWeekHeader()}
            <View style={styles.restContainer}>
              <Text style={styles.restEmoji}>🌿</Text>
              <Text style={[styles.restTitle, { color: character.accentColor }]}>{workout.dndName}</Text>

              <View style={styles.metaRow}>
                {metaLabels.map((label) => (
                  <MetaChip key={label} label={label} accentColor={character.accentColor} />
                ))}
              </View>

              <Text style={styles.restHint}>{focusText}</Text>

              {workoutNotes.length > 0 ? <InfoCard title="Сегодня можно" items={workoutNotes} /> : null}

              <CharacterQuote
                character={character}
                quote={workout.characterLine ?? character.quotes.dayCompleted}
              />
            </View>
           </Animated.View>
          </ScrollView>
        </SafeAreaView>
      </View>
    )
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
         <Animated.View style={focusAnim.style}>
          {renderWeekHeader()}

          <Text style={[styles.workoutTitle, { color: character.accentColor }]}>{workout.dndName}</Text>

          <View style={styles.metaRow}>
            {metaLabels.map((label) => (
              <MetaChip key={label} label={label} accentColor={character.accentColor} />
            ))}
          </View>

          <Text style={styles.workoutSubtitle}>
            Завершение тренировки даёт +{XP_WORKOUT_COMPLETE} XP один раз за день. Частичное завершение доступно,
            если ты отметил хотя бы одно упражнение.
          </Text>

          <DndCard accent={character.accentColor} style={styles.infoCard}>
            <Text style={styles.infoLabel}>ФОКУС ДНЯ</Text>
            <Text style={styles.infoText}>{focusText}</Text>
            <Text style={styles.infoRest}>Отдых между подходами: {restText}</Text>
          </DndCard>

          {workout.characterLine ? (
            <View style={styles.quoteBlock}>
              <CharacterQuote character={character} quote={workout.characterLine} />
            </View>
          ) : null}

          {workoutNotes.length > 0 ? <InfoCard title="ПРИМЕЧАНИЯ" items={workoutNotes} /> : null}

          {warmup.length > 0 ? (
            <RoutineSection title="РАЗМИНКА" steps={warmup} accentColor={character.accentColor} />
          ) : null}

          <View style={styles.progressRow}>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${workout.exercises.length > 0 ? (completedCount / workout.exercises.length) * 100 : 0}%` as const,
                    backgroundColor: character.accentColor,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {completedCount}/{workout.exercises.length}
            </Text>
          </View>

          <OrnamentDivider accentColor={character.accentColor} />

          {workout.exercises.map((exercise) => (
            <WorkoutExercise
              key={exercise.id}
              exercise={exercise}
              completed={exercisesCompleted.includes(exercise.id)}
              onComplete={() => markExercise(exercise.id)}
              accentColor={character.accentColor}
              restBetweenSets={workout.restBetweenSets}
            />
          ))}

          {shouldShowTimer ? <RestTimer accentColor={character.accentColor} /> : null}

          {cooldown.length > 0 ? (
            <RoutineSection title="ЗАМИНКА" steps={cooldown} accentColor={character.accentColor} />
          ) : null}

          {showPraiseQuote && (
            <View style={styles.quoteBlock}>
              <CharacterQuote character={character} quote={character.quotes.praise} />
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.finishBtn,
              workoutDone
                ? styles.finishBtnComplete
                : { backgroundColor: character.accentColor, shadowColor: character.accentColor },
              !workoutDone && !allExercisesDone && styles.finishBtnPartial,
              !workoutDone && !canFinishWorkout && styles.finishBtnDisabled,
            ]}
            onPress={handleFinish}
            activeOpacity={0.8}
            disabled={!workoutDone && !canFinishWorkout}
          >
            <Text style={styles.finishBtnText}>
              {workoutDone ? getCompletedLabel(workout) : getCompletionLabel(workout, allExercisesDone)}
            </Text>
            <Text style={styles.finishBtnXP}>
              {workoutDone
                ? `Нажми ещё раз, чтобы снять +${XP_WORKOUT_COMPLETE} XP`
                : canFinishWorkout
                  ? `+${XP_WORKOUT_COMPLETE} XP`
                  : 'Сначала отметь хотя бы одно упражнение'}
            </Text>
          </TouchableOpacity>
         </Animated.View>
        </ScrollView>
      </SafeAreaView>
      <AchievementModal
        achievement={newAchievement}
        unlockedDate={newAchievementDate}
        onDismiss={dismissAchievement}
      />
    </View>
  )
}

function MetaChip({ label, accentColor }: { label: string; accentColor: string }) {
  return (
    <View style={[styles.metaChip, { borderColor: accentColor + '90' }]}>
      <Text style={styles.metaChipText}>{label}</Text>
    </View>
  )
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <DndCard style={styles.notesCard}>
      <Text style={styles.notesTitle}>{title}</Text>
      {items.map((item) => (
        <View key={item} style={styles.noteRow}>
          <Text style={styles.noteBullet}>◆</Text>
          <Text style={styles.noteText}>{item}</Text>
        </View>
      ))}
    </DndCard>
  )
}

function RoutineSection({
  title,
  steps,
  accentColor,
}: {
  title: string
  steps: WorkoutSupportStep[]
  accentColor: string
}) {
  return (
    <DndCard accent={accentColor} style={styles.routineCard}>
      <Text style={[styles.routineTitle, { color: accentColor }]}>{title}</Text>
      {steps.map((step) => {
        const volume = formatSupportStepVolume(step)
        return (
          <View key={step.id} style={styles.routineRow}>
            <Text style={[styles.routineBullet, { color: accentColor }]}>◆</Text>
            <View style={styles.routineBody}>
              <Text style={styles.routineName}>{step.name}</Text>
              {volume ? <Text style={styles.routineVolume}>{volume}</Text> : null}
              {step.note ? <Text style={styles.routineNote}>{step.note}</Text> : null}
            </View>
          </View>
        )
      })}
    </DndCard>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  weekBlock: { marginBottom: Spacing.lg },
  weekLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 3,
    textAlign: 'center',
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
  },

  workoutTitle: {
    fontFamily: Typography.fontDisplay,
    fontSize: 26,
    textAlign: 'center',
    letterSpacing: 1,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  metaChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  metaChipText: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.text,
    fontSize: 10,
    letterSpacing: 1.2,
  },
  workoutSubtitle: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
    lineHeight: 18,
  },

  infoCard: {
    marginBottom: Spacing.md,
  },
  infoLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 2.5,
    marginBottom: Spacing.sm,
  },
  infoText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  infoRest: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: Spacing.sm,
  },

  notesCard: {
    marginBottom: Spacing.md,
  },
  notesTitle: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 2.5,
    marginBottom: Spacing.sm,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
    gap: Spacing.sm,
  },
  noteBullet: {
    color: Colors.gold,
    fontSize: 8,
    lineHeight: 18,
    marginTop: 2,
  },
  noteText: {
    flex: 1,
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },

  routineCard: {
    marginBottom: Spacing.md,
  },
  routineTitle: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  routineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  routineBullet: {
    fontSize: 8,
    marginTop: 4,
  },
  routineBody: { flex: 1 },
  routineName: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.text,
    fontSize: 13,
  },
  routineVolume: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  routineNote: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textDim,
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginVertical: Spacing.md,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.surfaceLight,
    borderRadius: 3,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.bronze + '50',
  },
  progressFill: { height: '100%', borderRadius: 3 },
  progressText: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.textMuted,
    fontSize: 12,
    width: 44,
    textAlign: 'right',
    letterSpacing: 1,
  },
  quoteBlock: { marginVertical: Spacing.md },

  finishBtn: {
    borderRadius: 8,
    padding: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.xl,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 6,
  },
  finishBtnPartial: { opacity: 0.92 },
  finishBtnDisabled: { opacity: 0.45 },
  finishBtnComplete: { backgroundColor: Colors.success, shadowColor: Colors.success },
  finishBtnText: {
    fontFamily: Typography.fontDisplay,
    color: '#fff',
    fontSize: 14,
    letterSpacing: 1,
    textAlign: 'center',
  },
  finishBtnXP: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.gold,
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },

  restContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  restEmoji: { fontSize: 60, marginBottom: Spacing.lg },
  restTitle: {
    fontFamily: Typography.fontDisplay,
    fontSize: 26,
    textAlign: 'center',
    marginBottom: Spacing.sm,
    letterSpacing: 1,
  },
  restHint: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
})
