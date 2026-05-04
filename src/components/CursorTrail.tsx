import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

const MESSAGES = [
  "why are you moving your mouse like that 😭",
  "slow down I just got here",
  "are you lost? 🙄",
  "excuse me... stop following me",
  "wow, obsessive much? 💅",
  "look at you go... so fast",
];

export default function CursorTrail() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<{ id: number; x: number; y: number }[]>([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [lastMessageTime, setLastMessageTime] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      if (Math.random() > 0.92) {
        setTrail((prev) => [
          ...prev.slice(-15),
          { id: Date.now(), x: e.clientX, y: e.clientY },
        ]);
      }

      // Show random messages occasionally
      const now = Date.now();
      if (now - lastMessageTime > 5000 && Math.random() > 0.98) {
        setCurrentMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
        setLastMessageTime(now);
        setTimeout(() => setCurrentMessage(""), 2000);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [lastMessageTime]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      <AnimatePresence>
        {trail.map((point) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0.8, scale: 0, rotate: 0 }}
            animate={{ opacity: 0, scale: 1.5, rotate: 45, y: -50 }}
            exit={{ opacity: 0 }}
            style={{ left: point.x, top: point.y }}
            className="absolute text-romantic-rose/40"
          >
            <Heart size={16} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {currentMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -40, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            style={{ left: position.x + 20, top: position.y }}
            className="absolute bg-white px-3 py-1.5 rounded-full shadow-lg border border-romantic-pink text-xs font-medium text-romantic-rose whitespace-nowrap"
          >
            {currentMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{ x: position.x - 8, y: position.y - 8 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300, mass: 0.5 }}
        className="w-4 h-4 bg-romantic-rose/20 rounded-full border border-romantic-rose/40 pointer-events-none"
      />
    </div>
  );
}
