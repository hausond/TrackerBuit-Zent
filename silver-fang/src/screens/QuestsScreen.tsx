import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CharacterData } from '../data/characters'
import { Quest } from '../data/weekly-quests'
import { useProgressContext } from '../context/ProgressContext'
import { QuestCard } from '../components/QuestCard'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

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

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Недельные квесты</Text>
          <Text style={styles.subtitle}>Обновляются каждый понедельник</Text>
        </View>

        <View style={styles.tabs}>
          {(['active', 'done'] as const).map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.tabActive]}
              onPress={() => setTab(t)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                {t === 'active' ? `Активные (${active.length})` : `Выполненные (${done.length})`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {display.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>{tab === 'active' ? '🎉' : '📋'}</Text>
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
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  header: { padding: Spacing.lg, paddingBottom: 0 },
  title: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: Typography.sizeDisplay,
  },
  subtitle: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    marginTop: 4,
    marginBottom: Spacing.lg,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 6,
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  tabActive: { backgroundColor: Colors.borderBronze },
  tabText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
  },
  tabTextActive: { color: Colors.text },
  scroll: { paddingHorizontal: Spacing.lg, paddingBottom: 100 },
  empty: { paddingTop: Spacing.xxl, alignItems: 'center' },
  emptyEmoji: { fontSize: 40, marginBottom: Spacing.md },
  emptyText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeBody,
  },
})
