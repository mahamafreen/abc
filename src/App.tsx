/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SceneOpening from './components/SceneOpening';
import SceneInteraction from './components/SceneInteraction';
import SceneSmile from './components/SceneSmile';
import SceneEmotional from './components/SceneEmotional';
import SceneReveal from './components/SceneReveal';
import CursorTrail from './components/CursorTrail';
import CooldownButton from './components/CooldownButton';

export type Scene = 'opening' | 'interaction' | 'smile' | 'emotional' | 'reveal';

export default function App() {
  const [currentScene, setCurrentScene] = useState<Scene>('opening');
  const [isSmiling, setIsSmiling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextScene = () => {
    switch (currentScene) {
      case 'opening': setCurrentScene('interaction'); break;
      case 'interaction': setCurrentScene('smile'); break;
      case 'smile': setCurrentScene('emotional'); break;
      case 'emotional': setCurrentScene('reveal'); break;
      default: break;
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-romantic-rose/30"
    >
      <CursorTrail />
      
      <AnimatePresence mode="wait">
        {currentScene === 'opening' && (
          <SceneOpening onComplete={nextScene} />
        )}
        {currentScene === 'interaction' && (
          <SceneInteraction onComplete={nextScene} />
        )}
        {currentScene === 'smile' && (
          <SceneSmile 
            onComplete={() => {
              setIsSmiling(true);
              setTimeout(nextScene, 2000);
            }} 
          />
        )}
        {currentScene === 'emotional' && (
          <SceneEmotional onComplete={nextScene} />
        )}
        {currentScene === 'reveal' && (
          <SceneReveal />
        )}
      </AnimatePresence>

      <div className="fixed bottom-8 right-8 z-50">
        <CooldownButton />
      </div>

      {/* Decorative backdrops */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-romantic-pink blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-romantic-rose blur-[100px]" />
      </div>
    </div>
  );
}

