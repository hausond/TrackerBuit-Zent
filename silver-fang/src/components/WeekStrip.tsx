import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'

export type DayState = 'done' | 'missed' | 'rest' | 'today' | 'empty' | 'future'

export interface WeekDay {
  label: string
  state: DayState
}

interface Props {
  days: WeekDay[]
  activeIndex: number
  onSelect: (index: number) => void
  characterColor?: string
}

export function WeekStrip({ days, activeIndex, onSelect, characterColor = Colors.gold }: Props) {
  return (
    <View style={styles.row}>
      {days.map((day, index) => {
        const isActive = index === activeIndex
        const isToday = day.state === 'today'
        const borderColor = isActive
          ? characterColor
          : isToday
          ? Colors.gold
          : Colors.bronze + '40'
        const bgColor = isActive ? characterColor + '22' : Colors.surface
        const marker = getMarker(day.state)
        const markerColor = getMarkerColor(day.state)

        return (
          <TouchableOpacity
            key={index}
            onPress={() => onSelect(index)}
            activeOpacity={0.75}
            style={[
              styles.cell,
              {
                borderColor,
                backgroundColor: bgColor,
                shadowColor: isActive ? characterColor : undefined,
                shadowOpacity: isActive ? 0.5 : 0,
                shadowRadius: isActive ? 8 : 0,
                shadowOffset: { width: 0, height: 0 },
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: isActive ? characterColor : Colors.textMuted },
              ]}
            >
              {day.label}
            </Text>
            <Text style={[styles.marker, { color: markerColor }]}>{marker}</Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

function getMarker(state: DayState) {
  switch (state) {
    case 'done':
      return '✓'
    case 'missed':
      return '✘'
    case 'rest':
      return '☀'
    case 'today':
      return '★'
    case 'future':
      return '•'
    default:
      return '·'
  }
}

function getMarkerColor(state: DayState) {
  switch (state) {
    case 'done':
      return Colors.success
    case 'missed':
      return Colors.accentByut
    case 'rest':
      return Colors.goldDim
    case 'today':
      return Colors.gold
    case 'future':
      return Colors.textDim
    default:
      return Colors.textDim
  }
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 6,
  },
  cell: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  label: {
    fontFamily: Typography.fontDisplayRegular,
    fontSize: 9,
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  marker: {
    fontSize: 14,
    fontFamily: Typography.fontDisplay,
  },
})
