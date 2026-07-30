import { Location } from '../types/game.types';

export interface MapDefinition {
  id: string;
  name: string;
  emoji: string;
  description: string;
  theme: string;
  difficulty: 'easy' | 'medium' | 'hard';
  locations: Location[];
  atmosphere: string; // Mood/vibe description
}

/**
 * Map: LUXURY PENTHOUSE
 */
export const LUXURY_PENTHOUSE: MapDefinition = {
  id: 'luxury-penthouse',
  name: 'Luxury Penthouse',
  emoji: '🏢',
  description: 'High-rise apartment overlooking the city. Perfect place for high-stakes crime.',
  theme: 'Modern opulence with floor-to-ceiling windows and minimalist decor',
  difficulty: 'easy',
  atmosphere: 'Sleek, sophisticated, tense with city views',
  locations: [
    {
      id: 'crime-scene',
      name: 'Master Bedroom Safe',
      description: 'Luxurious master bedroom with an open wall safe. The theft occurred here.',
      privateClue: 'You notice fresh scratches around the safe lock - someone knew exactly what they were doing.',
    },
    {
      id: 'living-room',
      name: 'Living Room',
      description: 'Modern living area with floor-to-ceiling windows overlooking the skyline.',
      privateClue: 'You notice a window latch slightly ajar. Was this an escape route?',
    },
    {
      id: 'kitchen',
      name: 'High-Tech Kitchen',
      description: 'State-of-the-art kitchen with steel appliances and island seating.',
      privateClue: 'You see wet mud on the tile floor near the back door.',
    },
    {
      id: 'office',
      name: 'Home Office',
      description: 'Executive workspace with desk, computer, and wall of books.',
      privateClue: 'The office door shows signs of forced entry - scratches around the lock.',
    },
    {
      id: 'bathroom',
      name: 'Luxury Bathroom',
      description: 'Marble-lined bathroom with rain shower and heated floors.',
      privateClue: 'A small window leads to the building\'s exterior. It\'s currently unlocked.',
    },
  ],
};

/**
 * Map: CASINO ROYALE
 */
export const CASINO_ROYALE: MapDefinition = {
  id: 'casino-royale',
  name: 'Casino Royale',
  emoji: '🎰',
  description: 'Exclusive underground casino. High stakes, high tensions, high security.',
  theme: 'Dimly lit gaming hall with velvet, gold, and marble. The scent of money everywhere.',
  difficulty: 'medium',
  atmosphere: 'Glamorous yet dangerous, smoky, luxurious',
  locations: [
    {
      id: 'crime-scene',
      name: 'Vault Room',
      description: 'Heavily secured vault room containing the casino\'s million-dollar reserves.',
      privateClue: 'The vault combination lock shows fresh tool marks. Whoever did this came prepared.',
    },
    {
      id: 'gaming-floor',
      name: 'Gaming Floor',
      description: 'Sprawling gaming area filled with blackjack tables, roulette wheels, and poker rooms.',
      privateClue: 'You saw someone in a red suit pass through here around the time of the heist.',
    },
    {
      id: 'vip-lounge',
      name: 'VIP Lounge',
      description: 'Private lounge for high-stakes players. Restricted access.',
      privateClue: 'Security footage from here is mysteriously corrupted for 15 minutes.',
    },
    {
      id: 'security-room',
      name: 'Security Control Room',
      description: 'Command center with monitors covering all casino areas.',
      privateClue: 'One of the guards claims the security system went down for maintenance.',
    },
    {
      id: 'back-corridor',
      name: 'Back Corridor',
      description: 'Service corridor connecting staff areas and exits.',
      privateClue: 'You found a discarded key card on the ground. Whose is it?',
    },
  ],
};

/**
 * Map: MUSEUM HEIST
 */
export const MUSEUM_HEIST: MapDefinition = {
  id: 'museum-heist',
  name: 'Museum of History',
  emoji: '🖼️',
  description: 'Grand art museum with priceless artifacts. Thieves love this place.',
  theme: 'Classical architecture with marble columns, high ceilings, dramatic lighting',
  difficulty: 'medium',
  atmosphere: 'Quiet, cultured, echoing, mysterious',
  locations: [
    {
      id: 'crime-scene',
      name: 'Ancient Treasures Wing',
      description: 'The gallery where the priceless artifact was displayed. Now empty.',
      privateClue: 'The display case shows no signs of forced entry. The thief had a key or remote access.',
    },
    {
      id: 'main-gallery',
      name: 'Main Gallery',
      description: 'Central exhibition space with soaring ceilings and natural light.',
      privateClue: 'You noticed the motion sensors were disabled in this section.',
    },
    {
      id: 'restoration-lab',
      name: 'Restoration Laboratory',
      description: 'Behind-the-scenes lab where artifacts are restored and preserved.',
      privateClue: 'Tools typically used for display case maintenance are missing from their usual place.',
    },
    {
      id: 'director-office',
      name: 'Director\'s Office',
      description: 'Executive office of the museum director with access to security systems.',
      privateClue: 'The director\'s computer was accessed recently. Someone knew the password.',
    },
    {
      id: 'loading-dock',
      name: 'Loading Dock',
      description: 'Service area where deliveries and exhibits are processed.',
      privateClue: 'Fresh tire tracks from a delivery truck, but no deliveries were scheduled today.',
    },
  ],
};

/**
 * Map: BANK VAULT
 */
export const BANK_VAULT: MapDefinition = {
  id: 'bank-vault',
  name: 'Millennium Bank',
  emoji: '🏦',
  description: 'Secure banking facility. This should be impossible to rob.',
  theme: 'Industrial brutalist architecture with steel and concrete. Maximum security.',
  difficulty: 'hard',
  atmosphere: 'Tense, professional, heavily monitored, paranoid',
  locations: [
    {
      id: 'crime-scene',
      name: 'Vault Chamber',
      description: 'The main vault where millions are secured behind steel and time-locks.',
      privateClue: 'The vault lock shows signs of expert manipulation. Whoever did this knew banks inside and out.',
    },
    {
      id: 'security-hub',
      name: 'Security Hub',
      description: 'Central security command with surveillance feeds and alarm systems.',
      privateClue: 'An insider alert was triggered at 2:47 AM but never reported.',
    },
    {
      id: 'executive-suite',
      name: 'Executive Suite',
      description: 'Upper floor offices of bank executives and managers.',
      privateClue: 'You found a memo about planned security upgrades that were delayed.',
    },
    {
      id: 'server-room',
      name: 'Server Room',
      description: 'Climate-controlled server facility housing all banking records and security systems.',
      privateClue: 'Server logs show an unusual access pattern from someone with high-level credentials.',
    },
    {
      id: 'underground-tunnel',
      name: 'Underground Tunnel',
      description: 'Service tunnel connecting the bank to the city\'s underground infrastructure.',
      privateClue: 'Fresh boot prints in the dust lead to an emergency exit that was supposed to be sealed.',
    },
  ],
};

/**
 * Map: YACHT CLUB
 */
export const YACHT_CLUB: MapDefinition = {
  id: 'yacht-club',
  name: 'Exclusive Yacht Club',
  emoji: '⛵',
  description: 'Luxury marina with multi-million-dollar vessels. Thieves with style.',
  theme: 'Nautical elegance with teak wood, brass fittings, sea breeze',
  difficulty: 'medium',
  atmosphere: 'Elegant, breezy, isolated, mysterious',
  locations: [
    {
      id: 'crime-scene',
      name: 'Owner\'s Yacht - Master Cabin',
      description: 'The private cabin of a billionaire\'s mega-yacht. Where the million was kept.',
      privateClue: 'Salt water residue on the cabin floor suggests the thief came from the water.',
    },
    {
      id: 'main-dock',
      name: 'Main Dock',
      description: 'Central pier where yachts are moored. Always bustling with activity.',
      privateClue: 'A speedboat was rented out at midnight - highly unusual.',
    },
    {
      id: 'yacht-club-house',
      name: 'Club House',
      description: 'Luxurious clubhouse with bar, lounge, and member services.',
      privateClue: 'The bartender saw someone in diving gear enter through the kitchen.',
    },
    {
      id: 'marine-repair',
      name: 'Marine Repair Shop',
      description: 'Workshop for yacht maintenance and repairs. Full of tools and equipment.',
      privateClue: 'Someone used the shop\'s equipment bay last night. There are fresh marks on the equipment.',
    },
    {
      id: 'ship-supply',
      name: 'Ship Supply Store',
      description: 'Retail area selling nautical supplies, maps, and equipment.',
      privateClue: 'Someone purchased diving gear and marine-grade rope less than 24 hours ago.',
    },
  ],
};

/**
 * Map: CORPORATE HEADQUARTERS
 */
export const CORPORATE_HQ: MapDefinition = {
  id: 'corporate-hq',
  name: 'GlobalTech Headquarters',
  emoji: '🏢',
  description: 'Mega-corporation central office. Inside job? Or masterful outside break-in?',
  theme: 'Modern glass and steel tower with open office layouts and executive floors',
  difficulty: 'hard',
  atmosphere: 'Corporate, cold, high-tech, paranoid',
  locations: [
    {
      id: 'crime-scene',
      name: 'Executive Vault Floor',
      description: 'Top-secret floor containing the corporation\'s financial reserves and intellectual property.',
      privateClue: 'Employee badge access logs show an impossible entry: two people used the same badge simultaneously.',
    },
    {
      id: 'ceo-office',
      name: 'CEO Office',
      description: 'Corner office of the CEO with panoramic city views.',
      privateClue: 'You find a note: "Insurance policy paid for. -J"',
    },
    {
      id: 'it-department',
      name: 'IT Department',
      description: 'Tech hub where all company systems are maintained and monitored.',
      privateClue: 'Someone with high-level IT access disabled the camera system for 30 minutes.',
    },
    {
      id: 'lobby',
      name: 'Main Lobby',
      description: 'Grand multi-story lobby with security checkpoints and visitor registration.',
      privateClue: 'A visitor badge was issued under a fake name and then destroyed.',
    },
    {
      id: 'parking-garage',
      name: 'Parking Garage',
      description: 'Underground parking levels. Cameras are spotty down here.',
      privateClue: 'An expensive car left the garage 15 minutes after the alarm was triggered.',
    },
  ],
};

// Registry
export const MAPS_BY_ID: Record<string, MapDefinition> = {
  'luxury-penthouse': LUXURY_PENTHOUSE,
  'casino-royale': CASINO_ROYALE,
  'museum-heist': MUSEUM_HEIST,
  'bank-vault': BANK_VAULT,
  'yacht-club': YACHT_CLUB,
  'corporate-hq': CORPORATE_HQ,
};

export const getAllMaps = (): MapDefinition[] => Object.values(MAPS_BY_ID);
export const getMapsByDifficulty = (difficulty: string): MapDefinition[] =>
  getAllMaps().filter((m) => m.difficulty === difficulty);
