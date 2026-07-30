import React, { useRef, useEffect } from 'react';
import {
  Animated,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { Player } from '../types/game.types';

interface AnimatedVotingCardProps {
  player: Player;
  isSelected?: boolean;
  voteCount?: number;
  onPress?: () => void;
  disabled?: boolean;
  index?: number;
  showVoteCount?: boolean;
}

export const AnimatedVotingCard: React.FC<AnimatedVotingCardProps> = ({
  player,
  isSelected = false,
  voteCount = 0,
  onPress,
  disabled = false,
  index = 0,
  showVoteCount = false,
}) => {
  const { appTheme } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Entrance animation with stagger
    Animated.sequence([
      Animated.delay(index * 100),
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [index, scaleAnim, opacityAnim]);

  useEffect(() => {
    if (isSelected) {
      // Pulse effect when selected
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isSelected, pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: opacityAnim,
          transform: [
            { scale: scaleAnim },
            { scale: pulseAnim },
          ],
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: isSelected
              ? `${roleColors.primary}20`
              : roleColors.surface,
            borderColor: isSelected
              ? roleColors.primary
              : roleColors.divider,
            borderWidth: isSelected ? 2 : 1,
            opacity: pressed && !disabled ? 0.8 : disabled ? 0.5 : 1,
          },
        ]}
      >
        {/* Checkmark indicator */}
        {isSelected && (
          <View style={styles.checkmark}>
            <Text style={[styles.checkmarkText, { color: roleColors.primary }]}>
              ✓
            </Text>
          </View>
        )}

        {/* Vote count badge */}
        {showVoteCount && voteCount > 0 && (
          <View
            style={[
              styles.voteBadge,
              { backgroundColor: roleColors.primary },
            ]}
          >
            <Text style={[styles.voteBadgeText, { color: roleColors.surface }]}>
              {voteCount}
            </Text>
          </View>
        )}

        {/* Player name */}
        <Text
          style={[
            styles.playerName,
            { color: roleColors.text },
          ]}
          numberOfLines={1}
        >
          {player.name}
        </Text>

        {/* Location if available */}
        {player.assignedLocation && (
          <Text
            style={[
              styles.location,
              { color: roleColors.textMuted },
            ]}
            numberOfLines={1}
          >
            {player.assignedLocation.name}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    position: 'relative',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  checkmarkText: {
    fontSize: 14,
    fontWeight: '900',
  },
  voteBadge: {
    position: 'absolute',
    top: -8,
    left: -8,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  voteBadgeText: {
    fontSize: 16,
    fontWeight: '900',
  },
  playerName: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 4,
    marginRight: 32,
  },
  location: {
    fontSize: 12,
    fontWeight: '600',
  },
});
