import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, ScrollView } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { getStoryTemplates } from '../services/db';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { RulebookScreen } from './RulebookScreen';
import { SettingsScreen } from './SettingsScreen';
import { useAppTheme } from '../context/ThemeContext';
import { theme, AppTheme } from '../styles/theme';
import { GAME_MODES } from '../constants/gameModes';

interface LobbyScreenProps {
  onExit?: () => void;
}

export const LobbyScreen: React.FC<LobbyScreenProps> = ({ onExit }) => {
  const { players, gameSettings, addPlayer, removePlayer, updateSettings, startGame, selectGameMode } = useGameStore();
  const [playerName, setPlayerName] = useState('');
  const [showRulebook, setShowRulebook] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showGameModes, setShowGameModes] = useState(false);
  const { appTheme, isDark } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);
  const selectedMode = GAME_MODES.find(mode => mode.id === gameSettings.selectedGameMode);

  const handleAddPlayer = () => {
    const trimmed = playerName.trim();
    if (!trimmed) return;
    addPlayer(trimmed);
    setPlayerName('');
  };

  const handleStartGame = async () => {
    if (players.length < 4) return;
    const stories = await getStoryTemplates();
    startGame(stories);
  };

  if (showRulebook) {
    return <RulebookScreen onBack={() => setShowRulebook(false)} />;
  }

  if (showSettings) {
    return <SettingsScreen onBack={() => setShowSettings(false)} />;
  }

  if (showGameModes) {
    return (
      <ScreenWrapper role="LOBBY">
        <View style={styles.header}>
          <Pressable onPress={() => setShowGameModes(false)} style={[styles.backButton, { backgroundColor: roleColors.surface, borderColor: roleColors.highlight, borderBottomColor: roleColors.bevel, borderRightColor: roleColors.bevel }]}>
            <Text style={[styles.backIcon, { color: roleColors.text }]}>←</Text>
          </Pressable>
          <View style={styles.headerTitleBlock}>
            <Text style={[styles.logo, { color: roleColors.text, fontSize: 18 }]}>SELECT GAME MODE</Text>
          </View>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={{ width: '100%' }}>
          {GAME_MODES.map((mode) => (
            <Pressable
              key={mode.id}
              onPress={() => {
                selectGameMode(mode.id);
                setShowGameModes(false);
              }}
              style={[
                styles.modeCard,
                {
                  backgroundColor: gameSettings.selectedGameMode === mode.id ? (isDark ? 'rgba(99,102,241,0.2)' : '#e0e7ff') : roleColors.surface,
                  borderColor: gameSettings.selectedGameMode === mode.id ? (isDark ? '#818cf8' : roleColors.primary) : roleColors.divider,
                },
              ]}
            >
              <Text style={styles.modeName}>{mode.name}</Text>
              <Text style={styles.modeBestFor}>Best for: {mode.bestFor}</Text>
              <Text style={styles.modeDescription}>{mode.description}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper role="LOBBY">
      <View style={styles.header}>
        {onExit && (
          <Pressable onPress={onExit} style={[styles.backButton, { backgroundColor: roleColors.surface, borderColor: roleColors.highlight, borderBottomColor: roleColors.bevel, borderRightColor: roleColors.bevel }]}>
            <Text style={[styles.backIcon, { color: roleColors.text }]}>←</Text>
          </Pressable>
        )}
        <View style={styles.headerTitleBlock}>
          <Text style={[styles.logo, { color: roleColors.text }]}>THE MISSING MILLIONS</Text>
          <Text style={[styles.subtitle, { color: roleColors.textMuted }]}>Clay Deduction Case Files</Text>
        </View>
        <Pressable onPress={() => setShowSettings(true)} style={[styles.gearButton, { backgroundColor: roleColors.surface, borderColor: roleColors.highlight, borderBottomColor: roleColors.bevel, borderRightColor: roleColors.bevel }]}>
          <Text style={[styles.gearIcon, { color: roleColors.text }]}>⚙️</Text>
        </Pressable>
      </View>

      {/* Game Mode Selection Card */}
      <Card role="LOBBY" style={[styles.inputCard, { flex: 0.6, marginBottom: theme.spacing.sm }]}>
        <View style={styles.titleRow}>
          <Text style={styles.sectionTitle}>GAME MODE</Text>
        </View>
        <Pressable onPress={() => setShowGameModes(true)} style={styles.modeSelector}>
          <Text style={styles.modeSelectorText}>{selectedMode?.name || 'Classic Investigation'}</Text>
          <Text style={styles.modeSelectorIcon}>▶</Text>
        </Pressable>
        <Text style={styles.modeSubText}>Best for: {selectedMode?.bestFor || 'First-time players'}</Text>
      </Card>

      <Card role="LOBBY" style={[styles.inputCard, { flex: 1 }]}>
        <View style={styles.titleRow}>
          <Text style={styles.sectionTitle}>SUSPECTS ({players.length}/12)</Text>
          <Pressable onPress={() => setShowRulebook(true)} style={[styles.helpBadge, { backgroundColor: isDark ? 'rgba(99, 102, 241, 0.15)' : '#e0e7ff', borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : '#c7d2fe' }]}>
            <Text style={[styles.helpText, { color: isDark ? '#818cf8' : '#4f46e5' }]}>RULES 📖</Text>
          </Pressable>
        </View>

        <View style={styles.inputRow}>
          <TextInput
            placeholder="Suspect Name..."
            placeholderTextColor={roleColors.textMuted}
            value={playerName}
            onChangeText={setPlayerName}
            maxLength={12}
            style={styles.textInput}
            onSubmitEditing={handleAddPlayer}
          />
          <Pressable onPress={handleAddPlayer} style={styles.addButton}>
            <Text style={styles.addButtonText}>+</Text>
          </Pressable>
        </View>

        {players.length === 0 ? (
          <Text style={styles.emptyText}>Add 4 or more players to start questioning suspects.</Text>
        ) : (
          <FlatList
            data={players}
            keyExtractor={(item) => item.id}
            style={styles.playersList}
            renderItem={({ item }) => (
              <View style={styles.playerRow}>
                <Text style={styles.playerName}>👤 {item.name}</Text>
                <Pressable onPress={() => removePlayer(item.id)} style={styles.removeButton}>
                  <Text style={styles.removeButtonText}>✕</Text>
                </Pressable>
              </View>
            )}
            showsVerticalScrollIndicator={false}
          />
        )}
      </Card>

      <Card role="LOBBY" style={styles.settingsCard}>
        {/* Game Mode complexity */}
        <View style={styles.optionRow}>
          <Text style={styles.optionLabel}>GAME COMPLEXITY</Text>
          <View style={styles.stepperContainer}>
            <Pressable
              onPress={() => updateSettings({ complexity: gameSettings.complexity === 'SIMPLE' ? 'ADVANCED' : 'SIMPLE' })}
              style={[styles.stepperButton, { width: 120 }]}
            >
              <Text style={styles.stepperValue}>{gameSettings.complexity === 'SIMPLE' ? '🎈 SIMPLE' : '🔍 ADVANCED'}</Text>
            </Pressable>
          </View>
        </View>

        {/* Rounds Stepper */}
        <View style={styles.optionRow}>
          <Text style={styles.optionLabel}>GAME ROUNDS</Text>
          <View style={styles.stepperContainer}>
            <Pressable
              onPress={() => updateSettings({ rounds: Math.max(1, gameSettings.rounds - 1) })}
              style={styles.stepperButton}
            >
              <Text style={styles.stepperText}>-</Text>
            </Pressable>
            <Text style={styles.stepperValue}>{gameSettings.rounds}</Text>
            <Pressable
              onPress={() => updateSettings({ rounds: Math.min(5, gameSettings.rounds + 1) })}
              style={styles.stepperButton}
            >
              <Text style={styles.stepperText}>+</Text>
            </Pressable>
          </View>
        </View>

        {/* Timer Stepper */}
        <View style={styles.optionRow}>
          <Text style={styles.optionLabel}>DISCUSSION TIMER (SEC)</Text>
          <View style={styles.stepperContainer}>
            <Pressable
              onPress={() => updateSettings({ timer: Math.max(30, gameSettings.timer - 15) })}
              style={styles.stepperButton}
            >
              <Text style={styles.stepperText}>-</Text>
            </Pressable>
            <Text style={styles.stepperValue}>{gameSettings.timer}</Text>
            <Pressable
              onPress={() => updateSettings({ timer: Math.min(180, gameSettings.timer + 15) })}
              style={styles.stepperButton}
            >
              <Text style={styles.stepperText}>+</Text>
            </Pressable>
          </View>
        </View>
      </Card>

      <View style={styles.footer}>
        <Button
          title={players.length < 4 ? `Need ${4 - players.length} Suspects` : "START INVESTIGATION"}
          variant="accent"
          disabled={players.length < 4}
          onPress={handleStartGame}
          style={styles.startButton}
        />
      </View>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: theme.spacing.md,
    },
    headerTitleBlock: {
      flex: 1,
      alignItems: 'center',
    },
    gearButton: {
      width: 40,
      height: 40,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderTopWidth: 1,
      borderLeftWidth: 1,
      borderBottomWidth: 3,
      borderRightWidth: 3,
    },
    gearIcon: {
      fontSize: 18,
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderTopWidth: 1,
      borderLeftWidth: 1,
      borderBottomWidth: 3,
      borderRightWidth: 3,
    },
    backIcon: {
      fontSize: 18,
      fontWeight: '900',
    },
    logo: {
      fontSize: 24,
      fontWeight: '900',
      color: roleColors.text,
      letterSpacing: 2,
    },
    subtitle: {
      fontSize: 12,
      fontWeight: 'bold',
      color: theme.colors.textSecondary,
      letterSpacing: 1,
      marginTop: 4,
    },
    inputCard: {
      flex: 1.2,
    },
    titleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    helpBadge: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
    },
    helpText: {
      fontSize: 10,
      fontWeight: '900',
    },
    settingsCard: {
      flex: 0.8,
      justifyContent: 'center',
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: '900',
      color: roleColors.text,
      letterSpacing: 1,
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    textInput: {
      flex: 1,
      height: 48,
      backgroundColor: roleColors.inputBg,
      borderWidth: 1,
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderColor: roleColors.inputBorder,
      borderRadius: theme.borderRadius.sm,
      paddingHorizontal: theme.spacing.md,
      color: roleColors.text,
      fontSize: 16,
      fontWeight: '600',
    },
    addButton: {
      width: 48,
      height: 48,
      backgroundColor: theme.colors.accentCyan,
      borderRadius: theme.borderRadius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: theme.spacing.sm,
      borderWidth: 1,
      borderBottomWidth: 3,
      borderRightWidth: 3,
      borderColor: isDark ? '#075985' : '#0ea5e9',
      borderTopColor: isDark ? '#0ea5e9' : '#7dd3fc',
      borderLeftColor: isDark ? '#0ea5e9' : '#7dd3fc',
      borderBottomColor: '#0369a1',
      borderRightColor: '#0369a1',
    },
    addButtonText: {
      color: isDark ? '#bae6fd' : '#0c4a6e',
      fontSize: 24,
      fontWeight: '900',
    },
    emptyText: {
      color: theme.colors.textMuted,
      fontSize: 13,
      fontWeight: '600',
      textAlign: 'center',
      marginTop: theme.spacing.xl,
      lineHeight: 20,
    },
    playersList: {
      flex: 1,
    },
    playerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: roleColors.inputBg,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.sm,
      marginVertical: 4,
      borderWidth: 1,
      borderColor: roleColors.divider,
    },
    playerName: {
      color: roleColors.text,
      fontSize: 15,
      fontWeight: '800',
    },
    removeButton: {
      padding: 6,
    },
    removeButtonText: {
      color: theme.colors.accentRed,
      fontSize: 14,
      fontWeight: '900',
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: theme.spacing.xs,
    },
    optionLabel: {
      color: theme.colors.textSecondary,
      fontSize: 15,
      fontWeight: '600',
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: roleColors.inputBg,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: roleColors.divider,
    },
    stepperButton: {
      width: 38,
      height: 38,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperText: {
      color: roleColors.text,
      fontSize: 18,
      fontWeight: '900',
    },
    stepperValue: {
      color: roleColors.primary,
      fontSize: 15,
      fontWeight: '900',
      minWidth: 44,
      textAlign: 'center',
    },
    footer: {
      marginVertical: theme.spacing.sm,
    },
    startButton: {
      height: 56,
    },
    // Game mode styles
    modeSelector: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: roleColors.inputBg,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: roleColors.divider,
    },
    modeSelectorText: {
      color: roleColors.text,
      fontSize: 16,
      fontWeight: '700',
    },
    modeSelectorIcon: {
      color: roleColors.textMuted,
      fontSize: 14,
      fontWeight: '900',
    },
    modeSubText: {
      color: theme.colors.textMuted,
      fontSize: 12,
      fontWeight: '600',
      marginTop: theme.spacing.xs,
    },
    modeCard: {
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      borderWidth: 2,
      marginVertical: theme.spacing.xs,
      marginHorizontal: theme.spacing.md,
      ...theme.clay.outerShadow,
    },
    modeName: {
      color: roleColors.text,
      fontSize: 18,
      fontWeight: '900',
      marginBottom: 4,
    },
    modeBestFor: {
      color: theme.colors.textMuted,
      fontSize: 12,
      fontWeight: '600',
      marginBottom: theme.spacing.sm,
    },
    modeDescription: {
      color: roleColors.textSecondary,
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
    },
  });
};
