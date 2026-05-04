import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, MouseEvent } from 'react';
import { Sparkles, Heart, Ghost } from 'lucide-react';

const POPUPS = [
  "this took me way too long btw 💅",
  "if something breaks... pretend it's a feature",
  "remember our dumb fights... yeah we survived those 😌",
  "i hope you're wearing something cute today",
  "did you miss me? you better say yes",
];

export default function SceneInteraction({ onComplete }: { onComplete: () => void }) {
  const [popups, setPopups] = useState<{ id: number; text: string; x: number; y: number }[]>([]);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    if (clickCount >= 5) {
      const timer = setTimeout(onComplete, 1500);
      return () => clearTimeout(timer);
    }
  }, [clickCount, onComplete]);

  const addPopup = (e: MouseEvent) => {
    if (clickCount >= 5) return;
    
    const newPopup = {
      id: Date.now(),
      text: POPUPS[Math.min(clickCount, POPUPS.length - 1)],
      x: e.clientX,
      y: e.clientY
    };
    
    setPopups([...popups, newPopup]);
    setClickCount(clickCount + 1);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={addPopup}
      className="relative w-full h-[60vh] flex flex-col items-center justify-center cursor-crosshair overflow-visible"
    >
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="text-center z-10"
      >
        <div className="flex justify-center gap-4 mb-4 text-romantic-rose">
          <Sparkles className="animate-pulse" />
          <Heart className="floating" />
          <Ghost className="float-delay" />
        </div>
        <h2 className="text-3xl font-display font-bold text-slate-800 mb-2">
          Keep clicking around...
        </h2>
        <p className="text-slate-500 font-sans italic text-sm">
          (don't ask why, just do it 🙄)
        </p>
      </motion.div>

      <AnimatePresence>
        {popups.map((popup) => (
          <motion.div
            key={popup.id}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: -40 }}
            exit={{ opacity: 0, scale: 1.5, rotate: 10 }}
            style={{ left: popup.x - 100, top: popup.y, position: 'fixed' }}
            className="w-48 bg-white p-3 rounded-2xl shadow-xl border-2 border-romantic-pink text-sm text-center font-medium font-sans pointer-events-none"
          >
            {popup.text}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="absolute bottom-[-40px] w-full flex justify-center gap-2">
         {Array.from({ length: 5 }).map((_, i) => (
           <div 
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${i < clickCount ? 'bg-romantic-rose scale-125' : 'bg-slate-200'}`}
           />
         ))}
      </div>
    </motion.div>
  );
}
