import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Pressable, ActivityIndicator, Animated, ScrollView } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAppTheme } from '../context/ThemeContext';
import { theme, AppTheme } from '../styles/theme';
import { ThiefAction } from '../types/game.types';

export const SecretActionScreen: React.FC = () => {
  const {
    players, assignedRoles, setThiefAction,
    bribeOfferedToId, acceptBribe, declineBribe,
    currentStory,
  } = useGameStore();
  const [playerIdx, setPlayerIdx] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [selectedAction, setSelectedAction] = useState<ThiefAction | null>(null);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [bribeDecision, setBribeDecision] = useState<'PENDING' | 'ACCEPTED' | 'DECLINED' | null>(null);
  const { appTheme, isDark } = useAppTheme();
  
  // Dummy screen states
  const [dummyLoading, setDummyLoading] = useState(true);
  const [dummyStatus, setDummyStatus] = useState('Initializing encryption keys...');

  const currentPlayer = players[playerIdx];
  const isThief = currentPlayer ? assignedRoles[currentPlayer.id] === 'THIEF' : false;
  const isBribeTarget = bribeOfferedToId !== null && currentPlayer?.id === bribeOfferedToId;
  const otherPlayers = players.filter(p => p.id !== currentPlayer?.id);
  
  // Thief player (for bribe reveal)
  const thiefId = Object.keys(assignedRoles).find(pid => assignedRoles[pid] === 'THIEF') || '';
  const thiefPlayer = players.find(p => p.id === thiefId);

  const lobbyColors = appTheme.colors.roles.LOBBY;
  const thiefColors = appTheme.colors.roles.THIEF;
  const innocentColors = appTheme.colors.roles.INNOCENT;
  const styles = React.useMemo(() => getStyles(appTheme, isDark, thiefColors, innocentColors), [appTheme, isDark, thiefColors, innocentColors]);

  // Hold-to-unlock animations
  const unlockProgress = useRef(new Animated.Value(0)).current;
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Status message rotation for dummy players to look authentic
  useEffect(() => {
    if (!isUnlocked || isThief) return;

    setDummyLoading(true);
    setDummyStatus('Connecting to secure node logs...');

    const timer1 = setTimeout(() => {
      setDummyStatus('Scanning fingerprint override cards...');
    }, 1200);

    const timer2 = setTimeout(() => {
      setDummyStatus('Database scan complete. Safe is encrypted.');
      setDummyLoading(false);
    }, 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isUnlocked, playerIdx, isThief]);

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

  const handleActionComplete = () => {
    const nextIdx = playerIdx + 1;
    setIsUnlocked(false);
    unlockProgress.setValue(0);
    setSelectedAction(null);
    setSelectedTargetId(null);
    setBribeDecision(null);
    
    if (nextIdx < players.length) {
      setPlayerIdx(nextIdx);
    } else {
      setThiefAction(selectedAction || 'STEAL', selectedTargetId || undefined);
    }
  };

  const handleBribeAccept = () => {
    acceptBribe();
    setBribeDecision('ACCEPTED');
  };

  const handleBribeDecline = () => {
    declineBribe();
    setBribeDecision('DECLINED');
  };

  const selectThiefAction = (action: ThiefAction) => {
    setSelectedAction(action);
    if (action !== 'FRAME_PLAYER' && action !== 'RECRUIT_ACCOMPLICE') {
      setSelectedTargetId(null);
    }
  };

  const isReadyToSubmit = () => {
    if (!selectedAction) return false;
    if (selectedAction === 'FRAME_PLAYER' || selectedAction === 'RECRUIT_ACCOMPLICE') {
      return selectedTargetId !== null;
    }
    return true;
  };

  const widthInterpolate = unlockProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <ScreenWrapper role={isUnlocked ? (isThief ? 'THIEF' : 'INNOCENT') : 'LOBBY'} style={styles.centerContainer}>
      {!isUnlocked ? (
        <View style={styles.passContainer}>
          <Text style={styles.passLabel}>PASS DEVICE FOR SECRET ACTION</Text>
          <Text style={styles.playerName}>{currentPlayer?.name}</Text>

          <Card role="LOBBY" style={styles.lockCard}>
            <Text style={styles.lockText}>
              Every suspect must complete their secure action phase. Scanner hold required.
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
              {isUnlocking ? 'DECRYPTING BIOMETRICS...' : 'HOLD BIOMETRIC TO UNLOCK'}
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.actionContainer}>
          <Text style={styles.greeting}>CLASSIFIED LOG ENCRYPTION</Text>
          <Text style={styles.playerTag}>User: {currentPlayer?.name}</Text>

          {isThief ? (
            <ScrollView style={{ width: '100%' }}>
              <View style={styles.thiefContent}>
                <Text style={styles.thiefInstruction}>
                  Execute one secret heist action to mislead investigators:
                </Text>

                <Pressable
                  onPress={() => selectThiefAction('STEAL')}
                  style={[
                    styles.actionButtonCard,
                    selectedAction === 'STEAL' && styles.actionButtonSelected,
                  ]}
                >
                  <Text style={styles.actionButtonTitle}>🌫️ Lay Low & Escape</Text>
                  <Text style={styles.actionButtonDesc}>
                    Keep a low profile. Hope investigators don't find decisive evidence.
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => selectThiefAction('DESTROY_EVIDENCE')}
                  style={[
                    styles.actionButtonCard,
                    selectedAction === 'DESTROY_EVIDENCE' && styles.actionButtonSelected,
                  ]}
                >
                  <Text style={styles.actionButtonTitle}>🔥 Destroy Evidence</Text>
                  <Text style={styles.actionButtonDesc}>
                    Eliminate one clue from the investigation — permanently.
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => selectThiefAction('FRAME_PLAYER')}
                  style={[
                    styles.actionButtonCard,
                    selectedAction === 'FRAME_PLAYER' && styles.actionButtonSelected,
                  ]}
                >
                  <Text style={styles.actionButtonTitle}>🎭 Frame Someone</Text>
                  <Text style={styles.actionButtonDesc}>
                    Plant extra suspicion on a suspect — they get one extra vote against them.
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => selectThiefAction('RECRUIT_ACCOMPLICE')}
                  style={[
                    styles.actionButtonCard,
                    selectedAction === 'RECRUIT_ACCOMPLICE' && styles.actionButtonSelected,
                  ]}
                >
                  <Text style={styles.actionButtonTitle}>💰 Send Bribe Offer</Text>
                  <Text style={styles.actionButtonDesc}>
                    Choose someone to secretly bribe. They will receive a classified offer on their turn.
                    If they accept, they become your Accomplice and share in your escape.
                  </Text>
                </Pressable>

                {(selectedAction === 'FRAME_PLAYER' || selectedAction === 'RECRUIT_ACCOMPLICE') && (
                  <View style={styles.targetSelectionContainer}>
                    <Text style={styles.targetLabel}>
                      {selectedAction === 'FRAME_PLAYER' ? 'Who do you want to frame?' : 'Who receives the bribe?'}
                    </Text>
                    {otherPlayers.map(player => (
                      <Pressable
                        key={player.id}
                        onPress={() => setSelectedTargetId(player.id)}
                        style={[
                          styles.targetButton,
                          selectedTargetId === player.id && styles.targetButtonSelected,
                        ]}
                      >
                        <Text style={styles.targetButtonText}>{player.name}</Text>
                      </Pressable>
                    ))}
                  </View>
                )}

                <Button
                  title="SUBMIT SECURED MOVE"
                  variant="danger"
                  disabled={!isReadyToSubmit()}
                  onPress={handleActionComplete}
                  style={styles.doneButton}
                />
              </View>
            </ScrollView>
          ) : isBribeTarget && bribeDecision === null ? (
            // ─── Bribe Decision Screen ───
            <ScrollView style={{ width: '100%' }}>
              <View style={styles.thiefContent}>
                <Card role="THIEF" style={[styles.loaderCard, { minHeight: 0, paddingVertical: 20 }]}>
                  <Text style={{ fontSize: 36, marginBottom: 10 }}>💼</Text>
                  <Text style={[styles.thiefInstruction, { fontSize: 16 }]}>
                    ⚠️ CLASSIFIED OFFER
                  </Text>
                  <Text style={[styles.actionButtonDesc, { color: thiefColors.textSecondary, textAlign: 'center', lineHeight: 22 }]}>
                    Someone has secretly passed you a briefcase containing{' '}
                    <Text style={{ fontWeight: '900', color: thiefColors.text }}>₦1,000,000</Text>.{
                    " "}If you accept, you will learn who the Thief is and must help them escape.
                    If you refuse, you receive a secret clue to help catch the Thief.
                  </Text>
                </Card>

                <Button
                  title="💰 ACCEPT — Join the Thief"
                  variant="danger"
                  onPress={handleBribeAccept}
                  style={[styles.doneButton, { marginTop: 12 }]}
                />
                <Button
                  title="🚫 DECLINE — Stay Loyal"
                  variant="accent"
                  onPress={handleBribeDecline}
                  style={[styles.doneButton, { marginTop: 8 }]}
                />
              </View>
            </ScrollView>
          ) : isBribeTarget && bribeDecision === 'ACCEPTED' ? (
            // ─── Accepted ───
            <View style={styles.dummyContent}>
              <Card role="THIEF" style={[styles.loaderCard, { minHeight: 0 }]}>
                <Text style={{ fontSize: 36, marginBottom: 8 }}>🤝</Text>
                <Text style={[styles.loaderStatus, { color: thiefColors.text }]}>
                  Deal accepted. The Thief is{' '}
                  <Text style={{ fontWeight: '900' }}>{thiefPlayer?.name || 'Unknown'}</Text>.
                  Protect them during the vote. You win if they escape!
                </Text>
              </Card>
              <Button
                title="LOCK & CONTINUE"
                variant="danger"
                onPress={handleActionComplete}
                style={styles.doneButton}
              />
            </View>
          ) : isBribeTarget && bribeDecision === 'DECLINED' ? (
            // ─── Declined ───
            <View style={styles.dummyContent}>
              <Card role="WITNESS" style={[styles.loaderCard, { minHeight: 0 }]}>
                <Text style={{ fontSize: 36, marginBottom: 8 }}>🚫</Text>
                <Text style={[styles.loaderStatus, { color: innocentColors.text }]}>
                  You rejected the bribe.{" "}Bonus clue:{" "}
                  <Text style={{ fontStyle: 'italic', fontWeight: '700' }}>
                    {"\"The person who offered the bribe was near the crime scene during the heist.\""}
                  </Text>
                </Text>
              </Card>
              <Button
                title="LOCK & CONTINUE"
                variant="accent"
                onPress={handleActionComplete}
                style={styles.doneButton}
              />
            </View>
          ) : (
            <View style={styles.dummyContent}>
              <Card role="INNOCENT" style={styles.loaderCard}>
                {dummyLoading ? (
                  <ActivityIndicator size="large" color={innocentColors.primary} />
                ) : (
                  <Text style={styles.checkIcon}>✔</Text>
                )}
                <Text style={styles.loaderStatus}>{dummyStatus}</Text>
              </Card>

              <Button
                title="FINISH SECURE STEP"
                variant="accent"
                disabled={dummyLoading}
                onPress={handleActionComplete}
                style={styles.doneButton}
              />
            </View>
          )}
        </View>
      )}
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean, thiefColors: any, innocentColors: any) => {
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
      textAlign: 'center',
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
    actionContainer: {
      alignItems: 'center',
      width: '100%',
    },
    greeting: {
      color: theme.colors.textSecondary,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 3,
    },
    playerTag: {
      color: theme.colors.textPrimary,
      fontSize: 18,
      fontWeight: 'bold',
      marginTop: 4,
      marginBottom: theme.spacing.md,
    },
    thiefContent: {
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.md,
    },
    thiefInstruction: {
      color: thiefColors.text,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: theme.spacing.lg,
      lineHeight: 22,
    },
    actionButtonCard: {
      width: '100%',
      backgroundColor: thiefColors.surface,
      borderColor: thiefColors.primary,
      borderWidth: 2,
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderBottomWidth: 4,
      borderRightWidth: 4,
      borderTopColor: thiefColors.highlight,
      borderLeftColor: thiefColors.highlight,
      borderBottomColor: thiefColors.bevel,
      borderRightColor: thiefColors.bevel,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginVertical: 6,
      ...theme.clay.outerShadow,
    },
    actionButtonSelected: {
      backgroundColor: isDark ? 'rgba(248, 113, 113, 0.15)' : '#ffcdd2',
      borderTopWidth: 4,
      borderLeftWidth: 4,
      borderBottomWidth: 2,
      borderRightWidth: 2,
      transform: [{ translateY: 2 }],
    },
    actionButtonTitle: {
      color: thiefColors.text,
      fontSize: 18,
      fontWeight: '900',
      marginBottom: 4,
    },
    actionButtonDesc: {
      color: thiefColors.textSecondary,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 18,
    },
    targetSelectionContainer: {
      width: '100%',
      marginTop: theme.spacing.lg,
    },
    targetLabel: {
      color: thiefColors.text,
      fontSize: 16,
      fontWeight: '800',
      marginBottom: theme.spacing.md,
      textAlign: 'center',
    },
    targetButton: {
      width: '100%',
      backgroundColor: thiefColors.surface,
      borderColor: thiefColors.divider,
      borderWidth: 2,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginVertical: 4,
    },
    targetButtonSelected: {
      backgroundColor: isDark ? 'rgba(248, 113, 113, 0.2)' : '#ffcdd2',
      borderColor: thiefColors.primary,
    },
    targetButtonText: {
      color: thiefColors.text,
      fontSize: 16,
      fontWeight: '800',
      textAlign: 'center',
    },
    dummyContent: {
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.md,
    },
    loaderCard: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: theme.spacing.xxl,
      minHeight: 200,
      justifyContent: 'center',
    },
    checkIcon: {
      fontSize: 48,
      color: theme.colors.roles.WITNESS.primary,
      fontWeight: '900',
      marginBottom: theme.spacing.md,
    },
    loaderStatus: {
      color: innocentColors.text,
      fontSize: 15,
      fontWeight: '700',
      textAlign: 'center',
      marginTop: theme.spacing.md,
      lineHeight: 22,
    },
    doneButton: {
      width: '100%',
      height: 56,
      marginTop: theme.spacing.xl,
    },
  });
};
