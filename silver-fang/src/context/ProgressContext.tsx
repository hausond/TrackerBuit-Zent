import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { storageGet, storageSet, STORAGE_KEYS } from '../store/storage'
import { DayProgress, WeeklyQuestState, UnlockedAchievement } from '../store/types'
import { LevelUpInfo } from '../components/LevelUpModal'
import { getLevelFromXP, getXPForNextLevel, getRankForLevel, RankData } from '../data/ranks'
import { ACHIEVEMENTS, Achievement } from '../data/achievements'
import { CharacterId } from '../data/characters'
import { QUEST_POOL, getWeeklyQuests, Quest, QuestCondition } from '../data/weekly-quests'

// ─── XP константы ────────────────────────────────────────────────────────────
const XP_EXERCISE = 15
const XP_WORKOUT_COMPLETE = 50
const XP_MEAL = 8
const XP_ALL_MEALS_BONUS = 30
const XP_ALL_DONE_BONUS = 40

// ─── Интерфейс контекста ─────────────────────────────────────────────────────
interface ProgressCtx {
  totalXP: number
  currentLevel: number
  rank: RankData
  xpProgress: number
  xpNeeded: number
  todayProgress: DayProgress | null
  newAchievement: Achievement | null
  newLevelUp: LevelUpInfo | null
  streak: number
  maxStreak: number
  weeklyQuestState: WeeklyQuestState | null
  weekQuests: Quest[]
  markExercise: (id: string) => Promise<void>
  completeWorkout: () => Promise<void>
  markMeal: (id: 'breakfast' | 'lunch' | 'dinner' | 'snack') => Promise<void>
  incrementStreak: () => Promise<void>
  dismissAchievement: () => void
  dismissLevelUp: () => void
}

const ProgressContext = createContext<ProgressCtx | null>(null)

// ─── Утилиты ─────────────────────────────────────────────────────────────────
function getToday() {
  return new Date().toISOString().split('T')[0]
}

function getMonday(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  d.setDate(diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function getStreakBonus(streak: number) {
  if (streak === 3)  return 25
  if (streak === 7)  return 75
  if (streak === 14) return 150
  if (streak === 30) return 300
  return 0
}

function computeQuestProgress(
  condition: QuestCondition,
  allDays: Record<string, DayProgress>,
  weekStartStr: string,
): { progress: number; target: number } {
  const weekStart = new Date(weekStartStr)

  const weekData: (DayProgress | null)[] = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart)
    d.setDate(d.getDate() + i)
    weekData.push(allDays[d.toISOString().split('T')[0]] ?? null)
  }

  switch (condition.type) {
    case 'first_workout':
      return { progress: weekData.some((d) => d?.workoutCompleted) ? 1 : 0, target: 1 }

    case 'workouts_count':
      return { progress: weekData.filter((d) => d?.workoutCompleted).length, target: condition.count }

    case 'workouts_streak': {
      let max = 0, cur = 0
      for (const d of weekData) {
        if (d?.workoutCompleted) { cur++; max = Math.max(max, cur) } else cur = 0
      }
      return { progress: max, target: condition.days }
    }

    case 'meals_all_days':
      return { progress: weekData.filter((d) => d?.mealsCompleted.length === 4).length, target: condition.days }

    case 'meals_partial':
      return { progress: weekData.filter((d) => d?.mealsCompleted.length === 4).length, target: condition.days }

    case 'no_miss_week':
      return {
        progress: weekData.filter((d) => d?.workoutCompleted && d.mealsCompleted.length === 4).length,
        target: 7,
      }

    case 'breakfast_streak': {
      let max = 0, cur = 0
      for (const d of weekData) {
        if (d?.mealsCompleted.includes('breakfast')) { cur++; max = Math.max(max, cur) } else cur = 0
      }
      return { progress: max, target: condition.days }
    }

    case 'lunch_streak': {
      let max = 0, cur = 0
      for (const d of weekData) {
        if (d?.mealsCompleted.includes('lunch')) { cur++; max = Math.max(max, cur) } else cur = 0
      }
      return { progress: max, target: condition.days }
    }

    case 'workout_before_10am':
      // Время тренировки не хранится — считаем просто количество тренировок за неделю
      return { progress: weekData.filter((d) => d?.workoutCompleted).length, target: condition.count }

    case 'monday_friday_done': {
      const fri = new Date(weekStart)
      fri.setDate(fri.getDate() + 4)
      const monDone = allDays[weekStartStr]?.workoutCompleted ? 1 : 0
      const friDone = allDays[fri.toISOString().split('T')[0]]?.workoutCompleted ? 1 : 0
      return { progress: monDone + friDone, target: 2 }
    }
  }
}

// ─── Provider ────────────────────────────────────────────────────────────────
export function ProgressProvider({
  children,
  characterId,
}: {
  children: React.ReactNode
  characterId: CharacterId | null
}) {
  const [totalXP, setTotalXP]                     = useState(0)
  const [currentLevel, setCurrentLevel]           = useState(1)
  const [todayProgress, setToday]                 = useState<DayProgress | null>(null)
  const [newAchievement, setAchieve]              = useState<Achievement | null>(null)
  const [newLevelUp, setNewLevelUp]               = useState<LevelUpInfo | null>(null)
  const [streak, setStreak]                       = useState(0)
  const [maxStreak, setMaxStreak]                 = useState(0)
  const [weeklyQuestState, setWeeklyQuestState]   = useState<WeeklyQuestState | null>(null)
  const [weekQuests, setWeekQuests]               = useState<Quest[]>([])

  useEffect(() => {
    loadAll()
  }, [characterId])

  // ── Загрузка при старте ──────────────────────────────────────────────────
  async function loadAll() {
    const today = getToday()

    const xp    = (await storageGet<number>(STORAGE_KEYS.TOTAL_XP))    ?? 0
    const level = getLevelFromXP(xp)
    setTotalXP(xp)
    setCurrentLevel(level)

    const days  = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    setToday(days[today] ?? {
      date: today,
      workoutCompleted: false,
      exercisesCompleted: [],
      mealsCompleted: [],
      xpEarned: 0,
      allDone: false,
    })

    const lastActive = await storageGet<string>(STORAGE_KEYS.LAST_ACTIVE_DATE)
    const curStreak  = (await storageGet<number>(STORAGE_KEYS.STREAK))    ?? 0
    const max        = (await storageGet<number>(STORAGE_KEYS.MAX_STREAK)) ?? 0
    if (lastActive && lastActive !== today) {
      const diffDays = Math.round(
        (new Date(today).getTime() - new Date(lastActive).getTime()) / 86400000
      )
      if (diffDays > 1) {
        await storageSet(STORAGE_KEYS.STREAK, 0)
        setStreak(0)
      } else {
        setStreak(curStreak)
      }
    } else {
      setStreak(curStreak)
    }
    setMaxStreak(max)

    // Загрузка квестов
    await loadQuestState(characterId)

    // Проверка всех достижений при запуске (character_select, days_60 и т.д.)
    await checkAllAchievements(level, curStreak, characterId)
  }

  // ── Квесты ───────────────────────────────────────────────────────────────
  async function loadQuestState(charId: CharacterId | null) {
    if (!charId) return
    const monday     = getMonday(new Date())
    const weekStart  = monday.toISOString().split('T')[0]
    const saved      = await storageGet<WeeklyQuestState>(STORAGE_KEYS.WEEKLY_QUESTS)
    const allDays    = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}

    let qState: WeeklyQuestState
    let quests: Quest[]

    if (saved && saved.weekStart === weekStart) {
      qState = saved
      quests = saved.quests
        .map((e) => QUEST_POOL.find((q) => q.id === e.questId))
        .filter((q): q is Quest => !!q)
    } else {
      quests = getWeeklyQuests(charId, weekStart)
      qState = {
        weekStart,
        quests: quests.map((q) => {
          const { progress, target } = computeQuestProgress(q.condition, allDays, weekStart)
          return { questId: q.id, progress, target, completed: progress >= target }
        }),
      }
      await storageSet(STORAGE_KEYS.WEEKLY_QUESTS, qState)
    }

    setWeeklyQuestState(qState)
    setWeekQuests(quests)
  }

  async function recomputeQuestProgress(charId: CharacterId | null) {
    if (!charId) return
    const monday    = getMonday(new Date())
    const weekStart = monday.toISOString().split('T')[0]
    const allDays   = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}

    let qState = await storageGet<WeeklyQuestState>(STORAGE_KEYS.WEEKLY_QUESTS)
    let quests: Quest[]

    if (!qState || qState.weekStart !== weekStart) {
      quests = getWeeklyQuests(charId, weekStart)
      qState = {
        weekStart,
        quests: quests.map((q) => ({
          questId: q.id,
          progress: 0,
          target: computeQuestProgress(q.condition, {}, weekStart).target,
          completed: false,
        })),
      }
    } else {
      quests = qState.quests
        .map((e) => QUEST_POOL.find((q) => q.id === e.questId))
        .filter((q): q is Quest => !!q)
    }

    const xpToAward: number[] = []
    const updatedEntries = qState.quests.map((entry) => {
      const quest = QUEST_POOL.find((q) => q.id === entry.questId)
      if (!quest) return entry
      const { progress, target } = computeQuestProgress(quest.condition, allDays, weekStart)
      const nowCompleted = progress >= target
      if (nowCompleted && !entry.completed) xpToAward.push(quest.xpReward)
      return { ...entry, progress, target, completed: nowCompleted }
    })

    const newState: WeeklyQuestState = { weekStart, quests: updatedEntries }
    await storageSet(STORAGE_KEYS.WEEKLY_QUESTS, newState)
    setWeeklyQuestState(newState)
    setWeekQuests(quests)

    for (const xp of xpToAward) {
      await addXP(xp)
    }
  }

  // ── Достижения ───────────────────────────────────────────────────────────
  function parseUnlocked(raw: unknown): UnlockedAchievement[] {
    if (!Array.isArray(raw) || raw.length === 0) return []
    if (typeof raw[0] === 'string') return (raw as string[]).map((id) => ({ id, date: '' }))
    return raw as UnlockedAchievement[]
  }

  async function checkAllAchievements(
    level: number,
    currentStreak: number,
    charId: CharacterId | null,
  ) {
    if (!charId) return

    const raw        = await storageGet<unknown>(STORAGE_KEYS.ACHIEVEMENTS)
    const unlocked   = parseUnlocked(raw)
    const unlockedIds = unlocked.map((u) => u.id)
    const allDays    = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    const daysArr    = Object.values(allDays)
    const workoutsCount  = daysArr.filter((d) => d.workoutCompleted).length
    const totalMealDays  = daysArr.filter((d) => d.mealsCompleted.length === 4).length

    const startDate      = await storageGet<string>(STORAGE_KEYS.START_DATE)
    const daysInProgram  = startDate
      ? Math.floor((Date.now() - new Date(startDate).getTime()) / 86400000) + 1
      : 1

    const today = getToday()
    const toUnlock = ACHIEVEMENTS.filter((a) => {
      if (a.character !== charId && a.character !== 'both') return false
      if (unlockedIds.includes(a.id)) return false
      if (level < a.level) return false

      switch (a.condition) {
        case 'character_select':       return true
        case 'workouts_7':             return workoutsCount >= 7
        case 'streak_14':              return currentStreak >= 14
        case 'rank_adventurer':        return level >= 6
        case 'workouts_30':            return workoutsCount >= 30
        case 'days_60':                return daysInProgram >= 60
        case 'workouts_50_meals_50':   return workoutsCount >= 50 && totalMealDays >= 50
        case 'rank_veteran':           return level >= 11
        case 'level_20':               return level >= 20
        default:                       return false
      }
    })

    if (toUnlock.length === 0) return
    const latest = toUnlock[toUnlock.length - 1]
    const newEntries: UnlockedAchievement[] = toUnlock.map((a) => ({ id: a.id, date: today }))
    await storageSet(STORAGE_KEYS.ACHIEVEMENTS, [...unlocked, ...newEntries])
    setAchieve(latest)
  }

  // ── XP ───────────────────────────────────────────────────────────────────
  async function addXP(amount: number) {
    const current  = (await storageGet<number>(STORAGE_KEYS.TOTAL_XP)) ?? 0
    const oldLevel = getLevelFromXP(current)
    const newXP    = current + amount
    const newLevel = getLevelFromXP(newXP)
    await storageSet(STORAGE_KEYS.TOTAL_XP, newXP)
    await storageSet(STORAGE_KEYS.CURRENT_LEVEL, newLevel)
    setTotalXP(newXP)
    setCurrentLevel(newLevel)

    if (newLevel > oldLevel) {
      const oldRank = getRankForLevel(oldLevel)
      const newRank = getRankForLevel(newLevel)
      setNewLevelUp({ level: newLevel, isRankUp: newRank.name !== oldRank.name })
    }

    const curStreak = (await storageGet<number>(STORAGE_KEYS.STREAK)) ?? 0
    await checkAllAchievements(newLevel, curStreak, characterId)
  }

  // ── Прогресс дня ─────────────────────────────────────────────────────────
  async function readDay(): Promise<{ days: Record<string, DayProgress>; day: DayProgress; today: string }> {
    const today = getToday()
    const days  = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    const day: DayProgress = days[today] ?? {
      date: today,
      workoutCompleted: false,
      exercisesCompleted: [],
      mealsCompleted: [],
      xpEarned: 0,
      allDone: false,
    }
    return { days, day, today }
  }

  async function writeDay(days: Record<string, DayProgress>, day: DayProgress, today: string) {
    days[today] = day
    await storageSet(STORAGE_KEYS.COMPLETED_DAYS, days)
    setToday({ ...day })
  }

  async function checkAllDone(day: DayProgress, days: Record<string, DayProgress>, today: string) {
    if (day.workoutCompleted && day.mealsCompleted.length === 4 && !day.allDone) {
      day.allDone   = true
      day.xpEarned += XP_ALL_DONE_BONUS
      await writeDay(days, day, today)
      await addXP(XP_ALL_DONE_BONUS)
    }
  }

  // ── Публичные методы ─────────────────────────────────────────────────────
  const markExercise = useCallback(async (exerciseId: string) => {
    const { days, day, today } = await readDay()
    if (day.exercisesCompleted.includes(exerciseId)) return
    day.exercisesCompleted = [...day.exercisesCompleted, exerciseId]
    day.xpEarned += XP_EXERCISE
    await writeDay(days, day, today)
    await addXP(XP_EXERCISE)
  }, [characterId])

  const completeWorkout = useCallback(async () => {
    const { days, day, today } = await readDay()
    if (day.workoutCompleted) return
    day.workoutCompleted = true
    day.xpEarned += XP_WORKOUT_COMPLETE
    await writeDay(days, day, today)
    await addXP(XP_WORKOUT_COMPLETE)
    await checkAllDone(day, days, today)
    await recomputeQuestProgress(characterId)
  }, [characterId])

  const markMeal = useCallback(async (mealId: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    const { days, day, today } = await readDay()
    if (day.mealsCompleted.includes(mealId)) {
      day.mealsCompleted = day.mealsCompleted.filter((m) => m !== mealId)
      day.xpEarned       = Math.max(0, day.xpEarned - XP_MEAL)
      await writeDay(days, day, today)
      await recomputeQuestProgress(characterId)
      return
    }
    day.mealsCompleted = [...day.mealsCompleted, mealId]
    day.xpEarned += XP_MEAL
    let bonus = 0
    if (day.mealsCompleted.length === 4) {
      bonus         = XP_ALL_MEALS_BONUS
      day.xpEarned += bonus
    }
    await writeDay(days, day, today)
    await addXP(XP_MEAL + bonus)
    await checkAllDone(day, days, today)
    await recomputeQuestProgress(characterId)
  }, [characterId])

  const incrementStreak = useCallback(async () => {
    const today      = getToday()
    const lastActive = await storageGet<string>(STORAGE_KEYS.LAST_ACTIVE_DATE)
    if (lastActive === today) return
    const cur    = (await storageGet<number>(STORAGE_KEYS.STREAK))    ?? 0
    const max    = (await storageGet<number>(STORAGE_KEYS.MAX_STREAK)) ?? 0
    const newStr = cur + 1
    const newMax = Math.max(newStr, max)
    await storageSet(STORAGE_KEYS.STREAK, newStr)
    await storageSet(STORAGE_KEYS.MAX_STREAK, newMax)
    await storageSet(STORAGE_KEYS.LAST_ACTIVE_DATE, today)
    setStreak(newStr)
    setMaxStreak(newMax)
    const bonus = getStreakBonus(newStr)
    if (bonus > 0) await addXP(bonus)

    const lvl = (await storageGet<number>(STORAGE_KEYS.CURRENT_LEVEL)) ?? 1
    await checkAllAchievements(lvl, newStr, characterId)
    await recomputeQuestProgress(characterId)
  }, [characterId])

  const dismissAchievement = useCallback(() => setAchieve(null), [])
  const dismissLevelUp     = useCallback(() => setNewLevelUp(null), [])

  // ── Вычисляемые значения ─────────────────────────────────────────────────
  const rank       = getRankForLevel(currentLevel)
  const xpForNext  = getXPForNextLevel(currentLevel)
  const xpForStart = getXPForNextLevel(Math.max(0, currentLevel - 1))
  const xpProgress = totalXP - xpForStart
  const xpNeeded   = xpForNext - xpForStart

  return (
    <ProgressContext.Provider value={{
      totalXP, currentLevel, rank, xpProgress, xpNeeded,
      todayProgress, newAchievement, newLevelUp,
      streak, maxStreak,
      weeklyQuestState, weekQuests,
      markExercise, completeWorkout, markMeal,
      incrementStreak, dismissAchievement, dismissLevelUp,
    }}>
      {children}
    </ProgressContext.Provider>
  )
}

// ─── Хук ─────────────────────────────────────────────────────────────────────
export function useProgressContext(): ProgressCtx {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgressContext вызван вне ProgressProvider')
  return ctx
}
