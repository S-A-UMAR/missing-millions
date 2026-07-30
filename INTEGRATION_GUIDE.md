# Integration Guide: New Features

This guide explains how to integrate the newly created components and systems into your existing game screens.

---

## 1. Using New Animated Components

### AnimatedButton
Replace standard `Button` with `AnimatedButton` for entrance animations:

```tsx
import { AnimatedButton } from '../components/AnimatedButton';

<AnimatedButton
  title="START GAME"
  variant="accent"
  onPress={() => startGame()}
  animateEntrance={true}  // Fade in on mount
  withPulse={true}        // Pulse once on load
/>
```

### RoleRevealCard
Replace role reveal screens with dramatic flip animation:

```tsx
import { RoleRevealCard } from '../components/RoleRevealCard';

<RoleRevealCard
  role={assignedRole}
  playerName={currentPlayer.name}
  location={currentPlayer.assignedLocation?.name}
  isRevealed={shouldReveal}
  onRevealComplete={() => nextScreen()}
  delay={playerIndex * 300}  // Stagger reveals
/>
```

### AnimatedClueCard
Show clues with typewriter effect:

```tsx
import { AnimatedClueCard } from '../components/AnimatedClueCard';

{clues.map((clue, idx) => (
  <AnimatedClueCard
    key={clue.id}
    clue={clue}
    index={idx}
    isRevealing={true}
    onAnimationComplete={() => handleClueRevealed(clue)}
  />
))}
```

### AnimatedVotingCard
Replace voting player list with animated cards:

```tsx
import { AnimatedVotingCard } from '../components/AnimatedVotingCard';

{players.map((player, idx) => (
  <AnimatedVotingCard
    key={player.id}
    player={player}
    isSelected={selectedSuspect?.id === player.id}
    voteCount={votesByPlayer[player.id]}
    onPress={() => selectSuspect(player)}
    index={idx}
    showVoteCount={isVotingPhase}
  />
))}
```

---

## 2. Integrating New Roles

### Step 1: Update Role Assignments
Modify `useGameStore.ts` assignRoles function to support new roles:

```tsx
import { getExtendedRoles } from '../constants/roles';

const extendedRolesEnabled = gameSettings.gameMode === 'MASTERMIND';

if (extendedRolesEnabled && roleIndex < shuffledPlayers.length) {
  const extendedRoles = getExtendedRoles();
  const randomRole = extendedRoles[Math.floor(Math.random() * extendedRoles.length)];
  roles[shuffledPlayers[roleIndex].id] = randomRole.id as Role;
  roleIndex++;
}
```

### Step 2: Display Role Information
Use role definitions for descriptions:

```tsx
import { ROLES_BY_ID } from '../constants/roles';

const roleInfo = ROLES_BY_ID[playerRole];

<View>
  <Text>{roleInfo.name}</Text>
  <Text>{roleInfo.description}</Text>
  <Text>Ability: {roleInfo.ability}</Text>
</View>
```

---

## 3. Adding Maps

### Step 1: Update Map Selection
Add map selection screen before game:

```tsx
import { MAPS_BY_ID, getAllMaps } from '../constants/maps';

const availableMaps = getAllMaps();

// Let players choose map difficulty
const easyMaps = getMapsByDifficulty('easy');
const hardMaps = getMapsByDifficulty('hard');
```

### Step 2: Use Map Locations
Replace hardcoded locations with map data:

```tsx
const selectedMap = MAPS_BY_ID['luxury-penthouse'];
const story = {
  ...existingStory,
  locations: selectedMap.locations,
};
```

---

## 4. Integrating Story System

### Step 1: Add Story Selection Screen
Route users to story selection before lobby:

```tsx
// In App.tsx
if (gameState === 'STORY_SELECTION') {
  return (
    <StorySelectionScreen
      onSelectStories={(packId) => {
        // Load stories from pack
        selectStoryPack(packId);
        setGameState('LOBBY');
      }}
      onBack={() => setGameState('HOME')}
    />
  );
}
```

### Step 2: Load Stories from Packs
Map story pack IDs to actual story content:

```tsx
const STORY_PACKS = {
  'free-heist': [
    CLASSIC_HEIST_V1,
    CLASSIC_HEIST_V2,
    CLASSIC_HEIST_V3,
  ],
  'premium-yacht': [
    YACHT_SCANDAL_V1,
    YACHT_SCANDAL_V2,
    YACHT_SCANDAL_V3,
  ],
};
```

---

## 5. Tracking Player Stats

### Step 1: Initialize Stats Store
In `App.tsx`, load stats on startup:

```tsx
import { usePlayerStatsStore } from './store/usePlayerStatsStore';

useEffect(() => {
  const { loadStats } = usePlayerStatsStore.getState();
  loadStats();
}, []);
```

### Step 2: Record Game Results
After each game, call recordGameResult:

```tsx
import { usePlayerStatsStore } from '../store/usePlayerStatsStore';

const recordGameResult = (playerId, playerName, role, won, score, vote, thiefId) => {
  usePlayerStatsStore.getState().recordGameResult(
    playerId,
    playerName,
    role,
    won,
    score,
    vote,
    thiefId
  );
};
```

---

## 6. Displaying Achievements

### Step 1: Add Achievements Screen
Add to home menu or profile:

```tsx
import { AchievementsScreen } from '../screens/AchievementsScreen';

<Button
  title="ACHIEVEMENTS"
  onPress={() => setShowAchievements(true)}
/>

{showAchievements && (
  <AchievementsScreen
    playerName={currentPlayer.name}
    onBack={() => setShowAchievements(false)}
  />
)}
```

### Step 2: Award Achievements
After game outcomes, check for achievements:

```tsx
import { ACHIEVEMENTS } from '../constants/achievements';

if (won && role === 'THIEF') {
  stats.addAchievement(playerId, ACHIEVEMENTS.PERFECT_ESCAPE.id);
}

if (stats.getPlayerStats(playerId).totalWins === 5) {
  stats.addAchievement(playerId, ACHIEVEMENTS.FIVE_CATCHES.id);
}
```

---

## 7. Theme System Usage

### Using Role Colors
All role-specific screens use the theme system automatically:

```tsx
import { useAppTheme } from '../context/ThemeContext';

const { appTheme } = useAppTheme();
const roleColors = appTheme.colors.roles.DETECTIVE;

<View style={{ backgroundColor: roleColors.bg }}>
  <Text style={{ color: roleColors.text }}>Detective Info</Text>
</View>
```

### Shadow System
Use built-in shadow layers for depth:

```tsx
const { shadows } = appTheme;

<View style={[styles.card, shadows.lg]}>
  Important content
</View>
```

---

## 8. Animation Best Practices

### Stagger Multiple Items
Use `index` parameter for natural reveal:

```tsx
{items.map((item, idx) => (
  <AnimatedComponent
    key={item.id}
    {...props}
    index={idx}  // 100ms delay per item
  />
))}
```

### Sequence Animations
Chain animations with `onAnimationComplete`:

```tsx
<AnimatedClueCard
  clue={clue}
  isRevealing={true}
  onAnimationComplete={() => {
    if (isLastClue) {
      proceedToDiscussion();
    }
  }}
/>
```

---

## 9. Testing Checklist

- [ ] All new components render without errors
- [ ] Animations are smooth (60fps target)
- [ ] Theme colors render correctly light/dark
- [ ] New roles show proper abilities
- [ ] Maps load with correct locations
- [ ] Stories can be selected
- [ ] Stats persist across restarts
- [ ] Achievements unlock on conditions
- [ ] Leaderboard updates after games
- [ ] No console warnings or errors

---

## 10. Performance Tips

### Optimize Animations
- Use `useNativeDriver: true` whenever possible
- Avoid animating complex component trees
- Memoize components with Animated values

### Optimize Rendering
- Use `FlatList` for role/map/achievement lists
- Memoize expensive calculations
- Load images asynchronously

### Storage
- Keep MMKV keys small
- Periodically prune old stats
- Compress achievement data

---

## Support & Troubleshooting

### Animation not showing?
- Check if component is mounted
- Verify animation values are correct
- Ensure `useNativeDriver` is compatible

### Stats not saving?
- Check MMKV initialization
- Verify storage keys exist
- Log `saveStats()` calls

### Theme not applying?
- Ensure `ThemeProvider` wraps app
- Check context is accessible
- Verify role key exists in roles

---

## Next Integration Steps

1. **Week 1**: Add animated components, test animations
2. **Week 2**: Integrate new roles, map system
3. **Week 3**: Wire story selection flow
4. **Week 4**: Enable achievements, leaderboard
5. **Week 5**: IAP framework for premium content

For questions or issues, refer to the component source files in `/src/components/` and `/src/screens/`.
