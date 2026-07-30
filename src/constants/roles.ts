import { Role } from '../types/game.types';

export interface RoleDefinition {
  id: Role;
  name: string;
  emoji: string;
  description: string;
  shortDescription: string;
  ability: string;
  motivation: string;
  alignment: 'thief' | 'detective' | 'neutral';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  winCondition: string;
  specialAction?: string;
  pointsForWin: number;
  pointsForCorrectVote: number;
}

/**
 * Core Roles (Available in all game modes)
 */
export const THIEF: RoleDefinition = {
  id: 'THIEF',
  name: 'The Thief',
  emoji: '🏃',
  description: 'The mastermind who stole the money. Your job is to convince others of your innocence.',
  shortDescription: 'Stole the money, avoid detection',
  ability: 'STEAL - Can perform a secret action each round',
  motivation: 'Escape with the stolen money',
  alignment: 'thief',
  difficulty: 'intermediate',
  winCondition: 'Survive all rounds without being caught',
  pointsForWin: 3,
  pointsForCorrectVote: 1,
};

export const DETECTIVE: RoleDefinition = {
  id: 'DETECTIVE',
  name: 'The Detective',
  emoji: '🔍',
  description: 'A seasoned investigator tasked with catching the thief. You get extra info to help solve the crime.',
  shortDescription: 'Catch the thief, solve the crime',
  ability: 'OBSERVE - See an extra clue before voting begins',
  motivation: 'Identify and catch the thief',
  alignment: 'detective',
  difficulty: 'intermediate',
  winCondition: 'Successfully identify the thief during voting',
  pointsForWin: 3,
  pointsForCorrectVote: 2,
};

export const WITNESS: RoleDefinition = {
  id: 'WITNESS',
  name: 'The Witness',
  emoji: '👁️',
  description: 'You saw something suspicious but don\'t know exactly who did it. Help the detective solve the case.',
  shortDescription: 'Give hints about the thief',
  ability: 'HINT - Drop an anonymous clue during discussion',
  motivation: 'Help catch the guilty party',
  alignment: 'detective',
  difficulty: 'beginner',
  winCondition: 'Help the detective catch the thief',
  pointsForWin: 2,
  pointsForCorrectVote: 2,
};

export const INNOCENT: RoleDefinition = {
  id: 'INNOCENT',
  name: 'Innocent Bystander',
  emoji: '😶',
  description: 'You\'re caught up in this mess but had nothing to do with the theft. Help find the real criminal.',
  shortDescription: 'Unknown role, help catch thief',
  ability: 'NONE - No special ability',
  motivation: 'Vote correctly and clear your name',
  alignment: 'detective',
  difficulty: 'beginner',
  winCondition: 'Successfully identify the thief during voting',
  pointsForWin: 2,
  pointsForCorrectVote: 2,
};

/**
 * Extended Roles (Available in advanced modes)
 */
export const INFORMANT: RoleDefinition = {
  id: 'INFORMANT',
  name: 'The Informant',
  emoji: '🕵️',
  description: 'A street-level information broker. You know secrets about one other player.',
  shortDescription: 'Know one secret about another player',
  ability: 'INTEL - Learn if one player is the Thief or not',
  motivation: 'Identify the thief while protecting your source',
  alignment: 'detective',
  difficulty: 'intermediate',
  winCondition: 'Help catch the thief with your intel',
  specialAction: 'At the start of voting, learn if a chosen player is innocent or the thief',
  pointsForWin: 2,
  pointsForCorrectVote: 2,
};

export const DECOY: RoleDefinition = {
  id: 'DECOY',
  name: 'The Decoy',
  emoji: '🎭',
  description: 'A suspicious person who looks guilty but isn\'t. Confuse the investigators.',
  shortDescription: 'Act suspicious to throw off the detective',
  ability: 'REDIRECT - Draw suspicion away during voting',
  motivation: 'Let someone else take the fall',
  alignment: 'neutral',
  difficulty: 'intermediate',
  winCondition: 'Get voted off instead of the thief, or help thief escape',
  specialAction: 'During discussion, you can make an accusation that doesn\'t count toward voting',
  pointsForWin: 2,
  pointsForCorrectVote: 1,
};

export const GUARDIAN: RoleDefinition = {
  id: 'GUARDIAN',
  name: 'The Guardian',
  emoji: '🛡️',
  description: 'An honest person trying to protect an innocent player. But no one knows who you\'re protecting.',
  shortDescription: 'Protect one innocent player',
  ability: 'PROTECT - Shield one player from being framed',
  motivation: 'Protect the innocent from false accusations',
  alignment: 'detective',
  difficulty: 'advanced',
  winCondition: 'Protect the right person and help catch the thief',
  specialAction: 'Choose one player to protect - if they\'re framed, the frame fails',
  pointsForWin: 3,
  pointsForCorrectVote: 2,
};

export const PROFILER: RoleDefinition = {
  id: 'PROFILER',
  name: 'The Profiler',
  emoji: '🧠',
  description: 'An expert at reading people. You can analyze someone during discussion.',
  shortDescription: 'Read a player\'s body language',
  ability: 'ANALYZE - Get a hint about one player\'s innocence level',
  motivation: 'Use psychology to find the thief',
  alignment: 'detective',
  difficulty: 'intermediate',
  winCondition: 'Use analysis to help catch the thief',
  specialAction: 'Choose one player - get hints about their trustworthiness',
  pointsForWin: 2,
  pointsForCorrectVote: 2,
};

export const BOUNTY_HUNTER: RoleDefinition = {
  id: 'BOUNTY_HUNTER',
  name: 'The Bounty Hunter',
  emoji: '💰',
  description: 'Motivated by reward money. You get a bonus if you vote correctly.',
  shortDescription: 'Track the thief for reward',
  ability: 'TRACK - Get evidence hints during discussion',
  motivation: 'Capture the thief and claim the reward',
  alignment: 'detective',
  difficulty: 'beginner',
  winCondition: 'Correctly identify the thief',
  pointsForWin: 4,
  pointsForCorrectVote: 3,
};

export const MOLE: RoleDefinition = {
  id: 'MOLE',
  name: 'The Mole',
  emoji: '🐭',
  description: 'An insider working against the investigation. You\'re secretly on the thief\'s side.',
  shortDescription: 'Secretly help the thief',
  ability: 'SABOTAGE - Disrupt clues during the investigation',
  motivation: 'Help the thief escape undetected',
  alignment: 'thief',
  difficulty: 'advanced',
  winCondition: 'Help the thief escape without being discovered',
  specialAction: 'Once per game, destroy a clue before voting starts',
  pointsForWin: 3,
  pointsForCorrectVote: 0,
};

export const MASTERMIND: RoleDefinition = {
  id: 'MASTERMIND',
  name: 'The Mastermind',
  emoji: '👑',
  description: 'The true orchestrator. Everything was planned. You know the thief\'s identity.',
  shortDescription: 'Know the thief, orchestrate events',
  ability: 'COMMAND - See the thief\'s identity and give hints',
  motivation: 'Orchestrate the perfect escape',
  alignment: 'thief',
  difficulty: 'advanced',
  winCondition: 'Help the thief escape while staying hidden',
  specialAction: 'You know who the thief is, but can\'t directly communicate with them',
  pointsForWin: 3,
  pointsForCorrectVote: 0,
};

// Registry for easy access
export const ROLES_BY_ID: Record<string, RoleDefinition> = {
  THIEF,
  DETECTIVE,
  WITNESS,
  INNOCENT,
  INFORMANT,
  DECOY,
  GUARDIAN,
  PROFILER,
  BOUNTY_HUNTER,
  MOLE,
  MASTERMIND,
};

// Group roles by alignment
export const ROLES_BY_ALIGNMENT = {
  thief: [THIEF, MOLE, MASTERMIND],
  detective: [DETECTIVE, WITNESS, INNOCENT, INFORMANT, GUARDIAN, PROFILER, BOUNTY_HUNTER],
  neutral: [DECOY],
};

// Group roles by difficulty
export const ROLES_BY_DIFFICULTY = {
  beginner: [INNOCENT, WITNESS, BOUNTY_HUNTER],
  intermediate: [THIEF, DETECTIVE, INFORMANT, DECOY, PROFILER],
  advanced: [GUARDIAN, MOLE, MASTERMIND],
};

export const getAllRoles = (): RoleDefinition[] => Object.values(ROLES_BY_ID);
export const getCoreRoles = (): RoleDefinition[] => [THIEF, DETECTIVE, WITNESS, INNOCENT];
export const getExtendedRoles = (): RoleDefinition[] => [
  INFORMANT,
  DECOY,
  GUARDIAN,
  PROFILER,
  BOUNTY_HUNTER,
  MOLE,
  MASTERMIND,
];
