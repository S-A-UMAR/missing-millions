import SQLite from 'react-native-sqlite-storage';
import { StoryTemplate, Clue } from '../types/game.types';

SQLite.enablePromise(true);

let db: any = null;

// Fallback database for testing or if native module fails to load (e.g. in node/jest)
const defaultStories: StoryTemplate[] = [
  {
    id: 'lagos_mansion_heist',
    title: 'The Lekki Mansion Millions',
    description: '₦50,000,000 in cash meant for a community development project was stolen from Chief Adebayo\'s mansion safe in Lekki Phase 1. The crime happened during his 60th birthday party.',
    locations: [
      { id: 'loc1', name: 'The Main Hall', description: 'Where the birthday party was held, full of guests dancing and celebrating', privateClue: 'You were dancing all evening. You noticed a guest in a white agbada leave the hall abruptly around 10:30 PM. They didn\'t return for nearly 20 minutes.' },
      { id: 'loc2', name: 'The Kitchen', description: 'Busy with caterers preparing small chops and jollof rice', privateClue: 'You were helping in the kitchen. You saw the study key hook — the master key was ALREADY missing before 10 PM. Someone took it earlier than anyone suspects.' },
      { id: 'loc3', name: 'The Study', description: 'Where Chief Adebayo kept his private safe', privateClue: 'You were in the Study. You ARE the Thief. You cracked the safe between 10:25 PM and 10:45 PM. Claim you were in the Main Hall. If questioned about the mud on the rug, blame the caterer.' },
      { id: 'loc4', name: 'The Garden', description: 'A quiet area with a fountain, perfect for private conversations', privateClue: 'You were in the Garden all evening. You noticed someone walking quickly from the side door toward the garage at 10:50 PM, carrying something under their arm.' },
      { id: 'loc5', name: 'The Garage', description: 'Holding Chief Adebayo\'s fleet of luxury cars', privateClue: 'You stepped into the Garage briefly. You noticed a car\'s boot was slightly open, and a small briefcase was tucked behind the spare tyre — it wasn\'t there earlier.' },
    ],
    timelineEvents: [
      '7:00 PM - Party begins, guests start arriving',
      '8:30 PM - Chief Adebayo makes his opening speech',
      '9:15 PM - The band starts playing',
      '10:00 PM - Waiters serve dessert',
      '10:45 PM - The power briefly flickers',
      '11:00 PM - The theft is discovered',
    ],
    clues: [
      { id: 'lgh_c1', storyId: 'lagos_mansion_heist', type: 'FOOTPRINT', isGenuine: true, text: 'A footprint in red mud (from the recent rain) was found on the rug in The Study.', orderInStory: 1 },
      { id: 'lgh_c2', storyId: 'lagos_mansion_heist', type: 'WITNESS_STATEMENT', isGenuine: true, text: 'Mama Bose (the cook) says she saw someone sneaking from The Kitchen toward The Study around 10:30 PM.', orderInStory: 2 },
      { id: 'lgh_c3', storyId: 'lagos_mansion_heist', type: 'CCTV_FOOTAGE', isGenuine: false, text: 'Blurry security footage shows a figure in a green traditional outfit near The Garage. (Note: footage timestamp is corrupted.)', orderInStory: 3 },
      { id: 'lgh_c4', storyId: 'lagos_mansion_heist', type: 'MISSING_KEY', isGenuine: true, text: 'The master key to The Study is missing from the key hook in The Kitchen — and it was gone before 10 PM.', orderInStory: 4 },
      { id: 'lgh_c5', storyId: 'lagos_mansion_heist', type: 'SUSPICIOUS_BEHAVIOR', isGenuine: true, text: 'One guest kept checking their watch nervously and left The Main Hall 10 minutes before the theft was announced.', orderInStory: 5 },
    ],
  },
  {
    id: 'market_trader_fraud',
    title: 'The Ojo Market Mystery',
    description: 'The daily proceeds from Ojo Market (totaling ₦15,000,000) disappeared from the market chairman\'s locked box. The box was kept in his shop overnight.',
    locations: [
      { id: 'm1', name: 'The Chairman\'s Shop', description: 'Where the locked box was stored overnight', privateClue: 'You ARE the Thief. You know the spare key is hidden under the counter. You waited until 9 PM, slipped in through the back, and took the money. Tell everyone you were in the Textile Section all evening.' },
      { id: 'm2', name: 'The Food Section', description: 'Stalls selling tomatoes, peppers, and fresh fish', privateClue: 'You were packing up your stall. Around 9:45 PM you heard footsteps from the direction of the Chairman\'s Shop — fast, like someone running. You didn\'t see a face.' },
      { id: 'm3', name: 'The Textile Section', description: 'Rows of Ankara and lace materials', privateClue: 'You were organizing stock. Two people passed your stall going toward the back alley around 9:30 PM. One of them was talking quietly on a phone, looking around nervously.' },
      { id: 'm4', name: 'The Entrance Gate', description: 'Where security guards are posted 24/7', privateClue: 'You were posted at the gate. At exactly 9:42 PM, Gate 2 was unlocked remotely for about 15 minutes. You did not authorize this — someone with system access opened it.' },
      { id: 'm5', name: 'The Back Alley', description: 'A narrow path behind the market, used by traders', privateClue: 'You were cutting through the alley. You saw someone kneeling behind the Chairman\'s Shop, appearing to retrieve something from the ground. They wore a cap pulled low.' },
    ],
    timelineEvents: [
      '6:00 PM - Market closes for the day',
      '6:30 PM - Chairman counts the money and locks it in the box',
      '7:00 PM - Chairman leaves the market',
      '10:00 PM - Security guard hears a noise near the chairman\'s shop',
      '6:00 AM - Market opens, theft is discovered',
    ],
    clues: [
      { id: 'otm_c1', storyId: 'market_trader_fraud', type: 'WITNESS_STATEMENT', isGenuine: true, text: 'Security guard says he saw a young man talking on the phone near The Back Alley around 10 PM.', orderInStory: 1 },
      { id: 'otm_c2', storyId: 'market_trader_fraud', type: 'FOOTPRINT', isGenuine: false, text: 'A large boot print was found at the scene — too big for any of the suspects.', orderInStory: 2 },
      { id: 'otm_c3', storyId: 'market_trader_fraud', type: 'TIMELINE_EVENT', isGenuine: true, text: 'Security records show Gate 2 was left unlocked for 15 minutes at 9:45 PM — without authorization.', orderInStory: 3 },
      { id: 'otm_c4', storyId: 'market_trader_fraud', type: 'SUSPICIOUS_BEHAVIOR', isGenuine: true, text: 'Alhaja Mutiat was seen making a suspiciously large bank deposit first thing in the morning, before the theft was even publicly reported.', orderInStory: 4 },
    ],
  },
  {
    id: 'university_bursary',
    title: 'The UNILAG Bursary Break-In',
    description: '₦30,000,000 meant for student bursaries was stolen from the University of Lagos bursary department over the weekend.',
    locations: [
      { id: 'u1', name: 'The Bursary Office', description: 'Where the money was kept in a vault', privateClue: 'You ARE the Thief. You know the vault code. You entered through the broken window at 1:50 AM, bypassed the alarm, and removed the cash in a document bag. Tell others you were at the Library all night.' },
      { id: 'u2', name: 'The Library', description: 'Open 24 hours for students studying', privateClue: 'You were in the Library studying all night. You saw someone you recognized walking briskly toward the bursary building at about 1:45 AM carrying a large document bag, checking behind them.' },
      { id: 'u3', name: 'The Senate Building', description: 'Administrative offices', privateClue: 'You were working late. You noticed an internal email thread about the bursary vault upgrade was deleted from the shared folder by someone Friday evening — someone with admin access.' },
      { id: 'u4', name: 'The Sports Complex', description: 'Hosted a football match on Saturday evening', privateClue: 'After the game (around 9 PM), you overheard two people arguing in the parking lot. One said: "It has to be tonight, before Monday." The other: "Too risky." You couldn\'t see their faces.' },
      { id: 'u5', name: 'The Student Union Building', description: 'Where students hold meetings', privateClue: 'A colleague received an unusual call around midnight and stepped out for 20 minutes. When they returned, they seemed nervous and avoided eye contact with everyone.' },
    ],
    timelineEvents: [
      'Friday 5:00 PM - Bursary closes for the weekend',
      'Friday 8:00 PM - Sports complex football match ends',
      'Saturday 1:50 AM - Hooded figure enters bursary through broken window',
      'Saturday 2:00 AM - Campus security notices the broken window',
      'Monday 8:00 AM - Theft is discovered',
    ],
    clues: [
      { id: 'ubb_c1', storyId: 'university_bursary', type: 'CCTV_FOOTAGE', isGenuine: true, text: 'Camera footage shows a hooded figure entering The Bursary Office through a broken window at 1:50 AM Saturday.', orderInStory: 1 },
      { id: 'ubb_c2', storyId: 'university_bursary', type: 'MISSING_KEY', isGenuine: false, text: 'The vault key is missing from the bursar\'s drawer — but this is a decoy. The real vault uses a 6-digit code.', orderInStory: 2 },
      { id: 'ubb_c3', storyId: 'university_bursary', type: 'SUSPICIOUS_BEHAVIOR', isGenuine: true, text: 'Dr. Okafor was seen on campus Saturday morning, even though he told HR he was traveling out of town.', orderInStory: 3 },
      { id: 'ubb_c4', storyId: 'university_bursary', type: 'FOOTPRINT', isGenuine: true, text: 'Motorcycle tyre tracks were found behind The Bursary Office — consistent with a quick getaway.', orderInStory: 4 },
    ],
  },
  {
    id: 'abuja_minister_scandal',
    title: 'The Abuja Ministry Scandal',
    description: '₦100,000,000 in government contract funds vanished from the Federal Ministry of Works. The money disappeared between a Monday budget meeting and a Tuesday audit.',
    locations: [
      { id: 'ab1', name: 'The Minister\'s Office', description: 'Where the final transfer authorization was signed', privateClue: 'You ARE the Thief. You forged the authorization signature and rerouted the funds to three shell accounts at 4:55 PM Monday. Tell others you were in the Conference Room all afternoon.' },
      { id: 'ab2', name: 'The Conference Room', description: 'Where the budget meeting took place', privateClue: 'You were in the budget meeting. At 4:50 PM, one official quietly excused themselves saying "bathroom." They were gone over 12 minutes — enough time to make a transfer from a logged workstation.' },
      { id: 'ab3', name: 'The IT Department', description: 'Server room managing financial transaction systems', privateClue: 'At 4:53 PM you received an automated alert — someone had logged into the ministerial transfer portal from an unregistered device. You flagged it but your supervisor said to "leave it." That supervisor is in this room.' },
      { id: 'ab4', name: 'The Lobby', description: 'Main entrance of the ministry building', privateClue: 'A visitor signed out at 5:07 PM — seven minutes after the money moved. The visitor\'s badge was registered under a name that matches no scheduled meeting. The logbook has been tampered with.' },
      { id: 'ab5', name: 'The Archive Room', description: 'Where physical contract documents are kept', privateClue: 'The contract file matching the stolen funds\' project number was removed and replaced with a blank folder. This happened between 4 PM and 5 PM Monday.' },
    ],
    timelineEvents: [
      'Monday 9:00 AM - Budget meeting begins',
      'Monday 4:50 PM - Unauthorized login detected on ministerial portal',
      'Monday 4:55 PM - ₦100M transfer authorized and executed',
      'Monday 5:00 PM - Office closes for the day',
      'Tuesday 8:00 AM - Audit begins, missing funds discovered',
    ],
    clues: [
      { id: 'abs_c1', storyId: 'abuja_minister_scandal', type: 'TIMELINE_EVENT', isGenuine: true, text: 'System logs show a ministerial transfer was authorized from an unregistered device at 4:55 PM Monday — 5 minutes before office close.', orderInStory: 1 },
      { id: 'abs_c2', storyId: 'abuja_minister_scandal', type: 'WITNESS_STATEMENT', isGenuine: true, text: 'A junior IT staff member reports they flagged an unauthorized login at 4:53 PM but were told by a senior official to "leave it."', orderInStory: 2 },
      { id: 'abs_c3', storyId: 'abuja_minister_scandal', type: 'MISSING_KEY', isGenuine: true, text: 'The contract file matching the stolen project number was found empty in The Archive Room — replaced with a blank folder.', orderInStory: 3 },
      { id: 'abs_c4', storyId: 'abuja_minister_scandal', type: 'SUSPICIOUS_BEHAVIOR', isGenuine: false, text: 'Anonymous tip: the Minister\'s driver was seen leaving with boxes — confirmed as routine document disposal authorized weeks earlier.', orderInStory: 4 },
      { id: 'abs_c5', storyId: 'abuja_minister_scandal', type: 'CCTV_FOOTAGE', isGenuine: true, text: 'Lobby CCTV shows a visitor badge signed out at 5:07 PM under a name matching no scheduled meeting. The logbook page for that hour is torn.', orderInStory: 5 },
    ],
  },
];

export const initDB = async (): Promise<void> => {
  try {
    db = await SQLite.openDatabase({
      name: 'MissingMillions.db',
      location: 'default',
    });

    if (db) {
      await db.executeSql(
        `CREATE TABLE IF NOT EXISTS story_templates (
          id TEXT PRIMARY KEY,
          title TEXT,
          description TEXT
        );`
      );

      await db.executeSql(
        `CREATE TABLE IF NOT EXISTS clues (
          id TEXT PRIMARY KEY,
          story_id TEXT,
          text TEXT,
          order_in_story INTEGER,
          FOREIGN KEY(story_id) REFERENCES story_templates(id)
        );`
      );

      await db.executeSql(
        `CREATE TABLE IF NOT EXISTS game_stats (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          rounds_played INTEGER,
          thief_caught INTEGER,
          winner_team TEXT,
          timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        );`
      );

      // Seed stories if empty
      const [results] = await db.executeSql('SELECT COUNT(*) as count FROM story_templates');
      const count = results.rows.item(0).count;

      if (count === 0) {
        for (const story of defaultStories) {
          await db.executeSql(
            'INSERT INTO story_templates (id, title, description) VALUES (?, ?, ?)',
            [story.id, story.title, story.description]
          );

          for (const clue of story.clues) {
            await db.executeSql(
              'INSERT INTO clues (id, story_id, text, order_in_story) VALUES (?, ?, ?, ?)',
              [clue.id, story.id, clue.text, clue.orderInStory]
            );
          }
        }
      }
    }
  } catch (error) {
    console.warn('SQLite init failed, using in-memory fallback database. Error:', error);
  }
};

export const getStoryTemplates = async (): Promise<StoryTemplate[]> => {
  if (!db) {
    // If SQLite is not loaded/fails, return fallback defaults
    return defaultStories;
  }

  try {
    const stories: StoryTemplate[] = [];
    const [storyResults] = await db.executeSql('SELECT * FROM story_templates');

    for (let i = 0; i < storyResults.rows.length; i++) {
      const item = storyResults.rows.item(i);
      const [clueResults] = await db.executeSql(
        'SELECT * FROM clues WHERE story_id = ? ORDER BY order_in_story ASC',
        [item.id]
      );

      const clues: Clue[] = [];
      for (let j = 0; j < clueResults.rows.length; j++) {
        const clueItem = clueResults.rows.item(j);
        clues.push({
          id: clueItem.id,
          storyId: clueItem.story_id,
          text: clueItem.text,
          type: clueItem.type || 'GENERAL',
          isGenuine: clueItem.is_genuine !== undefined ? Boolean(clueItem.is_genuine) : true,
          orderInStory: clueItem.order_in_story,
        });
      }

      stories.push({
        id: item.id,
        title: item.title,
        description: item.description,
        locations: [],
        timelineEvents: [],
        clues,
      });
    }

    return stories.length > 0 ? stories : defaultStories;
  } catch (error) {
    console.error('Failed to get story templates from DB, using fallback:', error);
    return defaultStories;
  }
};

export interface GameStatRecord {
  id: number;
  roundsPlayed: number;
  thiefCaught: boolean;
  winnerTeam: string;
  timestamp: string;
}

export const saveGameStat = async (roundsPlayed: number, thiefCaught: boolean, winnerTeam: string): Promise<void> => {
  if (!db) {
    console.log('InMemory Stat saved:', { roundsPlayed, thiefCaught, winnerTeam });
    return;
  }
  try {
    await db.executeSql(
      'INSERT INTO game_stats (rounds_played, thief_caught, winner_team) VALUES (?, ?, ?)',
      [roundsPlayed, thiefCaught ? 1 : 0, winnerTeam]
    );
  } catch (error) {
    console.error('Failed to save game stats to SQLite:', error);
  }
};

export const getGameStats = async (): Promise<GameStatRecord[]> => {
  if (!db) return [];
  try {
    const stats: GameStatRecord[] = [];
    const [results] = await db.executeSql('SELECT * FROM game_stats ORDER BY timestamp DESC');
    for (let i = 0; i < results.rows.length; i++) {
      const item = results.rows.item(i);
      stats.push({
        id: item.id,
        roundsPlayed: item.rounds_played,
        thiefCaught: item.thief_caught === 1,
        winnerTeam: item.winner_team,
        timestamp: item.timestamp,
      });
    }
    return stats;
  } catch (error) {
    console.error('Failed to load game stats from SQLite:', error);
    return [];
  }
};
