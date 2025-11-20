'use client';

import { useEffect, useState } from 'react';

interface DataPanelProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    title: string;
    coordinates: string;
    status: string;
    details: string[];
  } | null;
}

export default function DataPanel({ isOpen, onClose, data }: DataPanelProps) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (isOpen && data) {
      const text = `TARGET: ${data.title}\nCOORDS: ${data.coordinates}\nSTATUS: ${data.status}\n\nDETAILS:\n${data.details.map(d => `> ${d}`).join('\n')}`;
      setDisplayedText('');
      
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(text.substring(0, i));
        i++;
        if (i > text.length) clearInterval(interval);
      }, 20); // Typing speed

      return () => clearInterval(interval);
    }
  }, [isOpen, data]);

  if (!isOpen || !data) return null;

  return (
    <div className="fixed top-0 right-0 h-full w-80 bg-black/90 border-l-2 border-green-500 p-6 font-mono text-green-500 shadow-[0_0_20px_rgba(0,255,0,0.3)] transform transition-transform duration-300 ease-in-out translate-x-0 z-50">
      <button 
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 text-green-500 hover:text-white"
      >
        [X]
      </button>
      
      <div className="mt-12 whitespace-pre-wrap leading-relaxed">
        {displayedText}
        <span className="animate-pulse">_</span>
      </div>

      <div className="absolute bottom-6 left-6 text-xs opacity-50">
        SYSTEM_READY...
      </div>
    </div>
  );
}
