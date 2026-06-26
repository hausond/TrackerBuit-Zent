import { useCallback, useEffect, useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'

export function useFadeIn(duration = 200, delay = 0) {
  const opacity = useRef(new Animated.Value(0)).current
  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration,
      delay,
      useNativeDriver: true,
    }).start()
  }, [opacity, duration, delay])
  return { opacity, style: { opacity } }
}

export function useSlideUp(offset = 24, duration = 300, delay = 0) {
  const opacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(offset)).current
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [opacity, translateY, duration, delay])
  return {
    opacity,
    translateY,
    style: { opacity, transform: [{ translateY }] },
  }
}

export function usePulse(min = 0.4, max = 1, duration = 2000) {
  const value = useRef(new Animated.Value(min)).current
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(value, {
          toValue: max,
          duration: duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: min,
          duration: duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    )
    loop.start()
    return () => loop.stop()
  }, [value, min, max, duration])
  return value
}

export function useXpFloat(duration = 1200, onDone?: () => void) {
  const opacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(0)).current
  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -20,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: duration - 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -56,
          duration: duration - 200,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      if (onDone) onDone()
    })
  }, [opacity, translateY, duration, onDone])
  return {
    opacity,
    translateY,
    style: { opacity, transform: [{ translateY }] },
  }
}

export function useFocusSlideUp(offset = 18, duration = 280) {
  const opacity = useRef(new Animated.Value(0)).current
  const translateY = useRef(new Animated.Value(offset)).current

  useFocusEffect(
    useCallback(() => {
      opacity.setValue(0)
      translateY.setValue(offset)
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start()
    }, [opacity, translateY, offset, duration])
  )

  return {
    opacity,
    translateY,
    style: { opacity, transform: [{ translateY }] },
  }
}

export function useBounce(duration = 600) {
  const scale = useRef(new Animated.Value(0.5)).current
  useEffect(() => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.15,
        duration: duration * 0.55,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start()
  }, [scale, duration])
  return { scale, style: { transform: [{ scale }] } }
}
