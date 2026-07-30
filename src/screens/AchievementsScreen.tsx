import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { useAppTheme } from '../context/ThemeContext';
import { usePlayerStatsStore } from '../store/usePlayerStatsStore';
import { ACHIEVEMENT_LIST, ACHIEVEMENTS, getAchievementsByRarity } from '../constants/achievements';

interface AchievementsScreenProps {
  playerName: string;
  onBack: () => void;
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({
  playerName,
  onBack,
}) => {
  const { appTheme } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const playerStats = usePlayerStatsStore((s) => s.allPlayerStats[playerName]);

  const unlockedAchievements = useMemo(() => {
    if (!playerStats) return [];
    return playerStats.achievements
      .map((id) => ACHIEVEMENTS[id])
      .filter(Boolean);
  }, [playerStats]);

  const rarityGroups = useMemo(() => {
    const groups: Record<string, typeof ACHIEVEMENT_LIST> = {
      legendary: getAchievementsByRarity('legendary'),
      rare: getAchievementsByRarity('rare'),
      uncommon: getAchievementsByRarity('uncommon'),
      common: getAchievementsByRarity('common'),
    };
    return groups;
  }, []);

  const getProgressPercentage = () => {
    if (ACHIEVEMENT_LIST.length === 0) return 0;
    return Math.round((unlockedAchievements.length / ACHIEVEMENT_LIST.length) * 100);
  };

  const renderAchievementCard = (achievementId: string) => {
    const achievement = ACHIEVEMENTS[achievementId];
    const isUnlocked = unlockedAchievements.some((a) => a.id === achievementId);

    if (!achievement) return null;

    const rarityColors: Record<string, string> = {
      common: roleColors.textMuted,
      uncommon: '#10b981',
      rare: '#3b82f6',
      legendary: '#f59e0b',
    };

    return (
      <Pressable
        key={achievementId}
        style={({ pressed }) => [
          styles.achievementCard,
          {
            backgroundColor: isUnlocked ? roleColors.surface : 'rgba(0,0,0,0.05)',
            borderColor: isUnlocked
              ? rarityColors[achievement.rarity]
              : roleColors.divider,
            borderWidth: 2,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <Text style={[styles.icon, { opacity: isUnlocked ? 1 : 0.3 }]}>
          {achievement.icon}
        </Text>

        <View style={styles.achievementInfo}>
          <Text
            style={[
              styles.achievementName,
              {
                color: isUnlocked ? roleColors.text : roleColors.textMuted,
              },
            ]}
          >
            {achievement.name}
          </Text>
          <Text
            style={[
              styles.achievementDesc,
              {
                color: isUnlocked ? roleColors.textSecondary : roleColors.textMuted,
              },
            ]}
          >
            {achievement.description}
          </Text>
          <Text
            style={[
              styles.rarityBadge,
              { color: rarityColors[achievement.rarity] },
            ]}
          >
            {achievement.rarity.toUpperCase()}
          </Text>
        </View>

        {isUnlocked && (
          <Text style={[styles.checkmark, { color: '#10b981' }]}>✓</Text>
        )}
      </Pressable>
    );
  };

  return (
    <ScreenWrapper role="LOBBY">
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: roleColors.text }]}>
            ACHIEVEMENTS
          </Text>
          <Text style={[styles.playerName, { color: roleColors.textSecondary }]}>
            {playerName}
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View
            style={[
              styles.progressBar,
              { backgroundColor: roleColors.divider },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  width: `${getProgressPercentage()}%`,
                  backgroundColor: roleColors.primary,
                },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: roleColors.text }]}>
            {unlockedAchievements.length} / {ACHIEVEMENT_LIST.length} UNLOCKED
          </Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Legendary Tier */}
          {rarityGroups.legendary.length > 0 && (
            <View>
              <Text style={[styles.tierTitle, { color: '#f59e0b' }]}>
                ★★★ LEGENDARY
              </Text>
              <View style={styles.tierGrid}>
                {rarityGroups.legendary.map((a) =>
                  renderAchievementCard(a.id)
                )}
              </View>
            </View>
          )}

          {/* Rare Tier */}
          {rarityGroups.rare.length > 0 && (
            <View>
              <Text style={[styles.tierTitle, { color: '#3b82f6' }]}>
                ★★ RARE
              </Text>
              <View style={styles.tierGrid}>
                {rarityGroups.rare.map((a) => renderAchievementCard(a.id))}
              </View>
            </View>
          )}

          {/* Uncommon Tier */}
          {rarityGroups.uncommon.length > 0 && (
            <View>
              <Text style={[styles.tierTitle, { color: '#10b981' }]}>
                ★ UNCOMMON
              </Text>
              <View style={styles.tierGrid}>
                {rarityGroups.uncommon.map((a) =>
                  renderAchievementCard(a.id)
                )}
              </View>
            </View>
          )}

          {/* Common Tier */}
          {rarityGroups.common.length > 0 && (
            <View>
              <Text style={[styles.tierTitle, { color: roleColors.textMuted }]}>
                COMMON
              </Text>
              <View style={styles.tierGrid}>
                {rarityGroups.common.map((a) => renderAchievementCard(a.id))}
              </View>
            </View>
          )}
        </ScrollView>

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
    marginBottom: 8,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  progressSection: {
    marginBottom: 24,
  },
  progressBar: {
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  scrollContent: {
    paddingBottom: 16,
  },
  tierTitle: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginVertical: 16,
    textTransform: 'uppercase',
  },
  tierGrid: {
    gap: 12,
    marginBottom: 12,
  },
  achievementCard: {
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 32,
    marginRight: 4,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 4,
  },
  achievementDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 6,
  },
  rarityBadge: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  checkmark: {
    fontSize: 28,
    fontWeight: '900',
    marginLeft: 8,
  },
  backBtn: {
    marginTop: 16,
  },
});
