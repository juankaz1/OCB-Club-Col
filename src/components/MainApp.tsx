import React, { useState } from 'react';
import { UserData, Connection } from '../App';
import { useAuth } from '../hooks/useAuth';
import ProfileSection from './ProfileSection';
import ScanSection from './ScanSection';
import ConnectSection from './ConnectSection';
import MapSection from './MapSection';
import AlbumSection from './AlbumSection';
import RewardsSection from './RewardsSection';
import HistorySection from './HistorySection';

interface MainAppProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: Connection) => void;
}

const MainApp: React.FC<MainAppProps> = ({ userData, setUserData, addPoints, addConnection }) => {
  const [activeSection, setActiveSection] = useState('profile');
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      console.log('🚪 Logged out successfully');
      // App.tsx will handle redirect to welcome screen
    } catch (error) {
      console.error('❌ Error logging out:', error);
      alert('Error al cerrar sesión. Por favor intenta de nuevo.');
    }
  };

  const sections = [
    { id: 'profile', label: 'Perfil' },
    { id: 'scan', label: 'Escanear' },
    { id: 'connect', label: 'Conectar' },
    { id: 'map', label: 'Mapa' },
    { id: 'album', label: 'Álbum' },
    { id: 'rewards', label: 'Premios' },
    { id: 'history', label: 'Historial' }
  ];

  const showSection = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <ProfileSection 
            userData={userData}
            setUserData={setUserData}
            addPoints={addPoints}
            addConnection={addConnection}
          />
        );
      case 'scan':
        return (
          <ScanSection 
            userData={userData}
            setUserData={setUserData}
            addPoints={addPoints}
            addConnection={addConnection}
          />
        );
      case 'connect':
        return (
          <ConnectSection 
            userData={userData}
            setUserData={setUserData}
            addPoints={addPoints}
            addConnection={addConnection}
          />
        );
      case 'map':
        return (
          <MapSection 
            userData={userData}
            setUserData={setUserData}
            addPoints={addPoints}
            addConnection={addConnection}
          />
        );
      case 'album':
        return (
          <AlbumSection 
            userData={userData}
            setUserData={setUserData}
            addPoints={addPoints}
            addConnection={addConnection}
          />
        );
      case 'rewards':
        return (
          <RewardsSection 
            userData={userData}
            setUserData={setUserData}
            addPoints={addPoints}
            addConnection={addConnection}
          />
        );
      case 'history':
        return (
          <HistorySection 
            userData={userData}
            setUserData={setUserData}
            addPoints={addPoints}
            addConnection={addConnection}
          />
        );
      default:
        return (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--ocb-light-metallic)' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>🚧</div>
            <div style={{ fontSize: '18px', marginBottom: '10px' }}>Sección en desarrollo</div>
            <div style={{ fontSize: '14px', opacity: 0.7 }}>
              Esta sección se implementará próximamente
            </div>
          </div>
        );
    }
  };

  return (
    <div className="main-app active">
      {/* Header */}
      <div className="header">
        <div className="logo">OCB</div>
        <div className="subtitle">Club Colombia</div>
      </div>

      {/* Navigation */}
      <div className="nav-tabs">
        {sections.map((section) => (
          <button 
            key={section.id}
            className={`nav-tab ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => showSection(section.id)}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="content-section active">
        {renderActiveSection()}
      </div>
    </div>
  );
};

export default MainApp;