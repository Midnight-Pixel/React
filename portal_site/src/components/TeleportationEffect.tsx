import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface TeleportationEffectProps {
  isActive: boolean;
  onComplete?: () => void;
  portalColor?: string;
}

export function TeleportationEffect({ isActive, onComplete, portalColor = '#00ffff' }: TeleportationEffectProps) {
  const [stage, setStage] = useState<'idle' | 'charging' | 'warping' | 'materializing'>('idle');

  useEffect(() => {
    if (isActive) {
      setStage('charging');
      
      const timer1 = setTimeout(() => setStage('warping'), 1000);
      const timer2 = setTimeout(() => setStage('materializing'), 2500);
      const timer3 = setTimeout(() => {
        setStage('idle');
        onComplete?.();
      }, 4000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isActive, onComplete]);

  if (stage === 'idle') return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background overlay */}
      <motion.div
        className="absolute inset-0 bg-black"
        animate={{
          opacity: stage === 'warping' ? 0.9 : 0.3,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Energy rings expanding from center */}
      {stage === 'charging' && (
        <>
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.div
              key={index}
              className="absolute left-1/2 top-1/2 rounded-full border-2"
              style={{
                borderColor: portalColor,
                marginLeft: '-2px',
                marginTop: '-2px',
              }}
              initial={{ width: 4, height: 4, opacity: 0 }}
              animate={{
                width: [4, 800],
                height: [4, 800],
                marginLeft: ['-2px', '-400px'],
                marginTop: ['-2px', '-400px'],
                opacity: [1, 0],
              }}
              transition={{
                duration: 1,
                delay: index * 0.2,
                ease: "easeOut"
              }}
            />
          ))}
        </>
      )}

      {/* Warp tunnel effect */}
      {stage === 'warping' && (
        <div className="absolute inset-0 flex items-center justify-center">
          {Array.from({ length: 10 }).map((_, index) => (
            <motion.div
              key={index}
              className="absolute rounded-full border-4"
              style={{
                borderColor: portalColor,
                width: 100 + index * 80,
                height: 100 + index * 80,
              }}
              animate={{
                scale: [0, 2],
                opacity: [1, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 1.5,
                delay: index * 0.1,
                ease: "easeInOut",
                repeat: 1,
              }}
            />
          ))}
        </div>
      )}

      {/* Materialization particles */}
      {stage === 'materializing' && (
        <div className="absolute inset-0">
          {Array.from({ length: 50 }).map((_, index) => (
            <motion.div
              key={index}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: portalColor,
                left: Math.random() * window.innerWidth,
                top: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [0, -100],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                delay: Math.random() * 0.5,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}

      {/* Central energy burst */}
      <motion.div
        className="absolute left-1/2 top-1/2 w-32 h-32 -ml-16 -mt-16 rounded-full"
        style={{
          background: `radial-gradient(circle, ${portalColor}, transparent)`,
          boxShadow: `0 0 100px ${portalColor}`,
        }}
        animate={{
          scale: stage === 'warping' ? [1, 3, 0] : [0, 1, 1],
          opacity: stage === 'warping' ? [1, 1, 0] : [0, 1, 0.5],
        }}
        transition={{
          duration: stage === 'warping' ? 1.5 : 1,
          ease: "easeInOut"
        }}
      />

      {/* Status text */}
      <motion.div
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center"
        style={{ color: portalColor }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 4, times: [0, 0.1, 0.9, 1] }}
      >
        <div className="text-xl mb-2">
          {stage === 'charging' && 'Portal Charging...'}
          {stage === 'warping' && 'Warping Through Space-Time...'}
          {stage === 'materializing' && 'Materializing...'}
        </div>
        <div className="text-sm opacity-75">
          {stage === 'charging' && 'Initializing quantum field generators'}
          {stage === 'warping' && 'Navigating dimensional corridors'}
          {stage === 'materializing' && 'Reconstructing molecular patterns'}
        </div>
      </motion.div>
    </motion.div>
  );
}