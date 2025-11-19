
import React, { useState, useEffect, useCallback } from 'react';
import { Player, WordData } from '../types';
import { ALL_WORDS, WINNING_SCORE } from '../constants';
import { PlayerBoard } from './PlayerBoard';
import { useAudio } from '../contexts/AudioContext';

interface GameScreenProps {
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
  onGameOver: () => void;
  numPlayers: number;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  players,
  setPlayers,
  onGameOver,
  numPlayers
}) => {
  const { playSfx } = useAudio();
  
  // Shuffle words once on mount
  const [shuffledWords, setShuffledWords] = useState<WordData[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  
  // Initialize game
  useEffect(() => {
    const shuffled = [...ALL_WORDS].sort(() => Math.random() - 0.5);
    setShuffledWords(shuffled);
    setCurrentWordIndex(0);
  }, []);

  const currentWordData = shuffledWords[currentWordIndex];

  // Helper to check if round should advance
  const checkNextRound = useCallback((currentPlayers: Player[]) => {
    // If single player
    if (numPlayers === 1) {
      const p1 = currentPlayers[0];
      if (p1.roundCompleted) {
        setTimeout(() => {
          if (currentWordIndex + 1 >= shuffledWords.length) {
            const hasWon = p1.lives > 0;
            if (hasWon) playSfx('win');
            onGameOver();
          } else {
            setCurrentWordIndex(prev => prev + 1);
            // Reset player round state
            setPlayers(prev => prev.map(p => ({
              ...p,
              guessedLetters: [],
              mistakes: 0,
              isWaiting: false,
              roundCompleted: false
            })));
          }
        }, 1500);
      }
      return;
    }

    // Two players
    const activePlayers = currentPlayers.filter(p => p.isActive);
    const allActiveFinished = activePlayers.every(p => p.roundCompleted || p.isWaiting);
    
    if (allActiveFinished) {
      setTimeout(() => {
        // Check for game over by lives during round transition
        const survivors = currentPlayers.filter(p => p.lives > 0);
        if (survivors.length === 0) {
          onGameOver();
          return;
        }
        
        if (currentWordIndex + 1 >= shuffledWords.length) {
          onGameOver();
        } else {
          setCurrentWordIndex(prev => prev + 1);
          // Reset round state for active players
          setPlayers(prev => prev.map(p => p.lives > 0 ? ({
            ...p,
            guessedLetters: [],
            mistakes: 0,
            isWaiting: false,
            roundCompleted: false
          }) : p));
        }
      }, 1500);
    }
  }, [currentWordIndex, numPlayers, onGameOver, setPlayers, shuffledWords.length, playSfx]);


  const handleGuess = (letter: string, playerId: number) => {
    if (!currentWordData) return;

    // Determine audio result based on current state *before* update
    // This ensures sound plays accurately and immediately
    const currentPlayer = players.find(p => p.id === playerId);
    if (currentPlayer && !currentPlayer.isWaiting && !currentPlayer.roundCompleted) {
        const isCorrect = currentWordData.word.includes(letter);
        if (isCorrect) {
             playSfx('correct');
        } else {
            // Calculate if this mistake will cause explosion
            // Current mistakes + 1. If becomes 4, it explodes.
            if (currentPlayer.mistakes + 1 >= 4) {
                playSfx('explosion');
            } else {
                playSfx('wrong');
            }
        }
    }

    setPlayers(prevPlayers => {
      const newPlayers = prevPlayers.map(p => {
        if (p.id !== playerId) return p;
        if (p.isWaiting || p.roundCompleted) return p;

        const newGuessed = [...p.guessedLetters, letter];
        let newMistakes = p.mistakes;
        let newLives = p.lives;
        let newScore = p.score;
        let newIsWaiting = p.isWaiting;
        let newRoundCompleted = p.roundCompleted;
        let newIsActive = p.isActive;

        if (!currentWordData.word.includes(letter)) {
          newMistakes++;
          // Check explosion
          if (newMistakes >= 4) {
            newLives--;
            newMistakes = 0; // Reset for next round visual
            newIsWaiting = true; // Wait for next round
            newRoundCompleted = true; // Treat as completed (failed)
            
            if (newLives <= 0) {
              newIsActive = false;
            }
          }
        } else {
          // Correct guess
          const isWordComplete = currentWordData.word.split('').every(l => newGuessed.includes(l));
          if (isWordComplete) {
             newScore += 10;
             newRoundCompleted = true;
             newIsWaiting = true; // Wait for other player
          }
        }

        return {
          ...p,
          guessedLetters: newGuessed,
          mistakes: newMistakes,
          lives: newLives,
          score: newScore,
          isWaiting: newIsWaiting,
          roundCompleted: newRoundCompleted,
          isActive: newIsActive
        };
      });

      // Check winning condition immediately
      const winner = newPlayers.find(p => p.score >= WINNING_SCORE);
      const hasDeadPlayer = newPlayers.some(p => p.lives <= 0);

      if (winner) {
        playSfx('win');
        setTimeout(onGameOver, 500);
      } else if (hasDeadPlayer) {
        // Wait for game over screen
        setTimeout(() => {
            playSfx('win'); // Survivor wins (or loss sound if single player, but 'win' fanfare usually works for game end)
            onGameOver();
        }, 1000);
      } else {
        // Check round progression
        checkNextRound(newPlayers);
      }

      return newPlayers;
    });
  };

  const handleHint = (playerId: number) => {
    playSfx('hint');
    setPlayers(prevPlayers => {
      const newPlayers = prevPlayers.map(p => {
        if (p.id !== playerId) return p;
        if (p.hints <= 0) return p;
        
        const unguessed = currentWordData.word.split('').filter(l => !p.guessedLetters.includes(l));
        if (unguessed.length === 0) return p;
        
        const randomLetter = unguessed[Math.floor(Math.random() * unguessed.length)];
        
        // Reuse guess logic essentially, but assured correct
        const newGuessed = [...p.guessedLetters, randomLetter];
        const isWordComplete = currentWordData.word.split('').every(l => newGuessed.includes(l));
        
        let newScore = p.score;
        let newRoundCompleted = p.roundCompleted;
        let newIsWaiting = p.isWaiting;

        if (isWordComplete) {
          newScore += 10;
          newRoundCompleted = true;
          newIsWaiting = true;
        }

        return {
          ...p,
          guessedLetters: newGuessed,
          hints: p.hints - 1,
          score: newScore,
          roundCompleted: newRoundCompleted,
          isWaiting: newIsWaiting
        };
      });

      const winner = newPlayers.find(p => p.score >= WINNING_SCORE);
      if (winner) {
        playSfx('win');
        setTimeout(onGameOver, 500);
      } else {
        checkNextRound(newPlayers);
      }

      return newPlayers;
    });
  };

  if (!currentWordData) return <div>Loading...</div>;

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full items-stretch justify-center p-4 animate-[fadeIn_0.5s_ease]">
      {players.map((player) => (
        <div key={player.id} className="flex-1 max-w-[600px]">
          <PlayerBoard
            player={player}
            wordData={currentWordData}
            onGuess={handleGuess}
            onHint={handleHint}
            isWaitingForOther={player.isWaiting}
          />
        </div>
      ))}
    </div>
  );
};
