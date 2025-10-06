import { useState } from 'react';
import { Portal } from './components/Portal';
import { DestinationSelector, Destination } from './components/DestinationSelector';
import { DestinationView } from './components/DestinationView';
import { TeleportationEffect } from './components/TeleportationEffect';
import { Globe, Settings } from 'lucide-react';

function App() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [currentView, setCurrentView] = useState<'hub' | 'destination'>('hub');
  const [isTeleporting, setIsTeleporting] = useState(false);

  const handleDestinationSelect = (destination: Destination) => {
    setSelectedDestination(destination);
    setIsTeleporting(true);
  };

  const handleTeleportComplete = () => {
    setIsTeleporting(false);
    setCurrentView('destination');
  };

  const handleReturn = () => {
    setCurrentView('hub');
    setSelectedDestination(null);
  };

  if (currentView === 'destination' && selectedDestination) {
    return <DestinationView destination={selectedDestination} onReturn={handleReturn} />;
  }

  return (
    <div className="app-container">
      <div className="stars-container">
        {Array.from({ length: 100 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="content-wrapper">
        <header className="header">
          <div className="logo-container">
            <div className="logo">M</div>
            <h1 className="title">Virtual Teleportation Portal</h1>
          </div>
        </header>

        <p className="subtitle">
          Experience instant travel across dimensions and realities through advanced quantum
          teleportation technology
        </p>

        <div className="portal-section">
          <div className="portal-wrapper">
            <Portal
              isActive={true}
              size={350}
              glowColor="#00ffff"
              onActivate={() => console.log('Portal clicked')}
            />
          </div>

          <div className="status-container">
            <div className="status-title">Portal Standby</div>
            <div className="status-items">
              <div className="status-item">
                <Globe className="status-icon globe-icon" size={20} />
                <span>Quantum Field: Stable</span>
              </div>
              <div className="status-item">
                <Settings className="status-icon gear-icon" size={20} />
                <span>Systems: Online</span>
              </div>
            </div>
          </div>
        </div>

        <div className="destination-section">
          <DestinationSelector
            onSelect={handleDestinationSelect}
            selectedDestination={selectedDestination || undefined}
          />
        </div>
      </div>

      <TeleportationEffect
        isActive={isTeleporting}
        onComplete={handleTeleportComplete}
        portalColor={selectedDestination?.portalColor || '#00ffff'}
      />
    </div>
  );
}

export default App;