import React, { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import WelcomeScreen from './components/WelcomeScreen';
import RegistrationFlow from './components/RegistrationFlow';
import MainApp from './components/MainApp';
import PointsPopup from './components/PointsPopup';
import './index.css';

// User data interface
export interface UserData {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  city: string;
  instagram: string;
  twitter: string;
  tiktok: string;
  interests: string[];
  userId: string;
  points: number;
  level: number;
  connections: Connection[];
  photosUploaded: number;
  activities: Activity[];
}

export interface Connection {
  name: string;
  email: string;
  phone: string;
  instagram: string;
  twitter: string;
  tiktok: string;
  userId: string;
  connectedDate: string;
  pointsEarned: number;
}

export interface Activity {
  description: string;
  points: number;
  timestamp: string;
  type?: string; // Optional type field for categorization
}

const initialUserData: UserData = {
  name: '',
  email: '',
  phone: '',
  birthDate: '',
  city: '',
  instagram: '',
  twitter: '',
  tiktok: '',
  interests: [],
  userId: '',
  points: 200, // Initial points
  level: 1,
  connections: [],
  photosUploaded: 0,
  activities: []
};

function App() {
  const [currentView, setCurrentView] = useState<'welcome' | 'registration' | 'main'>('welcome');
  const [userData, setUserData] = useState<UserData>(initialUserData);
  const [showPointsPopup, setShowPointsPopup] = useState(false);
  const [pointsGained, setPointsGained] = useState(0);

  const { user: authUser, loading: authLoading } = useAuth();

  // Redirect to welcome when user logs out
  useEffect(() => {
    if (!authLoading && !authUser && currentView === 'main') {
      console.log('🚪 User logged out, redirecting to welcome');
      setCurrentView('welcome');
    }
  }, [authUser, authLoading, currentView]);

  // DEBUG: Current view (removed console logs to avoid spam)

  // NO auto transition - let user choose auth method
  // useEffect(() => {
  //   if (currentView === 'welcome') {
  //     const timer = setTimeout(() => {
  //       setCurrentView('registration');
  //     }, 4000);
      
  //     return () => clearTimeout(timer);
  //   }
  // }, [currentView]);

  const addPoints = (points: number, description: string) => {
    setUserData(prev => ({
      ...prev,
      points: prev.points + points,
      activities: [{
        description,
        points,
        timestamp: new Date().toISOString()
      }, ...prev.activities]
    }));
    
    // Show points popup
    setPointsGained(points);
    setShowPointsPopup(true);
    
    // Hide popup after 2 seconds
    setTimeout(() => {
      setShowPointsPopup(false);
    }, 2000);
  };

  const addConnection = (connection: Connection) => {
    setUserData(prev => ({
      ...prev,
      connections: [...prev.connections, connection]
    }));
  };

  const completeRegistration = (registrationData: Partial<UserData>) => {
    // Generate unique user ID
    const initials = registrationData.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';
    const userId = `OCB-${initials}-2024-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
    
    setUserData(prev => ({
      ...prev,
      ...registrationData,
      userId
    }));
    
    setCurrentView('main');
  };

  return (
    <div className="app-container">
      {currentView === 'welcome' && (
        <WelcomeScreen 
          onLoginSuccess={() => {
            console.log('🎯 Login success! Changing to registration view');
            setCurrentView('registration');
          }}
        />
      )}
      
      {currentView === 'registration' && (
        <RegistrationFlow 
          onComplete={completeRegistration}
          userData={userData}
          setUserData={setUserData}
        />
      )}
      
      {currentView === 'main' && (
        <MainApp 
          userData={userData}
          setUserData={setUserData}
          addPoints={addPoints}
          addConnection={addConnection}
        />
      )}
      
      <PointsPopup 
        show={showPointsPopup}
        points={pointsGained}
      />
    </div>
  );
}

export default App;
