import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'themissingmillions-game-storage',
  // In a real release, we can use a secure key or dynamic key
  encryptionKey: 'mystery-key-millions',
});

export const mmkvKeys = {
  SETTINGS: 'game_settings',
  PLAYERS: 'saved_players',
  HIGH_SCORES: 'high_scores',
  playerStats: 'player_stats',
};
