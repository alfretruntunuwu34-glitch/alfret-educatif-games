
import React from 'react';
import { Player, WordData } from '../types';
import { KEYBOARD_THEMES } from '../constants';

interface PlayerBoardProps {
  player: Player;
  wordData: WordData;
  onGuess: (letter: string, playerId: number) => void;
  onHint: (playerId: number) => void;
  isWaitingForOther: boolean;
}

export const PlayerBoard: React.FC<PlayerBoardProps> = ({
  player,
  wordData,
  onGuess,
  onHint,
  isWaitingForOther
}) => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');
  const keyboardTheme = KEYBOARD_THEMES[player.keyboardColor] || KEYBOARD_THEMES['default'];

  // Calculate if the key should be disabled/colored
  const getKeyStatus = (letter: string) => {
    if (player.guessedLetters.includes(letter)) {
      return wordData.word.includes(letter) ? 'correct' : 'wrong';
    }
    return 'default';
  };

  // Logic to determine if the bomb has exploded
  // If player is waiting, but the word is NOT complete, it means they exploded
  const isWordComplete = wordData.word.split('').every(l => player.guessedLetters.includes(l));
  const isExploded = player.isWaiting && !isWordComplete;

  // Determine bomb size/class based on mistakes
  const getBombClass = () => {
    if (isExploded) return "text-8xl bomb-big-explosion";
    if (player.mistakes === 0) return "text-4xl";
    if (player.mistakes === 1) return "text-5xl animate-[shake_0.4s_ease]";
    if (player.mistakes === 2) return "text-6xl animate-[shake_0.35s_ease]";
    if (player.mistakes === 3) return "text-7xl animate-[shake_0.3s_ease]";
    return "text-4xl";
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl mx-auto">
      {/* Keyboard Section - Left on Desktop */}
      <div className="w-full md:w-[160px] bg-white/95 rounded-xl p-3 shadow-xl flex flex-col gap-2 order-2 md:order-1 h-fit">
        <div className="text-center text-xs font-bold bg-gradient-to-r from-[#ff6b6b] to-[#ffd93d] bg-clip-text text-transparent">
          Keyboard {player.name}
        </div>
        <div className="grid grid-cols-6 md:grid-cols-3 gap-1">
          {letters.map((letter) => {
            const status = getKeyStatus(letter);
            let bgStyle = {};
            let borderColor = keyboardTheme.border;
            let shadowColor = keyboardTheme.shadow;
            let textColor = 'black';

            if (status === 'correct') {
              bgStyle = { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' };
              borderColor = '#059669';
              shadowColor = '#047857';
              textColor = 'white';
            } else if (status === 'wrong') {
              bgStyle = { background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' };
              borderColor = '#dc2626';
              shadowColor = '#b91c1c';
              textColor = 'white';
            } else if (player.isActive && !player.isWaiting && !player.roundCompleted) {
               bgStyle = { background: keyboardTheme.bg };
            } else {
               bgStyle = { background: '#e5e7eb' }; // disabled grey
               borderColor = '#9ca3af';
               shadowColor = '#6b7280';
               textColor = '#9ca3af';
            }

            const isDisabled = status !== 'default' || !player.isActive || player.isWaiting || player.roundCompleted;

            return (
              <button
                key={letter}
                disabled={isDisabled}
                onClick={() => onGuess(letter, player.id)}
                style={{
                  ...bgStyle,
                  borderColor: borderColor,
                  boxShadow: `0 2px 0 ${shadowColor}`,
                  color: textColor
                }}
                className={`
                  p-2 md:p-1 text-sm font-bold rounded border-2 transition-transform
                  ${!isDisabled ? 'hover:-translate-y-[1px] active:translate-y-[1px]' : 'cursor-not-allowed opacity-80'}
                `}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Game Board Section - Right on Desktop */}
      <div className={`
        relative flex-1 bg-white/95 rounded-2xl p-4 shadow-2xl flex flex-col order-1 md:order-2 transition-all duration-300 
        ${!player.isActive ? 'opacity-50 grayscale' : ''}
        ${isExploded ? 'animate-[shake_0.5s_ease-in-out]' : ''}
      `}>
        {/* Waiting Overlay */}
        {player.isWaiting && player.isActive && !isExploded && (
          <div className="absolute inset-0 z-10 bg-white/30 flex items-center justify-center rounded-2xl">
            <div className="bg-yellow-400/90 px-6 py-3 rounded-xl shadow-lg text-gray-900 font-bold animate-pulse">
              ⏳ Menunggu...
            </div>
          </div>
        )}

        {/* Header Info */}
        <div className="flex justify-between items-center bg-gradient-to-r from-[#ff6b6b] to-[#ffd93d] p-3 rounded-xl text-white shadow-md mb-4">
          <div className="font-bold truncate max-w-[100px]">{player.name}</div>
          <div className="font-bold text-lg">❤️ {player.lives}</div>
          <div className="font-bold text-lg">⭐ {player.score}</div>
        </div>

        {/* Hints */}
        <div className="flex flex-col items-center justify-center mb-4 gap-2">
          <div className="font-bold text-gray-600">Hints: {player.hints}</div>
          <button
            onClick={() => onHint(player.id)}
            disabled={player.hints <= 0 || !player.isActive || player.isWaiting || player.roundCompleted}
            className="px-4 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold rounded-lg border-2 border-white shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-all hover:-translate-y-0.5"
          >
            Gunakan Hint
          </button>
        </div>

        {/* Bomb Area */}
        <div className="flex-1 flex items-center justify-center min-h-[120px] relative">
          <div 
            key={`${player.id}-${player.mistakes}-${isExploded}`}
            className={`absolute transition-all duration-300 ${getBombClass()}`}
          >
            {isExploded ? '💥' : '💣'}
          </div>
        </div>

        {/* Word Display */}
        <div className="mt-4 text-center">
          <div className="mb-3 inline-block bg-yellow-100 border-2 border-yellow-400 text-[#ff6b6b] font-bold px-3 py-1 rounded-lg text-sm">
            💡 {wordData.hint}
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            {wordData.word.split('').map((char, idx) => {
              const isGuessed = player.guessedLetters.includes(char);
              return (
                <div
                  key={idx}
                  className={`
                    w-8 h-10 md:w-10 md:h-12 border-4 rounded-lg flex items-center justify-center font-bold text-xl
                    ${isGuessed 
                      ? 'bg-gradient-to-br from-[#95e1d3] to-[#6bcfff] border-[#6bcfff] text-white' 
                      : 'bg-white border-[#ffd93d] text-[#ff6b6b]'}
                    shadow-sm
                  `}
                >
                  {isGuessed ? char : ''}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
