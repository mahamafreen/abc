import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function SceneReveal() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, ease: 'easeOut' }}
      className="max-w-xl mx-auto p-12 bg-white rounded-[60px] shadow-sm border border-romantic-pink/20 text-center flex flex-col items-center gap-8"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="text-romantic-rose"
      >
        <Heart size={48} fill="currentColor" />
      </motion.div>

      <div className="space-y-6">
        <h1 className="text-4xl font-display font-bold text-slate-800">
          Happy 1 Year, Favorite Human.
        </h1>
        
        <p className="text-xl font-serif text-slate-600 leading-relaxed italic">
          "You make my brain go all soft and sparkly."
        </p>

        <p className="text-base font-sans text-slate-500 leading-relaxed max-w-md mx-auto">
          Thank you for surviving my drama, my dumb jokes, and my constant need to be the main character. I wouldn't want to spend this year, or the next, with anyone else.
        </p>
      </div>

      <div className="pt-8">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-romantic-rose/60">
          Yours Truly, Cutieeee
        </p>
      </div>
    </motion.div>
  );
}
