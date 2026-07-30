import { create } from 'zustand';
import { storage, mmkvKeys } from '../services/mmkv';

export interface PlayerStats {
  playerId: string;
  playerName: string;
  totalGamesPlayed: number;
  totalWins: number;
  thiefWins: number;
  detectiveWins: number;
  witnessWins: number;
  innocentWins: number;
  totalScore: number;
  averageScore: number;
  captureAccuracy: number; // % of correct votes on Thief
  escapeCount: number; // Times escaped as Thief
  caughtCount: number; // Times caught as Thief
  accuracyStreak: number; // Current streak of correct suspect votes
  achievements: string[]; // Achievement IDs earned
  lastPlayedDate: string; // ISO timestamp
  createdDate: string; // ISO timestamp
}

export interface Leaderboard {
  playerId: string;
  playerName: string;
  totalWins: number;
  totalScore: number;
  averageScore: number;
  position?: number;
}

interface PlayerStatsStore {
  // State
  allPlayerStats: Record<string, PlayerStats>; // playerId -> PlayerStats
  leaderboard: Leaderboard[];

  // Actions
  recordGameResult: (
    playerId: string,
    playerName: string,
    role: string,
    won: boolean,
    score: number,
    suspectVoted: string,
    actualThief: string
  ) => void;
  getPlayerStats: (playerId: string) => PlayerStats | undefined;
  getAllStats: () => PlayerStats[];
  updateLeaderboard: () => void;
  addAchievement: (playerId: string, achievementId: string) => void;
  resetAllStats: () => void;
  loadStats: () => void;
  saveStats: () => void;
}

const createDefaultStats = (playerId: string, playerName: string): PlayerStats => ({
  playerId,
  playerName,
  totalGamesPlayed: 0,
  totalWins: 0,
  thiefWins: 0,
  detectiveWins: 0,
  witnessWins: 0,
  innocentWins: 0,
  totalScore: 0,
  averageScore: 0,
  captureAccuracy: 0,
  escapeCount: 0,
  caughtCount: 0,
  accuracyStreak: 0,
  achievements: [],
  lastPlayedDate: new Date().toISOString(),
  createdDate: new Date().toISOString(),
});

export const usePlayerStatsStore = create<PlayerStatsStore>((set, get) => ({
  allPlayerStats: {},
  leaderboard: [],

  recordGameResult: (playerId, playerName, role, won, score, suspectVoted, actualThief) => {
    set((state) => {
      const stats = state.allPlayerStats[playerId] || createDefaultStats(playerId, playerName);

      // Update base stats
      stats.totalGamesPlayed += 1;
      stats.totalScore += score;
      stats.averageScore = stats.totalScore / stats.totalGamesPlayed;
      stats.lastPlayedDate = new Date().toISOString();

      // Track wins by role
      if (won) {
        stats.totalWins += 1;
        if (role === 'THIEF') stats.thiefWins += 1;
        else if (role === 'DETECTIVE') stats.detectiveWins += 1;
        else if (role === 'WITNESS') stats.witnessWins += 1;
        else stats.innocentWins += 1;
      }

      // Track Thief escapes/captures
      if (role === 'THIEF') {
        if (won) {
          stats.escapeCount += 1;
        } else {
          stats.caughtCount += 1;
        }
      }

      // Track capture accuracy (correct votes on Thief)
      if (suspectVoted === actualThief) {
        stats.captureAccuracy = (stats.captureAccuracy * (stats.totalGamesPlayed - 1) + 100) / stats.totalGamesPlayed;
        stats.accuracyStreak += 1;
      } else {
        stats.accuracyStreak = 0;
      }

      return {
        allPlayerStats: {
          ...state.allPlayerStats,
          [playerId]: stats,
        },
      };
    });

    // Auto-save
    get().saveStats();
  },

  getPlayerStats: (playerId: string) => {
    return get().allPlayerStats[playerId];
  },

  getAllStats: () => {
    return Object.values(get().allPlayerStats);
  },

  updateLeaderboard: () => {
    const stats = get().getAllStats();
    const leaderboard: Leaderboard[] = stats
      .map((s) => ({
        playerId: s.playerId,
        playerName: s.playerName,
        totalWins: s.totalWins,
        totalScore: s.totalScore,
        averageScore: s.averageScore,
      }))
      .sort((a, b) => {
        // Sort by wins first, then by average score
        if (b.totalWins !== a.totalWins) {
          return b.totalWins - a.totalWins;
        }
        return b.averageScore - a.averageScore;
      })
      .map((entry, index) => ({
        ...entry,
        position: index + 1,
      }));

    set({ leaderboard });
  },

  addAchievement: (playerId: string, achievementId: string) => {
    set((state) => {
      const stats = state.allPlayerStats[playerId];
      if (stats && !stats.achievements.includes(achievementId)) {
        stats.achievements.push(achievementId);
      }
      return state;
    });
    get().saveStats();
  },

  resetAllStats: () => {
    set({
      allPlayerStats: {},
      leaderboard: [],
    });
    storage.delete(mmkvKeys.playerStats);
  },

  loadStats: () => {
    try {
      const savedStats = storage.getString(mmkvKeys.playerStats);
      if (savedStats) {
        const parsed = JSON.parse(savedStats);
        set({ allPlayerStats: parsed });
      }
    } catch (e) {
      console.warn('Failed to load player stats:', e);
    }
  },

  saveStats: () => {
    try {
      const stats = get().allPlayerStats;
      storage.set(mmkvKeys.playerStats, JSON.stringify(stats));
    } catch (e) {
      console.warn('Failed to save player stats:', e);
    }
  },
}));
