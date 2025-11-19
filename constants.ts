
import { WordData, KeyboardTheme } from './types';

export const ALL_WORDS: WordData[] = [
  { word: "MITOKONDRIA", hint: "Organel penghasil energi dalam sel" },
  { word: "KLOROPLAS", hint: "Organel tempat fotosintesis pada tumbuhan" },
  { word: "RIBOSOM", hint: "Organel tempat sintesis protein" },
  { word: "NUKLEUS", hint: "Inti sel yang mengandung materi genetik" },
  { word: "MEMBRAN", hint: "Lapisan pembatas sel dengan lingkungan" },
  { word: "SITOPLASMA", hint: "Cairan dalam sel tempat organel berada" },
  { word: "LISOSOM", hint: "Organel pencernaan intraseluler" },
  { word: "VAKUOLA", hint: "Organel penyimpan cadangan makanan" },
  { word: "RETIKULUM", hint: "Organel transpor protein dan lipid" },
  { word: "KROMOSOM", hint: "Struktur pembawa informasi genetik" },
  { word: "SITOSKELETON", hint: "Rangka sel yang memberi bentuk" },
  { word: "PLASTIDA", hint: "Organel khas sel tumbuhan" },
  { word: "PEROKSISOM", hint: "Organel pengurai peroksida" },
  { word: "SENTRIOL", hint: "Organel pembentuk benang spindel" },
  { word: "DINDING", hint: "Lapisan pelindung luar sel tumbuhan" },
  { word: "GOLGI", hint: "Organel modifikasi dan sekresi protein" },
  { word: "NUKLEOLUS", hint: "Pembuat ribosom dalam nukleus" },
  { word: "FLAGELA", hint: "Alat gerak berbentuk cambuk pada sel" },
  { word: "MIKROFILAMEN", hint: "Benang protein penyusun sitoskeleton" },
  { word: "MIKROTUBULUS", hint: "Tabung protein dalam sitoskeleton" }
];

export const KEYBOARD_THEMES: Record<string, KeyboardTheme> = {
  default: {
    bg: 'linear-gradient(135deg, #ffd93d 0%, #ffb347 100%)',
    border: '#ffd93d',
    shadow: '#ffb347',
    hover: 'linear-gradient(135deg, #fffaeb 0%, #ffe9a8 100%)'
  },
  blue: {
    bg: 'linear-gradient(135deg, #6bcfff 0%, #4facfe 100%)',
    border: '#6bcfff',
    shadow: '#4facfe',
    hover: 'linear-gradient(135deg, #a8e0ff 0%, #7dc6ff 100%)'
  },
  green: {
    bg: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    border: '#10b981',
    shadow: '#059669',
    hover: 'linear-gradient(135deg, #6ee7b7 0%, #5eead4 100%)'
  },
  purple: {
    bg: 'linear-gradient(135deg, #a78bfa 0%, #c084fc 100%)',
    border: '#a78bfa',
    shadow: '#9333ea',
    hover: 'linear-gradient(135deg, #c4b5fd 0%, #ddd6fe 100%)'
  },
  pink: {
    bg: 'linear-gradient(135deg, #f472b6 0%, #ec4899 100%)',
    border: '#f472b6',
    shadow: '#ec4899',
    hover: 'linear-gradient(135deg, #fbcfe8 0%, #f9a8d4 100%)'
  },
  orange: {
    bg: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
    border: '#fb923c',
    shadow: '#ea580c',
    hover: 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)'
  }
};

export const GAME_TITLE = "🧬 DINAMIT KATA 💣\nSTRUKTUR DAN FUNGSI SEL 🔬";
export const WINNING_SCORE = 100;

// Reliable HTTPS URLs from CodeSkulptor assets (Google Cloud Storage)
export const AUDIO_RESOURCES = {
  // Cheerful chiptune loop
  bgm: "https://codeskulptor-demos.commondatastorage.googleapis.com/pang/paza-moduless.mp3",
  // Simple pop sound
  click: "https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3",
  // Success chime
  correct: "https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/bonus.wav",
  // Dull thud/alien hit
  wrong: "https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/alien_hit.wav",
  // Explosion sound
  explosion: "https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/explosion_02.mp3",
  // Victory fanfare (reusing bonus for now as it's positive)
  win: "https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/bonus.wav",
  // Powerup/Pause sound for hint
  hint: "https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/pause.wav"
};
