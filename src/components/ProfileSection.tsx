import React from 'react';
import { UserData } from '../App';
import { useAuth } from '../hooks/useAuth';

interface ProfileSectionProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: any) => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ userData }) => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      console.log('🚪 Logged out successfully');
    } catch (error) {
      console.error('❌ Error logging out:', error);
      alert('Error al cerrar sesión. Por favor intenta de nuevo.');
    }
  };
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getLevelName = (level: number) => {
    const levels = ['', 'Nuevo', 'Bronce', 'Plata', 'Oro', 'Premium'];
    return levels[level] || 'Premium';
  };

  const getNextLevelThreshold = (level: number) => {
    const thresholds = [0, 1000, 2000, 3000, 5000];
    return thresholds[level] || 5000;
  };

  const getCurrentLevelThreshold = (level: number) => {
    const thresholds = [0, 1000, 2000, 3000, 5000];
    return thresholds[level - 1] || 0;
  };

  const getProgressPercentage = () => {
    const currentThreshold = getCurrentLevelThreshold(userData.level);
    const nextThreshold = getNextLevelThreshold(userData.level);
    const progress = ((userData.points - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
    return Math.min(Math.max(progress, 0), 100);
  };

  const getNextLevelName = () => {
    const levels = ['', 'Nuevo', 'Bronce', 'Plata', 'Oro', 'Premium'];
    return levels[userData.level + 1] || 'Premium';
  };

  return (
    <>
      <div className="profile-card">
        <div className="profile-avatar">{getInitials(userData.name)}</div>
        <div className="profile-name">{userData.name}</div>
        <div className="profile-level">Miembro {getLevelName(userData.level)}</div>
        <div className="points-display">
          <div>
            <div className="points-number">{userData.points.toLocaleString()}</div>
            <div className="points-label">Puntos OCB</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '22px', fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
              Nivel {userData.level}
            </div>
            <div className="points-label">de 5</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '18px', fontFamily: "'Playfair Display', serif" }}>
          Progreso al Siguiente Nivel
        </h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontFamily: "'Inter', sans-serif" }}>
          <span style={{ color: 'var(--ocb-light-metallic)' }}>
            Nivel {userData.level} - {getLevelName(userData.level)}
          </span>
          <span style={{ color: 'var(--ocb-metallic)', fontSize: '12px' }}>
            Siguiente: {getNextLevelName()}
          </span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(184, 184, 184, 0.1)', borderRadius: '4px', overflow: 'hidden' }}>
          <div 
            style={{ 
              height: '100%', 
              background: 'linear-gradient(90deg, var(--ocb-earth-brown) 0%, var(--ocb-accent-gold) 100%)', 
              width: `${getProgressPercentage()}%`, 
              borderRadius: '4px', 
              transition: 'width 0.4s ease' 
            }}
          ></div>
        </div>
        <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--ocb-metallic)', fontFamily: "'Inter', sans-serif" }}>
          {userData.points.toLocaleString()} / {getNextLevelThreshold(userData.level).toLocaleString()} puntos para el siguiente nivel
        </div>
      </div>

      {/* Logout Button */}
      <div style={{
        background: 'var(--ocb-deep-black)',
        borderRadius: '12px',
        padding: '20px',
        border: '1px solid var(--ocb-metallic)',
        marginTop: '20px'
      }}>
        <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px', fontSize: '16px' }}>
          ⚙️ Configuración
        </h3>
        <button 
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '15px',
            background: 'transparent',
            border: '2px solid #ff6b6b',
            borderRadius: '8px',
            color: '#ff6b6b',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#ff6b6b';
            e.currentTarget.style.color = 'white';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#ff6b6b';
          }}
        >
          🚪 Cerrar Sesión
        </button>
      </div>
    </>
  );
};

export default ProfileSection;