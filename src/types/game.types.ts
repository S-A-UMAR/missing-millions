export type GameState =
  | 'LOBBY'
  | 'ROLE_REVEAL'
  | 'STORY_INTRO'
  | 'STORY_CLUES'
  | 'DISCUSSION'
  | 'SECRET_ACTION'
  | 'VOTING'
  | 'OUTCOME'
  | 'TRUTH_REPLAY'
  | 'SCOREBOARD';

export type GameMode =
  | 'CLASSIC_INVESTIGATION'
  | 'INSIDE_JOB'
  | 'DOUBLE_TROUBLE'
  | 'CORRUPTION'
  | 'NO_ONE_IS_INNOCENT'
  | 'MASTERMIND'
  | 'SILENT_NIGHT'
  | 'TIME_ATTACK'
  | 'STORY_CAMPAIGN'
  | 'CHAOS_MODE'
  | 'HARDCORE_DETECTIVE'
  | 'CUSTOM';

export type Role =
  | 'THIEF'
  | 'DETECTIVE'
  | 'WITNESS'
  | 'INNOCENT'
  | 'MASTERMIND'
  | 'INFORMANT'
  | 'DECOY'
  | 'GUARDIAN'
  | 'PROFILER'
  | 'BOUNTY_HUNTER'
  | 'MOLE';

export type ThiefAction =
  | 'STEAL'
  | 'DESTROY_EVIDENCE'
  | 'FRAME_PLAYER'
  | 'RECRUIT_ACCOMPLICE';

export type ClueType =
  | 'FOOTPRINT'
  | 'WITNESS_STATEMENT'
  | 'CCTV_FOOTAGE'
  | 'MISSING_KEY'
  | 'SUSPICIOUS_BEHAVIOR'
  | 'TIMELINE_EVENT'
  | 'GENERAL';

export interface Location {
  id: string;
  name: string;
  description: string;
  privateClue?: string; // Predefined private intelligence shown only to the player in this room
}

export interface Player {
  id: string;
  name: string;
  assignedLocation?: Location | null;
}

export interface Clue {
  id: string;
  storyId: string;
  text: string;
  type: ClueType;
  isGenuine: boolean;
  orderInStory: number;
}

export interface StoryTemplate {
  id: string;
  title: string;
  description: string;
  locations: Location[];
  clues: Clue[];
  timelineEvents: string[];
}

export interface GameModeConfig {
  id: GameMode;
  name: string;
  description: string;
  bestFor: string;
  settings: Partial<GameSettings>;
}

export interface GameSettings {
  rounds: number;
  timer: number; // in seconds
  complexity: 'SIMPLE' | 'ADVANCED';
  themeMode?: 'light' | 'dark';
  selectedGameMode: GameMode;
  selectedMap?: string; // e.g., 'luxury_penthouse', 'casino'
  // Custom mode options
  numThieves?: number;
  allowRecruitment?: boolean;
  allowBribery?: boolean;
  hasDetective?: boolean;
  hasWitness?: boolean;
  hasInformant?: boolean;
  randomEventFrequency?: 'LOW' | 'MEDIUM' | 'HIGH';
  storyDifficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  evidenceDifficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  discussionLimit?: number; // Seconds per player in Silent Night mode
}

export interface ScoreState {
  playerId: string;
  score: number;
}

export interface RoundOutcome {
  eliminatedPlayerId: string | null;
  thiefCaught: boolean;
  thiefId: string;
  votes: Record<string, string>; // voterId -> suspectId
  thiefAction: ThiefAction | null;
  cluesShown: Clue[];
  framedPlayerId: string | null;
  accompliceId: string | null;
}
