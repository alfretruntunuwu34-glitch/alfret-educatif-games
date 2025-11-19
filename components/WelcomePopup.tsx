
import React, { useEffect, useState } from 'react';
import { useAudio } from '../contexts/AudioContext';

interface WelcomePopupProps {
  onClose: () => void;
}

export const WelcomePopup: React.FC<WelcomePopupProps> = ({ onClose }) => {
  const [visible, setVisible] = useState(true);
  const { playSfx } = useAudio();

  useEffect(() => {
    const timer = setTimeout(() => {
      handleAutoClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleAutoClose = () => {
    // No sound for auto-close to avoid autoplay errors
    setVisible(false);
    setTimeout(onClose, 300);
  };

  const handleManualClose = () => {
    playSfx('click');
    setVisible(false);
    setTimeout(onClose, 300); // Allow animation to finish if we had an exit animation
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 animate-[fadeIn_0.3s_ease]">
      <div className="relative bg-gradient-to-br from-[#ff6b6b] via-[#ffd93d] to-[#95e1d3] p-12 md:p-16 rounded-[25px] border-8 border-white shadow-[0_0_30px_rgba(255,107,107,0.6)] text-center animate-[pulse_2s_ease-in-out_infinite] max-w-[90%]">
        <button 
          onClick={handleManualClose}
          className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-br from-[#ff6b6b] to-[#ff8787] border-[3px] border-white rounded-full text-white font-bold text-xl flex items-center justify-center hover:rotate-90 hover:scale-110 transition-all shadow-lg"
        >
          ✕
        </button>
        
        {/* Decorative sparkles */}
        <div className="absolute top-5 left-5 text-4xl animate-[spin_3s_linear_infinite]">✨</div>
        <div className="absolute bottom-8 right-8 text-4xl animate-[bounce_2s_infinite]">⭐</div>

        <h1 className="text-white text-3xl md:text-5xl font-black tracking-wider drop-shadow-lg leading-tight">
          SELAMAT DATANG DI<br />
          DINAMIT KATA<br />
          STRUKTUR DAN FUNGSI SEL
        </h1>
      </div>
    </div>
  );
};
