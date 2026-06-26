import React, { useEffect, useRef } from 'react'
import { View, Text, StyleSheet, Animated } from 'react-native'
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

interface Props {
  current: number
  needed: number
  level?: number
  rankName?: string
  rankIcon?: string
  color?: string
  showLabel?: boolean
  height?: number
  compact?: boolean
}

export function XPBar({
  current,
  needed,
  level,
  rankName,
  rankIcon,
  color,
  showLabel = true,
  height = 12,
  compact = false,
}: Props) {
  const col = color ?? Colors.gold
  const ratio = needed > 0 ? Math.min(current / needed, 1) : 0
  const animWidth = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(animWidth, {
      toValue: ratio,
      duration: 800,
      useNativeDriver: false,
    }).start()
  }, [ratio, animWidth])

  const gradId = React.useMemo(() => `xpGrad_${Math.random().toString(36).slice(2, 8)}`, [])

  return (
    <View style={[styles.container, compact && { marginVertical: 0 }]}>
      {showLabel && (
        <View style={styles.header}>
          {rankName || rankIcon ? (
            <Text style={styles.rankText}>
              {rankIcon ? `${rankIcon} ` : ''}
              {rankName ? `${rankName} · ` : ''}
              {level ? `Ур. ${level}` : ''}
            </Text>
          ) : (
            <Text style={[styles.rankText, { color: col, letterSpacing: 1.5 }]}>ОПЫТ</Text>
          )}
          <Text style={styles.xpText}>
            {current} / {needed} XP
          </Text>
        </View>
      )}
      <View style={[styles.track, { height, borderColor: Colors.bronze + '66' }]}>
        <Animated.View
          style={[
            styles.fillWrap,
            {
              width: animWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
              shadowColor: col,
            },
          ]}
        >
          <Svg width="100%" height="100%">
            <Defs>
              <LinearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={col} stopOpacity="0.5" />
                <Stop offset="0.6" stopColor={col} stopOpacity="0.87" />
                <Stop offset="1" stopColor={col} stopOpacity="1" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${gradId})`} />
          </Svg>
        </Animated.View>
        {[0.25, 0.5, 0.75].map((tick) => (
          <View
            key={tick}
            style={[
              styles.tick,
              { left: `${tick * 100}%` as any, backgroundColor: Colors.bronze + '55' },
            ]}
          />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  rankText: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.gold,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  xpText: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.textMuted,
    fontSize: 10,
  },
  track: {
    backgroundColor: Colors.background,
    borderRadius: 2,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  fillWrap: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 4,
  },
  tick: {
    position: 'absolute',
    top: 0,
    width: 1,
    height: '100%',
  },
})
