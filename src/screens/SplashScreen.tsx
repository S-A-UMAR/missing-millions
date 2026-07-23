import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, Animated } from 'react-native';
import Svg, { Circle, Rect, Line } from 'react-native-svg';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

export const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const textAnim = useRef(new Animated.Value(0)).current;
  const { appTheme, isDark } = useAppTheme();
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          tension: 40,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(textAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-advance after 3 seconds
    const timer = setTimeout(() => {
      onFinish();
    }, 2800);

    return () => clearTimeout(timer);
  }, [scaleAnim, fadeAnim, textAnim, onFinish]);

  return (
    <ScreenWrapper role="LOBBY" style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Svg height="160" width="160" viewBox="0 0 100 100">
          {/* Main vault body */}
          <Rect x="8" y="8" width="84" height="84" rx="20" fill="#a5b4fc" stroke="#6366f1" strokeWidth="5.5" />
          {/* Outer highlight reflection bevel */}
          <Rect x="13" y="13" width="74" height="74" rx="15" fill="#312e81" />
          {/* Center combination wheel */}
          <Circle cx="50" cy="50" r="22" fill="#ffd700" stroke="#f59e0b" strokeWidth="4.5" />
          <Circle cx="50" cy="50" r="7" fill="#ffffff" />
          {/* Dial handle notches */}
          <Line x1="50" y1="32" x2="50" y2="38" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <Line x1="50" y1="62" x2="50" y2="68" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="50" x2="38" y2="50" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <Line x1="62" y1="50" x2="68" y2="50" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      </Animated.View>

      <Animated.View style={[styles.textContainer, { opacity: textAnim }]}>
        <Text style={styles.appName}>THE MISSING</Text>
        <Text style={styles.appNameHighlight}>MILLIONS</Text>
        <Text style={styles.tagline}>CLASSIFIED PARTY CASE FILE</Text>
      </Animated.View>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    logoContainer: {
      marginBottom: theme.spacing.xl,
    },
    textContainer: {
      alignItems: 'center',
    },
    appName: {
      fontSize: 28,
      fontWeight: '900',
      letterSpacing: 6,
      color: isDark ? '#cbd5e1' : '#475569',
    },
    appNameHighlight: {
      fontSize: 36,
      fontWeight: '900',
      letterSpacing: 4,
      color: roleColors.primary,
      marginTop: -2,
    },
    tagline: {
      fontSize: 10,
      fontWeight: '900',
      color: theme.colors.textMuted,
      letterSpacing: 3,
      marginTop: theme.spacing.md,
    },
  });
};
