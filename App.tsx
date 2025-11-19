import React, { useState, useEffect } from 'react';
import { GameState, Player } from './types';
import { WelcomePopup } from './components/WelcomePopup';
import { HomeScreen } from './components/HomeScreen';
import { NameInputScreen } from './components/NameInputScreen';
import { GameScreen } from './components/GameScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { Modal } from './components/Modal';
import { useAudio } from './contexts/AudioContext';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.HOME);
  const [numPlayers, setNumPlayers] = useState(1);
  const [players, setPlayers] = useState<Player[]>([]);
  
  // Modal States
  const [showWelcome, setShowWelcome] = useState(true);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showMaterial, setShowMaterial] = useState(false);

  const { isMuted, toggleMute, initAudio, playSfx } = useAudio();

  // Initialize audio on first interaction
  const handleInteraction = () => {
    initAudio();
  };

  const handleStartGameRequest = (count: number) => {
    playSfx('click');
    setNumPlayers(count);
    setGameState(GameState.NAME_INPUT);
  };

  const handleGameStart = (names: string[], colors: string[]) => {
    playSfx('click');
    const initialPlayers: Player[] = names.map((name, index) => ({
      id: index,
      name: name,
      lives: 3,
      score: 0,
      hints: 3,
      mistakes: 0,
      guessedLetters: [],
      isActive: true,
      isWaiting: false,
      roundCompleted: false,
      keyboardColor: colors[index]
    }));
    
    setPlayers(initialPlayers);
    setGameState(GameState.PLAYING);
  };

  const handleGameOver = () => {
    // Win sound is handled inside GameScreen logic or passed here
    setGameState(GameState.GAME_OVER);
  };

  const handleRestart = () => {
    playSfx('click');
    setGameState(GameState.HOME);
  };

  return (
    <div 
      className="w-full h-full min-h-screen flex flex-col"
      onClick={handleInteraction} // Global click handler to ensure audio context starts
    >
      {/* Floating Mute Button - Moved to left to avoid overlap with Home button */}
      <button 
        onClick={(e) => { e.stopPropagation(); toggleMute(); playSfx('click'); }}
        className="fixed top-4 left-4 z-[3000] bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg border-2 border-white hover:scale-110 transition-transform"
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      {showWelcome && <WelcomePopup onClose={() => setShowWelcome(false)} />}
      
      {gameState === GameState.HOME && (
        <HomeScreen 
          onStartGame={handleStartGameRequest}
          onShowInstructions={() => { playSfx('click'); setShowInstructions(true); }}
          onShowMaterial={() => { playSfx('click'); setShowMaterial(true); }}
        />
      )}

      {gameState === GameState.NAME_INPUT && (
        <NameInputScreen 
          numPlayers={numPlayers}
          onComplete={handleGameStart}
          onBack={() => { playSfx('click'); setGameState(GameState.HOME); }}
        />
      )}

      {gameState === GameState.PLAYING && (
        <div className="flex-1 flex flex-col items-center w-full max-w-[1400px] mx-auto">
           <div className="w-full flex justify-end p-4">
              <button 
                onClick={handleRestart} 
                className="px-4 py-2 bg-white/50 hover:bg-white text-[#ff6b6b] font-bold rounded-lg transition-colors"
              >
                🏠 Home
              </button>
           </div>
           <GameScreen 
             players={players}
             setPlayers={setPlayers}
             onGameOver={handleGameOver}
             numPlayers={numPlayers}
           />
        </div>
      )}

      {gameState === GameState.GAME_OVER && (
        <GameOverScreen players={players} onRestart={handleRestart} />
      )}

      {/* Instructions Modal */}
      <Modal isOpen={showInstructions} onClose={() => setShowInstructions(false)} title="📖 Cara Bermain">
         <h3 className="text-2xl font-titan text-[#ff6b6b] text-stroke-sm mt-4 mb-2 tracking-wide">📋 Aturan Permainan:</h3>
         <ul className="list-disc pl-6 space-y-2 font-bold text-gray-800 text-stroke-xs text-lg">
          <li>Tebak kata dengan memilih huruf satu per satu.</li>
          <li>Setiap kesalahan membuat bom membesar 💣</li>
          <li>Setiap pemain punya <strong>4 kesempatan</strong> per kata sebelum bom meledak.</li>
          <li>Jika bom meledak, nyawa berkurang 1 ❤️</li>
          <li>Setiap pemain memiliki <strong>3 nyawa</strong>.</li>
          <li>Kata yang benar memberikan <strong>10 poin</strong> ⭐</li>
          <li>Gunakan <strong>Hints</strong> untuk membuka 1 huruf (Maks 3 hints).</li>
          <li>Pemain pertama yang mencapai <strong>100 poin</strong> menang! 🏆</li>
          <li>Jika semua nyawa habis atau pertanyaan habis, skor tertinggi menang.</li>
         </ul>
         <h3 className="text-2xl font-titan text-[#ff6b6b] text-stroke-sm mt-6 mb-2 tracking-wide">📚 Lingkup Materi:</h3>
         <p className="font-bold text-gray-800 text-stroke-xs text-lg">Struktur dan Fungsi Sel (Mitokondria, Ribosom, dll).</p>
      </Modal>

      {/* Material Modal */}
      <Modal isOpen={showMaterial} onClose={() => setShowMaterial(false)} title="📚 Pembahasan Materi">
         <div className="space-y-6">
           {[
             ["Mitokondria 🔋", "Organel penghasil energi (ATP) melalui respirasi seluler."],
             ["Kloroplas 🌿", "Tempat fotosintesis pada sel tumbuhan, mengandung klorofil."],
             ["Ribosom 🧬", "Tempat sintesis protein."],
             ["Nukleus 🎯", "Inti sel pengatur aktivitas dan penyimpan materi genetik (DNA)."],
             ["Membran Sel 🛡️", "Lapisan pembatas sel dengan lingkungan (semipermeabel)."],
             ["Sitoplasma 🌊", "Cairan dalam sel tempat organel berada."],
             ["Lisosom 🗑️", "Organel pencernaan intraseluler."],
             ["Vakuola 💧", "Penyimpan cadangan makanan dan pengatur tekanan turgor."],
             ["Retikulum Endoplasma 🚛", "Sistem transpor protein dan lipid."],
             ["Kromosom 🧬", "Struktur pembawa informasi genetik (DNA)."],
             ["Sitoskeleton 🦴", "Rangka sel yang memberi bentuk."],
             ["Plastida 🌱", "Organel khas sel tumbuhan untuk fotosintesis atau penyimpanan."],
             ["Peroksisom 🧪", "Organel yang menguraikan hidrogen peroksida (toksin)."],
             ["Sentriol 🎯", "Organel pembentuk benang spindel saat pembelahan sel."],
             ["Dinding Sel 🧱", "Pelindung kaku pada sel tumbuhan (terbuat dari selulosa)."],
             ["Badan Golgi 📦", "Modifikasi, pengemasan, dan sekresi protein."],
             ["Nukleolus 🔵", "Area di dalam nukleus tempat pembuatan ribosom."],
             ["Flagela 🚩", "Alat gerak sel yang berbentuk cambuk panjang."],
             ["Mikrofilamen 🧵", "Serat tipis sitoskeleton untuk pergerakan dan bentuk sel."],
             ["Mikrotubulus 🥢", "Tabung protein berongga sitoskeleton untuk transportasi intraseluler."]
           ].map(([title, desc], idx) => (
             <div key={idx} className="bg-gray-50 p-4 rounded-xl border-l-4 border-[#ff6b6b] shadow-sm">
               <h4 className="text-xl font-titan text-[#ff6b6b] text-stroke-sm mb-1 tracking-wide">{title}</h4>
               <p className="text-gray-800 font-bold text-stroke-xs leading-snug">{desc}</p>
             </div>
           ))}
         </div>
      </Modal>
    </div>
  );
};

export default App;