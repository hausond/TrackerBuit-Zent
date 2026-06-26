import React from 'react'
import { View, StyleSheet } from 'react-native'
import Svg, { Polygon, Defs, LinearGradient, Stop, Rect } from 'react-native-svg'
import { Colors } from '../theme/colors'
import { Spacing } from '../theme/spacing'

interface Props {
  accentColor?: string
  compact?: boolean
}

export function OrnamentDivider({ accentColor = Colors.bronze, compact = false }: Props) {
  return (
    <View style={[styles.row, compact && styles.rowCompact]}>
      <View style={styles.lineWrap}>
        <Svg width="100%" height="1">
          <Defs>
            <LinearGradient id="leftLine" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={accentColor} stopOpacity="0" />
              <Stop offset="1" stopColor={accentColor} stopOpacity="0.5" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="1" fill="url(#leftLine)" />
        </Svg>
      </View>
      <Svg width={18} height={10} viewBox="0 0 18 10">
        <Polygon
          points="9,0 12,4.5 18,5 12,5.5 9,10 6,5.5 0,5 6,4.5"
          fill={Colors.goldDim}
          opacity={0.9}
        />
      </Svg>
      <View style={styles.lineWrap}>
        <Svg width="100%" height="1">
          <Defs>
            <LinearGradient id="rightLine" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={accentColor} stopOpacity="0.5" />
              <Stop offset="1" stopColor={accentColor} stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="1" fill="url(#rightLine)" />
        </Svg>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginVertical: Spacing.md,
  },
  rowCompact: {
    marginVertical: Spacing.sm,
  },
  lineWrap: {
    flex: 1,
    height: 1,
  },
})
