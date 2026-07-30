import React, { useRef, useEffect } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { Clue } from '../types/game.types';

interface AnimatedClueCardProps {
  clue: Clue;
  isRevealing?: boolean;
  index?: number;
  onAnimationComplete?: () => void;
}

export const AnimatedClueCard: React.FC<AnimatedClueCardProps> = ({
  clue,
  isRevealing = true,
  index = 0,
  onAnimationComplete,
}) => {
  const { appTheme } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const slideAnim = useRef(new Animated.Value(100)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const typewriterAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isRevealing) {
      const delay = index * 200; // Stagger reveals
      const textLength = clue.text.length;

      setTimeout(() => {
        // Slide in from bottom + fade
        Animated.parallel([
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]).start();

        // Typewriter effect for text
        setTimeout(() => {
          Animated.timing(typewriterAnim, {
            toValue: textLength,
            duration: textLength * 25,
            useNativeDriver: false,
          }).start(() => {
            onAnimationComplete?.();
          });
        }, 100);
      }, delay);
    }
  }, [isRevealing, index, clue.text.length, slideAnim, opacityAnim, typewriterAnim, onAnimationComplete]);

  const displayedText = typewriterAnim.interpolate({
    inputRange: [0, clue.text.length],
    outputRange: ['', clue.text],
    extrapolate: 'clamp',
  });

  const clueTypeEmoji = {
    FOOTPRINT: '👣',
    WITNESS_STATEMENT: '💬',
    CCTV_FOOTAGE: '📹',
    MISSING_KEY: '🔑',
    SUSPICIOUS_BEHAVIOR: '🚨',
    TIMELINE_EVENT: '⏰',
    GENERAL: '📋',
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: opacityAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: roleColors.surface,
            borderColor: roleColors.primary,
          },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.typeEmoji}>
            {clueTypeEmoji[clue.type as keyof typeof clueTypeEmoji] || '📋'}
          </Text>
          <Text
            style={[
              styles.clueType,
              { color: roleColors.primary },
            ]}
          >
            {clue.type.replace(/_/g, ' ')}
          </Text>
          {!clue.isGenuine && (
            <Text style={styles.warningBadge}>DISPUTED</Text>
          )}
        </View>

        {/* Typewritten Text */}
        <Animated.Text
          style={[
            styles.clueText,
            { color: roleColors.text },
          ]}
        >
          {displayedText}
        </Animated.Text>

        {/* Order indicator */}
        <Text
          style={[
            styles.orderIndicator,
            { color: roleColors.textMuted },
          ]}
        >
          Clue #{clue.orderInStory}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  typeEmoji: {
    fontSize: 20,
  },
  clueType: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
    flex: 1,
  },
  warningBadge: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
    color: '#ef4444',
  },
  clueText: {
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 22,
    minHeight: 30,
    marginBottom: 12,
  },
  orderIndicator: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'right',
  },
});
