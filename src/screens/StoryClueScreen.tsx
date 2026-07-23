import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

export const StoryClueScreen: React.FC = () => {
  const { currentStory, currentClueIndex, nextClue, currentRound } = useGameStore();
  const [showClue, setShowClue] = useState(false);
  const [typedText, setTypedText] = useState('');
  const { appTheme, isDark } = useAppTheme();
  
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);
  const currentClue = currentStory ? currentStory.clues[currentClueIndex] : null;

  // Typewriter effect for displaying clues
  useEffect(() => {
    if (!currentClue || !showClue) {
      setTypedText('');
      return;
    }

    setTypedText('');
    let idx = 0;
    const fullText = currentClue.text;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + fullText.charAt(idx));
      idx++;
      if (idx >= fullText.length) {
        clearInterval(interval);
      }
    }, 20); // 20ms per character for an organic reading speed

    return () => clearInterval(interval);
  }, [currentClue, showClue]);

  if (!currentStory) return null;

  const handleRevealClue = () => {
    setShowClue(true);
  };

  const handleNext = () => {
    setShowClue(false);
    nextClue();
  };

  return (
    <ScreenWrapper role="LOBBY">
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.roundBadgeContainer}>
            <Text style={styles.roundBadge}>ROUND {currentRound}</Text>
          </View>
          <Text style={styles.storyTitle}>{currentStory.title}</Text>
        </View>

        {!showClue ? (
          <View style={styles.introContainer}>
            <Card role="LOBBY" style={styles.introCard}>
              <Text style={styles.introHeading}>THE SCENARIO</Text>
              <Text style={styles.introText}>{currentStory.description}</Text>
            </Card>

            <Text style={styles.instruction}>
              Read the case details aloud to the group, then tap below to uncover Clue #{currentClueIndex + 1}.
            </Text>

            <Button
              title={`UNCOVER CLUE #${currentClueIndex + 1}`}
              variant="accent"
              onPress={handleRevealClue}
              style={styles.actionButton}
            />
          </View>
        ) : (
          <View style={styles.clueContainer}>
            <Text style={styles.clueBadge}>
              CRITICAL EVIDENCE ({currentClueIndex + 1} OF {currentStory.clues.length})
            </Text>

            <Card role="DETECTIVE" style={styles.clueCard}>
              <Text style={styles.clueText}>{typedText}</Text>
            </Card>

            <Text style={styles.instruction}>
              Discuss this finding with all players before moving to the next piece of evidence.
            </Text>

            <Button
              title={
                currentClueIndex < currentStory.clues.length - 1
                  ? "NEXT CLUE"
                  : "PROCEED TO DISCUSSION"
              }
              variant="primary"
              onPress={handleNext}
              style={styles.actionButton}
            />
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'space-between',
      paddingVertical: theme.spacing.md,
    },
    header: {
      alignItems: 'center',
      marginVertical: theme.spacing.md,
    },
    roundBadgeContainer: {
      backgroundColor: isDark ? '#312e81' : '#e0e7ff',
      paddingVertical: 5,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: isDark ? '#4338ca' : '#c7d2fe',
    },
    roundBadge: {
      fontSize: 10,
      fontWeight: '900',
      color: roleColors.primary,
      letterSpacing: 2,
    },
    storyTitle: {
      fontSize: 20,
      fontWeight: '900',
      color: roleColors.text,
      textAlign: 'center',
      marginTop: theme.spacing.sm,
      paddingHorizontal: theme.spacing.sm,
      letterSpacing: 1,
    },
    introContainer: {
      flex: 1,
      justifyContent: 'center',
    },
    introCard: {
      paddingVertical: theme.spacing.xl,
    },
    introHeading: {
      color: theme.colors.accentGold,
      fontWeight: '900',
      fontSize: 12,
      letterSpacing: 2,
      marginBottom: theme.spacing.md,
      textAlign: 'center',
    },
    introText: {
      color: theme.colors.textPrimary,
      fontSize: 16,
      fontWeight: '700',
      lineHeight: 24,
      textAlign: 'center',
    },
    instruction: {
      color: theme.colors.textSecondary,
      fontSize: 13,
      fontWeight: '600',
      textAlign: 'center',
      lineHeight: 20,
      marginVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.md,
    },
    clueContainer: {
      flex: 1,
      justifyContent: 'center',
    },
    clueBadge: {
      color: isDark ? theme.colors.accentCyan : '#0ea5e9',
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1.5,
      textAlign: 'center',
      marginBottom: theme.spacing.md,
    },
    clueCard: {
      minHeight: 180,
      justifyContent: 'center',
    },
    clueText: {
      color: isDark ? '#cbd5e1' : '#0c4a6e',
      fontSize: 18,
      lineHeight: 26,
      fontWeight: '700',
      textAlign: 'center',
    },
    actionButton: {
      height: 56,
    },
  });
};

