import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';
import { ClueType } from '../types/game.types';

// Helper to get clue type icon
const getClueIcon = (type: ClueType) => {
  switch (type) {
    case 'FOOTPRINT': return '👣';
    case 'WITNESS_STATEMENT': return '💬';
    case 'CCTV_FOOTAGE': return '📹';
    case 'MISSING_KEY': return '🔑';
    case 'SUSPICIOUS_BEHAVIOR': return '👀';
    case 'TIMELINE_EVENT': return '⏰';
    default: return '📝';
  }
};

export const ClueScreen: React.FC = () => {
  const { currentStory, currentClueIndex, nextClue, currentRound } = useGameStore();
  const { appTheme, isDark } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const [typedText, setTypedText] = useState('');
  
  const currentClue = currentStory ? currentStory.clues[currentClueIndex] : null;
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);

  // Typewriter effect for displaying clues
  useEffect(() => {
    if (!currentClue) {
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
    }, 20); // 20ms per character for organic reading speed

    return () => clearInterval(interval);
  }, [currentClue]);

  if (!currentStory) return null;

  return (
    <ScreenWrapper role="LOBBY">
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.roundBadgeContainer}>
            <Text style={styles.roundBadge}>ROUND {currentRound}</Text>
          </View>
          <Text style={[styles.title, { color: roleColors.text }]}>CRITICAL CLUE</Text>
          <Text style={styles.subtitle}>Evidence card {currentClueIndex + 1} of {currentStory.clues.length}</Text>
        </View>

        {/* Progress Dots Indicator */}
        <View style={styles.dotsRow}>
          {currentStory.clues.map((_, i) => {
            const active = i === currentClueIndex;
            const past = i < currentClueIndex;
            return (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor: active
                      ? appTheme.colors.accentCyan
                      : past
                      ? roleColors.primary
                      : roleColors.inputBorder,
                    width: active ? 22 : 10,
                  },
                ]}
              />
            );
          })}
        </View>

        <View style={styles.clueArea}>
          <Card role="DETECTIVE" style={styles.clueCard}>
            {currentClue && (
              <Text style={styles.clueTypeIcon}>
                {getClueIcon(currentClue.type as ClueType)} {currentClue.type}
              </Text>
            )}
            <Text style={styles.clueText}>{typedText}</Text>
          </Card>
        </View>

        <View style={styles.footer}>
          <Text style={styles.instruction}>
            Read the clue aloud to all suspects. Discuss its relevance before moving forward.
          </Text>

          <Button
            title={
              currentClueIndex < currentStory.clues.length - 1
                ? "NEXT CRITICAL CLUE"
                : "PROCEED TO DEBATE"
            }
            variant="accent"
            onPress={nextClue}
            style={styles.actionButton}
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      paddingVertical: theme.spacing.md,
    },
    header: {
      alignItems: 'center',
      marginVertical: theme.spacing.md,
    },
    roundBadgeContainer: {
      backgroundColor: isDark ? 'rgba(99, 102, 241, 0.15)' : '#e0e7ff',
      paddingVertical: 5,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : '#c7d2fe',
      marginBottom: theme.spacing.sm,
    },
    roundBadge: {
      fontSize: 10,
      fontWeight: '900',
      color: isDark ? '#818cf8' : '#4f46e5',
      letterSpacing: 2,
    },
    title: {
      fontSize: 22,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    subtitle: {
      fontSize: 11,
      fontWeight: 'bold',
      color: theme.colors.textSecondary,
      letterSpacing: 0.5,
      marginTop: 4,
      textAlign: 'center',
    },
    dotsRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: theme.spacing.md,
      gap: 8,
    },
    dot: {
      height: 10,
      borderRadius: 5,
    },
    clueArea: {
      flex: 1,
      justifyContent: 'center',
    },
    clueCard: {
      minHeight: 180,
      justifyContent: 'center',
      paddingVertical: theme.spacing.xl,
    },
    clueTypeIcon: {
      color: theme.colors.roles.DETECTIVE.text,
      fontSize: 28,
      textAlign: 'center',
      marginBottom: theme.spacing.sm,
    },
    clueText: {
      color: theme.colors.roles.DETECTIVE.text,
      fontSize: 17,
      lineHeight: 25,
      fontWeight: '700',
      textAlign: 'center',
    },
    footer: {
      marginTop: 'auto',
      paddingHorizontal: theme.spacing.xs,
    },
    instruction: {
      fontSize: 12,
      fontWeight: '600',
      textAlign: 'center',
      lineHeight: 18,
      marginBottom: theme.spacing.md,
      color: roleColors.textSecondary,
    },
    actionButton: {
      height: 56,
    },
  });
};
