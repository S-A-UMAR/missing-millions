import { assignRoles, useGameStore } from '../src/store/useGameStore';
import { Player, StoryTemplate, GameSettings, GameMode } from '../src/types/game.types';

// Mock MMKV storage to prevent native module crashes in testing
jest.mock('../src/services/mmkv', () => ({
  storage: {
    getString: jest.fn(),
    set: jest.fn(),
  },
  mmkvKeys: {
    SETTINGS: 'game_settings',
    PLAYERS: 'saved_players',
    HIGH_SCORES: 'high_scores',
  },
}));

describe('The Missing Millions - Game Logic Unit Tests', () => {
  const samplePlayers: Player[] = [
    { id: '1', name: 'Alice', assignedLocation: null },
    { id: '2', name: 'Bob', assignedLocation: null },
    { id: '3', name: 'Charlie', assignedLocation: null },
    { id: '4', name: 'Diana', assignedLocation: null },
    { id: '5', name: 'Evan', assignedLocation: null },
    { id: '6', name: 'Frank', assignedLocation: null },
  ];

  const testGameSettings: GameSettings = {
    rounds: 3,
    timer: 60,
    complexity: 'SIMPLE',
    selectedGameMode: 'CLASSIC_INVESTIGATION' as GameMode,
    numThieves: 1,
    allowRecruitment: false,
    allowBribery: false,
    hasDetective: true,
    hasWitness: true,
    hasInformant: false,
  };

  const sampleStories: StoryTemplate[] = [
    {
      id: 'test_story',
      title: 'Test Story',
      description: 'A test story description.',
      locations: [],
      timelineEvents: [],
      clues: [
        { id: 'tc1', storyId: 'test_story', text: 'Clue 1', type: 'GENERAL', isGenuine: true, orderInStory: 1 },
        { id: 'tc2', storyId: 'test_story', text: 'Clue 2', type: 'GENERAL', isGenuine: true, orderInStory: 2 },
      ]
    }
  ];

  beforeEach(() => {
    useGameStore.setState({
      players: [],
      gameSettings: testGameSettings,
      currentRound: 1,
      gameState: 'LOBBY',
      assignedRoles: {},
      thiefAction: null,
      framedPlayerId: null,
      accompliceId: null,
      votes: {},
      scores: {},
      stories: [],
      currentStory: null,
      currentClueIndex: 0,
      revealPlayerIndex: 0,
      votePlayerIndex: 0,
      votedOutPlayerId: null,
      thiefCaught: false,
    });
  });

  describe('Role Assignment Logic', () => {
    test('should assign exactly one Thief', () => {
      const roles = assignRoles(samplePlayers.slice(0, 4), testGameSettings);
      const thiefCount = Object.values(roles).filter(role => role === 'THIEF').length;
      expect(thiefCount).toBe(1);
    });

    test('should assign 1 Thief, 1 Detective for a 5-player game', () => {
      const roles = assignRoles(samplePlayers.slice(0, 5), { ...testGameSettings, hasWitness: false });
      const thiefCount = Object.values(roles).filter(role => role === 'THIEF').length;
      const detectiveCount = Object.values(roles).filter(role => role === 'DETECTIVE').length;
      const innocentCount = Object.values(roles).filter(role => role === 'INNOCENT').length;

      expect(thiefCount).toBe(1);
      expect(detectiveCount).toBe(1);
      expect(innocentCount).toBe(3);
    });

    test('should assign 1 Thief, 1 Detective, 1 Witness for a 6-player game', () => {
      const roles = assignRoles(samplePlayers, testGameSettings);
      const thiefCount = Object.values(roles).filter(role => role === 'THIEF').length;
      const detectiveCount = Object.values(roles).filter(role => role === 'DETECTIVE').length;
      const witnessCount = Object.values(roles).filter(role => role === 'WITNESS').length;
      const innocentCount = Object.values(roles).filter(role => role === 'INNOCENT').length;

      expect(thiefCount).toBe(1);
      expect(detectiveCount).toBe(1);
      expect(witnessCount).toBe(1);
      expect(innocentCount).toBe(3);
    });
  });

  describe('Zustand Game State Operations', () => {
    test('should add and remove players', () => {
      const store = useGameStore.getState();
      expect(store.players.length).toBe(0);

      useGameStore.getState().addPlayer('Alice');
      expect(useGameStore.getState().players.length).toBe(1);
      expect(useGameStore.getState().players[0].name).toBe('Alice');

      const id = useGameStore.getState().players[0].id;
      useGameStore.getState().removePlayer(id);
      expect(useGameStore.getState().players.length).toBe(0);
    });

    test('should start the game and initialize default state', () => {
      const store = useGameStore.getState();
      samplePlayers.slice(0, 4).forEach(p => store.addPlayer(p.name));

      useGameStore.getState().startGame(sampleStories);

      const updatedStore = useGameStore.getState();
      expect(updatedStore.gameState).toBe('ROLE_REVEAL');
      expect(updatedStore.currentRound).toBe(1);
      expect(updatedStore.currentStory).toEqual(sampleStories[0]);
      expect(Object.keys(updatedStore.assignedRoles).length).toBe(4);
      expect(updatedStore.scores[updatedStore.players[0].id]).toBe(0);
    });

    test('should calculate scores correctly when Thief is caught', () => {
      // Setup players and start game
      const store = useGameStore.getState();
      samplePlayers.slice(0, 4).forEach(p => store.addPlayer(p.name));
      useGameStore.getState().startGame(sampleStories);

      // Force specific roles to check scoring
      const players = useGameStore.getState().players;
      const forcedRoles = {
        [players[0].id]: 'THIEF' as const,
        [players[1].id]: 'DETECTIVE' as const,
        [players[2].id]: 'INNOCENT' as const,
        [players[3].id]: 'INNOCENT' as const,
      };
      useGameStore.setState({ assignedRoles: forcedRoles });

      // Everyone votes for Thief (player 0)
      useGameStore.getState().castVote(players[0].id); // Player 0 votes
      useGameStore.getState().castVote(players[0].id); // Player 1 votes
      useGameStore.getState().castVote(players[0].id); // Player 2 votes
      useGameStore.getState().castVote(players[0].id); // Player 3 votes

      const endStore = useGameStore.getState();
      expect(endStore.gameState).toBe('OUTCOME');
      expect(endStore.thiefCaught).toBe(true);
      expect(endStore.votedOutPlayerId).toBe(players[0].id);

      // Detective (Player 1) should get +3 points
      expect(endStore.scores[players[1].id]).toBe(3);
      // Innocents who voted for Thief (Player 2 and 3) should get +2 points
      expect(endStore.scores[players[2].id]).toBe(2);
      expect(endStore.scores[players[3].id]).toBe(2);
      // Thief (Player 0) gets +0 points
      expect(endStore.scores[players[0].id]).toBe(0);
    });

    test('should calculate scores correctly when Thief escapes', () => {
      const store = useGameStore.getState();
      samplePlayers.slice(0, 4).forEach(p => store.addPlayer(p.name));
      useGameStore.getState().startGame(sampleStories);

      const players = useGameStore.getState().players;
      const forcedRoles = {
        [players[0].id]: 'THIEF' as const,
        [players[1].id]: 'DETECTIVE' as const,
        [players[2].id]: 'INNOCENT' as const,
        [players[3].id]: 'INNOCENT' as const,
      };
      useGameStore.setState({ assignedRoles: forcedRoles });

      // Everyone votes for Innocent (player 2)
      useGameStore.getState().castVote(players[2].id);
      useGameStore.getState().castVote(players[2].id);
      useGameStore.getState().castVote(players[2].id);
      useGameStore.getState().castVote(players[2].id);

      const endStore = useGameStore.getState();
      expect(endStore.gameState).toBe('OUTCOME');
      expect(endStore.thiefCaught).toBe(false);
      expect(endStore.votedOutPlayerId).toBe(players[2].id);

      // Thief (Player 0) should get +3 points
      expect(endStore.scores[players[0].id]).toBe(3);
      // Others voted for player 2 (Innocent), not the Thief, so they get +0 points
      expect(endStore.scores[players[1].id]).toBe(0);
      expect(endStore.scores[players[3].id]).toBe(0);
    });
  });
});
