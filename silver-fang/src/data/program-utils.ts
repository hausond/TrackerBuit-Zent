import { diffCalendarDays, parseLocalDate } from '../utils/date'
import type { Exercise, WorkoutDay, WorkoutSupportStep, WeekProgram } from './byut-program'

export interface RecurringWorkoutContext {
  absoluteWeekIndex: number
  baseWeekIndex: number
  repeatCycle: number
  week: number
  cycle: number
  cycleWeek: number
  dayOfWeek: number
}

function roundUpToStep(value: number, step: number) {
  return Math.ceil(value / step) * step
}

function scaleNumericString(value: string, multiplier: number) {
  return value.replace(/\d+/g, (match) => {
    const base = Number.parseInt(match, 10)
    const scaled = Math.max(base + 1, Math.round(base * multiplier))
    return String(scaled)
  })
}

function scaleDuration(value: string, multiplier: number) {
  const isSeconds = /сек/i.test(value)

  return value.replace(/\d+/g, (match) => {
    const base = Number.parseInt(match, 10)

    if (isSeconds) {
      const scaled = Math.max(base + 5, roundUpToStep(base * multiplier, 5))
      return String(scaled)
    }

    const scaled = Math.max(base + 1, Math.ceil(base * multiplier))
    return String(scaled)
  })
}

function cloneSupportStep(step: WorkoutSupportStep): WorkoutSupportStep {
  return { ...step }
}

function cloneExercise(exercise: Exercise): Exercise {
  return { ...exercise }
}

function cloneWorkoutDay(day: WorkoutDay): WorkoutDay {
  return {
    ...day,
    warmup: day.warmup?.map(cloneSupportStep),
    exercises: day.exercises.map(cloneExercise),
    cooldown: day.cooldown?.map(cloneSupportStep),
    notes: day.notes ? [...day.notes] : undefined,
  }
}

function getProgramCycleSpan(program: WeekProgram[]) {
  return Math.max(...program.map((entry) => entry.cycle), 1)
}

function getDayOfWeekIndex(today: string) {
  const currentDay = parseLocalDate(today).getDay()
  return currentDay === 0 ? 6 : currentDay - 1
}

export function getRecurringWorkoutContext(
  program: WeekProgram[],
  startDate: string,
  today: string,
): RecurringWorkoutContext | null {
  if (program.length === 0) {
    return null
  }

  const absoluteWeekIndex = Math.max(0, Math.floor(diffCalendarDays(startDate, today) / 7))
  const baseWeekIndex = absoluteWeekIndex % program.length
  const repeatCycle = Math.floor(absoluteWeekIndex / program.length)
  const week = program[baseWeekIndex]
  const cycleSpan = getProgramCycleSpan(program)

  return {
    absoluteWeekIndex,
    baseWeekIndex,
    repeatCycle,
    week: absoluteWeekIndex + 1,
    cycle: week.cycle + repeatCycle * cycleSpan,
    cycleWeek: ((week.week - 1) % 4) + 1,
    dayOfWeek: getDayOfWeekIndex(today),
  }
}

function scaleExercise(exercise: Exercise, repeatCycle: number): Exercise {
  if (repeatCycle === 0) {
    return cloneExercise(exercise)
  }

  const multiplier = 1 + repeatCycle * 0.1
  const repeatNote = `Повторный виток программы: объём увеличен на ${repeatCycle * 10}%.`

  return {
    ...cloneExercise(exercise),
    reps: exercise.reps ? scaleNumericString(exercise.reps, multiplier) : undefined,
    duration: exercise.duration ? scaleDuration(exercise.duration, multiplier) : undefined,
    description: exercise.description ? `${exercise.description} ${repeatNote}` : exercise.description,
    progressionNote: exercise.progressionNote
      ? `${exercise.progressionNote} ${repeatNote}`
      : repeatNote,
  }
}

function scaleWorkoutDay(day: WorkoutDay, context: RecurringWorkoutContext): WorkoutDay {
  const nextDay = cloneWorkoutDay(day)
  const { repeatCycle, week, cycle, cycleWeek } = context

  if (repeatCycle > 0 && nextDay.type !== 'rest') {
    const repeatSuffix = ` · виток ${repeatCycle + 1}`

    nextDay.dndName = `${nextDay.dndName}${repeatSuffix}`
    if (nextDay.title) {
      nextDay.title = `${nextDay.title}${repeatSuffix}`
    }

    nextDay.exercises = nextDay.exercises.map((exercise) => scaleExercise(exercise, repeatCycle))
    nextDay.notes = [
      ...(nextDay.notes ?? []),
      `Повторный виток программы: объём дня увеличен на ${repeatCycle * 10}%.`,
    ]
  }

  nextDay.programWeek = week
  nextDay.programCycle = cycle
  nextDay.cycleWeek = cycleWeek

  return nextDay
}

export function getRecurringWorkoutForDay(program: WeekProgram[], startDate: string, today: string): WorkoutDay | null {
  const context = getRecurringWorkoutContext(program, startDate, today)

  if (!context) {
    return null
  }

  const week = program[context.baseWeekIndex]
  const day = week.days.find((entry) => entry.dayOfWeek === context.dayOfWeek) ?? null

  return day ? scaleWorkoutDay(day, context) : null
}

export function formatExerciseVolume(exercise: Exercise) {
  const load = exercise.reps ?? exercise.duration

  if (!load) {
    return `${exercise.sets} подх.`
  }

  if (exercise.sets <= 1) {
    return load
  }

  return `${exercise.sets} подх. × ${load}`
}

export function formatSupportStepVolume(step: WorkoutSupportStep) {
  return step.reps ?? step.duration ?? ''
}
