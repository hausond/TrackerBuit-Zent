import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Animated } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CharacterData } from '../data/characters'
import { useProgressContext } from '../context/ProgressContext'
import { QuestCard } from '../components/QuestCard'
import { OrnamentDivider } from '../components/OrnamentDivider'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { useFocusSlideUp } from '../theme/animations'

interface Props {
  character: CharacterData
}

export function QuestsScreen({ character }: Props) {
  const [tab, setTab] = useState<'active' | 'done'>('active')
  const { weeklyQuestState, weekQuests } = useProgressContext()

  const active = weekQuests.filter((q) => {
    const s = weeklyQuestState?.quests.find((sq) => sq.questId === q.id)
    return !s?.completed
  })
  const done = weekQuests.filter((q) => {
    const s = weeklyQuestState?.quests.find((sq) => sq.questId === q.id)
    return s?.completed
  })
  const display = tab === 'active' ? active : done
  const focusAnim = useFocusSlideUp()

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
       <Animated.View style={[{ flex: 1 }, focusAnim.style]}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>СВИТОК ГИЛЬДИИ</Text>
          <Text style={styles.title}>Недельные квесты</Text>
          <Text style={styles.subtitle}>Обновляются каждый понедельник</Text>
          <OrnamentDivider compact accentColor={character.accentColor} />
        </View>

        <View style={styles.tabs}>
          {(['active', 'done'] as const).map((t) => {
            const isActive = tab === t
            return (
              <TouchableOpacity
                key={t}
                style={[
                  styles.tab,
                  {
                    backgroundColor: isActive ? character.accentColor + '24' : 'transparent',
                    borderColor: isActive ? character.accentColor : Colors.bronze + '50',
                  },
                ]}
                onPress={() => setTab(t)}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: isActive ? character.accentColor : Colors.textMuted },
                  ]}
                >
                  {t === 'active' ? `АКТИВНЫЕ · ${active.length}` : `ВЫПОЛНЕНО · ${done.length}`}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {display.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>{tab === 'active' ? '⚜' : '📋'}</Text>
              <Text style={styles.emptyText}>
                {tab === 'active' ? 'Все квесты выполнены!' : 'Пока ничего не выполнено'}
              </Text>
            </View>
          ) : (
            display.map((quest) => {
              const state = weeklyQuestState?.quests.find((s) => s.questId === quest.id)
              return (
                <QuestCard
                  key={quest.id}
                  quest={quest}
                  progress={state?.progress ?? 0}
                  target={state?.target ?? 1}
                  completed={state?.completed ?? false}
                />
              )
            })
          )}
        </ScrollView>
       </Animated.View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    alignItems: 'center',
  },
  eyebrow: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 26,
    letterSpacing: 1,
    marginTop: 4,
  },
  subtitle: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  tabText: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  scroll: { paddingHorizontal: Spacing.lg, paddingBottom: 100 },
  empty: { paddingTop: Spacing.xxl, alignItems: 'center' },
  emptyEmoji: { fontSize: 40, marginBottom: Spacing.md, color: Colors.gold },
  emptyText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 14,
  },
})
