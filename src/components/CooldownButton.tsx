import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Clock } from 'lucide-react';

const REWARDS = [
  "I miss you",
  "free food coupon (redeemable within 24h) ",
  "you're my favorite person (unfortunately) ",
  "i'm probably thinking about you too. maybe. ",
  "stop what you're doing and text me 'i love you' right now",
  "Because at the end of the day you're the person I want",
  "I wish you were here",
  "I hope you're having a good day, but it would be better if you were with me",
  "I can't wait to see you again",
  "You make my heart skip a beat",
  "I love you more than words can express",
  "You're the best thing that ever happened to me",
  "I miss your smile and your laugh",
];

const COOLDOWN_MS = 1 * 60 * 60 * 1000; // 1 hour

export default function CooldownButton() {
  const [lastUsed, setLastUsed] = useState<number | null>(null);
  const [showReward, setShowReward] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    const stored = localStorage.getItem('last_miss_u_time');
    if (stored) setLastUsed(parseInt(stored));
  }, []);

  useEffect(() => {
    if (!lastUsed) return;
    
    const interval = setInterval(() => {
      const remaining = lastUsed + COOLDOWN_MS - Date.now();
      if (remaining <= 0) {
        setTimeLeft("");
        clearInterval(interval);
      } else {
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${hours}h ${minutes}m`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastUsed]);

  const handleClick = () => {
    const now = Date.now();
    
    if (lastUsed && now - lastUsed < COOLDOWN_MS) {
      setShowReward("no more. go miss me properly 😤");
      setTimeout(() => setShowReward(null), 3000);
      return;
    }

    const reward = REWARDS[Math.floor(Math.random() * REWARDS.length)];
    setShowReward(reward);
    setLastUsed(now);
    localStorage.setItem('last_miss_u_time', now.toString());
    
    setTimeout(() => setShowReward(null), 5000);
  };

  const isLocked = lastUsed && Date.now() - lastUsed < COOLDOWN_MS;

  return (
    <div className="flex flex-col items-end gap-4">
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            className="bg-white p-4 rounded-2xl shadow-xl border-2 border-romantic-pink text-sm font-bold text-romantic-rose min-w-[200px] text-center"
          >
            {showReward}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={handleClick}
        className={`group relative flex items-center gap-3 px-6 py-3 rounded-full font-bold shadow-soft transition-all duration-300 ${
          isLocked 
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
            : 'bg-romantic-rose text-white hover:bg-romantic-rose/90 hover:scale-105 active:scale-95'
        }`}
      >
        {isLocked ? (
          <>
            <Clock size={20} />
            <span>Wait {timeLeft}...</span>
          </>
        ) : (
          <>
            <Mail size={20} className="group-hover:rotate-12 transition-transform" />
            <span>press when you miss me 💌</span>
          </>
        )}
        
        {!isLocked && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-romantic-pink opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-romantic-rose"></span>
          </span>
        )}
      </button>
    </div>
  );
}
