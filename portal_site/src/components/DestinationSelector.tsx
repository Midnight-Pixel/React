import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  portalColor: string;
  environment: string;
  coordinates: string;
}

export const destinations: Destination[] = [
  {
    id: 'neo-tokyo',
    name: 'Neo-Tokyo',
    description: 'A cyberpunk metropolis where neon lights pierce through endless nights',
    image: 'https://images.unsplash.com/photo-1566262258598-53deb7089bf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2l0eSUyMHNreWxpbmUlMjBuaWdodHxlbnwxfHx8fDE3NTk2NzEyMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    portalColor: '#ff0080',
    environment: 'Urban Cyberpunk',
    coordinates: 'Earth-2087, Sector 7'
  },
  {
    id: 'mystic-forest',
    name: 'Mystic Forest',
    description: 'An enchanted woodland where ancient magic flows through every leaf',
    image: 'https://images.unsplash.com/photo-1638016151213-839c65a9d990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NTk2NzY1OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    portalColor: '#00ff80',
    environment: 'Magical Forest',
    coordinates: 'Eldoria Realm, Grid 3A'
  },
  {
    id: 'coral-depths',
    name: 'Coral Depths',
    description: 'Dive into an underwater paradise teeming with bioluminescent life',
    image: 'https://images.unsplash.com/photo-1744656317897-c97c8f3b1371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHVuZGVyd2F0ZXIlMjBjb3JhbHxlbnwxfHx8fDE3NTk2NzY1OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    portalColor: '#0080ff',
    environment: 'Aquatic Depths',
    coordinates: 'Pacific-X, Depth -2000m'
  },
  {
    id: 'nebula-station',
    name: 'Nebula Station',
    description: 'A cosmic outpost floating among the stars in distant galaxies',
    image: 'https://images.unsplash.com/photo-1656087279606-c33e8980cf30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMG5lYnVsYSUyMHN0YXJzfGVufDF8fHx8MTc1OTYyNjM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
    portalColor: '#8000ff',
    environment: 'Deep Space',
    coordinates: 'Andromeda-7, Sector ∞'
  },
  {
    id: 'ancient-temple',
    name: 'Temple of Echoes',
    description: 'Mysterious ruins that whisper secrets of lost civilizations',
    image: 'https://images.unsplash.com/photo-1626088413336-d694ee55440a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwcnVpbnN8ZW58MXx8fHwxNzU5NTkxODI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    portalColor: '#ffaa00',
    environment: 'Ancient Ruins',
    coordinates: 'Lost Continent, Era -1000'
  },
  {
    id: 'crystal-peaks',
    name: 'Crystal Peaks',
    description: 'Frozen mountains where crystalline structures reach toward endless skies',
    image: 'https://images.unsplash.com/photo-1742301048149-b7179c13b898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmN0aWMlMjBtb3VudGFpbiUyMHNub3d8ZW58MXx8fHwxNzU5Njc2NTkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    portalColor: '#00ffff',
    environment: 'Arctic Wilderness',
    coordinates: 'Polar Dimension, Peak Alpha'
  }
];

interface DestinationSelectorProps {
  onSelect: (destination: Destination) => void;
  selectedDestination?: Destination;
}

export function DestinationSelector({ onSelect, selectedDestination }: DestinationSelectorProps) {
  return (
    <div className="w-full max-w-4xl">
      <div className="mb-6 text-center">
        <h2 className="mb-2">Choose Your Destination</h2>
        <p className="text-muted-foreground">Select a portal destination to begin your teleportation journey</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {destinations.map((destination) => (
          <motion.div
            key={destination.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card 
              className={`cursor-pointer transition-all duration-300 overflow-hidden ${
                selectedDestination?.id === destination.id 
                  ? 'ring-2 ring-offset-2' 
                  : 'hover:shadow-lg'
              }`}

              onClick={() => onSelect(destination)}
            >
              <div className="relative h-32 overflow-hidden">
                <ImageWithFallback
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                />
                <Badge 
                  className="absolute top-2 right-2"
                  style={{ backgroundColor: destination.portalColor }}
                >
                  {destination.environment}
                </Badge>
              </div>
              
              <div className="p-4 space-y-2">
                <h3>{destination.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {destination.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {destination.coordinates}
                  </span>
                  <motion.div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: destination.portalColor }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}