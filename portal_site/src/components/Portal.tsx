import { motion } from 'framer-motion';

interface PortalProps {
  isActive: boolean;
  size?: number;
  glowColor?: string;
  onActivate?: () => void;
}

export function Portal({ isActive, size = 300, glowColor = '#00ffff', onActivate }: PortalProps) {
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      {/* Outer ring with pulsing glow */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: `4px solid ${glowColor}`,
          boxShadow: `0 0 20px ${glowColor}, 0 0 40px ${glowColor}, 0 0 60px ${glowColor}`,
        }}
        animate={isActive ? {
          scale: [1, 1.1, 1],
          opacity: [0.7, 1, 0.7],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Center portal effect */}
      <motion.div
        style={{
          position: 'absolute',
          left: '25%',
          top: '25%',
          right: '25%',
          bottom: '25%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor}20, transparent 70%)`,
          backdropFilter: 'blur(10px)',
          cursor: 'pointer',
        }}
        animate={isActive ? {
          scale: [1, 1.2, 1],
        } : {}}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        onClick={onActivate}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      />

      {/* Orbiting particles */}
      {Array.from({ length: 20 }).map((_, index) => {
        const angle = (360 / 20) * index;
        
        return (
          <motion.div
            key={index}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 6,
              height: 6,
              marginLeft: -3,
              marginTop: -3,
            }}
            animate={isActive ? {
              rotate: [angle, angle + 360],
            } : {}}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: glowColor,
                boxShadow: `0 0 10px ${glowColor}`,
                transform: `translateX(${size * 0.35}px)`,
              }}
            />
          </motion.div>
        );
      })}

      {/* Central energy core */}
      <motion.div
        style={{
          position: 'absolute',
          left: '40%',
          top: '40%',
          right: '40%',
          bottom: '40%',
          borderRadius: '50%',
          backgroundColor: glowColor,
          boxShadow: `0 0 30px ${glowColor}`,
        }}
        animate={isActive ? {
          scale: [0.8, 1.2, 0.8],
          opacity: [0.5, 0.9, 0.5],
        } : {}}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}