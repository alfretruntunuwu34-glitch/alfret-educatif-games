import React, { useEffect, useState } from 'react';
import { Player } from '../types';
import { Button } from './Button';

interface GameOverScreenProps {
  players: Player[];
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ players, onRestart }) => {
  const [sortedPlayers, setSortedPlayers] = useState<Player[]>([]);
  
  useEffect(() => {
    const sorted = [...players].sort((a, b) => {
      // Priority 1: Survival (Lives > 0)
      const aAlive = a.lives > 0;
      const bAlive = b.lives > 0;
      
      if (aAlive && !bAlive) return -1; // Alive player comes first (Winner)
      if (!aAlive && bAlive) return 1;  // Dead player comes last
      
      // Priority 2: Score
      if (b.score !== a.score) return b.score - a.score;
      
      // Priority 3: Lives remaining
      return b.lives - a.lives;
    });
    setSortedPlayers(sorted);
  }, [players]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full animate-[fadeIn_0.5s_ease] relative overflow-hidden p-4">
      
      {/* Confetti Background Effect */}
      <div className="absolute inset-0 pointer-events-none">
         {Array.from({ length: 50 }).map((_, i) => (
           <div 
             key={i}
             className="absolute w-2 h-2 bg-pink-500 rounded-full animate-[ping_1s_ease-in-out_infinite]"
             style={{
               left: `${Math.random() * 100}%`,
               top: `${Math.random() * 100}%`,
               animationDelay: `${Math.random() * 2}s`,
               backgroundColor: ['#ff6b6b', '#ffd93d', '#95e1d3', '#6bcfff'][Math.floor(Math.random() * 4)]
             }}
           />
         ))}
      </div>

      <h1 className="text-5xl md:text-7xl font-black text-white text-center drop-shadow-[4px_4px_0_rgba(0,0,0,1)] mb-10 animate-[bounce_2s_infinite]">
        🎉 PERMAINAN SELESAI! 🎉
      </h1>

      <div className="w-full max-w-xl flex flex-col gap-6">
        {sortedPlayers.map((player, index) => (
          <div 
            key={player.id}
            className={`
              relative bg-white rounded-3xl p-8 shadow-2xl transform transition-all
              ${index === 0 ? 'scale-110 z-10 border-8 border-yellow-400' : 'scale-100 border-4 border-gray-200 opacity-90'}
            `}
          >
            {index === 0 && (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-6xl">🏆</div>
            )}
            
            <h2 className="text-3xl md:text-4xl font-black text-center bg-gradient-to-r from-[#ff6b6b] to-[#ffd93d] bg-clip-text text-transparent mb-4">
              {index === 0 ? `${player.name} MENANG!` : player.name}
            </h2>
            
            <div className="flex justify-around text-xl font-bold text-gray-700">
              <div className="flex flex-col items-center">
                <span className="text-3xl">⭐</span>
                <span>{player.score} Poin</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl">❤️</span>
                <span>{player.lives} Nyawa</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button 
        variant="primary" 
        className="mt-12 text-2xl px-12 py-4 shadow-2xl hover:scale-105"
        onClick={onRestart}
      >
        Main Lagi
      </Button>
    </div>
  );
};