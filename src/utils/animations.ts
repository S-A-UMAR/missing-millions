import { Animated, Easing } from 'react-native';

/**
 * Animation Presets for consistent, high-quality transitions
 */

export const AnimationPresets = {
  /**
   * Quick pop-in effect (entrance)
   */
  popIn: (value: Animated.Value) => {
    return Animated.sequence([
      Animated.timing(value, {
        toValue: 1,
        duration: 300,
        easing: Easing.elastic(1),
        useNativeDriver: true,
      }),
    ]);
  },

  /**
   * Fade in smooth (250ms)
   */
  fadeIn: (value: Animated.Value) => {
    return Animated.timing(value, {
      toValue: 1,
      duration: 250,
      easing: Easing.ease,
      useNativeDriver: true,
    });
  },

  /**
   * Fade out smooth (200ms)
   */
  fadeOut: (value: Animated.Value) => {
    return Animated.timing(value, {
      toValue: 0,
      duration: 200,
      easing: Easing.ease,
      useNativeDriver: true,
    });
  },

  /**
   * Slide in from bottom (dramatic reveal)
   */
  slideUp: (value: Animated.Value) => {
    return Animated.timing(value, {
      toValue: 0,
      duration: 400,
      easing: Easing.bezier(0.34, 1.56, 0.64, 1),
      useNativeDriver: true,
    });
  },

  /**
   * Scale + fade (emphasis entrance)
   */
  scaleIn: (value: Animated.Value) => {
    return Animated.parallel([
      Animated.timing(value, {
        toValue: 1,
        duration: 350,
        easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        useNativeDriver: true,
      }),
    ]);
  },

  /**
   * Pulse effect (attention grabber)
   */
  pulse: (value: Animated.Value) => {
    return Animated.sequence([
      Animated.timing(value, {
        toValue: 1.1,
        duration: 200,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: 1,
        duration: 200,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]);
  },

  /**
   * Shake effect (error/alert)
   */
  shake: (value: Animated.ValueXY) => {
    return Animated.sequence([
      Animated.timing(value.x, {
        toValue: -8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(value.x, {
        toValue: 8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(value.x, {
        toValue: -8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(value.x, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]);
  },

  /**
   * Flip X (reveal card effect) — 180° rotation
   */
  flipX: (value: Animated.Value) => {
    return Animated.timing(value, {
      toValue: 180,
      duration: 600,
      easing: Easing.ease,
      useNativeDriver: true,
    });
  },

  /**
   * Typewriter effect (text reveal) — length-based duration
   */
  typewriter: (value: Animated.Value, textLength: number) => {
    const baseMs = Math.min(textLength * 30, 2000); // Faster than real typing, max 2s
    return Animated.timing(value, {
      toValue: 1,
      duration: baseMs,
      easing: Easing.linear,
      useNativeDriver: false,
    });
  },

  /**
   * Jiggle (playful emphasis)
   */
  jiggle: (value: Animated.Value) => {
    return Animated.sequence(
      Array(4)
        .fill(0)
        .map(() => [
          Animated.timing(value, {
            toValue: -2,
            duration: 60,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 2,
            duration: 60,
            useNativeDriver: true,
          }),
        ])
        .flat()
    );
  },
};

/**
 * Timing presets (reusable)
 */
export const AnimationTiming = {
  immediate: 0,
  fast: 150,
  normal: 250,
  slow: 400,
  verySlow: 600,
};

/**
 * Easing curve presets
 */
export const EasingCurves = {
  ease: Easing.ease,
  easeIn: Easing.in(Easing.ease),
  easeOut: Easing.out(Easing.ease),
  easeInOut: Easing.inOut(Easing.ease),
  bouncy: Easing.elastic(1.2),
  snappy: Easing.bezier(0.34, 1.56, 0.64, 1),
};
