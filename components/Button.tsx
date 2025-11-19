import React from 'react';
import { useAudio } from '../contexts/AudioContext';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
  muteSound?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  muteSound = false,
  onClick,
  ...props 
}) => {
  const { playSfx } = useAudio();

  const baseStyles = "px-8 py-3 text-lg font-bold border-4 border-white rounded-xl cursor-pointer transition-all duration-300 shadow-[0_4px_0_rgba(0,0,0,0.2)] active:translate-y-[1px] active:shadow-[0_2px_0_rgba(0,0,0,0.2)] hover:-translate-y-[2px] hover:shadow-[0_6px_0_rgba(0,0,0,0.2)]";
  
  const variants = {
    primary: "bg-gradient-to-br from-[#ff6b6b] to-[#ff8787] text-white",
    secondary: "bg-gradient-to-br from-[#6bcfff] to-[#95e1d3] text-white",
    danger: "bg-gradient-to-br from-red-500 to-red-600 text-white"
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!muteSound) {
      playSfx('click');
    }
    onClick?.(e);
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};