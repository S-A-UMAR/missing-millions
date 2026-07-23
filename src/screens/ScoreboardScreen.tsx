import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

export const ScoreboardScreen: React.FC = () => {
  const { players, scores, gameSettings, currentRound, nextRound, resetGame } = useGameStore();
  const { appTheme, isDark } = useAppTheme();
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);

  const isLastRound = currentRound >= gameSettings.rounds;

  // Sort players by score descending
  const sortedPlayers = [...players].sort((a, b) => (scores[b.id] || 0) - (scores[a.id] || 0));
  const topScore = sortedPlayers.length > 0 ? scores[sortedPlayers[0].id] : 0;

  const getMedal = (idx: number) => {
    if (idx === 0) return '🥇';
    if (idx === 1) return '🥈';
    if (idx === 2) return '🥉';
    return `👤`;
  };

  return (
    <ScreenWrapper role="LOBBY" style={styles.container}>
      <View style={styles.header}>
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeText}>
            {isLastRound ? 'FINAL LEADERBOARD' : `ROUND ${currentRound} OF ${gameSettings.rounds}`}
          </Text>
        </View>
        <Text style={styles.title}>SCOREBOARD</Text>
        {isLastRound && sortedPlayers.length > 0 && (
          <Text style={styles.winner}>
            🏆 {sortedPlayers[0].name} wins with {topScore} pts!
          </Text>
        )}
      </View>

      <Card role="LOBBY" style={styles.listCard}>
        <FlatList
          data={sortedPlayers}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => {
            const score = scores[item.id] || 0;
            const isLeader = index === 0;
            const pct = topScore > 0 ? score / topScore : 0;

            return (
              <View style={[styles.playerRow, isLeader && styles.leaderRow]}>
                <Text style={styles.medal}>{getMedal(index)}</Text>
                <View style={styles.playerInfo}>
                  <Text style={[styles.playerName, isLeader && styles.leaderName]}>
                    {item.name}
                  </Text>
                  <View style={styles.barContainer}>
                    <View
                      style={[
                        styles.scoreBar,
                        {
                          width: `${Math.max(pct * 100, 5)}%`,
                          backgroundColor: isLeader
                            ? appTheme.colors.accentGold
                            : appTheme.colors.accentCyan,
                        },
                      ]}
                    />
                  </View>
                </View>
                <Text style={[styles.scoreText, isLeader && styles.leaderScore]}>
                  {score} pts
                </Text>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
        />
      </Card>

      <View style={styles.footer}>
        {!isLastRound ? (
          <Button
            title={`START ROUND ${currentRound + 1}`}
            variant="accent"
            onPress={nextRound}
            style={styles.actionButton}
          />
        ) : (
          <Button
            title="PLAY AGAIN"
            variant="accent"
            onPress={resetGame}
            style={styles.actionButton}
          />
        )}
        <Button
          title="EXIT TO LOBBY"
          variant="secondary"
          onPress={resetGame}
          style={styles.actionButton}
        />
      </View>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    container: {
      paddingVertical: theme.spacing.md,
    },
    header: {
      alignItems: 'center',
      marginVertical: theme.spacing.md,
    },
    badgeContainer: {
      backgroundColor: isDark ? 'rgba(99, 102, 241, 0.15)' : '#e0e7ff',
      paddingVertical: 5,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : '#c7d2fe',
    },
    badgeText: {
      fontSize: 10,
      fontWeight: '900',
      color: isDark ? '#818cf8' : '#4f46e5',
      letterSpacing: 1.5,
    },
    title: {
      fontSize: 24,
      fontWeight: '900',
      color: roleColors.text,
      letterSpacing: 2,
      marginTop: theme.spacing.sm,
    },
    winner: {
      color: theme.colors.accentGold,
      fontSize: 16,
      fontWeight: '900',
      marginTop: theme.spacing.sm,
    },
    listCard: {
      flex: 1,
    },
    playerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      marginVertical: 4,
      borderWidth: 1,
      borderColor: 'transparent',
    },
    leaderRow: {
      backgroundColor: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)',
      borderColor: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)',
    },
    medal: {
      fontSize: 20,
      width: 36,
      textAlign: 'center',
    },
    playerInfo: {
      flex: 1,
      marginHorizontal: theme.spacing.sm,
    },
    playerName: {
      color: theme.colors.textPrimary,
      fontSize: 15,
      fontWeight: '700',
      marginBottom: 4,
    },
    leaderName: {
      color: theme.colors.accentGold,
      fontWeight: '900',
    },
    barContainer: {
      height: 8,
      backgroundColor: roleColors.inputBg,
      borderRadius: theme.borderRadius.sm,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: roleColors.divider,
    },
    scoreBar: {
      height: '100%',
      borderRadius: theme.borderRadius.sm,
    },
    scoreText: {
      color: theme.colors.textSecondary,
      fontSize: 14,
      fontWeight: '900',
      width: 55,
      textAlign: 'right',
    },
    leaderScore: {
      color: theme.colors.accentGold,
    },
    footer: {
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.xs,
    },
    actionButton: {
      height: 56,
    },
  });
};
