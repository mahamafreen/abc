import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const LINES = [
  "hi… don't open this if you're busy 😤",
  "actually no open it. I made this. you have no choice.",
  "it's been 1 year… so obviously I had to be dramatic",
  "ready? click anywhere to start."
];

export default function SceneOpening({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < LINES.length - 1) {
      const timer = setTimeout(() => setIndex(index + 1), 3000);
      return () => clearTimeout(timer);
    }
  }, [index]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => index === LINES.length - 1 && onComplete()}
      className="flex flex-col items-center justify-center gap-8 cursor-pointer p-6 text-center max-w-lg"
    >
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', damping: 20 }}
        className="text-4xl md:text-5xl font-display font-bold text-slate-800 leading-tight"
      >
        {LINES[index]}
      </motion.div>

      {index === LINES.length - 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-romantic-rose animate-bounce font-medium uppercase tracking-widest text-sm"
        >
          Click to proceed ✨
        </motion.div>
      )}

      <div className="flex gap-2">
        {LINES.map((_, i) => (
          <div 
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${i <= index ? 'w-8 bg-romantic-rose' : 'w-2 bg-slate-200'}`}
          />
        ))}
      </div>
    </motion.div>
  );
}
