import React from 'react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 animate-[fadeIn_0.3s_ease] p-4">
      <div className="bg-white p-6 md:p-10 rounded-[20px] max-w-[600px] w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-[slideIn_0.3s_ease] custom-scrollbar relative border-4 border-[#ff6b6b]">
        <h2 className="text-3xl md:text-4xl font-titan mb-6 text-[#ffd93d] title-stroke drop-shadow-md text-center">
          {title}
        </h2>
        <div className="text-gray-800 text-lg leading-relaxed">
          {children}
        </div>
        <div className="mt-8 flex justify-center">
          <Button variant="primary" onClick={onClose} className="min-w-[150px]">Tutup</Button>
        </div>
      </div>
    </div>
  );
};