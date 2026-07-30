export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string; // emoji
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  condition: string; // Human-readable condition
}

/**
 * 25+ Achievements to unlock through gameplay
 */
export const ACHIEVEMENTS: Record<string, Achievement> = {
  // Basic completion achievements
  FIRST_GAME: {
    id: 'first_game',
    name: 'Welcome to the Heist',
    description: 'Complete your first game',
    icon: '🎮',
    rarity: 'common',
    condition: 'Play 1 game',
  },
  
  // Thief achievements
  PERFECT_ESCAPE: {
    id: 'perfect_escape',
    name: 'Clean Getaway',
    description: 'Escape as Thief without being caught',
    icon: '🏃',
    rarity: 'uncommon',
    condition: 'Win as Thief',
  },
  FIVE_ESCAPES: {
    id: 'five_escapes',
    name: 'Professional',
    description: 'Escape 5 times as Thief',
    icon: '🏆',
    rarity: 'rare',
    condition: 'Win as Thief 5 times',
  },
  TEN_ESCAPES: {
    id: 'ten_escapes',
    name: 'Legendary Thief',
    description: 'Escape 10 times as Thief',
    icon: '👑',
    rarity: 'legendary',
    condition: 'Win as Thief 10 times',
  },
  FRAME_PERFECT: {
    id: 'frame_perfect',
    name: 'False Evidence',
    description: 'Successfully frame someone',
    icon: '🎭',
    rarity: 'uncommon',
    condition: 'Use Frame action',
  },
  
  // Detective achievements
  DETECTIVE_DUTY: {
    id: 'detective_duty',
    name: 'Deduction Master',
    description: 'Catch the Thief as Detective',
    icon: '🔍',
    rarity: 'uncommon',
    condition: 'Win as Detective',
  },
  FIVE_CATCHES: {
    id: 'five_catches',
    name: 'Elite Detective',
    description: 'Catch the Thief 5 times',
    icon: '⭐',
    rarity: 'rare',
    condition: 'Win as Detective 5 times',
  },
  EAGLE_EYE: {
    id: 'eagle_eye',
    name: 'Eagle Eye',
    description: 'Achieve 80%+ capture accuracy',
    icon: '👁️',
    rarity: 'rare',
    condition: '80%+ correct suspect votes',
  },
  
  // Witness achievements
  WITNESS_TESTIMONY: {
    id: 'witness_testimony',
    name: 'Credible Witness',
    description: 'Win as Witness',
    icon: '🙋',
    rarity: 'uncommon',
    condition: 'Win as Witness',
  },
  HINT_MASTER: {
    id: 'hint_master',
    name: 'Cryptic Clues',
    description: 'Drop hints 3 times',
    icon: '💭',
    rarity: 'uncommon',
    condition: 'Use Witness hint ability 3 times',
  },
  
  // Social achievements
  CREW_LEADER: {
    id: 'crew_leader',
    name: 'Crew Leader',
    description: 'Host 10 games',
    icon: '👥',
    rarity: 'uncommon',
    condition: 'Host 10 games',
  },
  PERFECT_TEAM: {
    id: 'perfect_team',
    name: 'Perfect Team',
    description: 'Play with same 4 people 5 times',
    icon: '🤝',
    rarity: 'rare',
    condition: 'Play with same team multiple times',
  },
  
  // Score achievements
  BANKROLL: {
    id: 'bankroll',
    name: 'Bankroll',
    description: 'Score 100+ points in one game',
    icon: '💰',
    rarity: 'uncommon',
    condition: 'Reach 100 points in single game',
  },
  HIGH_ROLLER: {
    id: 'high_roller',
    name: 'High Roller',
    description: 'Score 150+ points in one game',
    icon: '💎',
    rarity: 'rare',
    condition: 'Reach 150 points in single game',
  },
  MILLIONAIRE: {
    id: 'millionaire',
    name: 'Millionaire',
    description: 'Accumulate 1000+ total points',
    icon: '🏦',
    rarity: 'rare',
    condition: '1000 career points',
  },
  
  // Winning streaks
  WINNING_STREAK_3: {
    id: 'winning_streak_3',
    name: 'On a Roll',
    description: 'Win 3 consecutive games',
    icon: '🔥',
    rarity: 'uncommon',
    condition: '3 consecutive wins',
  },
  WINNING_STREAK_5: {
    id: 'winning_streak_5',
    name: 'Unstoppable',
    description: 'Win 5 consecutive games',
    icon: '⚡',
    rarity: 'rare',
    condition: '5 consecutive wins',
  },
  
  // Diverse gameplay
  JACK_OF_ALL_TRADES: {
    id: 'jack_of_all_trades',
    name: 'Jack of All Trades',
    description: 'Win as all 4 roles',
    icon: '🎪',
    rarity: 'uncommon',
    condition: 'Win as Thief, Detective, Witness, Innocent',
  },
  COLLECTOR: {
    id: 'collector',
    name: 'Collector',
    description: 'Unlock 10 achievements',
    icon: '🏅',
    rarity: 'common',
    condition: '10 achievements earned',
  },
  COMPLETIONIST: {
    id: 'completionist',
    name: 'Completionist',
    description: 'Unlock all achievements',
    icon: '🌟',
    rarity: 'legendary',
    condition: 'Earn all achievements',
  },
  
  // Action-based achievements
  BRIBERY_MASTER: {
    id: 'bribery_master',
    name: 'Bribery Master',
    description: 'Successfully bribe an Accomplice',
    icon: '🤑',
    rarity: 'uncommon',
    condition: 'Offer and receive accepted bribe',
  },
  
  NEUTRALIZER: {
    id: 'neutralizer',
    name: 'Neutralizer',
    description: 'Destroy evidence 5 times',
    icon: '🔥',
    rarity: 'rare',
    condition: 'Use Destroy Evidence action 5 times',
  },
  
  // Game mode specific
  SURVIVOR: {
    id: 'survivor',
    name: 'Survivor',
    description: 'Complete 3 rounds without being caught',
    icon: '🛡️',
    rarity: 'uncommon',
    condition: 'Play and win 3-round game as Thief',
  },
};

export const ACHIEVEMENT_LIST = Object.values(ACHIEVEMENTS);

export interface AchievementProgress {
  achievementId: string;
  progress: number; // 0-100
  unlocked: boolean;
  unlockedDate?: string;
}

export const getAchievementsByRarity = (rarity: string) => {
  return ACHIEVEMENT_LIST.filter((a) => a.rarity === rarity);
};

export const getTotalAchievementCount = () => ACHIEVEMENT_LIST.length;
