import React, { useState, useEffect } from 'react'
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Modal, StatusBar,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CharacterData } from '../data/characters'
import { ACHIEVEMENTS, Achievement } from '../data/achievements'
import { useProgressContext } from '../context/ProgressContext'
import { CharacterPortrait } from '../components/CharacterPortrait'
import { XPBar } from '../components/XPBar'
import { AchievementBadge } from '../components/AchievementBadge'
import { storageGet, STORAGE_KEYS } from '../store/storage'
import { DayProgress, UnlockedAchievement } from '../store/types'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  character: CharacterData
}

export function ProfileScreen({ character }: Props) {
  const { totalXP, currentLevel, rank, xpProgress, xpNeeded, streak, maxStreak } = useProgressContext()

  const [unlockedData, setUnlockedData] = useState<UnlockedAchievement[]>([])
  const [daysCount, setDaysCount] = useState(0)
  const [workoutsCount, setWorkoutsCount] = useState(0)
  const [selected, setSelected] = useState<Achievement | null>(null)

  const unlockedIds = unlockedData.map((u) => u.id)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    const raw = await storageGet<unknown>(STORAGE_KEYS.ACHIEVEMENTS)
    const parsed: UnlockedAchievement[] = !Array.isArray(raw) ? []
      : typeof raw[0] === 'string'
        ? (raw as string[]).map((id) => ({ id, date: '' }))
        : (raw as UnlockedAchievement[])
    setUnlockedData(parsed)

    const start = await storageGet<string>(STORAGE_KEYS.START_DATE)
    if (start) {
      const days = Math.max(
        1,
        Math.floor((Date.now() - new Date(start).getTime()) / (1000 * 60 * 60 * 24)) + 1
      )
      setDaysCount(days)
    }

    const completedDays = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    setWorkoutsCount(Object.values(completedDays).filter((d) => d.workoutCompleted).length)
  }

  const characterAchievements = ACHIEVEMENTS.filter(
    (a) => a.character === character.id || a.character === 'both'
  )
  const unlockedCount = characterAchievements.filter((a) => unlockedIds.includes(a.id)).length

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          {/* ── Портрет ── */}
          <View style={styles.hero}>
            <CharacterPortrait character={character.id} size={120} />
            <Text style={[styles.charName, { color: character.accentColor }]}>
              {character.name}
            </Text>
            <Text style={styles.charClass}>{character.className} · {character.race}</Text>
            <View style={[styles.rankBadge, { borderColor: character.accentColor }]}>
              <Text style={styles.rankText}>{rank.icon} {rank.name} · Уровень {currentLevel}</Text>
            </View>
          </View>

          {/* ── XP Bar ── */}
          <View style={styles.xpBlock}>
            <XPBar
              current={xpProgress}
              needed={xpNeeded}
              level={currentLevel}
              rankName={rank.name}
              rankIcon={rank.icon}
            />
            <Text style={styles.totalXPText}>Всего XP: {totalXP}</Text>
          </View>

          {/* ── Статистика ── */}
          <View style={styles.statsGrid}>
            <StatCard icon="📅" value={daysCount.toString()} label="Дней в программе" />
            <StatCard icon="⚔️" value={workoutsCount.toString()} label="Тренировок" />
            <StatCard icon="🔥" value={streak.toString()} label="Серия сейчас" />
            <StatCard icon="🏆" value={maxStreak.toString()} label="Рекорд серии" />
          </View>

          {/* ── Достижения ── */}
          <View style={styles.achHeader}>
            <Text style={styles.achTitle}>Достижения</Text>
            <Text style={styles.achCount}>{unlockedCount}/{characterAchievements.length}</Text>
          </View>
          <View style={styles.achGrid}>
            {characterAchievements.map((a) => (
              <AchievementBadge
                key={a.id}
                achievement={a}
                unlocked={unlockedIds.includes(a.id)}
                onPress={() => setSelected(a)}
              />
            ))}
          </View>

        </ScrollView>
      </SafeAreaView>

      {/* Попап достижения */}
      {selected && (
        <Modal transparent visible animationType="fade" onRequestClose={() => setSelected(null)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            onPress={() => setSelected(null)}
            activeOpacity={1}
          >
            <View
              style={[
                styles.modalCard,
                { borderColor: unlockedIds.includes(selected.id) ? Colors.gold : Colors.textDim },
              ]}
            >
              <Text style={styles.modalIcon}>{selected.icon}</Text>
              <Text
                style={[
                  styles.modalName,
                  { color: unlockedIds.includes(selected.id) ? Colors.gold : Colors.textMuted },
                ]}
              >
                {selected.name}
              </Text>
              <View style={styles.modalDivider} />
              <Text style={styles.modalLore}>{selected.loreText}</Text>
              {unlockedIds.includes(selected.id) ? (
                (() => {
                  const entry = unlockedData.find((u) => u.id === selected.id)
                  return entry?.date ? (
                    <Text style={styles.modalDate}>
                      Получено: {new Date(entry.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </Text>
                  ) : null
                })()
              ) : (
                <Text style={styles.modalLocked}>🔒 Ещё не разблокировано</Text>
              )}
              <Text style={styles.modalClose}>Нажми, чтобы закрыть</Text>
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  )
}

function StatCard({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  hero: { alignItems: 'center', paddingVertical: Spacing.xl },
  charName: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeDisplay,
    marginTop: Spacing.md,
  },
  charClass: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    marginTop: 4,
    marginBottom: Spacing.md,
  },
  rankBadge: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
  },
  rankText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.gold,
    fontSize: Typography.sizeSmall,
  },

  xpBlock: { marginBottom: Spacing.xl },
  totalXPText: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    textAlign: 'right',
    marginTop: 4,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
  },
  statCard: {
    width: '47%',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 8,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  statIcon: { fontSize: 26, marginBottom: 4 },
  statValue: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeTitle,
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
    textAlign: 'center',
  },

  achHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  achTitle: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeTitle,
  },
  achCount: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.goldDim,
    fontSize: Typography.sizeSmall,
  },
  achGrid: { flexDirection: 'row', flexWrap: 'wrap' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCard: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderRadius: 12,
    padding: Spacing.xl,
    alignItems: 'center',
    maxWidth: 300,
    width: '80%',
  },
  modalIcon: { fontSize: 48, marginBottom: Spacing.md },
  modalName: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeTitle,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  modalDivider: {
    height: 1,
    backgroundColor: Colors.borderBronze,
    width: '80%',
    marginBottom: Spacing.md,
  },
  modalLore: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: Typography.sizeSmall,
    textAlign: 'center',
    lineHeight: 20,
  },
  modalLocked: {
    fontFamily: Typography.fontBody,
    color: Colors.textDim,
    fontSize: Typography.sizeTiny,
    marginTop: Spacing.md,
  },
  modalDate: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    marginTop: Spacing.md,
  },
  modalClose: {
    fontFamily: Typography.fontBody,
    color: Colors.textDim,
    fontSize: Typography.sizeTiny,
    marginTop: Spacing.lg,
  },
})
