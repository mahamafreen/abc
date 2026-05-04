import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const EMOTIONAL_LINES = [
  "okay wait… stop for a second",
  "I'll be serious now… just for a bit",
  "this year wasn't perfect…",
  "we had our dumb arguments and chaotic days",
  "but I'd still choose you again",
  "every single time. 🤍"
];

export default function SceneEmotional({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => {
        if (prev < EMOTIONAL_LINES.length - 1) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (index === EMOTIONAL_LINES.length - 1) {
      const timer = setTimeout(onComplete, 4500);
      return () => clearTimeout(timer);
    }
  }, [index, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center p-8 text-center max-w-2xl bg-white/5 shadow-inner"
    >
      <div className="relative h-24 flex items-center justify-center w-full">
        <motion.p
          key={index}
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="text-2xl md:text-3xl font-serif italic text-slate-700/80 leading-relaxed tracking-tight"
        >
          {EMOTIONAL_LINES[index]}
        </motion.p>
      </div>

      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 25, ease: 'linear' }}
        className="w-48 h-px bg-romantic-rose/30 mt-12 origin-left"
      />
    </motion.div>
  );
}
