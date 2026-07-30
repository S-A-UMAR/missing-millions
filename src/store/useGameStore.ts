import { create } from 'zustand';
import { GameState, Role, Player, StoryTemplate, GameSettings, ThiefAction, Location, GameMode } from '../types/game.types';
import { storage, mmkvKeys } from '../services/mmkv';
import { saveGameStat } from '../services/db';
import { getGameModeById } from '../constants/gameModes';

interface GameStore {
  // State
  players: Player[];
  gameSettings: GameSettings;
  currentRound: number;
  gameState: GameState;
  assignedRoles: Record<string, Role>; // playerId -> Role
  thiefAction: ThiefAction | null;
  framedPlayerId: string | null;
  accompliceId: string | null;
  bribeOfferedToId: string | null;   // NEW: target of bribe offer
  bribeAccepted: boolean;            // NEW: did target accept?
  alibiLog: Record<string, string>;  // NEW: playerId -> locationId (claimed during discussion)
  randomEventText: string | null;    // NEW: random event that fires during discussion
  witnessHintDropped: boolean;       // NEW: witness used their hint ability
  votes: Record<string, string>; // voterId -> suspectId
  scores: Record<string, number>; // playerId -> score
  stories: StoryTemplate[];
  currentStory: StoryTemplate | null;
  currentClueIndex: number;
  revealPlayerIndex: number;
  votePlayerIndex: number;
  votedOutPlayerId: string | null;
  thiefCaught: boolean;

  // Actions
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  loadSavedData: () => void;
  updateSettings: (settings: Partial<GameSettings>) => void;
  selectGameMode: (mode: GameMode) => void;
  startGame: (availableStories: StoryTemplate[]) => void;
  nextRoleReveal: () => void;
  nextFromStoryIntro: () => void;
  nextClue: () => void;
  endDiscussion: () => void;
  setThiefAction: (action: ThiefAction, targetId?: string) => void;
  acceptBribe: () => void;            // NEW: target player accepts bribe
  declineBribe: () => void;           // NEW: target player declines bribe
  logAlibi: (playerId: string, locationId: string) => void; // NEW: log alibi during discussion
  dropWitnessHint: () => void;        // NEW: witness drops anonymous hint
  castVote: (suspectId: string) => void;
  nextFromOutcome: () => void;
  nextFromTruthReplay: () => void;
  nextRound: () => void;
  resetGame: () => void;
}

// Utility to generate a random ID
const generateId = () => Math.random().toString(36).substring(2, 9);

// Pool of random event texts that can fire during discussion
const RANDOM_EVENTS = [
  '🚨 BREAKING: The CCTV camera in the Study briefly came back online! One player was spotted moving near the safe.',
  '📨 ANONYMOUS TIP: An unsigned note was slipped under the door: "Check who left the party early."',
  '🔦 POWER SURGE: The lights flickered for 3 seconds. Someone was seen near the back exit.',
  '📞 INCOMING CALL: The Chairman received a call from an unknown number. Whoever stole the money may have had outside help.',
  '🔑 NEW EVIDENCE: Security found a spare key card that doesn\'t belong to any registered employee.',
  '👁️ WITNESS EMERGES: A cleaner claims they saw someone in the hallway 10 minutes before the discovery.',
  '💼 MISSING ITEM: A second locked briefcase was found open in the garage — it was not there this morning.',
  '🎭 RUMOUR MILL: Word spreads that someone tried to bribe the security guard earlier today.',
];

// Role assignment logic with game mode support
export const assignRoles = (players: Player[], gameSettings: GameSettings): Record<string, Role> => {
  const roles: Record<string, Role> = {};
  const shuffledPlayers = [...players].sort(() => Math.random() - 0.5);

  const numThieves = gameSettings.numThieves || 1;
  const extendedRoles: Role[] = ['INFORMANT', 'DECOY', 'GUARDIAN', 'PROFILER', 'BOUNTY_HUNTER', 'MOLE'];
  let extendedRoleIndex = 0;

  // Assign thieves first
  const thiefIds: string[] = [];
  for (let i = 0; i < numThieves && i < shuffledPlayers.length; i++) {
    thiefIds.push(shuffledPlayers[i].id);
    roles[shuffledPlayers[i].id] = 'THIEF';
  }

  // Assign other roles based on settings
  let roleIndex = numThieves;
  if (gameSettings.hasDetective && roleIndex < shuffledPlayers.length) {
    roles[shuffledPlayers[roleIndex].id] = 'DETECTIVE';
    roleIndex++;
  }
  if (gameSettings.hasWitness && roleIndex < shuffledPlayers.length) {
    roles[shuffledPlayers[roleIndex].id] = 'WITNESS';
    roleIndex++;
  }
  if (gameSettings.selectedGameMode === 'MASTERMIND' && roleIndex < shuffledPlayers.length) {
    roles[shuffledPlayers[roleIndex].id] = 'MASTERMIND';
    roleIndex++;
  }

  // Assign extended roles for games with 6+ players
  const isExtendedMode = players.length >= 6 && gameSettings.selectedGameMode === 'EXTENDED';
  if (isExtendedMode) {
    while (roleIndex < shuffledPlayers.length && extendedRoleIndex < extendedRoles.length) {
      roles[shuffledPlayers[roleIndex].id] = extendedRoles[extendedRoleIndex];
      roleIndex++;
      extendedRoleIndex++;
    }
  }

  // Assign rest as innocent
  players.forEach((player) => {
    if (!roles[player.id]) {
      roles[player.id] = 'INNOCENT';
    }
  });

  return roles;
};

// Location assignment logic — Thief always gets the crime scene location (index 0)
const assignLocations = (
  players: Player[],
  locations: Location[] | undefined | null,
  roles: Record<string, Role>
): Player[] => {
  const safeLocations = locations || [];
  if (safeLocations.length === 0) return players.map(p => ({ ...p, assignedLocation: null }));

  // Crime scene is always the first location — give it to the Thief
  const crimeScene = safeLocations[0];
  const otherLocations = [...safeLocations.slice(1)].sort(() => Math.random() - 0.5);

  let otherLocationIndex = 0;

  return players.map((player) => {
    const role = roles[player.id];
    if (role === 'THIEF') {
      return { ...player, assignedLocation: crimeScene };
    }
    const loc = otherLocations[otherLocationIndex % otherLocations.length];
    otherLocationIndex++;
    return { ...player, assignedLocation: loc };
  });
};

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial State
  players: [],
  gameSettings: {
    rounds: 3,
    timer: 60,
    complexity: 'SIMPLE',
    themeMode: 'light',
    selectedGameMode: 'CLASSIC_INVESTIGATION',
  },
  currentRound: 1,
  gameState: 'LOBBY',
  assignedRoles: {},
  thiefAction: null,
  framedPlayerId: null,
  accompliceId: null,
  bribeOfferedToId: null,
  bribeAccepted: false,
  alibiLog: {},
  randomEventText: null,
  witnessHintDropped: false,
  votes: {},
  scores: {},
  stories: [],
  currentStory: null,
  currentClueIndex: 0,
  revealPlayerIndex: 0,
  votePlayerIndex: 0,
  votedOutPlayerId: null,
  thiefCaught: false,

  // Actions
  loadSavedData: () => {
    try {
      const savedPlayersRaw = storage.getString(mmkvKeys.PLAYERS);
      const savedSettingsRaw = storage.getString(mmkvKeys.SETTINGS);

      if (savedPlayersRaw) {
        const savedPlayers = JSON.parse(savedPlayersRaw);
        set({ players: savedPlayers });
      }
      if (savedSettingsRaw) {
        const savedSettings = JSON.parse(savedSettingsRaw);
        set({ gameSettings: savedSettings });
      }
    } catch (e) {
      console.warn('Failed to load saved configuration from MMKV:', e);
    }
  },

  addPlayer: (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const { players } = get();
    // Validate uniqueness
    if (players.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())) return;

    const newPlayers = [...players, { id: generateId(), name: trimmed, assignedLocation: null }];
    set({ players: newPlayers });
    storage.set(mmkvKeys.PLAYERS, JSON.stringify(newPlayers));
  },

  removePlayer: (id: string) => {
    const { players } = get();
    const newPlayers = players.filter((p) => p.id !== id);
    set({ players: newPlayers });
    storage.set(mmkvKeys.PLAYERS, JSON.stringify(newPlayers));
  },

  updateSettings: (newSettings: Partial<GameSettings>) => {
    const updated = { ...get().gameSettings, ...newSettings };
    set({ gameSettings: updated });
    storage.set(mmkvKeys.SETTINGS, JSON.stringify(updated));
  },

  selectGameMode: (mode: GameMode) => {
    const modeConfig = getGameModeById(mode);
    const currentSettings = get().gameSettings;
    const updatedSettings: GameSettings = {
      ...currentSettings,
      selectedGameMode: mode,
      ...(modeConfig?.settings || {}),
    };
    set({ gameSettings: updatedSettings });
    storage.set(mmkvKeys.SETTINGS, JSON.stringify(updatedSettings));
  },

  startGame: (availableStories: StoryTemplate[]) => {
    const { players, gameSettings } = get();
    if (players.length < 4) return;

    // Pick a random story
    const randomStory = availableStories[Math.floor(Math.random() * availableStories.length)] || null;

    // Reset scores for a fresh game
    const initialScores: Record<string, number> = {};
    players.forEach((p) => {
      initialScores[p.id] = 0;
    });

    const roles = assignRoles(players, gameSettings);
    const playersWithLocations = randomStory
      ? assignLocations(players, randomStory.locations, roles)
      : players;

    set({
      stories: availableStories,
      currentStory: randomStory,
      currentRound: 1,
      // ✅ FIXED: Story comes FIRST, then Role Reveal
      gameState: 'STORY_INTRO',
      assignedRoles: roles,
      players: playersWithLocations,
      revealPlayerIndex: 0,
      scores: initialScores,
      thiefAction: null,
      framedPlayerId: null,
      accompliceId: null,
      bribeOfferedToId: null,
      bribeAccepted: false,
      alibiLog: {},
      randomEventText: null,
      witnessHintDropped: false,
      votes: {},
      currentClueIndex: 0,
      votedOutPlayerId: null,
      thiefCaught: false,
    });
  },

  // Story intro → Role Reveal (with embedded location)
  nextFromStoryIntro: () => {
    set({ gameState: 'ROLE_REVEAL', revealPlayerIndex: 0 });
  },

  // Role Reveal now covers both role + location in one combined dossier
  nextRoleReveal: () => {
    const { revealPlayerIndex, players } = get();
    if (revealPlayerIndex < players.length - 1) {
      set({ revealPlayerIndex: revealPlayerIndex + 1 });
    } else {
      // After all players have seen their role+location, go to clues
      set({ gameState: 'STORY_CLUES', currentClueIndex: 0, revealPlayerIndex: 0 });
    }
  },

  nextClue: () => {
    const { currentClueIndex, currentStory } = get();
    if (!currentStory) return;

    if (currentClueIndex < currentStory.clues.length - 1) {
      set({ currentClueIndex: currentClueIndex + 1 });
    } else {
      // Pick a random event to potentially fire during discussion
      const randomEvent = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
      set({ gameState: 'DISCUSSION', randomEventText: randomEvent });
    }
  },

  endDiscussion: () => {
    set({ gameState: 'SECRET_ACTION', thiefAction: null });
  },

  logAlibi: (playerId: string, locationId: string) => {
    const { alibiLog } = get();
    set({ alibiLog: { ...alibiLog, [playerId]: locationId } });
  },

  dropWitnessHint: () => {
    set({ witnessHintDropped: true });
  },

  setThiefAction: (action: ThiefAction, targetId?: string) => {
    const newState: Partial<GameStore> = {
      thiefAction: action,
      gameState: 'VOTING',
      votePlayerIndex: 0,
      votes: {},
    };

    if (action === 'FRAME_PLAYER' && targetId) {
      newState.framedPlayerId = targetId;
    }

    if (action === 'RECRUIT_ACCOMPLICE' && targetId) {
      // Store the bribe offer; actual accept/decline happens during that player's secret action turn
      newState.bribeOfferedToId = targetId;
      newState.accompliceId = null; // will be set if accepted
    }

    set(newState);
  },

  acceptBribe: () => {
    const { bribeOfferedToId } = get();
    set({ bribeAccepted: true, accompliceId: bribeOfferedToId });
  },

  declineBribe: () => {
    set({ bribeAccepted: false, bribeOfferedToId: null });
  },

  castVote: (suspectId: string) => {
    const { votePlayerIndex, players, votes, assignedRoles, scores, framedPlayerId, accompliceId } = get();
    const voter = players[votePlayerIndex];
    const newVotes = { ...votes, [voter.id]: suspectId };

    if (votePlayerIndex < players.length - 1) {
      set({
        votes: newVotes,
        votePlayerIndex: votePlayerIndex + 1,
      });
    } else {
      // All votes cast - Tally votes
      const voteCounts: Record<string, number> = {};
      players.forEach((p) => {
        voteCounts[p.id] = 0;
      });

      // Apply framed player bonus vote
      if (framedPlayerId) {
        voteCounts[framedPlayerId] = (voteCounts[framedPlayerId] || 0) + 1;
      }

      Object.values(newVotes).forEach((sId) => {
        if (voteCounts[sId] !== undefined) {
          voteCounts[sId] += 1;
        }
      });

      // Find player(s) with max votes
      let maxVotes = -1;
      let suspectWinners: string[] = [];
      Object.entries(voteCounts).forEach(([pid, count]) => {
        if (count > maxVotes) {
          maxVotes = count;
          suspectWinners = [pid];
        } else if (count === maxVotes) {
          suspectWinners.push(pid);
        }
      });

      // Tie = no one caught
      const eliminatedId = suspectWinners.length === 1 ? suspectWinners[0] : null;
      const thiefId = Object.keys(assignedRoles).find((pid) => assignedRoles[pid] === 'THIEF') || '';

      const caught = eliminatedId === thiefId;
      const updatedScores = { ...scores };

      if (caught) {
        // Detective +3, Witness +2, Innocents who voted correctly +2
        players.forEach((p) => {
          const role = assignedRoles[p.id];
          const votedFor = newVotes[p.id];

          if (role === 'DETECTIVE') {
            updatedScores[p.id] += 3;
          } else if (role === 'WITNESS') {
            updatedScores[p.id] += 2;
          } else if (votedFor === thiefId && role !== 'THIEF') {
            updatedScores[p.id] += 2;
          }

          if (p.id === accompliceId) {
            updatedScores[p.id] -= 2; // Penalty for caught accomplice
          }
        });
      } else {
        // Thief escapes +3, accomplice +2, anyone who voted correctly still gets +1
        players.forEach((p) => {
          const role = assignedRoles[p.id];
          const votedFor = newVotes[p.id];

          if (role === 'THIEF') {
            updatedScores[p.id] += 3;
          } else if (votedFor === thiefId) {
            updatedScores[p.id] += 1;
          }

          if (p.id === accompliceId) {
            updatedScores[p.id] += 2; // Bonus for escaping accomplice
          }
        });
      }

      // Save stats to DB
      const winnerTeam = caught ? 'INVESTIGATORS' : 'THIEF';
      saveGameStat(get().currentRound, caught, winnerTeam).catch((err) => {
        console.warn('Failed to save game stat:', err);
      });

      set({
        votes: newVotes,
        votedOutPlayerId: eliminatedId,
        thiefCaught: caught,
        scores: updatedScores,
        gameState: 'OUTCOME',
      });
    }
  },

  nextFromOutcome: () => {
    set({ gameState: 'TRUTH_REPLAY' });
  },

  nextFromTruthReplay: () => {
    set({ gameState: 'SCOREBOARD' });
  },

  nextRound: () => {
    const { currentRound, gameSettings, players, stories, assignedRoles } = get();

    if (currentRound < gameSettings.rounds) {
      const randomStory = stories[Math.floor(Math.random() * stories.length)] || null;
      const roles = assignRoles(players, gameSettings);
      const playersWithLocations = randomStory
        ? assignLocations(players, randomStory.locations, roles)
        : players;

      set({
        currentRound: currentRound + 1,
        // ✅ FIXED: New round also starts with Story
        gameState: 'STORY_INTRO',
        assignedRoles: roles,
        players: playersWithLocations,
        revealPlayerIndex: 0,
        thiefAction: null,
        framedPlayerId: null,
        accompliceId: null,
        bribeOfferedToId: null,
        bribeAccepted: false,
        alibiLog: {},
        randomEventText: null,
        witnessHintDropped: false,
        votes: {},
        currentClueIndex: 0,
        votedOutPlayerId: null,
        thiefCaught: false,
        currentStory: randomStory,
      });
    } else {
      // Game Over, go back to Lobby
      set({ gameState: 'LOBBY' });
    }
  },

  resetGame: () => {
    set({
      currentRound: 1,
      gameState: 'LOBBY',
      assignedRoles: {},
      thiefAction: null,
      framedPlayerId: null,
      accompliceId: null,
      bribeOfferedToId: null,
      bribeAccepted: false,
      alibiLog: {},
      randomEventText: null,
      witnessHintDropped: false,
      votes: {},
      currentStory: null,
      currentClueIndex: 0,
      revealPlayerIndex: 0,
      votePlayerIndex: 0,
      votedOutPlayerId: null,
      thiefCaught: false,
    });
  },
}));
