import React, { useRef, useEffect, useState } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { Role } from '../types/game.types';

interface RoleRevealCardProps {
  role: Role;
  playerName: string;
  location?: string;
  isRevealed?: boolean;
  onRevealComplete?: () => void;
  delay?: number; // Stagger reveals
}

export const RoleRevealCard: React.FC<RoleRevealCardProps> = ({
  role,
  playerName,
  location,
  isRevealed = false,
  onRevealComplete,
  delay = 0,
}) => {
  const { appTheme } = useAppTheme();
  const flipAnim = useRef(new Animated.Value(0)).current;
  const [showFront, setShowFront] = useState(!isRevealed);
  const roleColors = appTheme.colors.roles[role as keyof typeof appTheme.colors.roles] || appTheme.colors.roles.INNOCENT;

  useEffect(() => {
    if (isRevealed) {
      setTimeout(() => {
        Animated.timing(flipAnim, {
          toValue: 180,
          duration: 800,
          useNativeDriver: true,
        }).start(() => {
          setShowFront(false);
          onRevealComplete?.();
        });
      }, delay);
    }
  }, [isRevealed, delay, flipAnim, onRevealComplete]);

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const { width } = Dimensions.get('window');
  const cardWidth = Math.min(width * 0.85, 320);
  const cardHeight = 200;

  return (
    <View style={[styles.container, { width: cardWidth, height: cardHeight }]}>
      {/* Front Side (Hidden initially) */}
      <Animated.View
        style={[
          styles.card,
          {
            width: cardWidth,
            height: cardHeight,
            transform: [{ rotateY: frontInterpolate }],
            backfaceVisibility: 'hidden',
            backgroundColor: roleColors.bg,
            borderColor: roleColors.primary,
          },
          showFront && styles.activeSide,
          !showFront && styles.hiddenSide,
        ]}
      >
        <View style={styles.frontContent}>
          <Text style={[styles.questionMark, { color: roleColors.highlight }]}>?</Text>
          <Text style={[styles.instruction, { color: roleColors.text }]}>HOLD HERE</Text>
          <Text style={[styles.instruction, { color: roleColors.text }]}>TO REVEAL</Text>
        </View>
      </Animated.View>

      {/* Back Side (Role Revealed) */}
      <Animated.View
        style={[
          styles.card,
          {
            width: cardWidth,
            height: cardHeight,
            position: 'absolute',
            transform: [{ rotateY: backInterpolate }],
            backfaceVisibility: 'hidden',
            backgroundColor: roleColors.surface,
            borderColor: roleColors.primary,
          },
          !showFront && styles.activeSide,
          showFront && styles.hiddenSide,
        ]}
      >
        <View style={styles.backContent}>
          <Text style={[styles.roleTitle, { color: roleColors.text }]}>
            {role}
          </Text>
          <View style={styles.divider} />
          <Text style={[styles.playerName, { color: roleColors.textSecondary }]}>
            {playerName}
          </Text>
          {location && (
            <>
              <Text style={[styles.locationLabel, { color: roleColors.textMuted }]}>
                ASSIGNED LOCATION
              </Text>
              <Text style={[styles.locationName, { color: roleColors.primary }]}>
                {location}
              </Text>
            </>
          )}
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    perspective: 1000,
    marginVertical: 16,
  },
  card: {
    borderRadius: 16,
    borderWidth: 3,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
  },
  activeSide: {
    backfaceVisibility: 'visible',
  },
  hiddenSide: {
    backfaceVisibility: 'hidden',
    pointerEvents: 'none',
  },
  frontContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionMark: {
    fontSize: 72,
    fontWeight: '900',
    marginBottom: 12,
  },
  instruction: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  backContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleTitle: {
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  divider: {
    height: 2,
    width: 80,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 12,
  },
  playerName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 12,
    marginBottom: 4,
  },
  locationName: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
