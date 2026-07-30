import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import Svg, { Circle, Rect, Line } from 'react-native-svg';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { SettingsScreen } from './SettingsScreen';
import { RulebookScreen } from './RulebookScreen';

interface HomeScreenProps {
  onStartNewGame: () => void;
  onShowAchievements?: () => void;
  onShowLeaderboard?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStartNewGame, onShowAchievements, onShowLeaderboard }) => {
  const { appTheme } = useAppTheme();
  const [showSettings, setShowSettings] = useState(false);
  const [showRulebook, setShowRulebook] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  const roleColors = appTheme.colors.roles.LOBBY;

  if (showSettings) {
    return <SettingsScreen onBack={() => setShowSettings(false)} />;
  }

  if (showRulebook) {
    return <RulebookScreen onBack={() => setShowRulebook(false)} />;
  }

  return (
    <ScreenWrapper role="LOBBY" style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Safe Vault Animated Logo area */}
        <View style={styles.logoArea}>
          <Svg height="130" width="130" viewBox="0 0 100 100">
            <Rect x="8" y="8" width="84" height="84" rx="20" fill="#a5b4fc" stroke="#6366f1" strokeWidth="5.5" />
            <Rect x="13" y="13" width="74" height="74" rx="15" fill="#312e81" />
            <Circle cx="50" cy="50" r="22" fill="#ffd700" stroke="#f59e0b" strokeWidth="4.5" />
            <Circle cx="50" cy="50" r="7" fill="#ffffff" />
            <Line x1="50" y1="32" x2="50" y2="38" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
            <Line x1="50" y1="62" x2="50" y2="68" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="50" x2="38" y2="50" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
            <Line x1="62" y1="50" x2="68" y2="50" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          </Svg>
        </View>

        {/* App Title */}
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: roleColors.text }]}>THE MISSING</Text>
          <Text style={[styles.titleAccent, { color: roleColors.primary }]}>MILLIONS</Text>
          <Text style={[styles.tagline, { color: appTheme.colors.textMuted }]}>
            CLAY DEDUCTION PARTY GAME
          </Text>
        </View>

        {/* Main Menu Actions */}
        <View style={styles.menuContainer}>
          <Button
            title="🎮 NEW GAME"
            variant="accent"
            onPress={onStartNewGame}
            style={styles.menuBtn}
          />
          <Button
            title="📖 HOW TO PLAY"
            variant="secondary"
            onPress={() => setShowRulebook(true)}
            style={styles.menuBtn}
          />
          <Button
            title="🏅 ACHIEVEMENTS"
            variant="secondary"
            onPress={onShowAchievements}
            style={styles.menuBtn}
          />
          <Button
            title="🎯 LEADERBOARD"
            variant="secondary"
            onPress={onShowLeaderboard}
            style={styles.menuBtn}
          />
          <Button
            title="⚙️ SETTINGS"
            variant="primary"
            onPress={() => setShowSettings(true)}
            style={styles.menuBtn}
          />
          <Button
            title="🏆 CREDITS"
            variant="secondary"
            onPress={() => setShowCredits(!showCredits)}
            style={styles.menuBtn}
          />
        </View>

        {/* Credits Expandable Card */}
        {showCredits && (
          <Card role="LOBBY" style={styles.creditsCard}>
            <Text style={[styles.creditsTitle, { color: roleColors.text }]}>TMM DEVELOPMENT CREW</Text>
            <View style={[styles.divider, { backgroundColor: roleColors.divider }]} />
            <Text style={[styles.creditsText, { color: roleColors.textSecondary }]}>
              Lead Design & Layout: Claymorphic Art Labs
            </Text>
            <Text style={[styles.creditsText, { color: roleColors.textSecondary }]}>
              QA Engineering: Lead Auditor Crew
            </Text>
            <Text style={[styles.creditsText, { color: roleColors.textSecondary }]}>
              Built Offline-First using React Native & SQLite.
            </Text>
          </Card>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },
  logoArea: {
    alignItems: 'center',
    marginBottom: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 6,
  },
  titleAccent: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: -2,
  },
  tagline: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2.5,
    marginTop: 10,
  },
  menuContainer: {
    paddingHorizontal: 8,
    gap: 4,
  },
  menuBtn: {
    height: 56,
  },
  creditsCard: {
    marginTop: 16,
    alignItems: 'center',
  },
  creditsTitle: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: 8,
  },
  creditsText: {
    fontSize: 12,
    fontWeight: '700',
    marginVertical: 3,
    textAlign: 'center',
    lineHeight: 18,
  },
});
