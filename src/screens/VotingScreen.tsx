import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, Pressable, FlatList, Animated } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { theme, AppTheme } from '../styles/theme';

export const VotingScreen: React.FC = () => {
  const { players, votePlayerIndex, castVote, bribeAccepted, assignedRoles } = useGameStore();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(null);
  const { appTheme, isDark } = useAppTheme();

  const currentVoter = players[votePlayerIndex];
  const currentVoterRole = currentVoter ? assignedRoles[currentVoter.id] : null;
  const suspects = players.filter((p) => p.id !== currentVoter?.id);
  const isDetective = currentVoterRole === 'DETECTIVE';

  const lobbyColors = appTheme.colors.roles.LOBBY;
  const detectiveColors = appTheme.colors.roles.DETECTIVE;
  const styles = React.useMemo(() => getStyles(appTheme, isDark, detectiveColors), [appTheme, isDark, detectiveColors]);

  // Player avatar color palette — each player gets a distinct hue
  const avatarColors = [
    '#ef4444', '#f97316', '#eab308', '#22c55e',
    '#06b6d4', '#8b5cf6', '#ec4899', '#14b8a6',
  ];
  const getAvatarColor = (idx: number) => avatarColors[idx % avatarColors.length];

  // Lock progress animations
  const unlockProgress = useRef(new Animated.Value(0)).current;
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleUnlockIn = () => {
    setIsUnlocking(true);
    Animated.timing(unlockProgress, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: false,
    }).start();

    unlockTimer.current = setTimeout(() => {
      setIsUnlocked(true);
      setIsUnlocking(false);
    }, 1000);
  };

  const handleUnlockOut = () => {
    setIsUnlocking(false);
    if (!isUnlocked) {
      Animated.timing(unlockProgress, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }).start();
      if (unlockTimer.current) {
        clearTimeout(unlockTimer.current);
      }
    }
  };

  const handleCastVote = () => {
    if (!selectedSuspectId) return;
    
    setIsUnlocked(false);
    setSelectedSuspectId(null);
    unlockProgress.setValue(0);
    castVote(selectedSuspectId);
  };

  const widthInterpolate = unlockProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <ScreenWrapper role={isUnlocked ? 'DETECTIVE' : 'LOBBY'} style={styles.centerContainer}>
      {!isUnlocked ? (
        <View style={styles.passContainer}>
          <Text style={styles.passLabel}>PASS DEVICE TO ACCUSE</Text>
          <Text style={styles.playerName}>{currentVoter?.name}</Text>

          <Card role="LOBBY" style={styles.lockCard}>
            <Text style={styles.lockText}>
              Ensure complete secrecy. Secure scan required to access the accusation ballot.
            </Text>
            <View style={styles.progressBarBg}>
              <Animated.View style={[styles.progressBar, { width: widthInterpolate }]} />
            </View>
          </Card>

          <Pressable
            onPressIn={handleUnlockIn}
            onPressOut={handleUnlockOut}
            style={({ pressed }) => {
              const baseStyle = {
                marginTop: theme.spacing.xl,
                paddingVertical: theme.spacing.lg,
                paddingHorizontal: theme.spacing.xxl,
                borderRadius: theme.borderRadius.xl,
                backgroundColor: lobbyColors.surface,
                alignItems: 'center' as const,
                justifyContent: 'center' as const,
                width: '85%' as const,
                borderWidth: 2,
                borderTopWidth: 2,
                borderLeftWidth: 2,
                borderBottomWidth: 5,
                borderRightWidth: 5,
                borderColor: lobbyColors.primary,
                borderTopColor: lobbyColors.highlight,
                borderLeftColor: lobbyColors.highlight,
                borderBottomColor: lobbyColors.bevel,
                borderRightColor: lobbyColors.bevel,
                ...theme.clay.outerShadow,
              };

              if (pressed || isUnlocking) {
                return [
                  baseStyle,
                  {
                    borderTopWidth: 5,
                    borderLeftWidth: 5,
                    borderBottomWidth: 2,
                    borderRightWidth: 2,
                    transform: [{ translateY: 3 }],
                    backgroundColor: lobbyColors.inputBg,
                  }
                ];
              }

              return baseStyle;
            }}
          >
            <Text style={styles.scannerText}>
              {isUnlocking ? 'AUTHENTICATING...' : 'HOLD BIOMETRIC TO UNLOCK'}
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.voteContainer}>
          <Text style={styles.greeting}>SECRET ACCUSATION BALLOT</Text>
          <Text style={styles.voterTag}>Voter: {currentVoter?.name}</Text>

          {/* Detective bribe alert — shown ONLY to the Detective when a bribe was accepted */}
          {isDetective && bribeAccepted && (
            <View style={[styles.bribeAlert, {
              backgroundColor: isDark ? 'rgba(239,68,68,0.15)' : '#fee2e2',
              borderColor: isDark ? '#ef4444' : '#fca5a5',
            }]}>
              <Text style={[styles.bribeAlertTitle, { color: isDark ? '#fca5a5' : '#b91c1c' }]}>
                🚨 CLASSIFIED INTELLIGENCE
              </Text>
              <Text style={[styles.bribeAlertText, { color: isDark ? '#fecaca' : '#7f1d1d' }]}>
                A bribe was secretly accepted. One player has joined the Thief as their Accomplice.
                They will vote to protect the Thief. Scrutinize contradictions closely.
              </Text>
            </View>
          )}

          <Text style={styles.instruction}>
            Who stole the millions? Choose one suspect:
          </Text>

          <View style={styles.listWrapper}>
            <FlatList
              data={suspects}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => {
                const isSelected = selectedSuspectId === item.id;
                const playerIdx = players.findIndex(p => p.id === item.id);
                const avatarColor = getAvatarColor(playerIdx);
                const initials = item.name.slice(0, 2).toUpperCase();
                return (
                  <Pressable
                    onPress={() => setSelectedSuspectId(item.id)}
                    style={[
                      styles.suspectRow,
                      isSelected && styles.suspectRowSelected,
                    ]}
                  >
                    {/* Avatar circle with initials */}
                    <View style={[styles.avatarCircle, {
                      backgroundColor: avatarColor,
                      opacity: isSelected ? 1 : 0.7,
                    }]}>
                      <Text style={styles.avatarInitials}>{initials}</Text>
                    </View>

                    <Text style={[styles.suspectName, isSelected && { color: detectiveColors.text }]}>
                      {item.name}
                    </Text>
                    <View style={[
                      styles.radioCircle,
                      isSelected && styles.radioCircleSelected,
                    ]}>
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </Pressable>
                );
              }}
              showsVerticalScrollIndicator={false}
            />
          </View>

          <Button
            title="CONFIRM SECRET VOTE"
            variant="accent"
            disabled={!selectedSuspectId}
            onPress={handleCastVote}
            style={styles.doneButton}
          />
        </View>
      )}
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean, detectiveColors: any) => {
  const lobbyColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    centerContainer: {
      justifyContent: 'center',
    },
    passContainer: {
      alignItems: 'center',
    },
    passLabel: {
      color: theme.colors.textSecondary,
      fontSize: 13,
      fontWeight: '900',
      letterSpacing: 2,
    },
    playerName: {
      color: lobbyColors.text,
      fontSize: 32,
      fontWeight: '900',
      marginVertical: theme.spacing.md,
      letterSpacing: 1,
    },
    lockCard: {
      alignItems: 'center',
      marginHorizontal: theme.spacing.xs,
    },
    lockText: {
      color: theme.colors.textSecondary,
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 22,
      marginBottom: theme.spacing.lg,
    },
    progressBarBg: {
      height: 8,
      backgroundColor: lobbyColors.inputBg,
      width: '100%',
      borderRadius: theme.borderRadius.sm,
      overflow: 'hidden',
    },
    progressBar: {
      height: '100%',
      backgroundColor: theme.colors.accentCyan,
      borderRadius: theme.borderRadius.sm,
    },
    scannerText: {
      color: lobbyColors.text,
      fontWeight: '900',
      fontSize: 15,
      letterSpacing: 1.5,
    },
    voteContainer: {
      flex: 1,
      alignItems: 'center',
      width: '100%',
    },
    greeting: {
      color: detectiveColors.text,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 3,
    },
    voterTag: {
      color: theme.colors.textPrimary,
      fontSize: 18,
      fontWeight: 'bold',
      marginTop: 4,
      marginBottom: theme.spacing.md,
    },
    instruction: {
      color: detectiveColors.textSecondary,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: theme.spacing.md,
      lineHeight: 20,
    },
    listWrapper: {
      flex: 1,
      width: '100%',
    },
    suspectRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: detectiveColors.surface,
      borderColor: detectiveColors.primary,
      borderWidth: 2,
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderBottomWidth: 4,
      borderRightWidth: 4,
      borderTopColor: detectiveColors.highlight,
      borderLeftColor: detectiveColors.highlight,
      borderBottomColor: detectiveColors.bevel,
      borderRightColor: detectiveColors.bevel,
      borderRadius: theme.borderRadius.md,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      marginVertical: 6,
      ...theme.clay.outerShadow,
    },
    suspectRowSelected: {
      backgroundColor: isDark ? 'rgba(56, 189, 248, 0.15)' : '#bae6fd',
      borderTopWidth: 4,
      borderLeftWidth: 4,
      borderBottomWidth: 2,
      borderRightWidth: 2,
      transform: [{ translateY: 2 }],
    },
    suspectName: {
      color: detectiveColors.textSecondary,
      fontSize: 17,
      fontWeight: '900',
    },
    radioCircle: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2.5,
      borderColor: detectiveColors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioCircleSelected: {
      borderColor: detectiveColors.text,
    },
    radioInner: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: detectiveColors.text,
    },
    doneButton: {
      width: '100%',
      height: 56,
      marginVertical: theme.spacing.md,
    },
    bribeAlert: {
      width: '100%',
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      borderWidth: 2,
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderBottomWidth: 4,
      borderRightWidth: 4,
      marginVertical: theme.spacing.sm,
      alignItems: 'center',
    },
    bribeAlertTitle: {
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 1.5,
      marginBottom: 4,
      textAlign: 'center',
    },
    bribeAlertText: {
      fontSize: 12,
      fontWeight: '600',
      lineHeight: 18,
      textAlign: 'center',
    },
    avatarCircle: {
      width: 38,
      height: 38,
      borderRadius: 19,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: theme.spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    avatarInitials: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
  });
};
