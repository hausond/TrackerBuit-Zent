import { useEffect } from 'react'
import * as Notifications from 'expo-notifications'
import * as Device from 'expo-device'
import { Platform } from 'react-native'
import { CharacterId, CHARACTERS } from '../data/characters'
import { storageGet, storageSet, STORAGE_KEYS } from '../store/storage'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
})

async function canNotify() {
  if (!Device.isDevice) return false

  const enabled = await storageGet<boolean>(STORAGE_KEYS.NOTIFICATIONS_ENABLED)
  if (enabled === false) return false

  const { status } = await Notifications.getPermissionsAsync()
  return status === 'granted'
}

async function requestNotificationPermissions() {
  if (!Device.isDevice) return false

  const enabled = await storageGet<boolean>(STORAGE_KEYS.NOTIFICATIONS_ENABLED)
  if (enabled === false) return false

  const { status: existingStatus } = await Notifications.getPermissionsAsync()
  let finalStatus = existingStatus

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync()
    finalStatus = status
  }

  if (finalStatus !== 'granted') {
    await storageSet(STORAGE_KEYS.NOTIFICATIONS_ENABLED, false)
    return false
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Silver Fang',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
    })
  }

  return true
}

async function sendImmediateNotification(title: string, body: string) {
  if (!(await canNotify())) return

  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: null as any,
  })
}

async function scheduleDaily(characterId: CharacterId) {
  const character = CHARACTERS[characterId]
  await Notifications.cancelAllScheduledNotificationsAsync()

  await Notifications.scheduleNotificationAsync({
    content: {
      title: character.name,
      body: character.quotes.morningMotivation,
    },
    trigger: { channelId: 'default', hour: 8, minute: 0, repeats: true } as any,
  })

  await Notifications.scheduleNotificationAsync({
    content: {
      title: character.name,
      body: character.quotes.afternoonMotivation,
    },
    trigger: { channelId: 'default', hour: 13, minute: 0, repeats: true } as any,
  })

  await Notifications.scheduleNotificationAsync({
    content: {
      title: character.name,
      body: character.quotes.dayIncomplete,
    },
    trigger: { channelId: 'default', hour: 20, minute: 0, repeats: true } as any,
  })
}

export async function sendLevelUpNotification(characterId: CharacterId) {
  const character = CHARACTERS[characterId]
  await sendImmediateNotification(`⬆️ Уровень повышен! — ${character.name}`, character.quotes.levelUp)
}

export async function sendMissedWorkoutNotification(characterId: CharacterId) {
  const character = CHARACTERS[characterId]
  await sendImmediateNotification(character.name, character.quotes.missedWorkout)
}

export async function sendMissedMealNotification(characterId: CharacterId) {
  const character = CHARACTERS[characterId]
  await sendImmediateNotification(character.name, character.quotes.missedMeal)
}

export function useNotifications(characterId: CharacterId | null) {
  useEffect(() => {
    if (!characterId) return

    const setup = async () => {
      const allowed = await requestNotificationPermissions()
      if (!allowed) return
      await scheduleDaily(characterId)
    }

    void setup()
  }, [characterId])
}
