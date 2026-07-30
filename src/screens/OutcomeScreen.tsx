import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Animated } from 'react-native';
import Svg, { Circle, Path, Line } from 'react-native-svg';
import { useGameStore } from '../store/useGameStore';
import { usePlayerStatsStore } from '../store/usePlayerStatsStore';
import { useGameAchievements } from '../hooks/useGameAchievements';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

export const OutcomeScreen: React.FC = () => {
  const { players, assignedRoles, votedOutPlayerId, thiefCaught, votes, nextFromOutcome } = useGameStore();
  const { updateStats } = usePlayerStatsStore();
  const { checkAndUnlockAchievements } = useGameAchievements();
  const { appTheme } = useAppTheme();

  const thiefId = Object.keys(assignedRoles).find((pid) => assignedRoles[pid] === 'THIEF') || '';
  const thief = players.find((pid) => pid.id === thiefId);
  const eliminated = players.find((pid) => pid.id === votedOutPlayerId);

  const activeRole = thiefCaught ? 'DETECTIVE' : 'THIEF';
  const roleColors = appTheme.colors.roles[activeRole];
  const styles = React.useMemo(() => getStyles(appTheme, roleColors), [appTheme, roleColors]);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Track game outcome for each player
    const thiefId = Object.keys(assignedRoles).find((pid) => assignedRoles[pid] === 'THIEF');
    
    players.forEach((player) => {
      const role = assignedRoles[player.id];
      let won = false;

      if (thiefCaught && role === 'DETECTIVE') {
        won = true;
      } else if (!thiefCaught && role === 'THIEF') {
        won = true;
      } else if (thiefCaught && votedOutPlayerId === thiefId && votes[player.id] === thiefId) {
        won = true;
      }

      updateStats(player.id, {
        gamesPlayed: 1,
        wins: won ? 1 : 0,
        thiefWins: role === 'THIEF' && !thiefCaught ? 1 : 0,
        detectedThieves: role === 'DETECTIVE' && thiefCaught ? 1 : 0,
        correctGuesses: votes[player.id] === thiefId ? 1 : 0,
      });
    });

    // Check achievements
    checkAndUnlockAchievements();

    // Play animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim, players, assignedRoles, thiefCaught, votedOutPlayerId, votes, updateStats, checkAndUnlockAchievements]);

  // Count how many players voted for each suspect
  const voteSummary: Record<string, number> = {};
  players.forEach((p) => { voteSummary[p.id] = 0; });
  Object.values(votes).forEach((suspectId) => {
    if (voteSummary[suspectId] !== undefined) {
      voteSummary[suspectId]++;
    }
  });

  return (
    <ScreenWrapper role={thiefCaught ? 'DETECTIVE' : 'THIEF'}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View
          style={[
            styles.outcomeHero,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          {/* Large vector clay badge */}
          <View style={styles.iconContainer}>
            {thiefCaught ? (
              <Svg height="100" width="100" viewBox="0 0 100 100">
                <Circle cx="50" cy="50" r="42" fill={appTheme.colors.roles.DETECTIVE.surface} stroke={appTheme.colors.roles.DETECTIVE.primary} strokeWidth="4.5" />
                <Path d="M25 45 L45 65 L80 30" fill="none" stroke={appTheme.colors.roles.DETECTIVE.primary} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            ) : (
              <Svg height="100" width="100" viewBox="0 0 100 100">
                <Circle cx="50" cy="50" r="42" fill={appTheme.colors.roles.THIEF.surface} stroke={appTheme.colors.roles.THIEF.primary} strokeWidth="4.5" />
                <Line x1="32" y1="32" x2="68" y2="68" stroke={appTheme.colors.roles.THIEF.primary} strokeWidth="7.5" strokeLinecap="round" />
                <Line x1="68" y1="32" x2="32" y2="68" stroke={appTheme.colors.roles.THIEF.primary} strokeWidth="7.5" strokeLinecap="round" />
              </Svg>
            )}
          </View>
          <Text style={[
            styles.headline,
            { color: roleColors.text }
          ]}>
            {thiefCaught ? 'THIEF APPREHENDED' : 'THIEF ESCAPED'}
          </Text>
          <Text style={[styles.subHeadline, { color: roleColors.textSecondary }]}>
            {thiefCaught
              ? 'Justice prevails. The investigators recovered the bonds!'
              : 'The culprit slipped through. The Thief wins this round!'}
          </Text>
        </Animated.View>

        <Card role={thiefCaught ? 'DETECTIVE' : 'THIEF'} style={styles.revealCard}>
          <Text style={styles.revealLabel}>THE HEIST MASTERMIND WAS</Text>
          <Text style={styles.revealName}>
            👤 {thief?.name || 'Unknown'}
          </Text>
          {votedOutPlayerId && (
            <Text style={styles.revealSub}>
              {thiefCaught
                ? `${eliminated?.name} was correctly identified and locked up.`
                : eliminated
                  ? `${eliminated?.name} was falsely accused. The real Thief walked away!`
                  : 'No consensus was reached — no one was accused.'}
            </Text>
          )}
        </Card>

        <Card role={thiefCaught ? 'DETECTIVE' : 'THIEF'} style={styles.voteSummaryCard}>
          <Text style={styles.summaryTitle}>BALLOT VOTE DISTRIBUTION</Text>
          {players.map((p) => {
            const votesCount = voteSummary[p.id] || 0;
            const pct = players.length > 0 ? (votesCount / players.length) * 100 : 0;
            return (
              <View key={p.id} style={styles.voteRow}>
                <Text style={styles.voteName}>{p.name}</Text>
                <View style={styles.voteBarContainer}>
                  <View
                    style={[
                      styles.voteBar,
                      {
                        width: `${Math.max(pct, 4)}%`,
                        backgroundColor: p.id === thiefId ? appTheme.colors.roles.THIEF.primary : appTheme.colors.roles.DETECTIVE.primary,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.voteCount}>{votesCount}</Text>
              </View>
            );
          })}
        </Card>

        <Button
          title="VIEW CASE REPLAY"
          variant="accent"
          onPress={nextFromOutcome}
          style={styles.continueButton}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, roleColors: any) => {
  return StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      paddingVertical: theme.spacing.md,
    },
    outcomeHero: {
      alignItems: 'center',
      marginVertical: theme.spacing.lg,
    },
    iconContainer: {
      marginBottom: theme.spacing.md,
      ...theme.clay.outerShadow,
    },
    headline: {
      fontSize: 24,
      fontWeight: '900',
      letterSpacing: 1.5,
      textAlign: 'center',
    },
    subHeadline: {
      textAlign: 'center',
      marginTop: theme.spacing.xs,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 20,
      paddingHorizontal: theme.spacing.lg,
    },
    revealCard: {
      alignItems: 'center',
      paddingVertical: theme.spacing.xl,
    },
    revealLabel: {
      color: roleColors.textMuted,
      fontSize: 11,
      letterSpacing: 2,
      fontWeight: '900',
    },
    revealName: {
      fontSize: 32,
      fontWeight: '900',
      color: roleColors.text,
      marginTop: theme.spacing.xs,
    },
    revealSub: {
      color: roleColors.textSecondary,
      textAlign: 'center',
      marginTop: theme.spacing.md,
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
      paddingHorizontal: theme.spacing.sm,
    },
    voteSummaryCard: {},
    summaryTitle: {
      color: roleColors.textMuted,
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1.5,
      marginBottom: theme.spacing.md,
    },
    voteRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 6,
    },
    voteName: {
      color: roleColors.textSecondary,
      fontSize: 14,
      width: 80,
      fontWeight: '700',
    },
    voteBarContainer: {
      flex: 1,
      height: 10,
      backgroundColor: roleColors.inputBg,
      borderRadius: theme.borderRadius.sm,
      overflow: 'hidden',
      marginHorizontal: theme.spacing.sm,
      borderWidth: 1,
      borderColor: roleColors.divider,
    },
    voteBar: {
      height: '100%',
      borderRadius: theme.borderRadius.sm,
    },
    voteCount: {
      color: roleColors.textSecondary,
      fontSize: 14,
      fontWeight: '900',
      width: 20,
      textAlign: 'right',
    },
    continueButton: {
      height: 56,
      marginTop: theme.spacing.sm,
    },
  });
};
