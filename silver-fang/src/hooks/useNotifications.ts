import { useEffect } from 'react'
import * as Notifications from 'expo-notifications'
import * as Device from 'expo-device'
import { Platform } from 'react-native'
import { CharacterId } from '../data/characters'
import { CHARACTERS } from '../data/characters'
import { storageGet, storageSet, STORAGE_KEYS } from '../store/storage'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
})

export function useNotifications(characterId: CharacterId | null) {
  useEffect(() => {
    if (!characterId) return
    setupNotifications(characterId)
  }, [characterId])

  const setupNotifications = async (character: CharacterId) => {
    const enabled = await storageGet<boolean>(STORAGE_KEYS.NOTIFICATIONS_ENABLED)
    if (enabled === false) return

    if (!Device.isDevice) return // Только на реальном устройстве

    const { status: existingStatus } = await Notifications.getPermissionsAsync()
    let finalStatus = existingStatus

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync()
      finalStatus = status
    }

    if (finalStatus !== 'granted') {
      await storageSet(STORAGE_KEYS.NOTIFICATIONS_ENABLED, false)
      return
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Silver Fang',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
      })
    }

    await scheduleDaily(character)
  }

  const scheduleDaily = async (character: CharacterId) => {
    await Notifications.cancelAllScheduledNotificationsAsync()

    const char = CHARACTERS[character]

    // Утреннее — 08:00
    await Notifications.scheduleNotificationAsync({
      content: {
        title: char.name,
        body: char.quotes.morningMotivation,
      },
      trigger: { hour: 8, minute: 0, repeats: true } as any,
    })

    // Дневное — 13:00
    await Notifications.scheduleNotificationAsync({
      content: {
        title: char.name,
        body: char.quotes.afternoonMotivation,
      },
      trigger: { hour: 13, minute: 0, repeats: true } as any,
    })

    // Вечернее — 20:00
    await Notifications.scheduleNotificationAsync({
      content: {
        title: char.name,
        body: char.quotes.dayIncomplete,
      },
      trigger: { hour: 20, minute: 0, repeats: true } as any,
    })
  }

  const sendLevelUpNotification = async (characterId: CharacterId) => {
    const char = CHARACTERS[characterId]
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `⬆️ Уровень повышен! — ${char.name}`,
        body: char.quotes.levelUp,
      },
      trigger: null,
    })
  }

  const sendMissedWorkoutNotification = async (characterId: CharacterId) => {
    const char = CHARACTERS[characterId]
    await Notifications.scheduleNotificationAsync({
      content: {
        title: char.name,
        body: char.quotes.missedWorkout,
      },
      trigger: null,
    })
  }

  return { sendLevelUpNotification, sendMissedWorkoutNotification }
}
