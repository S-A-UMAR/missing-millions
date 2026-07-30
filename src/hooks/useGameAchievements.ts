import { useCallback } from 'react';
import { usePlayerStatsStore } from '../store/usePlayerStatsStore';
import { useGameStore } from '../store/useGameStore';
import { ACHIEVEMENTS } from '../constants/achievements';

export const useGameAchievements = () => {
  const { players, assignedRoles, votes, thiefCaught, currentRound } = useGameStore();
  const { unlockAchievement, getStats } = usePlayerStatsStore();

  const checkAndUnlockAchievements = useCallback(() => {
    const thiefId = Object.keys(assignedRoles).find((pid) => assignedRoles[pid] === 'THIEF');

    // Track stats per player
    players.forEach((player) => {
      const stats = getStats(player.id);
      const role = assignedRoles[player.id];
      const votedCorrectly = votes[player.id] === thiefId;

      // Achievement: Perfect Detective
      if (role === 'DETECTIVE' && thiefCaught) {
        unlockAchievement(player.id, ACHIEVEMENTS.PERFECT_DETECTIVE.id);
      }

      // Achievement: Shadow in the Night (Thief escapes 3 times)
      if (role === 'THIEF' && !thiefCaught) {
        if (stats.thiefWins >= 3) {
          unlockAchievement(player.id, ACHIEVEMENTS.SHADOW_IN_THE_NIGHT.id);
        }
      }

      // Achievement: Sharp Eye (Correctly identify thief 5 times)
      if (votedCorrectly && role !== 'THIEF') {
        if (stats.correctGuesses >= 5) {
          unlockAchievement(player.id, ACHIEVEMENTS.SHARP_EYE.id);
        }
      }

      // Achievement: Marathon Master (Win 10 rounds)
      if (thiefCaught && role === 'DETECTIVE') {
        if (stats.detectedThieves >= 10) {
          unlockAchievement(player.id, ACHIEVEMENTS.MARATHON_MASTER.id);
        }
      }

      // Achievement: Teflon Don (Thief wins without being voted for once)
      if (role === 'THIEF' && !thiefCaught && correctVotes === 0) {
        unlockAchievement(player.id, ACHIEVEMENTS.TEFLON_DON.id);
      }

      // Achievement: Consensus Breaker (Only player to vote correctly when thief won)
      if (!thiefCaught && votedCorrectly && correctVotes === 1) {
        unlockAchievement(player.id, ACHIEVEMENTS.CONSENSUS_BREAKER.id);
      }

      // Achievement: First Blood (Win first game)
      if (currentRound === 1 && ((thiefCaught && role === 'DETECTIVE') || (!thiefCaught && role === 'THIEF'))) {
        unlockAchievement(player.id, ACHIEVEMENTS.FIRST_BLOOD.id);
      }
    });
  }, [players, assignedRoles, votes, thiefCaught, currentRound, unlockAchievement, getStats]);

  return { checkAndUnlockAchievements };
};
