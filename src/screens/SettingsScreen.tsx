import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Switch,
  Pressable,
} from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { useAppTheme } from '../context/ThemeContext';

interface SettingsScreenProps {
  onBack: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack }) => {
  const { gameSettings, updateSettings } = useGameStore();
  const { appTheme, isDark } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;

  const toggleTheme = () => {
    updateSettings({ themeMode: isDark ? 'light' : 'dark' });
  };

  const roundOptions = [1, 2, 3, 5];
  const timerOptions = [30, 45, 60, 90, 120];

  return (
    <View style={[styles.container, { backgroundColor: roleColors.bg }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={[styles.backBtn, { backgroundColor: roleColors.surface, borderColor: roleColors.primary }]}>
          <Text style={[styles.backBtnText, { color: roleColors.primary }]}>← BACK</Text>
        </Pressable>
        <View style={styles.headerTitle}>
          <Text style={[styles.icon]}>⚙️</Text>
          <Text style={[styles.title, { color: roleColors.text }]}>SETTINGS</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* --- APPEARANCE SECTION --- */}
        <Text style={[styles.sectionLabel, { color: roleColors.textSecondary }]}>APPEARANCE</Text>
        <View style={[styles.card, {
          backgroundColor: roleColors.surface,
          borderTopColor: roleColors.highlight,
          borderLeftColor: roleColors.highlight,
          borderBottomColor: roleColors.bevel,
          borderRightColor: roleColors.bevel,
        }]}>
          {/* Theme Toggle */}
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Text style={styles.settingIcon}>{isDark ? '🌙' : '☀️'}</Text>
              <View>
                <Text style={[styles.settingTitle, { color: roleColors.text }]}>
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </Text>
                <Text style={[styles.settingDesc, { color: roleColors.textMuted }]}>
                  {isDark ? 'Deep clay dark palette' : 'Soft clay light palette'}
                </Text>
              </View>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#e2e8f0', true: roleColors.primary }}
              thumbColor={isDark ? roleColors.highlight : '#ffffff'}
              ios_backgroundColor="#e2e8f0"
            />
          </View>
        </View>

        {/* --- GAMEPLAY SECTION --- */}
        <Text style={[styles.sectionLabel, { color: roleColors.textSecondary }]}>GAMEPLAY</Text>
        <View style={[styles.card, {
          backgroundColor: roleColors.surface,
          borderTopColor: roleColors.highlight,
          borderLeftColor: roleColors.highlight,
          borderBottomColor: roleColors.bevel,
          borderRightColor: roleColors.bevel,
        }]}>
          {/* Rounds */}
          <Text style={[styles.optionLabel, { color: roleColors.text }]}>NUMBER OF ROUNDS</Text>
          <View style={styles.chipRow}>
            {roundOptions.map((r) => {
              const active = gameSettings.rounds === r;
              return (
                <Pressable
                  key={r}
                  onPress={() => updateSettings({ rounds: r })}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? roleColors.primary : roleColors.inputBg,
                      borderColor: active ? roleColors.bevel : roleColors.inputBorder,
                      borderTopColor: active ? roleColors.highlight : roleColors.inputBorder,
                      borderLeftColor: active ? roleColors.highlight : roleColors.inputBorder,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? '#ffffff' : roleColors.textSecondary }]}>
                    {r}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.divider, { backgroundColor: roleColors.divider }]} />

          {/* Timer */}
          <Text style={[styles.optionLabel, { color: roleColors.text }]}>DISCUSSION TIME</Text>
          <View style={styles.chipRow}>
            {timerOptions.map((sec) => {
              const active = gameSettings.timer === sec;
              const label = sec >= 60 ? `${sec / 60}m` : `${sec}s`;
              return (
                <Pressable
                  key={sec}
                  onPress={() => updateSettings({ timer: sec })}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? roleColors.primary : roleColors.inputBg,
                      borderColor: active ? roleColors.bevel : roleColors.inputBorder,
                      borderTopColor: active ? roleColors.highlight : roleColors.inputBorder,
                      borderLeftColor: active ? roleColors.highlight : roleColors.inputBorder,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? '#ffffff' : roleColors.textSecondary }]}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.divider, { backgroundColor: roleColors.divider }]} />

          {/* Complexity */}
          <Text style={[styles.optionLabel, { color: roleColors.text }]}>GAME COMPLEXITY</Text>
          <View style={styles.chipRow}>
            {(['SIMPLE', 'ADVANCED'] as const).map((level) => {
              const active = gameSettings.complexity === level;
              return (
                <Pressable
                  key={level}
                  onPress={() => updateSettings({ complexity: level })}
                  style={[
                    styles.chip,
                    styles.chipWide,
                    {
                      backgroundColor: active ? roleColors.primary : roleColors.inputBg,
                      borderColor: active ? roleColors.bevel : roleColors.inputBorder,
                      borderTopColor: active ? roleColors.highlight : roleColors.inputBorder,
                      borderLeftColor: active ? roleColors.highlight : roleColors.inputBorder,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? '#ffffff' : roleColors.textSecondary }]}>
                    {level === 'SIMPLE' ? '🎈 Simple' : '🔍 Advanced'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* --- ABOUT SECTION --- */}
        <Text style={[styles.sectionLabel, { color: roleColors.textSecondary }]}>ABOUT</Text>
        <View style={[styles.card, {
          backgroundColor: roleColors.surface,
          borderTopColor: roleColors.highlight,
          borderLeftColor: roleColors.highlight,
          borderBottomColor: roleColors.bevel,
          borderRightColor: roleColors.bevel,
        }]}>
          <View style={styles.aboutRow}>
            <Text style={[styles.aboutKey, { color: roleColors.textMuted }]}>Game</Text>
            <Text style={[styles.aboutVal, { color: roleColors.text }]}>The Missing Millions</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: roleColors.divider }]} />
          <View style={styles.aboutRow}>
            <Text style={[styles.aboutKey, { color: roleColors.textMuted }]}>Short Form</Text>
            <Text style={[styles.aboutVal, { color: roleColors.text }]}>TMM</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: roleColors.divider }]} />
          <View style={styles.aboutRow}>
            <Text style={[styles.aboutKey, { color: roleColors.textMuted }]}>Genre</Text>
            <Text style={[styles.aboutVal, { color: roleColors.text }]}>Claymorphic Party Deduction</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: roleColors.divider }]} />
          <View style={styles.aboutRow}>
            <Text style={[styles.aboutKey, { color: roleColors.textMuted }]}>Players</Text>
            <Text style={[styles.aboutVal, { color: roleColors.text }]}>4 – 12</Text>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  backBtnText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  headerTitle: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginRight: 50, // offset for back button width
  },
  icon: {
    fontSize: 18,
  },
  title: {
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 8,
    marginTop: 16,
    marginLeft: 4,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    padding: 16,
    shadowColor: '#1e0a3d',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingIcon: {
    fontSize: 26,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  settingDesc: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  optionLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    minWidth: 52,
    alignItems: 'center',
  },
  chipWide: {
    flex: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '900',
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  aboutKey: {
    fontSize: 12,
    fontWeight: '700',
  },
  aboutVal: {
    fontSize: 13,
    fontWeight: '800',
  },
});
