import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, MapPin, Clock, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Destination } from './DestinationSelector';

interface DestinationViewProps {
  destination: Destination;
  onReturn: () => void;
}

export function DestinationView({ destination, onReturn }: DestinationViewProps) {
  return (
    <motion.div
      className="relative w-full h-screen overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Ambient particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, index) => (
          <motion.div
            key={index}
            className="absolute w-1 h-1 rounded-full opacity-60"
            style={{
              backgroundColor: destination.portalColor,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="p-6">
          <Button
            variant="outline"
            onClick={onReturn}
            className="mb-4 bg-black/20 border-white/20 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Portal Hub
          </Button>
        </div>

        {/* Destination Info */}
        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Card className="bg-black/30 backdrop-blur-md border-white/20 text-white max-w-md">
              <div className="p-6 space-y-4">
                <div className="text-center">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: destination.portalColor }}
                    animate={{
                      scale: [1, 1.1, 1],
                      boxShadow: [
                        `0 0 20px ${destination.portalColor}`,
                        `0 0 40px ${destination.portalColor}`,
                        `0 0 20px ${destination.portalColor}`,
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Zap className="w-8 h-8 text-white" />
                  </motion.div>
                  <h1 className="mb-2">{destination.name}</h1>
                  <Badge 
                    className="mb-4"
                    style={{ backgroundColor: destination.portalColor }}
                  >
                    {destination.environment}
                  </Badge>
                </div>

                <p className="text-center text-sm opacity-90">
                  {destination.description}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 opacity-70" />
                      <span>Coordinates</span>
                    </div>
                    <span className="opacity-80">{destination.coordinates}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 opacity-70" />
                      <span>Local Time</span>
                    </div>
                    <span className="opacity-80">
                      {new Date().toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/20">
                  <div className="text-xs text-center opacity-70">
                    Teleportation successful • Quantum signature stable
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Environmental Effects */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background: `linear-gradient(to top, ${destination.portalColor}20, transparent)`,
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Corner glow effects */}
      {[
        { position: 'top-0 left-0', delay: 0 },
        { position: 'top-0 right-0', delay: 1 },
        { position: 'bottom-0 left-0', delay: 2 },
        { position: 'bottom-0 right-0', delay: 3 },
      ].map((corner, index) => (
        <motion.div
          key={index}
          className={`absolute ${corner.position} w-32 h-32 rounded-full opacity-20 blur-xl`}
          style={{ backgroundColor: destination.portalColor }}
          animate={{
            scale: [0.5, 1, 0.5],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: corner.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </motion.div>
  );
}