import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, ScrollView, StatusBar, Animated } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg'
import { CharacterData } from '../data/characters'
import { ACHIEVEMENTS, Achievement } from '../data/achievements'
import { useProgressContext } from '../context/ProgressContext'
import { CharacterPortrait } from '../components/CharacterPortrait'
import { XPBar } from '../components/XPBar'
import { AchievementModal } from '../components/AchievementModal'
import { OrnamentDivider } from '../components/OrnamentDivider'
import { DndCard } from '../components/DndCard'
import { AchievementGrid } from '../components/AchievementGrid'
import { NextAchievementCard } from '../components/NextAchievementCard'
import { storageGet, STORAGE_KEYS } from '../store/storage'
import { DayProgress, UnlockedAchievement } from '../store/types'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { parseLocalDate } from '../utils/date'
import { useFocusSlideUp } from '../theme/animations'

interface Props {
  character: CharacterData
}

interface NextAchievementInfo {
  achievement: Achievement
  progress: number
  target: number
  hint: string
}

function findNextAchievement(
  character: CharacterData,
  unlockedIds: string[],
  level: number,
  streak: number,
  workouts: number,
  mealDays: number,
  daysInProgram: number,
): NextAchievementInfo | null {
  const candidates = ACHIEVEMENTS
    .filter((a) => a.character === character.id || a.character === 'both')
    .filter((a) => !unlockedIds.includes(a.id))
    .sort((a, b) => a.level - b.level)

  if (candidates.length === 0) return null
  const next = candidates[0]

  let progress = 0
  let target = 1
  let hint = ''

  switch (next.condition) {
    case 'character_select':
      progress = 1
      target = 1
      hint = 'Контракт уже подписан'
      break
    case 'workouts_7':
      progress = Math.min(workouts, 7)
      target = 7
      hint = `${progress}/${target} тренировок`
      break
    case 'streak_14':
      progress = Math.min(streak, 14)
      target = 14
      hint = `${progress}/${target} дней подряд`
      break
    case 'rank_adventurer':
      progress = Math.min(level, 6)
      target = 6
      hint = `Уровень ${level}/${target}`
      break
    case 'workouts_30':
      progress = Math.min(workouts, 30)
      target = 30
      hint = `${progress}/${target} тренировок`
      break
    case 'days_60':
      progress = Math.min(daysInProgram, 60)
      target = 60
      hint = `${progress}/${target} дней в программе`
      break
    case 'workouts_50_meals_50':
      progress = Math.min(Math.min(workouts, mealDays), 50)
      target = 50
      hint = `${workouts}/50 тренировок · ${mealDays}/50 рационов`
      break
    case 'rank_veteran':
      progress = Math.min(level, 11)
      target = 11
      hint = `Уровень ${level}/${target}`
      break
    case 'level_20':
      progress = Math.min(level, 20)
      target = 20
      hint = `Уровень ${level}/${target}`
      break
    default:
      progress = 0
      target = 1
      hint = `Уровень ${next.level} требуется`
  }

  return { achievement: next, progress, target, hint }
}

export function ProfileScreen({ character }: Props) {
  const {
    totalXP,
    currentLevel,
    rank,
    xpProgress,
    xpNeeded,
    streak,
    maxStreak,
  } = useProgressContext()

  const [unlockedData, setUnlockedData] = useState<UnlockedAchievement[]>([])
  const [daysCount, setDaysCount] = useState(0)
  const [workoutsCount, setWorkoutsCount] = useState(0)
  const [mealDaysCount, setMealDaysCount] = useState(0)
  const [selected, setSelected] = useState<Achievement | null>(null)

  const unlockedIds = unlockedData.map((entry) => entry.id)

  useEffect(() => {
    void loadStats()
  }, [totalXP, currentLevel])

  const loadStats = async () => {
    const raw = await storageGet<unknown>(STORAGE_KEYS.ACHIEVEMENTS)
    const parsed: UnlockedAchievement[] = !Array.isArray(raw)
      ? []
      : typeof raw[0] === 'string'
        ? (raw as string[]).map((id) => ({ id, date: '' }))
        : (raw as UnlockedAchievement[])
    setUnlockedData(parsed)

    const start = await storageGet<string>(STORAGE_KEYS.START_DATE)
    if (start) {
      const days = Math.max(1, Math.floor((Date.now() - parseLocalDate(start).getTime()) / 86400000) + 1)
      setDaysCount(days)
    }

    const completedDays = (await storageGet<Record<string, DayProgress>>(STORAGE_KEYS.COMPLETED_DAYS)) ?? {}
    const allDays = Object.values(completedDays)
    setWorkoutsCount(allDays.filter((day) => day.workoutCompleted).length)
    setMealDaysCount(allDays.filter((day) => day.mealsCompleted.length === 4).length)
  }

  const characterAchievements = ACHIEVEMENTS.filter(
    (achievement) => achievement.character === character.id || achievement.character === 'both'
  )
  const unlockedCount = characterAchievements.filter((achievement) => unlockedIds.includes(achievement.id)).length
  const selectedEntry = selected ? unlockedData.find((entry) => entry.id === selected.id) : null

  const next = findNextAchievement(
    character,
    unlockedIds,
    currentLevel,
    streak,
    workoutsCount,
    mealDaysCount,
    daysCount,
  )
  const focusAnim = useFocusSlideUp()

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
         <Animated.View style={focusAnim.style}>
          <View style={styles.hero}>
            <View style={styles.heroGlow}>
              <Svg width={220} height={220}>
                <Defs>
                  <RadialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
                    <Stop offset="0%" stopColor={character.accentColor} stopOpacity={0.4} />
                    <Stop offset="55%" stopColor={character.accentColor} stopOpacity={0.12} />
                    <Stop offset="100%" stopColor={character.accentColor} stopOpacity={0} />
                  </RadialGradient>
                </Defs>
                <Rect x={0} y={0} width={220} height={220} fill="url(#heroGlow)" />
              </Svg>
            </View>
            <CharacterPortrait character={character.id} size={120} showLabel={false} />
            <Text style={[styles.charName, { color: character.accentColor }]}>{character.name}</Text>
            <Text style={styles.charClass}>{character.className} · {character.race}</Text>
            <View style={[styles.rankBadge, { borderColor: character.accentColor + '90' }]}>
              <Text style={[styles.rankText, { color: character.accentColor }]}>
                {rank.icon} {rank.name} · УРОВЕНЬ {currentLevel}
              </Text>
            </View>
          </View>

          <OrnamentDivider accentColor={character.accentColor} />

          <View style={styles.xpBlock}>
            <XPBar
              current={xpProgress}
              needed={xpNeeded}
              level={currentLevel}
              rankName={rank.name}
              rankIcon={rank.icon}
              color={character.accentColor}
            />
            <View style={styles.xpStats}>
              <Text style={styles.xpStat}>Прогресс: {xpProgress} / {xpNeeded} XP</Text>
              <Text style={styles.xpStat}>Всего: {totalXP} XP</Text>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <StatCard icon="📅" value={daysCount.toString()} label="ДНЕЙ В ПОХОДЕ" />
            <StatCard icon="⚔️" value={workoutsCount.toString()} label="ТРЕНИРОВОК" />
            <StatCard icon="🔥" value={streak.toString()} label="СЕРИЯ" />
            <StatCard icon="🏆" value={maxStreak.toString()} label="РЕКОРД" />
          </View>

          {next ? (
            <View style={styles.nextWrap}>
              <NextAchievementCard
                achievement={next.achievement}
                progress={next.progress}
                target={next.target}
                hint={next.hint}
              />
            </View>
          ) : null}

          <View style={styles.achHeader}>
            <Text style={styles.achTitle}>ДОСТИЖЕНИЯ</Text>
            <Text style={styles.achCount}>{unlockedCount} / {characterAchievements.length}</Text>
          </View>
          <AchievementGrid
            achievements={characterAchievements}
            unlockedIds={unlockedIds}
            onPress={setSelected}
          />

          <DndCard accent={character.accentColor} style={styles.loreCard}>
            <Text style={styles.loreLabel}>СВИТОК ЛЕГЕНДЫ</Text>
            <Text style={styles.loreText}>{character.fullLore}</Text>
          </DndCard>
         </Animated.View>
        </ScrollView>
      </SafeAreaView>

      <AchievementModal
        achievement={selected}
        unlockedDate={selectedEntry?.date ?? null}
        locked={selected ? !unlockedIds.includes(selected.id) : false}
        onDismiss={() => setSelected(null)}
      />
    </View>
  )
}

function StatCard({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <DndCard style={styles.statCard} padding={12}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </DndCard>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  hero: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    position: 'relative',
  },
  heroGlow: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  charName: {
    fontFamily: Typography.fontDisplay,
    fontSize: 26,
    marginTop: Spacing.md,
    letterSpacing: 1,
  },
  charClass: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 13,
    marginTop: 2,
    marginBottom: Spacing.md,
  },
  rankBadge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  rankText: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 11,
    letterSpacing: 1.5,
  },

  xpBlock: { marginVertical: Spacing.md },
  xpStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  xpStat: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: 11,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 0,
  },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statValue: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 22,
    letterSpacing: 1,
  },
  statLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 2,
    textAlign: 'center',
  },

  nextWrap: { marginBottom: Spacing.lg },

  achHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  achTitle: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 13,
    letterSpacing: 2.5,
  },
  achCount: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 11,
    letterSpacing: 1.5,
  },

  loreCard: {
    marginTop: Spacing.lg,
  },
  loreLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 3,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  loreText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.text,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'left',
  },
})
