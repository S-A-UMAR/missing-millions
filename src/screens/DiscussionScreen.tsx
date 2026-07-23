import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StyleSheet, Text, View, Animated, Vibration, ScrollView,
  Pressable, Modal, TouchableOpacity,
} from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

type Tab = 'TIMER' | 'CLUES' | 'MAP';

export const DiscussionScreen: React.FC = () => {
  const {
    gameSettings, endDiscussion,
    currentStory, players, randomEventText,
    alibiLog, logAlibi,
  } = useGameStore();

  const [timeLeft, setTimeLeft] = useState(gameSettings.timer);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('TIMER');
  const [showRandomEvent, setShowRandomEvent] = useState(false);
  const [randomEventFired, setRandomEventFired] = useState(false);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

  const { appTheme, isDark } = useAppTheme();
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);
  const roleColors = appTheme.colors.roles.LOBBY;

  // Animation for pulsing circle
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const slideUpAnim = useRef(new Animated.Value(300)).current;

  const handleEnd = useCallback(() => {
    endDiscussion();
  }, [endDiscussion]);

  // Pulse animation loop
  useEffect(() => {
    const duration = timeLeft <= 10 ? 500 : 1200;
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: timeLeft <= 10 ? 1.12 : 1.04, duration, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [timeLeft, pulseAnim]);

  // Main countdown timer
  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;
    const interval = setInterval(() => {
      try { Vibration.vibrate(10); } catch { /* ignore */ }
      setTimeLeft((prev) => {
        // Fire random event at ~40% time remaining (once only)
        if (!randomEventFired && randomEventText) {
          const threshold = Math.floor(gameSettings.timer * 0.4);
          if (prev === threshold) {
            setRandomEventFired(true);
            setShowRandomEvent(true);
            // Animate slide up
            Animated.spring(slideUpAnim, { toValue: 0, useNativeDriver: true, tension: 70, friction: 10 }).start();
          }
        }
        if (prev <= 1) {
          clearInterval(interval);
          handleEnd();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused, timeLeft, handleEnd, randomEventFired, randomEventText, gameSettings.timer, slideUpAnim]);

  const dismissEvent = () => {
    Animated.timing(slideUpAnim, { toValue: 300, duration: 250, useNativeDriver: true }).start(() => {
      setShowRandomEvent(false);
    });
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  const isLowTime = timeLeft <= 10;
  const circleColors = isDark
    ? {
        bg: isLowTime ? '#261010' : '#0a1929',
        border: isLowTime ? '#f87171' : '#38bdf8',
        highlight: isLowTime ? '#fca5a5' : '#7dd3fc',
        bevel: isLowTime ? '#7f1d1d' : '#075985',
        text: isLowTime ? '#f87171' : '#38bdf8',
        label: isLowTime ? '#fca5a5' : '#7dd3fc',
      }
    : {
        bg: isLowTime ? '#ffebee' : '#f0fdfa',
        border: isLowTime ? '#ef4444' : '#0ea5e9',
        highlight: isLowTime ? '#fca5a5' : '#7dd3fc',
        bevel: isLowTime ? '#b91c1c' : '#0369a1',
        text: isLowTime ? '#ef4444' : '#0ea5e9',
        label: isLowTime ? '#b91c1c' : '#0369a1',
      };

  const locations = currentStory?.locations || [];
  const clues = currentStory?.clues || [];

  const selectedLocation = locations.find(l => l.id === selectedLocationId);
  const playersInSelectedLocation = selectedLocationId
    ? players.filter(p => alibiLog[p.id] === selectedLocationId)
    : [];

  return (
    <ScreenWrapper role="LOBBY" style={styles.container}>
      {/* Header + Tabs */}
      <View style={styles.header}>
        <Text style={styles.title}>⚖️ DISCUSSION PHASE</Text>
        <Text style={styles.subtitle}>Cross-examine alibis · Check the map · Find the Thief</Text>
      </View>

      {/* Tab Row */}
      <View style={styles.tabRow}>
        {(['TIMER', 'CLUES', 'MAP'] as Tab[]).map(tab => (
          <Pressable
            key={tab}
            style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabBtnText, activeTab === tab && styles.tabBtnTextActive]}>
              {tab === 'TIMER' ? `⏱ Timer${timeLeft <= 10 ? ' 🔴' : ''}` : tab === 'CLUES' ? '📋 Clues' : '🗺 Alibi Map'}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* ─── Tab: Timer ─── */}
      {activeTab === 'TIMER' && (
        <View style={styles.timerTabContent}>
          <View style={styles.timerContainer}>
            <Animated.View
              style={[styles.pulseCircle, {
                transform: [{ scale: pulseAnim }],
                backgroundColor: circleColors.bg,
                borderColor: circleColors.border,
                borderTopColor: circleColors.highlight,
                borderLeftColor: circleColors.highlight,
                borderBottomColor: circleColors.bevel,
                borderRightColor: circleColors.bevel,
              }]}
            >
              <Text style={[styles.timerText, { color: circleColors.text }]}>
                {formatTime(timeLeft)}
              </Text>
              <Text style={[styles.timerLabel, { color: circleColors.label }]}>
                {isPaused ? 'PAUSED' : isLowTime ? 'HURRY!' : 'REMAINING'}
              </Text>
            </Animated.View>
          </View>

          <Card role="LOBBY" style={styles.actionCard}>
            <Text style={styles.cardHeading}>Rules of Engagement</Text>
            <Text style={styles.cardText}>
              Ask each suspect: "Where were you, and what did you witness?" Check alibi stories against the map.
            </Text>
            <Text style={styles.cardWarning}>
              ⚠️ The Thief is lying about their location. One wrong answer catches them.
            </Text>
          </Card>

          <View style={styles.controlsRow}>
            <Button title={isPaused ? '▶ RESUME' : '⏸ PAUSE'} variant="secondary" onPress={() => setIsPaused(!isPaused)} style={styles.controlButton} />
            <Button title="+30s" variant="accent" onPress={() => setTimeLeft(p => p + 30)} style={styles.controlButton} />
            <Button title="END" variant="secondary" onPress={handleEnd} style={styles.controlButton} />
          </View>
        </View>
      )}

      {/* ─── Tab: Clues ─── */}
      {activeTab === 'CLUES' && (
        <ScrollView style={styles.cluesTab} showsVerticalScrollIndicator={false}>
          {clues.length === 0 ? (
            <Text style={styles.emptyLabel}>No clues for this scenario.</Text>
          ) : (
            clues.map((clue, i) => (
              <Card key={clue.id} role="LOBBY" style={styles.clueCard}>
                <View style={styles.clueHeader}>
                  <View style={styles.clueBadge}>
                    <Text style={styles.clueBadgeText}>{clue.type.replace('_', ' ')}</Text>
                  </View>
                  <Text style={styles.clueNumber}>Clue #{i + 1}</Text>
                </View>
                <Text style={styles.clueText}>{clue.text}</Text>
              </Card>
            ))
          )}
          <View style={{ height: 80 }} />
        </ScrollView>
      )}

      {/* ─── Tab: Alibi Map ─── */}
      {activeTab === 'MAP' && (
        <View style={styles.mapTab}>
          <Text style={styles.mapInstruction}>
            Tap a location, then tap a player name to log their claimed alibi
          </Text>

          {/* Location grid */}
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.locationGrid}>
              {locations.map(loc => {
                const playersHere = players.filter(p => alibiLog[p.id] === loc.id);
                const isSelected = selectedLocationId === loc.id;
                return (
                  <Pressable
                    key={loc.id}
                    onPress={() => setSelectedLocationId(isSelected ? null : loc.id)}
                    style={[styles.locationCard, isSelected && styles.locationCardSelected]}
                  >
                    <Text style={[styles.locationName, isSelected && { color: roleColors.text }]}>
                      {loc.name}
                    </Text>
                    {playersHere.length > 0 ? (
                      playersHere.map(p => (
                        <Text key={p.id} style={styles.playerTag}>
                          👤 {p.name}
                        </Text>
                      ))
                    ) : (
                      <Text style={styles.noPlayerTag}>No alibi logged</Text>
                    )}
                  </Pressable>
                );
              })}
            </View>

            {/* Player assignment to selected location */}
            {selectedLocation && (
              <Card role="LOBBY" style={styles.assignCard}>
                <Text style={styles.assignTitle}>
                  Assign players to: {selectedLocation.name}
                </Text>
                <Text style={styles.assignDesc}>{selectedLocation.description}</Text>
                <View style={{ marginTop: 10 }}>
                  {players.map(player => {
                    const currentLoc = alibiLog[player.id];
                    const isHere = currentLoc === selectedLocation.id;
                    return (
                      <Pressable
                        key={player.id}
                        style={[styles.playerAssignRow, isHere && styles.playerAssignRowActive]}
                        onPress={() => {
                          if (isHere) {
                            logAlibi(player.id, ''); // Remove
                          } else {
                            logAlibi(player.id, selectedLocation.id);
                          }
                        }}
                      >
                        <Text style={[styles.playerAssignName, isHere && { color: roleColors.text }]}>
                          {isHere ? '✅ ' : '○ '}{player.name}
                        </Text>
                        {currentLoc && currentLoc !== selectedLocation.id && (
                          <Text style={styles.playerAssignCurrentLoc}>
                            (claimed: {locations.find(l => l.id === currentLoc)?.name || '?'})
                          </Text>
                        )}
                      </Pressable>
                    );
                  })}
                </View>
              </Card>
            )}
            <View style={{ height: 80 }} />
          </ScrollView>
        </View>
      )}

      {/* ─── Random Event Modal ─── */}
      <Modal visible={showRandomEvent} transparent animationType="none">
        <View style={styles.eventOverlay}>
          <Animated.View style={[styles.eventCard, { transform: [{ translateY: slideUpAnim }] }]}>
            <Text style={styles.eventEmoji}>🚨</Text>
            <Text style={styles.eventTitle}>BREAKING DEVELOPMENT</Text>
            <Text style={styles.eventText}>{randomEventText}</Text>
            <TouchableOpacity style={styles.eventDismiss} onPress={dismissEvent}>
              <Text style={styles.eventDismissText}>Got it — continue discussion</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    container: {
      justifyContent: 'flex-start',
      alignItems: 'stretch',
    },
    header: {
      alignItems: 'center',
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
    },
    title: {
      fontSize: 18,
      fontWeight: '900',
      color: roleColors.text,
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
    tabRow: {
      flexDirection: 'row',
      backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : '#f1f5f9',
      borderRadius: theme.borderRadius.md,
      padding: 4,
      marginHorizontal: theme.spacing.xs,
      marginBottom: theme.spacing.sm,
    },
    tabBtn: {
      flex: 1,
      paddingVertical: 9,
      alignItems: 'center',
      borderRadius: theme.borderRadius.sm,
    },
    tabBtnActive: {
      backgroundColor: isDark ? 'rgba(255,255,255,0.14)' : '#fff',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
      elevation: 2,
    },
    tabBtnText: {
      fontSize: 11,
      fontWeight: '800',
      color: theme.colors.textSecondary,
      letterSpacing: 0.3,
    },
    tabBtnTextActive: {
      color: roleColors.text,
    },
    // ─── Timer Tab ───
    timerTabContent: {
      flex: 1,
      justifyContent: 'space-between',
    },
    timerContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
    },
    pulseCircle: {
      width: 200,
      height: 200,
      borderRadius: 100,
      borderWidth: 2,
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderBottomWidth: 5,
      borderRightWidth: 5,
      alignItems: 'center',
      justifyContent: 'center',
      ...theme.clay.outerShadow,
    },
    timerText: {
      fontSize: 48,
      fontWeight: '900',
      letterSpacing: 1,
    },
    timerLabel: {
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1.5,
      marginTop: theme.spacing.xs,
    },
    actionCard: {
      alignItems: 'center',
      marginHorizontal: theme.spacing.xs,
    },
    cardHeading: {
      color: theme.colors.accentGold,
      fontWeight: '900',
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
      marginBottom: theme.spacing.sm,
    },
    cardText: {
      color: theme.colors.textSecondary,
      fontWeight: '700',
      textAlign: 'center',
      fontSize: 14,
      lineHeight: 21,
    },
    cardWarning: {
      color: theme.colors.accentRed,
      fontSize: 12,
      fontWeight: '900',
      textAlign: 'center',
      marginTop: theme.spacing.md,
    },
    controlsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: theme.spacing.md,
      marginHorizontal: theme.spacing.xs,
    },
    controlButton: {
      flex: 1,
      height: 50,
      marginHorizontal: 4,
    },
    // ─── Clues Tab ───
    cluesTab: {
      flex: 1,
      paddingHorizontal: theme.spacing.xs,
    },
    emptyLabel: {
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginTop: 40,
      fontStyle: 'italic',
    },
    clueCard: {
      marginVertical: 6,
    },
    clueHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    clueBadge: {
      backgroundColor: isDark ? 'rgba(99,102,241,0.2)' : '#e0e7ff',
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6,
    },
    clueBadgeText: {
      fontSize: 9,
      fontWeight: '900',
      color: isDark ? '#a5b4fc' : '#4338ca',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    clueNumber: {
      fontSize: 10,
      fontWeight: '700',
      color: theme.colors.textSecondary,
    },
    clueText: {
      fontSize: 14,
      fontWeight: '700',
      color: theme.colors.textPrimary,
      lineHeight: 22,
    },
    // ─── Map Tab ───
    mapTab: {
      flex: 1,
      paddingHorizontal: theme.spacing.xs,
    },
    mapInstruction: {
      fontSize: 11,
      fontWeight: '700',
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginBottom: theme.spacing.sm,
      lineHeight: 16,
    },
    locationGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      justifyContent: 'space-between',
    },
    locationCard: {
      width: '47%',
      backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc',
      borderWidth: 2,
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderBottomWidth: 3,
      borderRightWidth: 3,
      borderColor: isDark ? 'rgba(255,255,255,0.12)' : '#e2e8f0',
      borderTopColor: isDark ? 'rgba(255,255,255,0.18)' : '#f1f5f9',
      borderLeftColor: isDark ? 'rgba(255,255,255,0.18)' : '#f1f5f9',
      borderBottomColor: isDark ? 'rgba(0,0,0,0.3)' : '#cbd5e1',
      borderRightColor: isDark ? 'rgba(0,0,0,0.3)' : '#cbd5e1',
      borderRadius: 12,
      padding: 10,
      minHeight: 80,
      marginBottom: 0,
    },
    locationCardSelected: {
      backgroundColor: isDark ? 'rgba(99,102,241,0.2)' : '#e0e7ff',
      borderColor: '#818cf8',
      borderTopColor: '#a5b4fc',
      borderLeftColor: '#a5b4fc',
      borderBottomColor: '#4338ca',
      borderRightColor: '#4338ca',
      borderBottomWidth: 4,
      borderRightWidth: 4,
    },
    locationName: {
      fontSize: 11,
      fontWeight: '800',
      color: theme.colors.textSecondary,
      marginBottom: 4,
    },
    playerTag: {
      fontSize: 10,
      fontWeight: '700',
      color: isDark ? '#818cf8' : '#4f46e5',
      marginTop: 2,
    },
    noPlayerTag: {
      fontSize: 9,
      fontStyle: 'italic',
      color: theme.colors.textSecondary,
      marginTop: 4,
    },
    assignCard: {
      marginTop: 12,
    },
    assignTitle: {
      fontSize: 14,
      fontWeight: '900',
      color: roleColors.text,
      marginBottom: 4,
    },
    assignDesc: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      lineHeight: 18,
    },
    playerAssignRow: {
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: theme.borderRadius.sm,
      marginVertical: 3,
      backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    playerAssignRowActive: {
      backgroundColor: isDark ? 'rgba(99,102,241,0.2)' : '#e0e7ff',
    },
    playerAssignName: {
      fontSize: 14,
      fontWeight: '800',
      color: theme.colors.textPrimary,
    },
    playerAssignCurrentLoc: {
      fontSize: 11,
      color: theme.colors.textSecondary,
      fontStyle: 'italic',
    },
    // ─── Random Event Modal ───
    eventOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.6)',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    eventCard: {
      backgroundColor: isDark ? '#1e1b2e' : '#fff',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: 28,
      width: '100%',
      alignItems: 'center',
      borderTopWidth: 3,
      borderTopColor: '#ef4444',
    },
    eventEmoji: {
      fontSize: 44,
      marginBottom: 10,
    },
    eventTitle: {
      fontSize: 16,
      fontWeight: '900',
      color: '#ef4444',
      letterSpacing: 2,
      marginBottom: 12,
    },
    eventText: {
      fontSize: 15,
      fontWeight: '700',
      color: isDark ? '#e2e8f0' : '#1e293b',
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 20,
    },
    eventDismiss: {
      backgroundColor: '#ef4444',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 12,
    },
    eventDismissText: {
      color: '#fff',
      fontWeight: '900',
      fontSize: 14,
    },
  });
};
