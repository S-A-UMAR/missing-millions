import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, LayoutAnimation } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

interface RuleTopic {
  title: string;
  content: string;
}

export const RulebookScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const { appTheme } = useAppTheme();
  const styles = React.useMemo(() => getStyles(appTheme), [appTheme]);

  const topics: RuleTopic[] = [
    {
      title: '📖 INTRODUCTION',
      content: 'The Missing Millions (TMM) is a pass-and-play party game of deduction, secret actions, and deceit. One of you is the Thief who stole five million dollars from the CEO\'s private safe. The rest are Investigators. Your goal is to work together, analyze logs/clues, and vote out the Thief before they escape!',
    },
    {
      title: '🎭 CLAY ROLES EXPLAINED',
      content: '• DETECTIVE: Gathers clues and coordinates suspect interrogations.\n• WITNESS: Knows the true identity of the Thief and key escape routes, but must direct investigators subtlely. If they reveal themselves, the Thief will bribe or eliminate them!\n• INNOCENT: Ordinary office workers/security who must analyze contradictions in statements.\n• THIEF: The mastermind who must construct a bulletproof alibi, deflect votes, and escape.',
    },
    {
      title: '🔎 CASE BRIEFINGS & DISCUSSION',
      content: 'In each round, the game retrieves clues from the case file. You must read them sequentially. Once briefing is completed, a timer starts. Everyone discusses the clues, e.g. "Who has access card 11:30 PM?" and Suspects must defend their actions.',
    },
    {
      title: '🗡️ SECRET ACTION SESSIONS',
      content: 'After discussion, the phone is passed around. The Thief executes a secret heist action (e.g. creating a blackout, deleting log cards) to confuse the investigators. Meanwhile, Innocents get a decoy waiting screen. They must tap randomly for a few seconds. This prevents other players from guessing who the Thief is based on phone handling time!',
    },
    {
      title: '🗳️ ACCUSATIONS & VERDICTS',
      content: 'Finally, everyone privately enters their 4-digit PIN to cast their vote. If the suspect with the most votes is indeed the Thief, the investigators win 10 points each. If not, the Thief escapes and gains 20 points! High scores determine the ultimate Mastermind at the end of the round limit.',
    },
  ];

  const toggleSection = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <ScreenWrapper role="LOBBY" style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>INVESTIGATOR RULEBOOK</Text>
        <Text style={styles.subtitle}>Classified Case File Briefing</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {topics.map((topic, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <Card key={index} role="LOBBY" style={styles.ruleCard}>
              <Pressable onPress={() => toggleSection(index)} style={styles.topicHeader}>
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.expandIcon}>{isExpanded ? '▲' : '▼'}</Text>
              </Pressable>
              {isExpanded && (
                <View style={styles.topicContent}>
                  <Text style={styles.contentText}>{topic.content}</Text>
                </View>
              )}
            </Card>
          );
        })}
      </ScrollView>

      <Button
        title="← BACK TO MENU"
        variant="accent"
        onPress={onBack}
        style={styles.backButton}
      />
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    container: {
      paddingVertical: theme.spacing.md,
    },
    header: {
      alignItems: 'center',
      marginVertical: theme.spacing.md,
    },
    title: {
      fontSize: 20,
      fontWeight: '900',
      color: roleColors.text,
      letterSpacing: 2,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 12,
      fontWeight: 'bold',
      color: theme.colors.textSecondary,
      letterSpacing: 1,
      marginTop: 4,
    },
    scrollContent: {
      paddingBottom: theme.spacing.xl,
    },
    ruleCard: {
      marginVertical: 6,
      padding: 0,
      overflow: 'hidden',
    },
    topicHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
    topicTitle: {
      fontSize: 14,
      fontWeight: '900',
      color: roleColors.text,
      letterSpacing: 1,
    },
    expandIcon: {
      fontSize: 12,
      color: theme.colors.textSecondary,
    },
    topicContent: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.lg,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
    },
    contentText: {
      fontSize: 14,
      lineHeight: 22,
      fontWeight: '600',
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.md,
    },
    backButton: {
      height: 56,
      marginTop: 'auto',
    },
  });
};
