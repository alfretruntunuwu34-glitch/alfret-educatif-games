
import React from 'react';
import { GAME_TITLE } from '../constants';

interface HomeScreenProps {
  onStartGame: (numPlayers: number) => void;
  onShowInstructions: () => void;
  onShowMaterial: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ 
  onStartGame, 
  onShowInstructions, 
  onShowMaterial 
}) => {
  const [titleMain, titleSub] = GAME_TITLE.split('\n');

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen p-2 md:p-4 relative overflow-x-hidden overflow-y-auto md:overflow-hidden">
      
      {/* Ambient Tech Glows - Reduced opacity to help text readability */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/20 rounded-full blur-[120px] animate-[pulse_6s_infinite]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-400/20 rounded-full blur-[120px] animate-[pulse_8s_infinite_reverse]"></div>
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-10 text-6xl flex flex-wrap content-center justify-center gap-24 animate-floating-bg select-none font-mono">
        🧬 🔬 💊 🧪 ⚗ 🧫
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-7xl justify-center gap-4 md:gap-6 lg:gap-8 py-4 md:py-0 h-full">

        {/* Hero Animation Section - Compacted */}
        <div className="relative w-28 h-28 md:w-40 md:h-40 flex items-center justify-center shrink-0">
          {/* Central Bomb */}
          <div className="text-[6rem] md:text-[8rem] leading-none filter drop-shadow-2xl animate-[bounce_3s_infinite] z-20 relative">
            💣
            {/* Spark Animation */}
            <div className="absolute top-[-5px] right-[10px] text-4xl animate-[pulse_0.2s_infinite] text-yellow-400">
              💥
            </div>
          </div>
          
          {/* Orbiting Elements */}
          <div className="absolute inset-0 animate-[spin_10s_linear_infinite] z-10 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 md:-translate-y-8 text-3xl md:text-4xl">🧬</div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 md:translate-y-8 text-3xl md:text-4xl">🔬</div>
          </div>
          <div className="absolute inset-0 animate-[spin_15s_linear_infinite_reverse] z-10 pointer-events-none">
             <div className="absolute top-1/2 left-0 -translate-x-6 md:-translate-x-8 -translate-y-1/2 text-3xl md:text-4xl">🦠</div>
             <div className="absolute top-1/2 right-0 translate-x-6 md:translate-x-8 -translate-y-1/2 text-3xl md:text-4xl">🧪</div>
          </div>
        </div>

        {/* Title Section - Adjusted sizes */}
        <div className="text-center relative shrink-0">
           <h1 className="font-titan relative z-10 flex flex-col items-center justify-center gap-1 md:gap-2">
             <span className="text-4xl md:text-6xl lg:text-7xl text-[#ffd93d] title-stroke-lg hard-shadow tracking-wider transform -rotate-2">
               {titleMain.replace(/[^a-zA-Z\s]/g, '').trim()}
             </span>
             <span className="text-xl md:text-3xl lg:text-4xl text-white title-stroke hard-shadow tracking-wide mt-1 transform rotate-1">
               {titleSub.replace(/[^a-zA-Z\s]/g, '').trim()}
             </span>
          </h1>
        </div>

        {/* Menu Control Panel - Compacted padding/size */}
        <div className="flex flex-wrap gap-4 justify-center shrink-0">
          <button 
            onClick={onShowInstructions}
            className="group relative px-6 py-2 md:px-8 md:py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 rounded-full text-white font-bold text-sm md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xl md:text-2xl group-hover:rotate-12 transition-transform duration-300 drop-shadow-md">📖</span>
              <span className="tracking-widest shadow-black drop-shadow-sm font-titan text-stroke-sm">CARA BERMAIN</span>
            </div>
          </button>
          
          <button 
            onClick={onShowMaterial}
            className="group relative px-6 py-2 md:px-8 md:py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 rounded-full text-white font-bold text-sm md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xl md:text-2xl group-hover:-rotate-12 transition-transform duration-300 drop-shadow-md">📚</span>
              <span className="tracking-widest shadow-black drop-shadow-sm font-titan text-stroke-sm">PEMBAHASAN MATERI</span>
            </div>
          </button>
        </div>

        {/* Player Cards - Reduced Scale for better fit */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 relative z-10 justify-center items-center shrink-0 pb-4 md:pb-0">
          
          {/* 1 Player Futuristic Card */}
          <div 
            onClick={() => onStartGame(1)}
            className="group relative w-64 h-72 md:w-72 md:h-80 perspective cursor-pointer transform transition-transform hover:-translate-y-2"
          >
            <div className="relative w-full h-full bg-white/20 backdrop-blur-lg border-2 border-white/40 rounded-[30px] p-6 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(255,107,107,0.3)] transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-[0_0_50px_rgba(255,107,107,0.6)] group-hover:bg-white/30 overflow-hidden">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff6b6b]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#ff6b6b] blur-[60px] opacity-40"></div>

              {/* Icon */}
              <div className="text-7xl md:text-8xl mb-4 md:mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 filter drop-shadow-lg">
                🎮
              </div>

              {/* Content */}
              <h2 className="text-2xl md:text-3xl font-black text-white mb-2 drop-shadow-md font-titan title-stroke text-center">
                1 Pemain
              </h2>
              <div className="h-1 w-16 bg-white rounded-full mb-3 opacity-50 group-hover:w-24 transition-all duration-300"></div>
              <p className="text-white font-bold tracking-wider uppercase text-xs md:text-sm bg-[#ff6b6b] px-4 py-1 rounded-full shadow-lg border border-white/20">
                Mode Solo
              </p>

              {/* Decorative Tech Elements */}
              <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full opacity-50"></div>
              <div className="absolute top-4 right-4 w-2 h-2 bg-white rounded-full opacity-50"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-white rounded-full opacity-50"></div>
              <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rounded-full opacity-50"></div>
            </div>
          </div>

          {/* 2 Player Futuristic Card */}
          <div 
            onClick={() => onStartGame(2)}
            className="group relative w-64 h-72 md:w-72 md:h-80 perspective cursor-pointer transform transition-transform hover:-translate-y-2"
          >
            <div className="relative w-full h-full bg-white/20 backdrop-blur-lg border-2 border-white/40 rounded-[30px] p-6 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(107,207,255,0.3)] transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-[0_0_50px_rgba(107,207,255,0.6)] group-hover:bg-white/30 overflow-hidden">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6bcfff]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#6bcfff] blur-[60px] opacity-40"></div>

              {/* Icon */}
              <div className="flex gap-1 mb-4 md:mb-6 transform transition-transform duration-500 group-hover:scale-110 filter drop-shadow-lg">
                <span className="text-6xl md:text-7xl group-hover:-rotate-12 transition-transform delay-75">🎮</span>
                <span className="text-6xl md:text-7xl group-hover:rotate-12 transition-transform delay-100">🎮</span>
              </div>

              {/* Content */}
              <h2 className="text-2xl md:text-3xl font-black text-white mb-2 drop-shadow-md font-titan title-stroke text-center">
                2 Pemain
              </h2>
              <div className="h-1 w-16 bg-white rounded-full mb-3 opacity-50 group-hover:w-24 transition-all duration-300"></div>
              <p className="text-white font-bold tracking-wider uppercase text-xs md:text-sm bg-[#6bcfff] px-4 py-1 rounded-full shadow-lg border border-white/20">
                Mode Versus
              </p>

               {/* Decorative Tech Elements */}
              <div className="absolute top-4 left-4 w-8 h-1 bg-white/30 rounded-full"></div>
              <div className="absolute top-4 right-4 w-1 h-8 bg-white/30 rounded-full"></div>
              <div className="absolute bottom-4 right-4 w-8 h-1 bg-white/30 rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-1 h-8 bg-white/30 rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
