import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import Svg, { Rect, Line, Path, Text as SvgText } from 'react-native-svg';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

export const StoryIntroScreen: React.FC = () => {
  const { currentStory, currentRound, nextFromStoryIntro } = useGameStore();
  const { appTheme, isDark } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);

  if (!currentStory) return null;

  return (
    <ScreenWrapper role="LOBBY">
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>ROUND {currentRound}</Text>
          </View>
          <Text style={[styles.title, { color: roleColors.text }]}>THE CASE DOSSIER</Text>
          <Text style={styles.subtitle}>Read this scenario brief aloud to the group</Text>
        </View>

        {/* Case brief file graphic (Envelope style SVG) */}
        <View style={styles.graphicContainer}>
          <Svg height="110" width="130" viewBox="0 0 100 80">
            {/* Folder body */}
            <Path
              d="M 10 15 L 40 15 L 48 23 L 90 23 L 90 70 L 10 70 Z"
              fill="#fef08a"
              stroke="#ca8a04"
              strokeWidth="3.5"
            />
            {/* Document sheet peek */}
            <Rect x="20" y="10" width="60" height="40" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
            <Line x1="30" y1="20" x2="70" y2="20" stroke="#cbd5e1" strokeWidth="2.5" />
            <Line x1="30" y1="28" x2="60" y2="28" stroke="#cbd5e1" strokeWidth="2.5" />
            {/* Classified Stamp */}
            <Rect x="52" y="44" width="30" height="15" rx="3" fill="none" stroke="#ef4444" strokeWidth="2" transform="rotate(-12 67 51)" />
            <SvgText x="67" y="55" fill="#ef4444" fontSize="6" fontWeight="bold" textAnchor="middle" transform="rotate(-12 67 51)">
              CLASSIFIED
            </SvgText>
          </Svg>
        </View>

        <Card role="LOBBY" style={styles.briefCard}>
          <Text style={styles.briefHeading}>{currentStory.title}</Text>
          <View style={[styles.divider, { backgroundColor: roleColors.divider }]} />
          <Text style={styles.briefDescription}>{currentStory.description}</Text>
        </Card>

        <View style={styles.footer}>
          <Text style={[styles.instruction, { color: roleColors.textSecondary }]}>
            Ensure all suspects are listening. Once everyone is briefed, unlock the sequential clues.
          </Text>
          <Button
            title="UNCOVER CRITICAL CLUES →"
            variant="accent"
            onPress={nextFromStoryIntro}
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
    badgeContainer: {
      backgroundColor: isDark ? 'rgba(99, 102, 241, 0.15)' : '#e0e7ff',
      paddingVertical: 5,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : '#c7d2fe',
      marginBottom: theme.spacing.sm,
    },
    badgeText: {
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
    graphicContainer: {
      alignItems: 'center',
      marginVertical: theme.spacing.sm,
    },
    briefCard: {
      paddingVertical: theme.spacing.xl,
    },
    briefHeading: {
      fontSize: 18,
      fontWeight: '900',
      color: roleColors.text,
      textAlign: 'center',
      marginBottom: theme.spacing.sm,
    },
    divider: {
      height: 1,
      width: '100%',
      marginVertical: theme.spacing.sm,
    },
    briefDescription: {
      fontSize: 15,
      fontWeight: '700',
      color: theme.colors.textSecondary,
      textAlign: 'center',
      lineHeight: 22,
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
    },
    actionButton: {
      height: 56,
    },
  });
};
