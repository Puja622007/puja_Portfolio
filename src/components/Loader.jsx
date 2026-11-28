import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing Systems...');

  useEffect(() => {
    const textSequence = [
      { limit: 20, text: 'Connecting to server...' },
      { limit: 45, text: 'Fetching AI & ML models...' },
      { limit: 75, text: 'Loading projects and achievements...' },
      { limit: 90, text: 'Optimizing responsive components...' },
      { limit: 100, text: 'Welcome to Puja\'s space!' }
    ];

    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }

        const nextProgress = prevProgress + Math.floor(Math.random() * 8) + 2;
        const currentProgress = Math.min(nextProgress, 100);

        // Find correct status text for progress
        const textObj = textSequence.find(seq => currentProgress <= seq.limit) || textSequence[textSequence.length - 1];
        setStatusText(textObj.text);

        return currentProgress;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: '-100vh', opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014] text-white"
    >
      <div className="relative flex flex-col items-center max-w-md w-full px-6">
        {/* Animated Background Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="w-24 h-24 rounded-full border-4 border-t-blue-500 border-r-purple-500 border-b-pink-500 border-l-transparent flex items-center justify-center shadow-lg shadow-blue-500/20"
        >
          <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {progress}%
          </div>
        </motion.div>

        {/* Brand Name */}
        <h2 className="mt-8 font-display text-2xl font-bold tracking-wider text-center">
          PUJA SRI LAXMI PRIYA
        </h2>
        
        {/* Subtitle */}
        <p className="text-sm font-semibold tracking-widest text-[#8b5cf6]/80 uppercase mt-1">
          Portfolio Experience
        </p>

        {/* Progress Bar Container */}
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-8">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Dynamic Status Text */}
        <motion.div 
          key={statusText}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-gray-400 font-mono mt-3 h-4 text-center tracking-wide"
        >
          {statusText}
        </motion.div>
      </div>
    </motion.div>
  );
}
