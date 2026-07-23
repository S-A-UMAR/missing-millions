import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';
import { ClueType } from '../types/game.types';

export const TruthReplayScreen: React.FC = () => {
  const {
    players,
    assignedRoles,
    currentStory,
    thiefAction,
    thiefCaught,
    votedOutPlayerId,
    framedPlayerId,
    accompliceId,
    nextFromTruthReplay,
  } = useGameStore();

  const [step, setStep] = useState(0);
  const { appTheme, isDark } = useAppTheme();

  const thiefId = Object.keys(assignedRoles).find((pid) => assignedRoles[pid] === 'THIEF') || '';
  const thief = players.find((p) => p.id === thiefId);
  const eliminated = players.find((p) => p.id === votedOutPlayerId);
  const framedPlayer = players.find((p) => p.id === framedPlayerId);
  const accomplice = players.find((p) => p.id === accompliceId);

  const activeRole = thiefCaught ? 'DETECTIVE' : 'THIEF';
  const activeRoleColors = appTheme.colors.roles[activeRole];
  const styles = React.useMemo(() => getStyles(appTheme, isDark, activeRoleColors), [appTheme, isDark, activeRoleColors]);

  // Helper to get role emoji
  const getRoleEmoji = (role: string) => {
    switch (role) {
      case 'THIEF': return '👤';
      case 'DETECTIVE': return '🔍';
      case 'WITNESS': return '👁️';
      default: return '💼';
    }
  };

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

  // Build events array with all new details
  const events = [
    {
      icon: '📖',
      heading: 'The Case Briefing',
      body: currentStory?.description || 'The heist scenario outline details.',
    },
    {
      icon: '🎭',
      heading: 'All Secret Roles Revealed',
      body: players.map(p => 
        `${getRoleEmoji(assignedRoles[p.id])} ${p.name}: ${assignedRoles[p.id]}`
      ).join('\n'),
    },
    {
      icon: '📍',
      heading: 'Alibis & Locations',
      body: players.map(p => 
        `${p.name} was at ${p.assignedLocation?.name}: ${p.assignedLocation?.description}`
      ).join('\n'),
    },
    ...(currentStory?.clues.map((clue, i) => ({
      icon: getClueIcon(clue.type as ClueType),
      heading: `Clue #${i + 1} Briefing`,
      body: `Type: ${clue.type}
"${clue.text}"
Clue was ${clue.isGenuine ? 'GENUINE ✅' : 'MISLEADING ❌'}`,
    })) || []),
    {
      icon: '🗡️',
      heading: 'The Thief\'s Secret Move',
      body: (() => {
        let actionText = `Thief ${thief?.name} chose to: "${thiefAction || 'STEAL (Lay Low)'}"`;
        
        if (thiefAction === 'FRAME_PLAYER' && framedPlayer) {
          actionText += `\nFramed Player: ${framedPlayer.name}`;
        } else if (thiefAction === 'RECRUIT_ACCOMPLICE' && accomplice) {
          actionText += `\nRecruited Accomplice: ${accomplice.name}`;
        }
        
        return actionText;
      })(),
    },
    {
      icon: '🗳️',
      heading: 'Ballot Decision',
      body: eliminated
        ? `Suspect ${eliminated.name} received the majority of accusations.`
        : 'No majority was reached during the voting round.',
    },
    {
      icon: thiefCaught ? '⚖️' : '🕵️‍♂️',
      heading: thiefCaught ? 'Case Closed' : 'Heist Successful',
      body: thiefCaught
        ? `Investigators caught ${thief?.name}! The millions are safe!`
        : `Thief ${thief?.name} successfully evaded justice! Case remains open!`,
    },
  ];

  const isLastStep = step === events.length - 1;

  return (
    <ScreenWrapper role="LOBBY">
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>TRUTH RECONSTRUCTION</Text>
          <Text style={styles.subtitle}>Chronological audit of the heist</Text>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>
              STEP {step + 1} OF {events.length}
            </Text>
          </View>
        </View>

        {/* Timeline dots indicators */}
        <View style={styles.timelineDotsRow}>
          {events.map((_, idx) => {
            const isCompleted = idx < step;
            const isActive = idx === step;
            return (
              <View
                key={idx}
                style={[
                  styles.dot,
                  isActive && styles.dotActive,
                  isCompleted && styles.dotCompleted,
                ]}
              />
            );
          })}
        </View>

        {/* Highlighted Event detail card */}
        <Card role={activeRole} style={styles.eventCard}>
          <Text style={styles.eventIcon}>{events[step].icon}</Text>
          <Text style={styles.eventHeading}>{events[step].heading}</Text>
          <Text style={styles.eventBody}>{events[step].body}</Text>
        </Card>

        <View style={styles.controlsRow}>
          {step > 0 && (
            <Button
              title="← BACK"
              variant="secondary"
              onPress={() => setStep((s) => s - 1)}
              style={styles.halfButton}
            />
          )}
          <Button
            title={isLastStep ? "SCOREBOARD" : "NEXT →"}
            variant={isLastStep ? "accent" : "primary"}
            onPress={isLastStep ? nextFromTruthReplay : () => setStep((s) => s + 1)}
            style={[styles.halfButton, step === 0 && styles.fullButton]}
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean, activeRoleColors: any) => {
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
    title: {
      fontSize: 20,
      fontWeight: '900',
      color: roleColors.text,
      letterSpacing: 1.5,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 12,
      fontWeight: 'bold',
      color: theme.colors.textSecondary,
      letterSpacing: 0.5,
      marginTop: 4,
    },
    badgeContainer: {
      backgroundColor: isDark ? 'rgba(99, 102, 241, 0.15)' : '#e0e7ff',
      paddingVertical: 4,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : '#c7d2fe',
      marginTop: theme.spacing.sm,
    },
    badgeText: {
      fontSize: 10,
      fontWeight: '900',
      color: isDark ? '#818cf8' : '#4f46e5',
      letterSpacing: 1.5,
    },
    timelineDotsRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: theme.spacing.md,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: isDark ? '#334155' : '#cbd5e1',
      marginHorizontal: 5,
    },
    dotActive: {
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: theme.colors.accentCyan,
      borderWidth: 2.5,
      borderColor: isDark ? '#1e1b2e' : '#ffffff',
    },
    dotCompleted: {
      backgroundColor: theme.colors.roles.LOBBY.primary,
    },
    eventCard: {
      alignItems: 'center',
      paddingVertical: theme.spacing.xl,
      minHeight: 200,
      justifyContent: 'center',
    },
    eventIcon: {
      fontSize: 48,
      marginBottom: theme.spacing.md,
    },
    eventHeading: {
      fontSize: 22,
      fontWeight: '900',
      color: activeRoleColors.text,
      textAlign: 'center',
      marginBottom: theme.spacing.md,
    },
    eventBody: {
      fontSize: 15,
      fontWeight: '700',
      color: activeRoleColors.textSecondary,
      textAlign: 'left',
      lineHeight: 22,
      paddingHorizontal: theme.spacing.sm,
    },
    controlsRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 'auto',
      marginBottom: theme.spacing.sm,
    },
    halfButton: {
      flex: 1,
      height: 56,
      marginHorizontal: 4,
    },
    fullButton: {
      flex: 1,
    },
  });
};
