import React from 'react'
import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Meal } from '../data/byut-nutrition'
import { CharacterData } from '../data/characters'
import { useProgressContext } from '../context/ProgressContext'
import { MealCard } from '../components/MealCard'
import { AchievementModal } from '../components/AchievementModal'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  character: CharacterData
  meals: Meal[]
}

export function NutritionScreen({ character, meals }: Props) {
  const { todayProgress, markMeal, newAchievement, dismissAchievement } = useProgressContext()

  const mealsCompleted = todayProgress?.mealsCompleted ?? []

  const eaten = meals.filter((m) => mealsCompleted.includes(m.id))
  const totalEaten = eaten.reduce(
    (acc, m) => ({
      calories: acc.calories + m.nutrition.calories,
      protein: acc.protein + m.nutrition.protein,
      fat: acc.fat + m.nutrition.fat,
      carbs: acc.carbs + m.nutrition.carbs,
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  )
  const totalPlan = meals.reduce((acc, m) => ({
    calories: acc.calories + m.nutrition.calories,
    protein: acc.protein + m.nutrition.protein,
    fat: acc.fat + m.nutrition.fat,
    carbs: acc.carbs + m.nutrition.carbs,
  }), { calories: 0, protein: 0, fat: 0, carbs: 0 })

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          <Text style={[styles.title, { color: character.accentColor }]}>Рацион дня</Text>
          <Text style={styles.subtitle}>
            ~{totalPlan.calories} ккал · план · отмечай по мере еды
          </Text>
          <View style={styles.divider} />

          {meals.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              checked={mealsCompleted.includes(meal.id)}
              onToggle={() => markMeal(meal.id)}
              accentColor={character.accentColor}
            />
          ))}

          {/* Итого за день */}
          <View style={styles.totalCard}>
            <Text style={styles.totalHeader}>Итого за день</Text>
            <View style={styles.totalRow}>
              <TotalCol
                label="Калории"
                value={`${totalEaten.calories}`}
                max={totalPlan.calories}
                color={Colors.gold}
              />
              <TotalCol label="Белки" value={`${totalEaten.protein} г`} color={Colors.accentZentLight} />
              <TotalCol label="Жиры"  value={`${totalEaten.fat} г`}     color={Colors.streakColor} />
              <TotalCol label="Углев" value={`${totalEaten.carbs} г`}   color={Colors.success} />
            </View>
            {mealsCompleted.length >= 4 && (
              <Text style={styles.allDoneText}>✓ Весь рацион выполнен! +30 XP бонус</Text>
            )}
          </View>

        </ScrollView>
      </SafeAreaView>
      <AchievementModal achievement={newAchievement} onDismiss={dismissAchievement} />
    </View>
  )
}

function TotalCol({ label, value, max, color }: { label: string; value: string; max?: number; color: string }) {
  return (
    <View style={styles.totalCol}>
      <Text style={[styles.totalValue, { color }]}>{value}</Text>
      {max !== undefined && (
        <Text style={styles.totalMax}>/ {max}</Text>
      )}
      <Text style={styles.totalLabel}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  scroll: { padding: Spacing.lg, paddingBottom: 100 },

  title: {
    fontFamily: Typography.fontDisplay,
    fontSize: Typography.sizeDisplay,
    marginTop: Spacing.md,
  },
  subtitle: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    marginTop: 4,
    marginBottom: Spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderBronze,
    opacity: 0.4,
    marginBottom: Spacing.lg,
  },

  totalCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    borderRadius: 8,
    padding: Spacing.lg,
    marginTop: Spacing.sm,
  },
  totalHeader: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-around' },
  totalCol: { alignItems: 'center' },
  totalValue: {
    fontFamily: Typography.fontBodyBold,
    fontSize: Typography.sizeBody,
  },
  totalMax: {
    fontFamily: Typography.fontBody,
    color: Colors.textDim,
    fontSize: Typography.sizeTiny,
  },
  totalLabel: {
    fontFamily: Typography.fontBody,
    color: Colors.textDim,
    fontSize: Typography.sizeTiny,
    marginTop: 2,
  },
  allDoneText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.success,
    fontSize: Typography.sizeSmall,
    textAlign: 'center',
    marginTop: Spacing.md,
  },
})
