import React from 'react'
import { View, Text, StyleSheet, ScrollView, StatusBar, Animated } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Meal } from '../data/byut-nutrition'
import { CharacterData } from '../data/characters'
import { useProgressContext } from '../context/ProgressContext'
import { MealCard } from '../components/MealCard'
import { AchievementModal } from '../components/AchievementModal'
import { OrnamentDivider } from '../components/OrnamentDivider'
import { DndCard } from '../components/DndCard'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { XP_ALL_MEALS_BONUS } from '../data/xp'
import { useFocusSlideUp } from '../theme/animations'

interface Props {
  character: CharacterData
  meals: Meal[]
}

export function NutritionScreen({ character, meals }: Props) {
  const {
    todayProgress,
    markMeal,
    newAchievement,
    newAchievementDate,
    dismissAchievement,
  } = useProgressContext()

  const mealsCompleted = todayProgress?.mealsCompleted ?? []
  const eatenMeals = meals.filter((meal) => mealsCompleted.includes(meal.id))
  const totalEaten = eatenMeals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.nutrition.calories,
      protein: acc.protein + meal.nutrition.protein,
      fat: acc.fat + meal.nutrition.fat,
      carbs: acc.carbs + meal.nutrition.carbs,
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  )
  const totalPlan = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.nutrition.calories,
      protein: acc.protein + meal.nutrition.protein,
      fat: acc.fat + meal.nutrition.fat,
      carbs: acc.carbs + meal.nutrition.carbs,
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  )

  const allDone = mealsCompleted.length === 4
  const focusAnim = useFocusSlideUp()

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
         <Animated.View style={focusAnim.style}>
          <Text style={styles.eyebrow}>СВИТОК ТРАПЕЗ</Text>
          <Text style={[styles.title, { color: character.accentColor }]}>Рацион дня</Text>
          <Text style={styles.subtitle}>
            План: {totalPlan.calories} ккал · {totalPlan.protein}Б / {totalPlan.fat}Ж / {totalPlan.carbs}У
          </Text>
          <OrnamentDivider accentColor={character.accentColor} />

          <DndCard accent={character.accentColor} style={styles.summaryCard}>
            <Text style={styles.summaryHeader}>ИТОГО ЗА ДЕНЬ</Text>
            <Text style={styles.summarySub}>Отмеченное против плана</Text>

            <View style={styles.macroRow}>
              <MacroTile
                label="Б"
                fullName="Белки"
                value={totalEaten.protein}
                max={totalPlan.protein}
                color={Colors.proteinRed}
              />
              <MacroTile
                label="Ж"
                fullName="Жиры"
                value={totalEaten.fat}
                max={totalPlan.fat}
                color={Colors.fatOrange}
              />
              <MacroTile
                label="У"
                fullName="Углев"
                value={totalEaten.carbs}
                max={totalPlan.carbs}
                color={Colors.carbGreen}
              />
            </View>

            <View style={styles.calRow}>
              <Text style={styles.calLabel}>КАЛОРИИ</Text>
              <Text style={[styles.calValue, { color: Colors.gold }]}>
                {totalEaten.calories} <Text style={styles.calMax}>/ {totalPlan.calories}</Text>
              </Text>
            </View>

            {allDone && (
              <View style={styles.bonusBanner}>
                <Text style={styles.bonusText}>✓ Весь рацион выполнен · +{XP_ALL_MEALS_BONUS} XP</Text>
              </View>
            )}
          </DndCard>

          {meals.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              checked={mealsCompleted.includes(meal.id)}
              onToggle={() => markMeal(meal.id)}
              accentColor={character.accentColor}
            />
          ))}
         </Animated.View>
        </ScrollView>
      </SafeAreaView>
      <AchievementModal
        achievement={newAchievement}
        unlockedDate={newAchievementDate}
        onDismiss={dismissAchievement}
      />
    </View>
  )
}

function MacroTile({
  label,
  fullName,
  value,
  max,
  color,
}: {
  label: string
  fullName: string
  value: number
  max: number
  color: string
}) {
  const ratio = max > 0 ? Math.min(value / max, 1) : 0
  return (
    <View style={[styles.macroTile, { borderColor: color + '60', backgroundColor: color + '12' }]}>
      <View style={styles.macroHeader}>
        <Text style={[styles.macroLabel, { color }]}>{label}</Text>
        <Text style={styles.macroFull}>{fullName}</Text>
      </View>
      <Text style={[styles.macroValue, { color }]}>
        {value}
        <Text style={styles.macroMax}> / {max}г</Text>
      </Text>
      <View style={styles.macroTrack}>
        <View style={[styles.macroFill, { width: `${ratio * 100}%` as const, backgroundColor: color }]} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  eyebrow: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 3,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: Typography.fontDisplay,
    fontSize: 26,
    textAlign: 'center',
    letterSpacing: 1,
    marginTop: 4,
  },
  subtitle: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },

  summaryCard: {
    marginBottom: Spacing.lg,
  },
  summaryHeader: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 3,
    textAlign: 'center',
  },
  summarySub: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
    marginBottom: Spacing.md,
  },

  macroRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  macroTile: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: Spacing.sm,
  },
  macroHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  macroLabel: {
    fontFamily: Typography.fontDisplay,
    fontSize: 18,
  },
  macroFull: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 9,
    color: Colors.textMuted,
    letterSpacing: 1.5,
  },
  macroValue: {
    fontFamily: Typography.fontDisplay,
    fontSize: 16,
    marginTop: 4,
  },
  macroMax: {
    fontFamily: Typography.fontBody,
    fontSize: 10,
    color: Colors.textDim,
  },
  macroTrack: {
    height: 4,
    backgroundColor: Colors.background,
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 6,
    borderWidth: 1,
    borderColor: Colors.bronze + '40',
  },
  macroFill: {
    height: '100%',
  },

  calRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.bronze + '50',
  },
  calLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 10,
    letterSpacing: 2,
  },
  calValue: {
    fontFamily: Typography.fontDisplay,
    fontSize: 18,
  },
  calMax: {
    fontFamily: Typography.fontBody,
    color: Colors.textDim,
    fontSize: 12,
  },

  bonusBanner: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.success + '20',
    borderWidth: 1,
    borderColor: Colors.success + '70',
    borderRadius: 6,
    alignItems: 'center',
  },
  bonusText: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.success,
    fontSize: 11,
    letterSpacing: 1.5,
  },
})
