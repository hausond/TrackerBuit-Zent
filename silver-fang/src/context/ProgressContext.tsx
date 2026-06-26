import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { storageGet, storageSet, STORAGE_KEYS } from '../store/storage'
import { DayProgress, WeeklyQuestState, UnlockedAchievement } from '../store/types'
import { LevelUpInfo } from '../components/LevelUpModal'
import { getLevelFromXP, getXPForNextLevel, getRankForLevel, RankData } from '../data/ranks'
import { ACHIEVEMENTS, Achievement } from '../data/achievements'
import { CharacterId, CHARACTERS } from '../data/characters'
import { XpFloatEntry } from '../components/XpFloatsOverlay'
import { QUEST_POOL, getWeeklyQuests, Quest, QuestCondition } from '../data/weekly-quests'
import { getWorkoutForDay } from '../data/byut-program'
import { getWorkoutForDayZent } from '../data/zent-program'
import {
  XP_ALL_DONE_BONUS,
  XP_ALL_MEALS_BONUS,
  XP_EXERCISE,
  XP_MEAL,
  XP_WORKOUT_COMPLETE,
  getMealsXP,
} from '../data/xp'
import {
  addDays,
  formatLocalDate,
  getMonday,
  getTodayLocal,
  parseLocalDate,
} from '../utils/date'
import {
  sendLevelUpNotification,
  sendMissedMealNotification,
  sendMissedWorkoutNotification,
} from '../hooks/useNotifications'

type MealId = DayProgress['mealsCompleted'][number]

const MEAL_ORDER: MealId[] = ['breakfast', 'lunch', 'dinner', 'snack']

interface ProgressCtx {
  totalXP: number
  currentLevel: number
  rank: RankData
  xpProgress: number
  xpNeeded: number
  todayProgress: DayProgress | null
  newAchievement: Achievement | null
  newAchievementDate: string | null
  newLevelUp: LevelUpInfo | null
  streak: number
  maxStreak: number
  weeklyQuestState: WeeklyQuestState | null
  weekQuests: Quest[]
  xpFloats: XpFloatEntry[]
  markExercise: (id: string) => Promise<void>
  toggleWorkoutCompletion: () => Promise<void>
  markMeal: (id: MealId) => Promise<void>
  dismissAchievement: () => void
  dismissLevelUp: () => void
  dismissXpFloat: (id: number) => void
}

const ProgressContext = createContext<ProgressCtx | null>(null)

function createEmptyDay(date: string): DayProgress {
  return {
    date,
    workoutCompleted: false,
    workoutCompletedAt: null,
    exercisesCompleted: [],
    mealsCompleted: [],
    xpEarned: 0,
    allDone: false,
  }
}

function cloneDay(day: DayProgress): DayProgress {
  return {
    ...day,
    workoutCompletedAt: day.workoutCompletedAt ?? null,
    exercisesCompleted: [...day.exercisesCompleted],
    mealsCompleted: [...day.mealsCompleted],
  }
}

function getStreakBonus(streak: number) {
  if (streak === 3) return 25
  if (streak === 7) return 75
  if (streak === 14) return 150
  if (streak === 30) return 300
  return 0
}

function dedupeMeals(meals: MealId[]) {
  const unique = new Set(meals)
  return MEAL_ORDER.filter((mealId) => unique.has(mealId))
}

function dedupeExerciseIds(exercises: string[]) {
  return [...new Set(exercises)]
}

function getWorkoutForDate(characterId: CharacterId, startDate: string, date: string) {
  return characterId === 'byut'
    ? getWorkoutForDay(startDate, date)
    : getWorkoutForDayZent(startDate, date)
}

function isWorkoutRequired(characterId: CharacterId, startDate: string, date: string) {
  return getWorkoutForDate(characterId, startDate, date)?.type !== 'rest'
}

function isWorkoutSatisfied(day: DayProgress | null | undefined, characterId: CharacterId, startDate: string, date: string) {
  return !isWorkoutRequired(characterId, startDate, date) || !!day?.workoutCompleted
}

function isDayAllDone(day: DayProgress | null | undefined, characterId: CharacterId, startDate: string, date: string) {
  if (!day) return false
  return day.mealsCompleted.length === 4 && isWorkoutSatisfied(day, characterId, startDate, date)
}

function computeDayXP(day: DayProgress, characterId: CharacterId, startDate: string) {
  const exerciseXP = day.exercisesCompleted.length * XP_EXERCISE
  const workoutXP = day.workoutCompleted ? XP_WORKOUT_COMPLETE : 0
  const mealsXP = getMealsXP(day.mealsCompleted.length)
  const allDoneXP = isDayAllDone(day, characterId, startDate, day.date) ? XP_ALL_DONE_BONUS : 0

  return exerciseXP + workoutXP + mealsXP + allDoneXP
}

function syncWorkoutCompletion(day: DayProgress, characterId: CharacterId, startDate: string) {
  const workout = getWorkoutForDate(characterId, startDate, day.date)

  if (!workout || workout.type === 'rest' || day.exercisesCompleted.length === 0) {
    day.workoutCompleted = false
    day.workoutCompletedAt = null
    return
  }

  if (!day.workoutCompleted) {
    day.workoutCompletedAt = null
  }
}

function normalizeDay(day: DayProgress, characterId: CharacterId, startDate: string): DayProgress {
  const normalized = cloneDay(day)
  normalized.exercisesCompleted = dedupeExerciseIds(normalized.exercisesCompleted)
  normalized.mealsCompleted = dedupeMeals(normalized.mealsCompleted)
  syncWorkoutCompletion(normalized, characterId, startDate)
  normalized.workoutCompletedAt = normalized.workoutCompleted ? normalized.workoutCompletedAt ?? null : null
  normalized.allDone = isDayAllDone(normalized, characterId, startDate, normalized.date)
  normalized.xpEarned = computeDayXP(normalized, characterId, startDate)
  return normalized
}

function getCurrentStreak(days: Record<string, DayProgress>, today: string) {
  let cursor = parseLocalDate(today)

  if (!days[today]?.allDone) {
    cursor = addDays(cursor, -1)
  }

  let streak = 0

  while (true) {
    const key = formatLocalDate(cursor)
    if (!days[key]?.allDone) {
      break
    }

    streak += 1
    cursor = addDays(cursor, -1)
  }

  return streak
}

function getMaxStreak(days: Record<string, DayProgress>) {
  const completedDates = Object.values(days)
    .filter((day) => day.allDone)
    .map((day) => day.date)
    .sort()

  let max = 0
  let current = 0
  let previous: string | null = null

  for (const date of completedDates) {
    if (!previous) {
      current = 1
    } else {
      const expectedNext = formatLocalDate(addDays(parseLocalDate(previous), 1))
      current = expectedNext === date ? current + 1 : 1
    }

    max = Math.max(max, current)
    previous = date
  }

  return max
}

function getLatestAllDoneDate(days: Record<string, DayProgress>) {
  return Object.values(days)
    .filter((day) => day.allDone)
    .map((day) => day.date)
    .sort()
    .at(-1) ?? null
}

function normalizeStoredDays(
  days: Record<string, DayProgress>,
  characterId: CharacterId,
  startDate: string,
) {
  const normalizedDays: Record<string, DayProgress> = {}
  let oldDailyXP = 0
  let newDailyXP = 0
  let changed = false

  for (const [date, rawDay] of Object.entries(days)) {
    const baseDay: DayProgress = {
      ...createEmptyDay(date),
      ...rawDay,
      date,
    }

    oldDailyXP += rawDay.xpEarned ?? 0
    const normalizedDay = normalizeDay(baseDay, characterId, startDate)
    newDailyXP += normalizedDay.xpEarned
    normalizedDays[date] = normalizedDay

    if (JSON.stringify(baseDay) !== JSON.stringify(normalizedDay)) {
      changed = true
    }
  }

  return {
    normalizedDays,
    changed,
    dailyXpDelta: newDailyXP - oldDailyXP,
  }
}

function countMorningWorkouts(days: (DayProgress | null)[]) {
  return days.filter((day) => {
    if (!day?.workoutCompletedAt) return false
    return new Date(day.workoutCompletedAt).getHours() < 10
  }).length
}

function computeQuestProgress(
  condition: QuestCondition,
  allDays: Record<string, DayProgress>,
  weekStartStr: string,
  characterId: CharacterId,
  startDate: string,
): { progress: number; target: number } {
  const weekStart = parseLocalDate(weekStartStr)
  const weekData: { date: string; day: DayProgress | null }[] = []

  for (let index = 0; index < 7; index += 1) {
    const date = formatLocalDate(addDays(weekStart, index))
    weekData.push({ date, day: allDays[date] ?? null })
  }

  switch (condition.type) {
    case 'first_workout':
      return { progress: weekData.some(({ day }) => day?.workoutCompleted) ? 1 : 0, target: 1 }

    case 'workouts_count':
      return {
        progress: weekData.filter(({ day }) => day?.workoutCompleted).length,
        target: condition.count,
      }

    case 'workouts_streak': {
      let max = 0
      let current = 0

      for (const { day } of weekData) {
        if (day?.workoutCompleted) {
          current += 1
          max = Math.max(max, current)
        } else {
          current = 0
        }
      }

      return { progress: max, target: condition.days }
    }

    case 'meals_all_days':
      return {
        progress: weekData.filter(({ day }) => day?.mealsCompleted.length === 4).length,
        target: condition.days,
      }

    case 'meals_partial':
      return {
        progress: weekData.filter(({ day }) => day?.mealsCompleted.length === 4).length,
        target: condition.days,
      }

    case 'no_miss_week':
      return {
        progress: weekData.filter(({ day, date }) => isDayAllDone(day, characterId, startDate, date)).length,
        target: 7,
      }

    case 'breakfast_streak': {
      let max = 0
      let current = 0

      for (const { day } of weekData) {
        if (day?.mealsCompleted.includes('breakfast')) {
          current += 1
          max = Math.max(max, current)
        } else {
          current = 0
        }
      }

      return { progress: max, target: condition.days }
    }

    case 'lunch_streak': {
      let max = 0
      let current = 0

      for (const { day } of weekData) {
        if (day?.mealsCompleted.includes('lunch')) {
          current += 1
          max = Math.max(max, current)
        } else {
          current = 0
        }
      }

      return { progress: max, target: condition.days }
    }

    case 'workout_before_10am':
      return {
        progress: countMorningWorkouts(weekData.map(({ day }) => day)),
        target: condition.count,
      }

    case 'monday_friday_done': {
      const friday = formatLocalDate(addDays(weekStart, 4))
      const mondayDone = allDays[weekStartStr]?.workoutCompleted ? 1 : 0
      const fridayDone = allDays[friday]?.workoutCompleted ? 1 : 0
      return { progress: mondayDone + fridayDone, target: 2 }
    }
  }
}

export function ProgressProvider({
  children,
  characterId,
}: {
  children: React.ReactNode
  characterId: CharacterId | null
}) {
  const [totalXP, setTotalXP] = useState(0)
  const [currentLevel, setCurrentLevel] = useState(1)
  const [todayProgress, setToday] = useState<DayProgress | null>(null)
  const [newAchievement, setAchieve] = useState<Achievement | null>(null)
  const [newAchievementDate, setNewAchievementDate] = useState<string | null>(null)
  const [newLevelUp, setNewLevelUp] = useState<LevelUpInfo | null>(null)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [weeklyQuestState, setWeeklyQuestState] = useState<WeeklyQuestState | null>(null)
  const [weekQuests, setWeekQuests] = useState<Quest[]>([])
  const [programStartDate, setProgramStartDate] = useState<string | null>(null)
  const [xpFloats, setXpFloats] = useState<XpFloatEntry[]>([])

  const pushXpFloat = useCallback((amount: number) => {
    if (!characterId) return
    const color = CHARACTERS[characterId].accentColor
    setXpFloats((prev) => [...prev, { id: Date.now() + Math.random(), amount, color }])
  }, [characterId])

  const dismissXpFloat = useCallback((id: number) => {
    setXpFloats((prev) => prev.filter((entry) => entry.id !== id))
  }, [])

  useEffect(() => {
    void loadAll()
  }, [characterId])

  async function persistStreakSnapshot(days: Record<string, DayProgress>, today: string) {
    const current = getCurrentStreak(days, today)
    const max = getMaxStreak(days)
    const latestAllDoneDate = getLatestAllDoneDate(days)

    await storageSet(STORAGE_KEYS.STREAK, current)
    await storageSet(STORAGE_KEYS.MAX_STREAK, max)
    await storageSet(STORAGE_KEYS.LAST_ACTIVE_DATE, latestAllDoneDate)

    setStreak(current)
    setMaxStreak(max)

    return { current, max }
  }

  async function maybeSendMissedNotifications(
    days: Record<string, DayProgress>,
    today: string,
    startDate: string,
  ) {
    if (!characterId) return

    const lastOpenDate = await storageGet<string>(STORAGE_KEYS.LAST_OPEN_DATE)
    if (lastOpenDate === today) return

    const previousDate = formatLocalDate(addDays(parseLocalDate(today), -1))
    if (previousDate < startDate) return

    const previousDay = days[previousDate] ?? createEmptyDay(previousDate)

    if (!isWorkoutSatisfied(previousDay, characterId, startDate, previousDate)) {
      const lastWorkoutNotice = await storageGet<string>(STORAGE_KEYS.LAST_MISSED_WORKOUT_NOTICE_DATE)
      if (lastWorkoutNotice !== previousDate) {
        await sendMissedWorkoutNotification(characterId)
        await storageSet(STORAGE_KEYS.LAST_MISSED_WORKOUT_NOTICE_DATE, previousDate)
      }
    }

    if (previousDay.mealsCompleted.length < 4) {
      const lastMealNotice = await storageGet<string>(STORAGE_KEYS.LAST_MISSED_MEAL_NOTICE_DATE)
      if (lastMealNotice !== previousDate) {
        await sendMissedMealNotification(characterId)
        await storageSet(STORAGE_KEYS.LAST_MISSED_MEAL_NOTICE_DATE, previousDate)
      }
    }
  }

  async function applyXPDelta(amount: number) {
    const current = (await storageGet<number>(STORAGE_KEYS.TOTAL_XP)) ?? 0
    const oldLevel = getLevelFromXP(current)
    const nextXP = Math.max(0, current + amount)
    const nextLevel = getLevelFromXP(nextXP)

    await storageSet(STORAGE_KEYS.TOTAL_XP, nextXP)
    await storageSet(STORAGE_KEYS.CURRENT_LEVEL, nextLevel)

    setTotalXP(nextXP)
    setCurrentLevel(nextLevel)

    if (amount > 0) {
      pushXpFloat(amount)
    }

    if (amount > 0 && characterId && nextLevel > oldLevel) {
      const oldRank = getRankForLevel(oldLevel)
      const nextRank = getRankForLevel(nextLevel)
      setNewLevelUp({ level: nextLevel, isRankUp: nextRank.name !== oldRank.name })
      await sendLevelUpNotification(characterId)
    }

    return nextLevel
  }

  function parseUnlocked(raw: unknown): UnlockedAchievement[] {
    if (!Array.isArray(raw) || raw.length === 0) return []
    if (typeof raw[0] === 'string') return (raw as string[]).map((id) => ({ id, date: '' }))
    return raw as UnlockedAchievement[]
  }

  async function checkAllAchievements(
    level: number,
    currentStreak: number,
    charId: CharacterId | null,
    allDaysArg?: Record<string, DayProgress>,
    startDateArg?: string,
  ) {
    if (!charId) return

    const raw = await storageGet<unknown>(STORAGE_KEYS.ACHIEVEMENTS)
    const unlocked = parseUnlocked(raw)
    const unlockedIds = unlocked.map((entry) => entry.id)
    const allDays = allDaysArg ?? (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    const daysArr = Object.values(allDays)
    const workoutsCount = daysArr.filter((day) => day.workoutCompleted).length
    const totalMealDays = daysArr.filter((day) => day.mealsCompleted.length === 4).length
    const startDate = startDateArg ?? (await storageGet<string>(STORAGE_KEYS.START_DATE)) ?? getTodayLocal()
    const daysInProgram = Math.max(1, Math.floor((Date.now() - parseLocalDate(startDate).getTime()) / 86400000) + 1)

    const today = getTodayLocal()
    const toUnlock = ACHIEVEMENTS.filter((achievement) => {
      if (achievement.character !== charId && achievement.character !== 'both') return false
      if (unlockedIds.includes(achievement.id)) return false
      if (level < achievement.level) return false

      switch (achievement.condition) {
        case 'character_select':
          return true
        case 'workouts_7':
          return workoutsCount >= 7
        case 'streak_14':
          return currentStreak >= 14
        case 'rank_adventurer':
          return level >= 6
        case 'workouts_30':
          return workoutsCount >= 30
        case 'days_60':
          return daysInProgram >= 60
        case 'workouts_50_meals_50':
          return workoutsCount >= 50 && totalMealDays >= 50
        case 'rank_veteran':
          return level >= 11
        case 'level_20':
          return level >= 20
        default:
          return false
      }
    })

    if (toUnlock.length === 0) return

    const latest = toUnlock[toUnlock.length - 1]
    const newEntries: UnlockedAchievement[] = toUnlock.map((achievement) => ({ id: achievement.id, date: today }))

    await storageSet(STORAGE_KEYS.ACHIEVEMENTS, [...unlocked, ...newEntries])
    setAchieve(latest)
    setNewAchievementDate(today)
  }

  async function recomputeQuestProgress(
    charId: CharacterId | null,
    allDaysArg?: Record<string, DayProgress>,
    startDateArg?: string,
  ) {
    if (!charId) return

    const today = getTodayLocal()
    const weekStart = formatLocalDate(getMonday(parseLocalDate(today)))
    const allDays = allDaysArg ?? (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    const startDate = startDateArg ?? programStartDate ?? (await storageGet<string>(STORAGE_KEYS.START_DATE))

    if (!startDate) return

    let qState = await storageGet<WeeklyQuestState>(STORAGE_KEYS.WEEKLY_QUESTS)
    let quests: Quest[]

    if (!qState || qState.weekStart !== weekStart) {
      quests = getWeeklyQuests(charId, weekStart)
      qState = {
        weekStart,
        quests: quests.map((quest) => ({
          questId: quest.id,
          progress: 0,
          target: computeQuestProgress(quest.condition, allDays, weekStart, charId, startDate).target,
          completed: false,
        })),
      }
    } else {
      quests = qState.quests
        .map((entry) => QUEST_POOL.find((quest) => quest.id === entry.questId))
        .filter((quest): quest is Quest => !!quest)
    }

    const xpRewards: number[] = []
    const updatedEntries = qState.quests.map((entry) => {
      const quest = QUEST_POOL.find((candidate) => candidate.id === entry.questId)
      if (!quest) return entry

      const { progress, target } = computeQuestProgress(quest.condition, allDays, weekStart, charId, startDate)
      const completed = progress >= target

      if (completed && !entry.completed) {
        xpRewards.push(quest.xpReward)
      }

      return {
        ...entry,
        progress,
        target,
        completed,
      }
    })

    const nextState: WeeklyQuestState = { weekStart, quests: updatedEntries }
    await storageSet(STORAGE_KEYS.WEEKLY_QUESTS, nextState)
    setWeeklyQuestState(nextState)
    setWeekQuests(quests)

    if (xpRewards.length === 0) return

    let latestLevel = currentLevel
    for (const reward of xpRewards) {
      latestLevel = await applyXPDelta(reward)
    }

    const currentStreak = getCurrentStreak(allDays, today)
    await checkAllAchievements(latestLevel, currentStreak, charId, allDays, startDate)
  }

  async function loadAll() {
    if (!characterId) return

    const today = getTodayLocal()
    const startDate = (await storageGet<string>(STORAGE_KEYS.START_DATE)) ?? today
    setProgramStartDate(startDate)

    const storedTotalXP = (await storageGet<number>(STORAGE_KEYS.TOTAL_XP)) ?? 0
    const storedDays = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    const { normalizedDays, changed, dailyXpDelta } = normalizeStoredDays(storedDays, characterId, startDate)

    if (changed) {
      await storageSet(STORAGE_KEYS.COMPLETED_DAYS, normalizedDays)
    }

    const migratedTotalXP = Math.max(0, storedTotalXP + dailyXpDelta)
    const migratedLevel = getLevelFromXP(migratedTotalXP)

    if (migratedTotalXP !== storedTotalXP) {
      await storageSet(STORAGE_KEYS.TOTAL_XP, migratedTotalXP)
      await storageSet(STORAGE_KEYS.CURRENT_LEVEL, migratedLevel)
    }

    setTotalXP(migratedTotalXP)
    setCurrentLevel(migratedLevel)

    setToday(normalizedDays[today] ?? createEmptyDay(today))

    const streakSnapshot = await persistStreakSnapshot(normalizedDays, today)

    await maybeSendMissedNotifications(normalizedDays, today, startDate)
    await recomputeQuestProgress(characterId, normalizedDays, startDate)
    await checkAllAchievements(migratedLevel, streakSnapshot.current, characterId, normalizedDays, startDate)
    await storageSet(STORAGE_KEYS.LAST_OPEN_DATE, today)
  }

  async function readDay() {
    const today = getTodayLocal()
    const days = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    const baseDay = days[today] ?? createEmptyDay(today)

    return {
      today,
      days,
      day: cloneDay(baseDay),
    }
  }

  async function commitTodayUpdate(mutator: (day: DayProgress) => void) {
    if (!characterId || !programStartDate) return

    const { today, days, day } = await readDay()
    const previousDay = cloneDay(day)
    const previousStreak = getCurrentStreak(days, today)

    mutator(day)

    const normalizedDay = normalizeDay(day, characterId, programStartDate)
    days[today] = normalizedDay

    await storageSet(STORAGE_KEYS.COMPLETED_DAYS, days)
    setToday(normalizedDay)

    const nextStreakSnapshot = await persistStreakSnapshot(days, today)
    const dayXpDelta = normalizedDay.xpEarned - previousDay.xpEarned
    const streakXpDelta = getStreakBonus(nextStreakSnapshot.current) - getStreakBonus(previousStreak)
    const totalDelta = dayXpDelta + streakXpDelta

    let latestLevel = currentLevel
    if (totalDelta !== 0) {
      latestLevel = await applyXPDelta(totalDelta)
    }

    await recomputeQuestProgress(characterId, days, programStartDate)
    await checkAllAchievements(latestLevel, nextStreakSnapshot.current, characterId, days, programStartDate)
    await storageSet(STORAGE_KEYS.LAST_OPEN_DATE, today)
  }

  const markExercise = useCallback(async (exerciseId: string) => {
    await commitTodayUpdate((day) => {
      if (day.exercisesCompleted.includes(exerciseId)) {
        day.exercisesCompleted = day.exercisesCompleted.filter((entry) => entry !== exerciseId)
        return
      }

      day.exercisesCompleted = [...day.exercisesCompleted, exerciseId]
    })
  }, [characterId, programStartDate, currentLevel])

  const toggleWorkoutCompletion = useCallback(async () => {
    await commitTodayUpdate((day) => {
      if (day.workoutCompleted) {
        day.workoutCompleted = false
        day.workoutCompletedAt = null
        return
      }

      if (day.exercisesCompleted.length === 0) return

      day.workoutCompleted = true
      day.workoutCompletedAt = new Date().toISOString()
    })
  }, [characterId, programStartDate, currentLevel])

  const markMeal = useCallback(async (mealId: MealId) => {
    await commitTodayUpdate((day) => {
      if (day.mealsCompleted.includes(mealId)) {
        day.mealsCompleted = day.mealsCompleted.filter((entry) => entry !== mealId)
        return
      }

      day.mealsCompleted = [...day.mealsCompleted, mealId]
    })
  }, [characterId, programStartDate, currentLevel])

  const dismissAchievement = useCallback(() => {
    setAchieve(null)
    setNewAchievementDate(null)
  }, [])

  const dismissLevelUp = useCallback(() => setNewLevelUp(null), [])

  const rank = getRankForLevel(currentLevel)
  const xpForNext = getXPForNextLevel(currentLevel)
  const xpForStart = getXPForNextLevel(Math.max(0, currentLevel - 1))
  const xpProgress = Math.max(0, totalXP - xpForStart)
  const xpNeeded = Math.max(1, xpForNext - xpForStart)

  return (
    <ProgressContext.Provider
      value={{
        totalXP,
        currentLevel,
        rank,
        xpProgress,
        xpNeeded,
        todayProgress,
        newAchievement,
        newAchievementDate,
        newLevelUp,
        streak,
        maxStreak,
        weeklyQuestState,
        weekQuests,
        xpFloats,
        markExercise,
        toggleWorkoutCompletion,
        markMeal,
        dismissAchievement,
        dismissLevelUp,
        dismissXpFloat,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgressContext(): ProgressCtx {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgressContext вызван вне ProgressProvider')
  }

  return ctx
}
