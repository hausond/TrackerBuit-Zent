import React, { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Exercise } from '../data/byut-program'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'
import { RunicCheckbox } from './RunicCheckbox'

interface Props {
  exercise: Exercise
  completed: boolean
  onComplete: () => void
  accentColor: string
}

export function WorkoutExercise({ exercise, completed, onComplete, accentColor }: Props) {
  const [expanded, setExpanded] = useState(false)

  return (
    <View style={[styles.container, completed && styles.completedContainer]}>
      <View style={styles.row}>
        <RunicCheckbox checked={completed} onPress={onComplete} accentColor={accentColor} size={28} />
        <TouchableOpacity style={styles.textBlock} onPress={() => setExpanded(!expanded)} activeOpacity={0.7}>
          <Text style={[styles.name, completed && styles.completedName]}>{exercise.name}</Text>
          <Text style={styles.sets}>
            {exercise.sets} подх. × {exercise.reps ?? exercise.duration}
            {'  '}
            <Text style={styles.rest}>отдых: {exercise.rest}</Text>
          </Text>
        </TouchableOpacity>
        <Text style={styles.xpHint}>+15 XP</Text>
      </View>
      {expanded && (
        <View style={styles.description}>
          <Text style={styles.descText}>{exercise.description}</Text>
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
    opacity: 0.75,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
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
  descText: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    lineHeight: 18,
  },
})
