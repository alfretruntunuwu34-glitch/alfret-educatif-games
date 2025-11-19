
import React, { createContext, useContext, useRef, useState, useEffect } from 'react';
import { AUDIO_RESOURCES } from '../constants';

export type AudioType = 'bgm' | 'click' | 'correct' | 'wrong' | 'explosion' | 'win' | 'hint';

interface AudioContextType {
  playSfx: (type: AudioType) => void;
  toggleMute: () => void;
  isMuted: boolean;
  initAudio: () => void; // Call on first user interaction
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const bgmRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize BGM element only if URL is provided
    if (AUDIO_RESOURCES.bgm) {
      const bgm = new Audio(AUDIO_RESOURCES.bgm);
      bgm.loop = true;
      bgm.volume = 0.3; // Lower volume for BGM
      bgmRef.current = bgm;

      // Cleanup on unmount
      return () => {
        bgm.pause();
        bgm.src = '';
      };
    }
  }, []);

  useEffect(() => {
    if (bgmRef.current) {
      bgmRef.current.muted = isMuted;
      if (!isMuted && isInitialized) {
        const playPromise = bgmRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Autoplay prevented (BGM):", error);
          });
        }
      } else {
        bgmRef.current.pause();
      }
    }
  }, [isMuted, isInitialized]);

  const initAudio = () => {
    if (!isInitialized) {
      setIsInitialized(true);
      // Try to play BGM immediately if not muted and exists
      if (!isMuted && bgmRef.current) {
        bgmRef.current.play().catch(e => console.log("Audio init failed", e));
      }
    }
  };

  const playSfx = (type: AudioType) => {
    // Allow SFX to play even if isMuted is true (requested behavior: mute only BGM)
    if (type === 'bgm') return;

    const url = AUDIO_RESOURCES[type];
    if (url) {
      const audio = new Audio(url);
      
      // Custom volumes based on sound type
      if (type === 'explosion') {
        audio.volume = 1.0; // Max volume for explosion
      } else if (type === 'win') {
        audio.volume = 0.8;
      } else {
        audio.volume = 0.6; // Standard SFX volume
      }

      audio.play().catch(e => {
        // Ignore 'NotAllowedError' which happens if played without user interaction
        // Also ignore 'NotSupportedError' if the browser dislikes the format
        if (e.name !== 'NotAllowedError' && e.name !== 'NotSupportedError') {
            console.error(`Error playing SFX (${type}):`, e);
        }
      });
    } else {
      console.warn(`Audio resource for '${type}' not found.`);
    }
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  return (
    <AudioContext.Provider value={{ playSfx, toggleMute, isMuted, initAudio }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};
