import React, { useRef, useEffect } from 'react';
import { Animated, Pressable, ViewStyle, TextStyle, StyleProp, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { AnimationPresets } from '../utils/animations';

interface AnimatedButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  animateEntrance?: boolean; // Fade in on mount
  withPulse?: boolean; // Pulse once on mount
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  style,
  textStyle,
  disabled = false,
  animateEntrance = false,
  withPulse = false,
}) => {
  const { appTheme, isDark } = useAppTheme();
  const scaleAnim = useRef(new Animated.Value(animateEntrance ? 0.8 : 1)).current;
  const opacityAnim = useRef(new Animated.Value(animateEntrance ? 0 : 1)).current;

  useEffect(() => {
    if (animateEntrance) {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }

    if (withPulse && !animateEntrance) {
      setTimeout(() => {
        AnimationPresets.pulse(scaleAnim).start();
      }, 100);
    }
  }, [scaleAnim, opacityAnim, animateEntrance, withPulse]);

  const colorMap = isDark
    ? {
        primary: {
          bg: appTheme.colors.roles.LOBBY.surface,
          primary: appTheme.colors.roles.LOBBY.primary,
          highlight: appTheme.colors.roles.LOBBY.highlight,
          bevel: appTheme.colors.roles.LOBBY.bevel,
          text: appTheme.colors.roles.LOBBY.text,
        },
        secondary: {
          bg: '#1e293b',
          primary: '#64748b',
          highlight: '#94a3b8',
          bevel: '#0f172a',
          text: '#cbd5e1',
        },
        accent: {
          bg: appTheme.colors.roles.DETECTIVE.surface,
          primary: appTheme.colors.roles.DETECTIVE.primary,
          highlight: appTheme.colors.roles.DETECTIVE.highlight,
          bevel: appTheme.colors.roles.DETECTIVE.bevel,
          text: appTheme.colors.roles.DETECTIVE.text,
        },
        danger: {
          bg: appTheme.colors.roles.THIEF.surface,
          primary: appTheme.colors.roles.THIEF.primary,
          highlight: appTheme.colors.roles.THIEF.highlight,
          bevel: appTheme.colors.roles.THIEF.bevel,
          text: appTheme.colors.roles.THIEF.text,
        },
      }
    : {
        primary: {
          bg: '#eef2ff',
          primary: '#6366f1',
          highlight: '#c7d2fe',
          bevel: '#4338ca',
          text: '#1e1b4b',
        },
        secondary: {
          bg: '#f8fafc',
          primary: '#94a3b8',
          highlight: '#cbd5e1',
          bevel: '#475569',
          text: '#334155',
        },
        accent: {
          bg: '#f0fdfa',
          primary: '#0ea5e9',
          highlight: '#7dd3fc',
          bevel: '#0369a1',
          text: '#0c4a6e',
        },
        danger: {
          bg: '#fef2f2',
          primary: '#ef4444',
          highlight: '#fca5a5',
          bevel: '#b91c1c',
          text: '#7f1d1d',
        },
      };

  const currentColors = colorMap[variant];

  return (
    <Animated.View
      style={[
        {
          opacity: opacityAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => {
          const baseStyle: ViewStyle = {
            backgroundColor: currentColors.bg,
            borderRadius: appTheme.borderRadius.md,
            paddingVertical: appTheme.spacing.md,
            paddingHorizontal: appTheme.spacing.xl,
            alignItems: 'center',
            justifyContent: 'center',
            marginVertical: appTheme.spacing.sm,
            borderStyle: 'solid',
            borderColor: currentColors.primary,
            borderTopColor: currentColors.highlight,
            borderLeftColor: currentColors.highlight,
            borderBottomColor: currentColors.bevel,
            borderRightColor: currentColors.bevel,
            ...appTheme.clay.outerShadow,
          };

          if (disabled) {
            return [
              baseStyle,
              {
                opacity: 0.5,
                backgroundColor: isDark ? '#1e293b' : '#e2e8f0',
                borderColor: isDark ? '#334155' : '#cbd5e1',
                borderTopColor: isDark ? '#334155' : '#cbd5e1',
                borderLeftColor: isDark ? '#334155' : '#cbd5e1',
                borderBottomColor: isDark ? '#0f172a' : '#94a3b8',
                borderRightColor: isDark ? '#0f172a' : '#94a3b8',
              },
              style,
            ];
          }

          if (pressed) {
            return [
              baseStyle,
              {
                borderTopWidth: 4,
                borderLeftWidth: 4,
                borderBottomWidth: 1,
                borderRightWidth: 1,
                transform: [{ translateY: 3 }],
                shadowOpacity: 0.02,
              },
              style,
            ];
          }

          return [
            baseStyle,
            {
              borderTopWidth: 1,
              borderLeftWidth: 1,
              borderBottomWidth: 4,
              borderRightWidth: 4,
            },
            style,
          ];
        }}
      >
        {({ pressed }) => (
          <Text
            style={[
              styles.text,
              { color: currentColors.text },
              pressed && { transform: [{ scale: 0.98 }] },
              textStyle,
              disabled && { color: isDark ? '#64748b' : '#94a3b8' },
            ]}
          >
            {title}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});
