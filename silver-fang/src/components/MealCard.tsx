import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Meal } from '../data/byut-nutrition'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { DndCard } from './DndCard'
import { RunicCheckbox } from './RunicCheckbox'

interface Props {
  meal: Meal
  checked: boolean
  onToggle: () => void
  accentColor: string
}

export function MealCard({ meal, checked, onToggle, accentColor }: Props) {
  const totalNutrition = meal.nutrition

  return (
    <DndCard style={[styles.card, checked && { borderColor: Colors.success }]}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Text style={[styles.dndName, { color: accentColor }]}>{meal.dndName}</Text>
          <Text style={styles.realName}>({meal.realName})</Text>
        </View>
        <RunicCheckbox checked={checked} onPress={onToggle} accentColor={Colors.success} />
      </View>

      <View style={styles.divider} />

      <View style={styles.ingredients}>
        {meal.ingredients.map((ing, i) => (
          <View key={i} style={styles.ingredientRow}>
            <Text style={styles.ingredientDot}>·</Text>
            <Text style={styles.ingredientName}>{ing.item}</Text>
            <Text style={styles.ingredientAmount}>{ing.amount}</Text>
          </View>
        ))}
      </View>

      <View style={styles.nutritionRow}>
        <NutBadge label="ккал" value={totalNutrition.calories} color={Colors.gold} />
        <NutBadge label="Б" value={totalNutrition.protein} color={Colors.accentZentLight} />
        <NutBadge label="Ж" value={totalNutrition.fat} color={Colors.streakColor} />
        <NutBadge label="У" value={totalNutrition.carbs} color={Colors.success} />
      </View>
    </DndCard>
  )
}

function NutBadge({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={styles.nutBadge}>
      <Text style={[styles.nutValue, { color }]}>{value}</Text>
      <Text style={styles.nutLabel}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  titleBlock: {
    flex: 1,
    marginRight: Spacing.md,
  },
  dndName: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: Typography.sizeSubtitle,
    marginBottom: 2,
  },
  realName: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderBronze,
    opacity: 0.4,
    marginBottom: Spacing.sm,
  },
  ingredients: {
    marginBottom: Spacing.md,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  ingredientDot: {
    color: Colors.borderBronze,
    marginRight: 6,
    fontSize: 16,
  },
  ingredientName: {
    fontFamily: Typography.fontBody,
    color: Colors.text,
    fontSize: Typography.sizeSmall,
    flex: 1,
  },
  ingredientAmount: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
  },
  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: Colors.borderBronze,
    paddingTop: Spacing.sm,
    opacity: 0.85,
  },
  nutBadge: {
    alignItems: 'center',
  },
  nutValue: {
    fontFamily: Typography.fontBodyBold,
    fontSize: Typography.sizeBody,
  },
  nutLabel: {
    fontFamily: Typography.fontBody,
    color: Colors.textDim,
    fontSize: Typography.sizeTiny,
  },
})
