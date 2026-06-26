import React, { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Exercise } from '../data/byut-program'
import { formatExerciseVolume } from '../data/program-utils'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { RunicCheckbox } from './RunicCheckbox'

interface Props {
  exercise: Exercise
  completed: boolean
  onComplete: () => void
  accentColor: string
  restBetweenSets?: string
}

function getExerciseGlyph(name: string) {
  const normalized = name.toLowerCase()

  if (normalized.includes('планка')) return '🛡️'
  if (normalized.includes('бег') || normalized.includes('ходьба') || normalized.includes('прыж')) return '🏃'
  if (normalized.includes('присед')) return '🦵'
  if (normalized.includes('отжим')) return '💪'
  if (normalized.includes('скручив') || normalized.includes('пресс') || normalized.includes('велосипед')) return '🔥'
  if (normalized.includes('растяж')) return '🧘'
  return '⚔️'
}

export function WorkoutExercise({ exercise, completed, onComplete, accentColor, restBetweenSets }: Props) {
  const [expanded, setExpanded] = useState(false)
  const volumeLabel = formatExerciseVolume(exercise)
  const restLabel = exercise.rest ?? restBetweenSets
  const techniqueText = exercise.technique ?? exercise.description ?? 'Двигайся плавно и держи контроль в каждом повторении.'
  const alternativeText = exercise.alternativeIfHard ?? exercise.alternativeIfPain
  const alternativeLabel = exercise.alternativeIfHard ? 'Если сложно' : 'Если есть боль'

  return (
    <View style={[styles.container, completed && styles.completedContainer]}>
      <View style={styles.row}>
        <RunicCheckbox checked={completed} onPress={onComplete} accentColor={accentColor} size={28} />
        <Text style={styles.icon}>{getExerciseGlyph(exercise.name)}</Text>

        <TouchableOpacity style={styles.textBlock} onPress={() => setExpanded(!expanded)} activeOpacity={0.7}>
          <Text style={[styles.name, completed && styles.completedName]}>{exercise.name}</Text>
          <Text style={styles.sets}>
            {volumeLabel}
            {restLabel ? (
              <>
                {'  '}
                <Text style={styles.rest}>отдых: {restLabel}</Text>
              </>
            ) : null}
          </Text>
        </TouchableOpacity>

        <Text style={styles.xpHint}>+15 XP</Text>
      </View>

      {expanded && (
        <View style={styles.description}>
          <Text style={styles.descLabel}>Техника</Text>
          <Text style={styles.descText}>{techniqueText}</Text>

          {exercise.kneeSafe ? <Text style={styles.safeHint}>Щадящее движение для коленей</Text> : null}

          {alternativeText ? (
            <>
              <Text style={styles.altLabel}>{alternativeLabel}</Text>
              <Text style={styles.altText}>{alternativeText}</Text>
            </>
          ) : null}

          {exercise.progressionNote ? (
            <>
              <Text style={styles.altLabel}>Как прогрессировать</Text>
              <Text style={styles.altText}>{exercise.progressionNote}</Text>
            </>
          ) : null}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  completedContainer: {
    borderColor: Colors.successDim,
    opacity: 0.8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 22,
    marginLeft: Spacing.sm,
  },
  textBlock: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  name: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.text,
    fontSize: Typography.sizeBody,
  },
  completedName: {
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  sets: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    marginTop: 2,
  },
  rest: {
    color: Colors.textDim,
  },
  xpHint: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.xpColor,
    fontSize: Typography.sizeTiny,
    marginLeft: Spacing.sm,
  },
  description: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderBronze,
  },
  descLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  descText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    lineHeight: 18,
  },
  safeHint: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.success,
    fontSize: Typography.sizeTiny,
    marginTop: Spacing.sm,
  },
  altLabel: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: Typography.sizeTiny,
    letterSpacing: 1.2,
    marginTop: Spacing.sm,
    marginBottom: 2,
  },
  altText: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    lineHeight: 18,
  },
})
