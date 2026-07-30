import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Pressable,
} from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { useAppTheme } from '../context/ThemeContext';
import { usePlayerStatsStore } from '../store/usePlayerStatsStore';

interface LeaderboardScreenProps {
  onBack: () => void;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ onBack }) => {
  const { appTheme } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const { leaderboard, updateLeaderboard } = usePlayerStatsStore();

  useEffect(() => {
    updateLeaderboard();
  }, [updateLeaderboard]);

  const getRankMedal = (position: number | undefined) => {
    if (!position) return '';
    if (position === 1) return '🥇';
    if (position === 2) return '🥈';
    if (position === 3) return '🥉';
    return `${position}`;
  };

  const renderLeaderboardRow = ({ item, index }: { item: any; index: number }) => {
    const position = index + 1;
    const isTopThree = position <= 3;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.row,
          {
            backgroundColor: isTopThree
              ? `${roleColors.primary}15`
              : roleColors.surface,
            borderLeftColor: isTopThree ? roleColors.primary : roleColors.divider,
            borderLeftWidth: isTopThree ? 4 : 2,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <View style={styles.rankCol}>
          <Text
            style={[
              styles.rank,
              {
                color: isTopThree ? roleColors.primary : roleColors.text,
                fontSize: isTopThree ? 28 : 16,
              },
            ]}
          >
            {getRankMedal(position)}
          </Text>
        </View>

        <View style={styles.playerInfo}>
          <Text
            style={[
              styles.playerName,
              { color: roleColors.text },
            ]}
            numberOfLines={1}
          >
            {item.playerName}
          </Text>
          <View style={styles.stats}>
            <Text
              style={[styles.stat, { color: roleColors.textMuted }]}
            >
              {item.totalWins}W
            </Text>
            <Text
              style={[styles.stat, { color: roleColors.textMuted }]}
            >
              •
            </Text>
            <Text
              style={[styles.stat, { color: roleColors.textMuted }]}
            >
              Avg: {item.averageScore.toFixed(0)}
            </Text>
          </View>
        </View>

        <View style={styles.scoreCol}>
          <Text
            style={[
              styles.score,
              { color: roleColors.primary },
            ]}
          >
            {item.totalScore}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <ScreenWrapper role="LOBBY">
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: roleColors.text }]}>
            LEADERBOARD
          </Text>
        </View>

        <View style={styles.statsHeader}>
          <Text style={[styles.statsText, { color: roleColors.textMuted }]}>
            Total Players: {leaderboard.length}
          </Text>
        </View>

        {leaderboard.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: roleColors.textMuted }]}>
              No games played yet
            </Text>
            <Text
              style={[styles.emptySubtext, { color: roleColors.textMuted }]}
            >
              Start a game to appear on the leaderboard!
            </Text>
          </View>
        ) : (
          <FlatList
            data={leaderboard}
            renderItem={renderLeaderboardRow}
            keyExtractor={(item) => item.playerId}
            scrollEnabled={true}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}

        <Button
          title="BACK"
          variant="secondary"
          onPress={onBack}
          style={styles.backBtn}
        />
      </SafeAreaView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(0,0,0,0.1)',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  statsHeader: {
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  statsText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  listContent: {
    paddingBottom: 16,
  },
  row: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankCol: {
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rank: {
    fontWeight: '900',
  },
  playerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  playerName: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 4,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stat: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  scoreCol: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 60,
  },
  score: {
    fontSize: 20,
    fontWeight: '900',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  backBtn: {
    marginTop: 16,
  },
});
