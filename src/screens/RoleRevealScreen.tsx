import React, { useState, useRef } from 'react';
import {
  StyleSheet, Text, View, Pressable, Animated, ScrollView, Dimensions,
} from 'react-native';
import Svg, { Circle, Rect, Path, Line } from 'react-native-svg';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme, RoleThemeKey } from '../styles/theme';
import { Location, Role } from '../types/game.types';

const { width } = Dimensions.get('window');

// ──────────────────────────────────────────────
// Clay SVG Avatars
// ──────────────────────────────────────────────
const avatars: Record<string, () => React.ReactNode> = {
  THIEF: () => (
    <Svg height="90" width="90" viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="44" fill="#fca5a5" stroke="#ef4444" strokeWidth="3.5" />
      <Rect x="18" y="30" width="64" height="16" rx="5" fill="#1e1b4b" />
      <Circle cx="33" cy="38" r="5" fill="#fff" />
      <Circle cx="67" cy="38" r="5" fill="#fff" />
      <Path d="M 34 68 Q 50 56 66 68" fill="none" stroke="#5f0f11" strokeWidth="5" strokeLinecap="round" />
    </Svg>
  ),
  DETECTIVE: () => (
    <Svg height="90" width="90" viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="44" fill="#7dd3fc" stroke="#0ea5e9" strokeWidth="3.5" />
      <Path d="M 20 28 C 28 8, 72 8, 80 28 Z" fill="#0369a1" />
      <Rect x="16" y="25" width="68" height="7" rx="3.5" fill="#0c4a6e" />
      <Circle cx="37" cy="50" r="5" fill="#1e293b" />
      <Circle cx="63" cy="50" r="5" fill="#1e293b" />
      <Path d="M 37 72 Q 50 84 63 72" fill="none" stroke="#0c4a6e" strokeWidth="4.5" strokeLinecap="round" />
    </Svg>
  ),
  WITNESS: () => (
    <Svg height="90" width="90" viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="44" fill="#86efac" stroke="#22c55e" strokeWidth="3.5" />
      <Circle cx="50" cy="50" r="20" fill="#fff" stroke="#15803d" strokeWidth="3" />
      <Circle cx="50" cy="50" r="9" fill="#15803d" />
      <Circle cx="55" cy="45" r="4" fill="#fff" />
    </Svg>
  ),
  INNOCENT: () => (
    <Svg height="90" width="90" viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="44" fill="#d8b4fe" stroke="#a855f7" strokeWidth="3.5" />
      <Circle cx="34" cy="43" r="5" fill="#581c87" />
      <Circle cx="66" cy="43" r="5" fill="#581c87" />
      <Path d="M 30 68 Q 50 82 70 68" fill="none" stroke="#581c87" strokeWidth="5" strokeLinecap="round" />
    </Svg>
  ),
};

// ──────────────────────────────────────────────
// Mini Map Component — grid of location cards
// ──────────────────────────────────────────────
interface MiniMapProps {
  locations: Location[];
  playerLocations: { name: string; locationId: string; isMe: boolean }[];
  viewMode: 'THIEF' | 'DETECTIVE' | 'INNOCENT' | 'WITNESS';
  myLocationId: string | null;
  appTheme: AppTheme;
  isDark: boolean;
}

const MiniMap: React.FC<MiniMapProps> = ({
  locations, playerLocations, viewMode, myLocationId, appTheme, isDark,
}) => {
  const roleColors = appTheme.colors.roles.LOBBY;
  const textSecondary = appTheme.colors.textSecondary;

  return (
    <View style={{ marginTop: 12 }}>
      <Text style={{
        color: roleColors.text,
        fontWeight: '900',
        fontSize: 11,
        letterSpacing: 2,
        textAlign: 'center',
        marginBottom: 10,
        textTransform: 'uppercase',
      }}>
        📍 Scenario Map
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
        {locations.map((loc) => {
          const isMyRoom = loc.id === myLocationId;
          const playersHere = playerLocations.filter(p => p.locationId === loc.id);

          // Visibility rules
          const showPlayers =
            viewMode === 'THIEF' ||           // Thief sees everyone
            viewMode === 'WITNESS' ||          // Witness sees everyone
            (viewMode === 'INNOCENT' && isMyRoom) || // Innocent sees only their own room
            false; // Detective sees no players

          const roomBg = isMyRoom
            ? (isDark ? 'rgba(99,102,241,0.25)' : '#e0e7ff')
            : (isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc');

          const roomBorder = isMyRoom
            ? '#818cf8'
            : (isDark ? 'rgba(255,255,255,0.12)' : '#e2e8f0');

          return (
            <View key={loc.id} style={{
              width: (width - 72) / 2,
              backgroundColor: roomBg,
              borderWidth: 2,
              borderTopWidth: 2,
              borderLeftWidth: 2,
              borderBottomWidth: isMyRoom ? 4 : 3,
              borderRightWidth: isMyRoom ? 4 : 3,
              borderColor: roomBorder,
              borderTopColor: isMyRoom ? '#a5b4fc' : (isDark ? 'rgba(255,255,255,0.18)' : '#f1f5f9'),
              borderLeftColor: isMyRoom ? '#a5b4fc' : (isDark ? 'rgba(255,255,255,0.18)' : '#f1f5f9'),
              borderBottomColor: isMyRoom ? '#4338ca' : (isDark ? 'rgba(0,0,0,0.3)' : '#cbd5e1'),
              borderRightColor: isMyRoom ? '#4338ca' : (isDark ? 'rgba(0,0,0,0.3)' : '#cbd5e1'),
              borderRadius: 12,
              padding: 10,
              minHeight: 80,
            }}>
              <Text style={{
                color: isMyRoom ? (isDark ? '#a5b4fc' : '#4338ca') : textSecondary,
                fontWeight: '800',
                fontSize: 11,
                marginBottom: 4,
              }}>
                {isMyRoom ? '📌 ' : ''}{loc.name}
              </Text>
              {showPlayers && playersHere.length > 0 && (
                <View style={{ marginTop: 4 }}>
                  {playersHere.map(p => (
                    <Text key={p.name} style={{
                      fontSize: 10,
                      fontWeight: '700',
                      color: p.isMe
                        ? (isDark ? '#818cf8' : '#4f46e5')
                        : (isDark ? '#94a3b8' : '#64748b'),
                    }}>
                      {p.isMe ? '● You' : `● ${p.name}`}
                    </Text>
                  ))}
                </View>
              )}
              {viewMode === 'DETECTIVE' && (
                <Text style={{ fontSize: 10, color: textSecondary, marginTop: 4, fontStyle: 'italic' }}>
                  Unknown
                </Text>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

// ──────────────────────────────────────────────
// Main Screen
// ──────────────────────────────────────────────
export const RoleRevealScreen: React.FC = () => {
  const { players, assignedRoles, revealPlayerIndex, nextRoleReveal, currentStory } = useGameStore();
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const [dossierPage, setDossierPage] = useState<'role' | 'location'>('role');
  const { appTheme, isDark } = useAppTheme();

  const currentPlayer = players[revealPlayerIndex];
  const currentRole: Role = currentPlayer ? (assignedRoles[currentPlayer.id] || 'INNOCENT') : 'INNOCENT';

  const revealedRoleColors = appTheme.colors.roles[currentRole as RoleThemeKey] || appTheme.colors.roles.LOBBY;
  const lobbyColors = appTheme.colors.roles.LOBBY;
  const styles = React.useMemo(
    () => getStyles(appTheme, revealedRoleColors, isDark),
    [appTheme, revealedRoleColors, isDark]
  );

  const progressAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePressIn = () => {
    setIsPressing(true);
    Animated.timing(progressAnim, { toValue: 1, duration: 1000, useNativeDriver: false }).start();
    timerRef.current = setTimeout(() => {
      setIsRevealed(true);
      setIsPressing(false);
      setDossierPage('role');
    }, 1000);
  };

  const handlePressOut = () => {
    setIsPressing(false);
    if (!isRevealed) {
      Animated.timing(progressAnim, { toValue: 0, duration: 150, useNativeDriver: false }).start();
      if (timerRef.current) clearTimeout(timerRef.current);
    }
  };

  const handleNext = () => {
    setIsRevealed(false);
    setDossierPage('role');
    progressAnim.setValue(0);
    nextRoleReveal();
  };

  const progressWidth = progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  // Role metadata
  const roleMetadata: Record<string, { title: string; desc: string; tip: string; mapLabel: string }> = {
    THIEF: {
      title: 'THE THIEF 🎭',
      desc: 'You successfully cleared the vault. Now you must blend in, lie about your whereabouts, and escape without being caught.',
      tip: 'You can see EVERY player\'s real location on the map below. Use this to frame others.',
      mapLabel: '🔴 You can see everyone\'s true location.',
    },
    DETECTIVE: {
      title: 'THE DETECTIVE 🔍',
      desc: 'Lead the investigation. Read clues to the group, spot contradictions, and coordinate the vote.',
      tip: 'You cannot see where anyone was — rely on interviews and logical deduction.',
      mapLabel: '⬜ Locations are hidden — uncover them through interrogation.',
    },
    WITNESS: {
      title: 'THE WITNESS 👁️',
      desc: 'You secretly saw the thief. You know their real location. Guide investigators without revealing yourself.',
      tip: 'If the Thief identifies you as the Witness, they may try to frame you. Be subtle.',
      mapLabel: '🟢 You can see all player locations, including the Thief\'s.',
    },
    INNOCENT: {
      title: 'INNOCENT SUSPECT 💼',
      desc: 'You are falsely accused. Establish your alibi and spot contradictions to find the real Thief.',
      tip: 'You can only see your own location. During Discussion, listen carefully to everyone\'s story.',
      mapLabel: '🔵 Only your own location is shown. Pay attention to clues about other rooms.',
    },
  };

  type RoleKey = 'THIEF' | 'DETECTIVE' | 'WITNESS' | 'INNOCENT';
  const safeRole: RoleKey = currentRole in roleMetadata ? (currentRole as RoleKey) : 'INNOCENT';
  const roleInfo = roleMetadata[safeRole];

  // Build player location array for the map
  const playerLocationData = players.map(p => ({
    name: p.name,
    locationId: p.assignedLocation?.id || '',
    isMe: p.id === currentPlayer?.id,
  }));

  const myLocationId = currentPlayer?.assignedLocation?.id || null;
  const myLocation = currentPlayer?.assignedLocation;
  const locations = currentStory?.locations || [];

  // Determine what map view this role gets
  const mapViewMode: 'THIEF' | 'DETECTIVE' | 'INNOCENT' | 'WITNESS' =
    safeRole === 'THIEF' ? 'THIEF' :
    safeRole === 'DETECTIVE' ? 'DETECTIVE' :
    safeRole === 'WITNESS' ? 'WITNESS' :
    'INNOCENT';

  // Use predefined privateClue directly from the location object (per scenario, no dynamic lookup needed)
  const privateClue = myLocation?.privateClue || null;

  // Witness also has special intelligence — they secretly know the Thief's identity
  const thiefPlayer = players.find(p => assignedRoles[p.id] === 'THIEF');
  const thiefLocation = thiefPlayer?.assignedLocation;

  const isLastPlayer = revealPlayerIndex === players.length - 1;

  return (
    <ScreenWrapper role="LOBBY" style={styles.centerContainer}>
      {!isRevealed ? (
        // ─── Lock Screen ───
        <View style={styles.passContainer}>
          <Text style={styles.passLabel}>PASS THE DEVICE TO</Text>
          <Text style={styles.playerName}>{currentPlayer?.name}</Text>

          <Text style={styles.stepIndicator}>
            Player {revealPlayerIndex + 1} of {players.length}
          </Text>

          <Card role="LOBBY" style={styles.secureCard}>
            <Text style={styles.secureIcon}>🔒</Text>
            <Text style={styles.secureText}>
              Your classified dossier contains your role, location, and private intelligence.
              Ensure no one else is watching.
            </Text>
            <View style={styles.progressContainer}>
              <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
            </View>
          </Card>

          <Pressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={({ pressed }) => {
              const base = {
                marginTop: appTheme.spacing.xl,
                paddingVertical: appTheme.spacing.lg,
                paddingHorizontal: appTheme.spacing.xxl,
                borderRadius: appTheme.borderRadius.xl,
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
                ...appTheme.clay.outerShadow,
              };
              if (pressed || isPressing) {
                return [base, {
                  borderTopWidth: 5, borderLeftWidth: 5,
                  borderBottomWidth: 2, borderRightWidth: 2,
                  transform: [{ translateY: 3 }],
                  backgroundColor: lobbyColors.inputBg,
                }];
              }
              return base;
            }}
          >
            <Text style={styles.scannerText}>
              {isPressing ? '🔓 DECRYPTING...' : '🔐 HOLD TO UNLOCK DOSSIER'}
            </Text>
          </Pressable>
        </View>
      ) : (
        // ─── Revealed Dossier ───
        <ScrollView
          style={{ flex: 1, width: '100%' }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.revealContent}
        >
          {/* Header badge */}
          <View style={styles.dossierHeader}>
            <Text style={styles.dossierLabel}>CLASSIFIED DOSSIER</Text>
            <Text style={styles.dossierName}>{currentPlayer?.name}</Text>
          </View>

          {/* Tab selector */}
          <View style={styles.tabRow}>
            <Pressable
              style={[styles.tabBtn, dossierPage === 'role' && styles.tabBtnActive]}
              onPress={() => setDossierPage('role')}
            >
              <Text style={[styles.tabBtnText, dossierPage === 'role' && { color: revealedRoleColors.text }]}>
                👤 Role
              </Text>
            </Pressable>
            <Pressable
              style={[styles.tabBtn, dossierPage === 'location' && styles.tabBtnActive]}
              onPress={() => setDossierPage('location')}
            >
              <Text style={[styles.tabBtnText, dossierPage === 'location' && { color: revealedRoleColors.text }]}>
                🗺️ Map & Location
              </Text>
            </Pressable>
          </View>

          {dossierPage === 'role' ? (
            // ─── Role Tab ───
            <Card role={currentRole as RoleThemeKey} style={styles.roleCard}>
              <View style={styles.avatarWrap}>
                {avatars[safeRole]?.()}
              </View>
              <Text style={[styles.roleTitle, { color: revealedRoleColors.text }]}>
                {roleInfo.title}
              </Text>
              <Text style={[styles.roleDescription, { color: revealedRoleColors.textSecondary }]}>
                {roleInfo.desc}
              </Text>
              <View style={[styles.divider, { backgroundColor: revealedRoleColors.divider }]} />
              <Text style={[styles.roleTip, { color: revealedRoleColors.textMuted }]}>
                {roleInfo.tip}
              </Text>

              <Pressable style={styles.nextTabBtn} onPress={() => setDossierPage('location')}>
                <Text style={[styles.nextTabBtnText, { color: revealedRoleColors.text }]}>
                  View Map & Location →
                </Text>
              </Pressable>
            </Card>
          ) : (
            // ─── Location + Map Tab ───
            <Card role={currentRole as RoleThemeKey} style={styles.roleCard}>
              {/* Map visibility label */}
              <View style={styles.mapBadge}>
                <Text style={[styles.mapBadgeText, { color: revealedRoleColors.textSecondary }]}>
                  {roleInfo.mapLabel}
                </Text>
              </View>

              {/* Asymmetric Map */}
              {locations.length > 0 && (
                <MiniMap
                  locations={locations}
                  playerLocations={playerLocationData}
                  viewMode={mapViewMode}
                  myLocationId={myLocationId}
                  appTheme={appTheme}
                  isDark={isDark}
                />
              )}

              {/* My Location Card + Private Intelligence */}
              {myLocation && safeRole !== 'DETECTIVE' && (
                <View style={styles.myLocationCard}>
                  <View style={[styles.divider, { backgroundColor: revealedRoleColors.divider, marginVertical: 14 }]} />
                  <Text style={[styles.myLocationLabel, { color: revealedRoleColors.textSecondary }]}>
                    📌 YOUR ALIBI LOCATION
                  </Text>
                  <Text style={[styles.myLocationName, { color: revealedRoleColors.text }]}>
                    {myLocation.name}
                  </Text>
                  <Text style={[styles.myLocationDesc, { color: revealedRoleColors.textMuted }]}>
                    {myLocation.description}
                  </Text>

                  {/* Private predefined intelligence from location */}
                  {privateClue && (
                    <View style={[styles.privateClueBox, {
                      backgroundColor: safeRole === 'THIEF'
                        ? (isDark ? 'rgba(239,68,68,0.15)' : '#fee2e2')
                        : (isDark ? 'rgba(251,191,36,0.12)' : '#fef9c3'),
                      borderColor: safeRole === 'THIEF'
                        ? (isDark ? '#ef4444' : '#fca5a5')
                        : (isDark ? '#a16207' : '#fde68a'),
                    }]}>
                      <Text style={[styles.privateClueLabel, {
                        color: safeRole === 'THIEF'
                          ? (isDark ? '#fca5a5' : '#b91c1c')
                          : (isDark ? '#fde68a' : '#92400e'),
                      }]}>
                        {safeRole === 'THIEF' ? '🚨 MISSION BRIEFING' : '🔎 PRIVATE INTELLIGENCE'}
                      </Text>
                      <Text style={[styles.privateClueText, {
                        color: safeRole === 'THIEF'
                          ? (isDark ? '#fecaca' : '#7f1d1d')
                          : (isDark ? '#fef3c7' : '#78350f'),
                      }]}>
                        {privateClue}
                      </Text>
                    </View>
                  )}

                  {/* Witness extra — they secretly know who the Thief is */}
                  {safeRole === 'WITNESS' && thiefPlayer && (
                    <View style={[styles.privateClueBox, {
                      backgroundColor: isDark ? 'rgba(34,197,94,0.12)' : '#dcfce7',
                      borderColor: isDark ? '#15803d' : '#86efac',
                      marginTop: 10,
                    }]}>
                      <Text style={[styles.privateClueLabel, { color: isDark ? '#86efac' : '#166534' }]}>
                        👁️ WITNESS SECRET — DO NOT REVEAL
                      </Text>
                      <Text style={[styles.privateClueText, { color: isDark ? '#bbf7d0' : '#14532d' }]}>
                        You saw the crime. The Thief is{' '}
                        <Text style={{ fontWeight: '900' }}>{thiefPlayer.name}</Text>.
                        {thiefLocation ? ` They were in: ${thiefLocation.name}.` : ''}
                        {' '}Guide investigators subtly — don't expose yourself directly or the Thief may frame you.
                      </Text>
                    </View>
                  )}
                </View>
              )}

              {safeRole === 'DETECTIVE' && (
                <View style={styles.myLocationCard}>
                  <View style={[styles.divider, { backgroundColor: revealedRoleColors.divider, marginVertical: 14 }]} />
                  <Text style={[styles.myLocationLabel, { color: revealedRoleColors.textSecondary }]}>
                    🔍 DETECTIVE INTELLIGENCE
                  </Text>
                  <Text style={[styles.myLocationDesc, { color: revealedRoleColors.textMuted }]}>
                    You have no fixed location — you may question anyone, anywhere.
                    Cross-reference clues with suspect alibis to expose contradictions.
                    During Discussion, ask every suspect: "Where were you and what did you see?"
                  </Text>
                </View>
              )}
            </Card>
          )}

          <Button
            title={isLastPlayer ? '🔒 LOCK DOSSIERS — START CLUES' : '🔒 LOCK & PASS TO NEXT'}
            variant="accent"
            onPress={handleNext}
            style={styles.doneButton}
          />
        </ScrollView>
      )}
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, roleColors: any, isDark: boolean) => {
  const lobbyColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    centerContainer: {
      justifyContent: 'center',
    },
    passContainer: {
      alignItems: 'center',
      paddingHorizontal: theme.spacing.md,
    },
    passLabel: {
      color: theme.colors.textSecondary,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 2.5,
      textTransform: 'uppercase',
    },
    playerName: {
      color: lobbyColors.text,
      fontSize: 34,
      fontWeight: '900',
      marginTop: 6,
      letterSpacing: 1,
    },
    stepIndicator: {
      color: theme.colors.textSecondary,
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 1,
      marginTop: 4,
      marginBottom: theme.spacing.lg,
    },
    secureCard: {
      alignItems: 'center',
      marginHorizontal: 0,
      width: '100%',
    },
    secureIcon: {
      fontSize: 36,
      marginBottom: theme.spacing.md,
    },
    secureText: {
      color: theme.colors.textSecondary,
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 22,
      marginBottom: theme.spacing.lg,
    },
    progressContainer: {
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
      fontSize: 14,
      letterSpacing: 1,
      textAlign: 'center',
    },
    // ─── Revealed ───
    revealContent: {
      padding: theme.spacing.md,
      paddingBottom: theme.spacing.xxl,
      alignItems: 'center',
    },
    dossierHeader: {
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    dossierLabel: {
      color: theme.colors.textSecondary,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 3,
      textTransform: 'uppercase',
    },
    dossierName: {
      color: lobbyColors.text,
      fontSize: 26,
      fontWeight: '900',
      marginTop: 4,
    },
    // Tab row
    tabRow: {
      flexDirection: 'row',
      backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : '#f1f5f9',
      borderRadius: theme.borderRadius.md,
      padding: 4,
      width: '100%',
      marginBottom: theme.spacing.md,
    },
    tabBtn: {
      flex: 1,
      paddingVertical: 8,
      alignItems: 'center',
      borderRadius: theme.borderRadius.sm,
    },
    tabBtnActive: {
      backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : '#fff',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
      elevation: 2,
    },
    tabBtnText: {
      fontSize: 13,
      fontWeight: '800',
      color: theme.colors.textSecondary,
      letterSpacing: 0.3,
    },
    // Role card
    roleCard: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: theme.spacing.xl,
    },
    avatarWrap: {
      marginBottom: theme.spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    roleTitle: {
      fontSize: 24,
      fontWeight: '900',
      letterSpacing: 1,
      marginBottom: theme.spacing.sm,
      textAlign: 'center',
    },
    roleDescription: {
      fontSize: 15,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 24,
      paddingHorizontal: theme.spacing.xs,
    },
    divider: {
      height: 2,
      width: '100%',
      marginVertical: theme.spacing.md,
    },
    roleTip: {
      fontSize: 13,
      fontWeight: '600',
      fontStyle: 'italic',
      textAlign: 'center',
      lineHeight: 20,
    },
    nextTabBtn: {
      marginTop: theme.spacing.lg,
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: theme.borderRadius.md,
      backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
    },
    nextTabBtnText: {
      fontSize: 13,
      fontWeight: '800',
      letterSpacing: 0.5,
    },
    // Map + Location
    mapBadge: {
      backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : '#f0fdf4',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: 8,
      borderRadius: theme.borderRadius.sm,
      marginBottom: theme.spacing.sm,
      width: '100%',
    },
    mapBadgeText: {
      fontSize: 12,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 18,
    },
    myLocationCard: {
      width: '100%',
      alignItems: 'center',
    },
    myLocationLabel: {
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 2.5,
      textTransform: 'uppercase',
      marginBottom: 6,
    },
    myLocationName: {
      fontSize: 20,
      fontWeight: '900',
      letterSpacing: 0.5,
      marginBottom: 6,
      textAlign: 'center',
    },
    myLocationDesc: {
      fontSize: 13,
      fontWeight: '600',
      textAlign: 'center',
      lineHeight: 20,
      marginBottom: theme.spacing.md,
    },
    privateClueBox: {
      width: '100%',
      borderWidth: 1.5,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginTop: 4,
    },
    privateClueLabel: {
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 2,
      textTransform: 'uppercase',
      marginBottom: 6,
    },
    privateClueText: {
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 20,
    },
    doneButton: {
      width: '100%',
      height: 56,
      marginTop: theme.spacing.xl,
    },
  });
};
