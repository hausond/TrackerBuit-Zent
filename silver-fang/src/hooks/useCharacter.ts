import { useState, useEffect } from 'react'
import { storageGet, storageSet, STORAGE_KEYS } from '../store/storage'
import { CharacterId, CHARACTERS, CharacterData } from '../data/characters'
import { getTodayLocal } from '../utils/date'

export function useCharacter() {
  const [characterId, setCharacterId] = useState<CharacterId | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    storageGet<CharacterId>(STORAGE_KEYS.CHARACTER).then((val) => {
      setCharacterId(val)
      setLoading(false)
    })
  }, [])

  const selectCharacter = async (id: CharacterId) => {
    await storageSet(STORAGE_KEYS.CHARACTER, id)
    const startDate = getTodayLocal()
    await storageSet(STORAGE_KEYS.START_DATE, startDate)
    setCharacterId(id)
  }

  const character: CharacterData | null = characterId ? CHARACTERS[characterId] : null

  return { characterId, character, loading, selectCharacter }
}
