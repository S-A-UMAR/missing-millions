import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  FlatList,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { useAppTheme } from '../context/ThemeContext';
import { useGameStore } from '../store/useGameStore';

export interface StoryPack {
  id: string;
  name: string;
  description: string;
  stories: string[]; // Story IDs
  isPremium: boolean;
  priceUSD?: number;
  thumbnailEmoji: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedPlayTime: number; // minutes
}

// Demo story packs (will integrate with backend/IAP later)
const STORY_PACKS: StoryPack[] = [
  {
    id: 'free-heist',
    name: 'Classic Heist Series',
    description: 'The legendary Missing Millions case and variations',
    stories: ['missing_millions_v1', 'missing_millions_v2', 'missing_millions_v3'],
    isPremium: false,
    thumbnailEmoji: '💎',
    difficulty: 'Medium',
    estimatedPlayTime: 20,
  },
  {
    id: 'free-casino',
    name: 'Casino Night',
    description: 'High-stakes poker room mystery',
    stories: ['casino_night_v1', 'casino_night_v2'],
    isPremium: false,
    thumbnailEmoji: '🎰',
    difficulty: 'Easy',
    estimatedPlayTime: 15,
  },
  {
    id: 'free-museum',
    name: 'Museum Heist',
    description: 'Art gallery theft unfolding in real-time',
    stories: ['museum_heist_v1', 'museum_heist_v2'],
    isPremium: false,
    thumbnailEmoji: '🖼️',
    difficulty: 'Medium',
    estimatedPlayTime: 18,
  },
  {
    id: 'free-jewels',
    name: 'Crown Jewels',
    description: 'Royal treasury gone missing',
    stories: ['crown_jewels_v1'],
    isPremium: false,
    thumbnailEmoji: '👑',
    difficulty: 'Easy',
    estimatedPlayTime: 15,
  },
  {
    id: 'premium-yacht',
    name: 'Yacht Club Scandal',
    description: 'Mysterious disappearance on the high seas',
    stories: ['yacht_scandal_v1', 'yacht_scandal_v2', 'yacht_scandal_v3'],
    isPremium: true,
    priceUSD: 3.99,
    thumbnailEmoji: '⛵',
    difficulty: 'Hard',
    estimatedPlayTime: 25,
  },
  {
    id: 'premium-espionage',
    name: 'International Espionage',
    description: 'Secret agents, double crosses, and intrigue',
    stories: ['espionage_v1', 'espionage_v2', 'espionage_v3'],
    isPremium: true,
    priceUSD: 4.99,
    thumbnailEmoji: '🕵️',
    difficulty: 'Hard',
    estimatedPlayTime: 30,
  },
];

interface StorySelectionScreenProps {
  onSelectStories: (packId: string) => void;
  onBack: () => void;
}

export const StorySelectionScreen: React.FC<StorySelectionScreenProps> = ({
  onSelectStories,
  onBack,
}) => {
  const { appTheme } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const [selectedPack, setSelectedPack] = useState<string | null>(null);
  const [showPremium, setShowPremium] = useState(false);

  const displayedPacks = showPremium
    ? STORY_PACKS.filter((p) => p.isPremium)
    : STORY_PACKS.filter((p) => !p.isPremium);

  const handleSelect = (packId: string) => {
    setSelectedPack(packId);
  };

  const handleConfirm = () => {
    if (selectedPack) {
      onSelectStories(selectedPack);
    }
  };

  const renderStoryCard = (pack: StoryPack) => (
    <Pressable
      key={pack.id}
      onPress={() => handleSelect(pack.id)}
      style={({ pressed }) => [
        styles.storyCard,
        {
          backgroundColor: roleColors.surface,
          borderColor: selectedPack === pack.id ? roleColors.primary : roleColors.divider,
          borderWidth: selectedPack === pack.id ? 3 : 1,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={styles.storyCardHeader}>
        <Text style={styles.emoji}>{pack.thumbnailEmoji}</Text>
        <View style={styles.storyCardTitleArea}>
          <Text style={[styles.storyTitle, { color: roleColors.text }]}>
            {pack.name}
          </Text>
          {pack.isPremium && (
            <Text style={[styles.premiumBadge, { color: '#f59e0b' }]}>
              ★ PREMIUM
            </Text>
          )}
        </View>
      </View>

      <Text style={[styles.description, { color: roleColors.textMuted }]}>
        {pack.description}
      </Text>

      <View style={styles.storyStats}>
        <Text style={[styles.stat, { color: roleColors.textSecondary }]}>
          {pack.difficulty}
        </Text>
        <Text style={[styles.stat, { color: roleColors.textSecondary }]}>
          {pack.estimatedPlayTime}m
        </Text>
        <Text style={[styles.stat, { color: roleColors.textSecondary }]}>
          {pack.stories.length} stories
        </Text>
      </View>

      {pack.isPremium && pack.priceUSD && (
        <Text style={[styles.price, { color: '#10b981' }]}>
          ${pack.priceUSD}
        </Text>
      )}
    </Pressable>
  );

  return (
    <ScreenWrapper role="LOBBY">
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: roleColors.text }]}>
            SELECT STORY PACK
          </Text>
        </View>

        <View style={styles.filterBar}>
          <Pressable
            onPress={() => setShowPremium(false)}
            style={({ pressed }) => [
              styles.filterBtn,
              {
                backgroundColor: !showPremium
                  ? roleColors.primary
                  : 'rgba(0,0,0,0.1)',
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.filterBtnText,
                { color: !showPremium ? roleColors.surface : roleColors.text },
              ]}
            >
              FREE
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setShowPremium(true)}
            style={({ pressed }) => [
              styles.filterBtn,
              {
                backgroundColor: showPremium
                  ? roleColors.primary
                  : 'rgba(0,0,0,0.1)',
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.filterBtnText,
                { color: showPremium ? roleColors.surface : roleColors.text },
              ]}
            >
              PREMIUM
            </Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {displayedPacks.map((pack) => renderStoryCard(pack))}
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title="BACK"
            variant="secondary"
            onPress={onBack}
            style={styles.backBtn}
          />
          <Button
            title="PLAY SELECTED"
            variant="accent"
            onPress={handleConfirm}
            disabled={!selectedPack}
            style={styles.playBtn}
          />
        </View>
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
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  filterBar: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 16,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtnText: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  scrollContent: {
    paddingBottom: 16,
    gap: 12,
  },
  storyCard: {
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
  },
  storyCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emoji: {
    fontSize: 40,
    marginRight: 12,
  },
  storyCardTitleArea: {
    flex: 1,
  },
  storyTitle: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 4,
  },
  premiumBadge: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  storyStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  stat: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  price: {
    fontSize: 18,
    fontWeight: '900',
    marginTop: 12,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  backBtn: {
    flex: 1,
  },
  playBtn: {
    flex: 1,
  },
});
