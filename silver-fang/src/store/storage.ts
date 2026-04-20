import AsyncStorage from '@react-native-async-storage/async-storage'

export const STORAGE_KEYS = {
  CHARACTER: 'character',
  START_DATE: 'startDate',
  TOTAL_XP: 'totalXp',
  CURRENT_LEVEL: 'currentLevel',
  STREAK: 'streak',
  MAX_STREAK: 'maxStreak',
  LAST_ACTIVE_DATE: 'lastActiveDate',
  COMPLETED_DAYS: 'completedDays',
  ACHIEVEMENTS: 'achievements',
  WEEKLY_QUESTS: 'weeklyQuests',
  NOTIFICATIONS_ENABLED: 'notifEnabled',
} as const

export async function storageGet<T>(key: string): Promise<T | null> {
  try {
    const value = await AsyncStorage.getItem(key)
    if (value === null) return null
    return JSON.parse(value) as T
  } catch {
    return null
  }
}

export async function storageSet(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value))
}

export async function storageRemove(key: string): Promise<void> {
  await AsyncStorage.removeItem(key)
}

export async function storageClear(): Promise<void> {
  await AsyncStorage.clear()
}
