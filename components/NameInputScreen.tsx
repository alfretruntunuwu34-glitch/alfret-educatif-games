import React, { useState } from 'react';
import { KEYBOARD_THEMES } from '../constants';
import { Button } from './Button';
import { useAudio } from '../contexts/AudioContext';

interface NameInputScreenProps {
  numPlayers: number;
  onComplete: (names: string[], colors: string[]) => void;
  onBack: () => void;
}

export const NameInputScreen: React.FC<NameInputScreenProps> = ({ numPlayers, onComplete, onBack }) => {
  const [names, setNames] = useState<string[]>(numPlayers === 1 ? [''] : ['', '']);
  const [colors, setColors] = useState<string[]>(numPlayers === 1 ? ['default'] : ['default', 'blue']);
  const { playSfx } = useAudio();

  const handleNameChange = (index: number, value: string) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
  };

  const handleColorSelect = (playerIndex: number, colorKey: string) => {
    playSfx('click');
    const newColors = [...colors];
    newColors[playerIndex] = colorKey;
    setColors(newColors);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalNames = names.map((n, i) => n.trim() || `Pemain ${i + 1}`);
    onComplete(finalNames, colors);
  };

  // Colors available for selection
  const colorKeys = Object.keys(KEYBOARD_THEMES);

  return (
    <div className="flex items-center justify-center min-h-full w-full p-4 animate-[fadeIn_0.5s_ease]">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl max-w-lg w-full">
        <h2 className="text-3xl font-black text-center mb-8 bg-gradient-to-r from-[#ff6b6b] to-[#ffd93d] bg-clip-text text-transparent">
          Masukkan Nama Pemain
        </h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          {Array.from({ length: numPlayers }).map((_, idx) => (
            <div key={idx} className="flex flex-col gap-3">
              <label className="text-lg font-bold text-[#ff6b6b]">
                Nama Pemain {idx + 1}:
              </label>
              <input 
                type="text" 
                maxLength={15}
                placeholder={`Masukkan nama ${idx + 1}...`}
                value={names[idx]}
                onChange={(e) => handleNameChange(idx, e.target.value)}
                required={idx === 0} // Only first player required strictly for 1p mode, logic handled in submit
                className="w-full p-3 text-lg border-4 border-[#ffd93d] rounded-xl focus:outline-none focus:border-[#ff6b6b] focus:shadow-[0_0_10px_rgba(255,107,107,0.3)] transition-colors"
              />
              
              <div className="mt-2">
                <label className="text-sm text-gray-500 font-bold mb-2 block">Pilih Warna Keyboard:</label>
                <div className="flex gap-2 flex-wrap">
                  {colorKeys.map((colorKey) => {
                    const isSelected = colors[idx] === colorKey;
                    const isDisabled = numPlayers === 2 && colors[idx === 0 ? 1 : 0] === colorKey;
                    const theme = KEYBOARD_THEMES[colorKey];
                    
                    return (
                      <button
                        key={colorKey}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => handleColorSelect(idx, colorKey)}
                        className={`
                          w-10 h-10 rounded-lg border-4 transition-all
                          ${isSelected 
                            ? 'border-white shadow-[0_0_0_3px_#ff6b6b] scale-110 z-10' 
                            : 'border-transparent hover:scale-110'}
                          ${isDisabled ? 'opacity-20 cursor-not-allowed' : 'cursor-pointer'}
                        `}
                        style={{ background: theme.bg }}
                        title={colorKey}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          ))}

          <div className="flex gap-4 mt-4">
            <Button type="button" variant="secondary" onClick={onBack} className="flex-1">
              Kembali
            </Button>
            <Button type="submit" className="flex-1">
              Mulai Bermain
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};