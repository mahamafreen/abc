import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Camera, CameraOff, Loader2, Smile } from 'lucide-react';

// Using a simplified approach for the smile check to avoid massive model downloads in this demo
// but providing the full structure.
export default function SceneSmile({ onComplete }: { onComplete: () => void }) {
  const [status, setStatus] = useState<'requesting' | 'detecting' | 'success' | 'denied'>('requesting');
  const [retryCount, setRetryCount] = useState(0);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      setStatus('detecting');
    } catch (err) {
      console.error("Camera error:", err);
      setStatus('denied');
    }
  };

  // Attach stream to video element when it becomes available
  useEffect(() => {
    if (status === 'detecting' && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [status, stream]);

  const handleSmile = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#fbcfe8', '#f9a8d4', '#fffaf0']
    });
    setStatus('success');
    setTimeout(onComplete, 2000);
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
  };

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="flex flex-col items-center gap-6 text-center max-w-md p-8 glass rounded-[40px] shadow-2xl mx-4"
    >
      <h2 className="text-3xl font-display font-bold text-slate-800">
        okay serious question…
      </h2>
      <p className="text-slate-600 font-medium">
        are you smiling right now? 🤨
      </p>

      <div className="relative w-64 h-64 bg-slate-100 rounded-3xl overflow-hidden shadow-inner border-4 border-white">
        {status === 'requesting' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 gap-4 bg-romantic-cream/50">
            <Camera className="w-12 h-12 text-romantic-rose animate-bounce" />
            <button 
              onClick={startCamera}
              className="px-6 py-2 bg-romantic-rose text-white rounded-full font-bold shadow-lg hover:scale-105 active:scale-95 transition-transform"
            >
              Verify Smile Profile
            </button>
          </div>
        )}

        {status === 'detecting' && (
          <div className="relative w-full h-full">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover scale-x-[-1]" 
            />
            <div className="absolute inset-0 border-2 border-romantic-rose/50 rounded-2xl m-8 animate-pulse" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 text-white">
              <Loader2 className="w-10 h-10 animate-spin mb-2" />
              <p className="text-xs font-bold uppercase tracking-widest">Scanning for joy...</p>
              
              <button 
                onClick={handleSmile}
                className="mt-8 px-4 py-2 bg-white text-romantic-rose text-xs font-bold rounded-full hover:bg-romantic-peach transition-colors shadow-lg"
              >
                {retryCount > 1 ? "OKAY I'M SMILING STOP 😤" : "Yeah, obviously 💅"}
              </button>
            </div>
          </div>
        )}

        {status === 'denied' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-red-50 text-red-500">
            <CameraOff className="w-12 h-12 mb-4" />
            <p className="text-sm font-bold">Privacy much? 🙄</p>
            <p className="text-xs mt-2 opacity-70">Fine, just pinky swear you're smiling.</p>
            <button 
              onClick={handleSmile}
              className="mt-6 px-6 py-2 bg-white border-2 border-red-200 rounded-full text-xs font-bold shadow-sm"
            >
              I Pinky Swear 🤙
            </button>
          </div>
        )}

        {status === 'success' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-romantic-rose text-white">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
              className="flex flex-col items-center gap-2"
            >
              <Smile size={64} fill="white" />
              <p className="text-2xl font-display font-bold">HAHA I KNEW IT 😌</p>
            </motion.div>
          </div>
        )}
      </div>

      {status === 'detecting' && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-romantic-rose text-sm font-serif italic"
          >
            {retryCount === 0 && "don't make that face, try again properly 🙄"}
            {retryCount > 0 && "wow, okay, such a beautiful smile... i guess."}
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  );
}
