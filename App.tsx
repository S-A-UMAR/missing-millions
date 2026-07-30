import React, { useEffect, useState, useCallback } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { BackHandler } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useGameStore } from './src/store/useGameStore';
import { ThemeProvider } from './src/context/ThemeContext';
import { initDB } from './src/services/db';
import { storage } from './src/services/mmkv';

// Screens
import { SplashScreen } from './src/screens/SplashScreen';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LobbyScreen } from './src/screens/LobbyScreen';
import { StorySelectionScreen } from './src/screens/StorySelectionScreen';
import { StoryIntroScreen } from './src/screens/StoryIntroScreen';
import { RoleRevealScreen } from './src/screens/RoleRevealScreen';
import { ClueScreen } from './src/screens/ClueScreen';
import { DiscussionScreen } from './src/screens/DiscussionScreen';
import { SecretActionScreen } from './src/screens/SecretActionScreen';
import { VotingScreen } from './src/screens/VotingScreen';
import { OutcomeScreen } from './src/screens/OutcomeScreen';
import { TruthReplayScreen } from './src/screens/TruthReplayScreen';
import { ScoreboardScreen } from './src/screens/ScoreboardScreen';
import { AchievementsScreen } from './src/screens/AchievementsScreen';
import { LeaderboardScreen } from './src/screens/LeaderboardScreen';
import { MapSelectionScreen } from './src/screens/MapSelectionScreen';

const Stack = createStackNavigator();

// ✅ FIXED flow: STORY_INTRO → ROLE_REVEAL → STORY_CLUES → DISCUSSION → SECRET_ACTION → VOTING → OUTCOME → TRUTH_REPLAY → SCOREBOARD
// LocationReveal removed — merged into RoleReveal dossier card
const gameStateToScreen: Record<string, string> = {
  LOBBY: 'Lobby',
  STORY_INTRO: 'StoryIntro',
  ROLE_REVEAL: 'RoleReveal',
  STORY_CLUES: 'Clue',
  DISCUSSION: 'Discussion',
  SECRET_ACTION: 'SecretAction',
  VOTING: 'Voting',
  OUTCOME: 'Outcome',
  TRUTH_REPLAY: 'TruthReplay',
  SCOREBOARD: 'Scoreboard',
};

export default function App() {
  const { gameState, loadSavedData } = useGameStore();
  const [appState, setAppState] = useState<'SPLASH' | 'ONBOARDING' | 'HOME' | 'ACHIEVEMENTS' | 'LEADERBOARD' | 'GAME'>('SPLASH');
  const [showStorySelection, setShowStorySelection] = useState(false);
  const [showMapSelection, setShowMapSelection] = useState(false);

  const bootstrap = useCallback(async () => {
    try {
      await initDB();
    } catch (e) {
      console.warn('DB init skipped or failed:', e);
    }
    loadSavedData();
  }, [loadSavedData]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  useEffect(() => {
    const onBackPress = () => {
      if (appState === 'GAME') {
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => {
      subscription.remove();
    };
  }, [appState]);

  const handleSplashFinish = () => {
    const hasOnboarded = storage.getBoolean('has_completed_onboarding');
    if (hasOnboarded) {
      setAppState('HOME');
    } else {
      setAppState('ONBOARDING');
    }
  };

  const handleOnboardingFinish = () => {
    storage.set('has_completed_onboarding', true);
    setAppState('HOME');
  };

  const renderContent = () => {
    if (appState === 'SPLASH') {
      return <SplashScreen onFinish={handleSplashFinish} />;
    }

    if (appState === 'ONBOARDING') {
      return <OnboardingScreen onFinish={handleOnboardingFinish} />;
    }

    if (appState === 'HOME') {
      return (
        <HomeScreen 
          onStartNewGame={() => setShowStorySelection(true)}
          onShowAchievements={() => setAppState('ACHIEVEMENTS')}
          onShowLeaderboard={() => setAppState('LEADERBOARD')}
        />
      );
    }

    if (appState === 'ACHIEVEMENTS') {
      return <AchievementsScreen onBack={() => setAppState('HOME')} />;
    }

    if (appState === 'LEADERBOARD') {
      return <LeaderboardScreen onBack={() => setAppState('HOME')} />;
    }

    if (showMapSelection && appState === 'HOME') {
      return (
        <MapSelectionScreen 
          onSelectMap={() => {
            setShowMapSelection(false);
            setAppState('GAME');
          }}
          onBack={() => setShowMapSelection(false)}
        />
      );
    }

    if (showStorySelection && appState === 'HOME') {
      return (
        <StorySelectionScreen 
          onSelectStory={() => {
            setShowStorySelection(false);
            setShowMapSelection(true);
          }}
          onBack={() => setShowStorySelection(false)}
        />
      );
    }

    const currentScreen = gameStateToScreen[gameState] || 'Lobby';

    return (
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: 'transparent' },
            animation: 'slide_from_right',
            gestureEnabled: false,
          }}
          key={gameState}
        >
          {currentScreen === 'Lobby' && (
            <Stack.Screen name="Lobby">
              {(props) => <LobbyScreen {...props} onExit={() => setAppState('HOME')} />}
            </Stack.Screen>
          )}
          {currentScreen === 'StoryIntro' && (
            <Stack.Screen name="StoryIntro" component={StoryIntroScreen} />
          )}
          {currentScreen === 'RoleReveal' && (
            <Stack.Screen name="RoleReveal" component={RoleRevealScreen} />
          )}
          {currentScreen === 'Clue' && (
            <Stack.Screen name="Clue" component={ClueScreen} />
          )}
          {currentScreen === 'Discussion' && (
            <Stack.Screen name="Discussion" component={DiscussionScreen} />
          )}
          {currentScreen === 'SecretAction' && (
            <Stack.Screen name="SecretAction" component={SecretActionScreen} />
          )}
          {currentScreen === 'Voting' && (
            <Stack.Screen name="Voting" component={VotingScreen} />
          )}
          {currentScreen === 'Outcome' && (
            <Stack.Screen name="Outcome" component={OutcomeScreen} />
          )}
          {currentScreen === 'TruthReplay' && (
            <Stack.Screen name="TruthReplay" component={TruthReplayScreen} />
          )}
          {currentScreen === 'Scoreboard' && (
            <Stack.Screen name="Scoreboard" component={ScoreboardScreen} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    );
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        {renderContent()}
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
