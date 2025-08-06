import React, { useState } from 'react';
import { UserData, Connection } from '../App';

interface HistorySectionProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: Connection) => void;
}

const HistorySection: React.FC<HistorySectionProps> = ({ userData }) => {
  const [filterType, setFilterType] = useState('todos');

  // Mock activities for demonstration
  const mockActivities = [
    { description: 'Registro completado', points: 200, timestamp: '2024-08-01T10:00:00Z', type: 'registration' },
    { description: 'Producto escaneado: Mochila Artesanal', points: 75, timestamp: '2024-08-01T11:30:00Z', type: 'scan' },
    { description: 'Conectado con María Artesana', points: 100, timestamp: '2024-08-01T14:15:00Z', type: 'connection' },
    { description: 'Foto subida al álbum', points: 25, timestamp: '2024-08-01T16:45:00Z', type: 'photo' },
    { description: 'Check-in en OCB Centro', points: 50, timestamp: '2024-08-02T09:20:00Z', type: 'location' },
    { description: 'Producto escaneado: Bolso Tradicional', points: 85, timestamp: '2024-08-02T12:10:00Z', type: 'scan' },
    { description: 'Canje: Descuento 10% OCB', points: -100, timestamp: '2024-08-02T15:30:00Z', type: 'reward' },
    { description: 'Taller de cerámica completado', points: 150, timestamp: '2024-08-03T18:00:00Z', type: 'workshop' }
  ];

  const displayActivities = userData.activities.length > 0 ? userData.activities : mockActivities;

  const activityTypes = [
    { id: 'todos', label: 'Todos', icon: '📋' },
    { id: 'scan', label: 'Escaneos', icon: '📱' },
    { id: 'connection', label: 'Conexiones', icon: '🤝' },
    { id: 'photo', label: 'Fotos', icon: '📸' },
    { id: 'location', label: 'Ubicaciones', icon: '📍' },
    { id: 'reward', label: 'Canjes', icon: '🎁' },
    { id: 'workshop', label: 'Talleres', icon: '🎨' },
    { id: 'registration', label: 'Registro', icon: '✅' }
  ];

  const filteredActivities = filterType === 'todos' 
    ? displayActivities 
    : displayActivities.filter(activity => activity.type === filterType);

  const getActivityIcon = (type: string) => {
    const typeMap: { [key: string]: string } = {
      registration: '✅',
      scan: '📱',
      connection: '🤝',
      photo: '📸',
      location: '📍',
      reward: '🎁',
      workshop: '🎨'
    };
    return typeMap[type] || '📋';
  };

  const getActivityColor = (points: number) => {
    return points > 0 ? 'var(--ocb-accent-gold)' : '#ff6b6b';
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Hoy';
    if (diffDays === 2) return 'Ayer';
    if (diffDays <= 7) return `Hace ${diffDays - 1} días`;
    return date.toLocaleDateString();
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // const totalPoints = displayActivities.reduce((sum, activity) => sum + activity.points, 0);

  return (
    <div className="content-section active">
      <div style={{ padding: '20px' }}>
        <h2 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '20px' }}>
          📋 Historial de Actividades
        </h2>
        
        {/* Stats Summary */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginBottom: '20px'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            📊 Resumen de Actividad
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '15px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--ocb-accent-gold)', fontSize: '24px', fontWeight: 700 }}>
                {displayActivities.length}
              </div>
              <div style={{ color: 'var(--ocb-light-metallic)', fontSize: '12px' }}>
                Actividades
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--ocb-accent-gold)', fontSize: '24px', fontWeight: 700 }}>
                {userData.points}
              </div>
              <div style={{ color: 'var(--ocb-light-metallic)', fontSize: '12px' }}>
                Puntos Actuales
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--ocb-accent-gold)', fontSize: '24px', fontWeight: 700 }}>
                {userData.level}
              </div>
              <div style={{ color: 'var(--ocb-light-metallic)', fontSize: '12px' }}>
                Nivel Actual
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--ocb-accent-gold)', fontSize: '24px', fontWeight: 700 }}>
                {userData.connections.length}
              </div>
              <div style={{ color: 'var(--ocb-light-metallic)', fontSize: '12px' }}>
                Conexiones
              </div>
            </div>
          </div>
        </div>

        {/* Activity Type Filter */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '20px',
          overflowX: 'auto',
          padding: '10px 0'
        }}>
          {activityTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setFilterType(type.id)}
              style={{
                padding: '6px 12px',
                background: filterType === type.id ? 'var(--ocb-accent-gold)' : 'var(--ocb-black)',
                color: filterType === type.id ? 'var(--ocb-black)' : 'var(--ocb-white)',
                border: '1px solid var(--ocb-metallic)',
                borderRadius: '16px',
                fontSize: '12px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease'
              }}
            >
              {type.icon} {type.label}
            </button>
          ))}
        </div>

        {/* Activities List */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px'
          }}>
            <h3 style={{ color: 'var(--ocb-white)' }}>
              {filterType === 'todos' ? 'Todas las actividades' : `Actividades: ${activityTypes.find(t => t.id === filterType)?.label}`}
            </h3>
            <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
              {filteredActivities.length} registros
            </span>
          </div>
          
          {filteredActivities.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: 'var(--ocb-light-metallic)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>📋</div>
              <p>No hay actividades de este tipo</p>
              <p style={{ fontSize: '14px', opacity: 0.7 }}>
                ¡Usa la app para generar más actividades!
              </p>
            </div>
          ) : (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {filteredActivities
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((activity, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '15px',
                  background: 'var(--ocb-black)',
                  borderRadius: '8px',
                  marginBottom: '10px',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1 }}>
                    <div style={{ fontSize: '24px' }}>
                      {getActivityIcon(activity.type || 'default')}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        color: 'var(--ocb-white)',
                        fontSize: '14px',
                        fontWeight: 500,
                        marginBottom: '4px'
                      }}>
                        {activity.description}
                      </div>
                      <div style={{
                        display: 'flex',
                        gap: '15px',
                        fontSize: '12px',
                        color: 'var(--ocb-light-metallic)'
                      }}>
                        <span>📅 {formatDate(activity.timestamp)}</span>
                        <span>🕐 {formatTime(activity.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div style={{
                    color: getActivityColor(activity.points),
                    fontSize: '16px',
                    fontWeight: 700,
                    textAlign: 'right'
                  }}>
                    {activity.points > 0 ? '+' : ''}{activity.points} pts
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievement Progress */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginTop: '20px'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            🏆 Progreso de Logros
          </h3>
          
          <div style={{ display: 'grid', gap: '10px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              background: 'var(--ocb-black)',
              borderRadius: '6px'
            }}>
              <span style={{ color: 'var(--ocb-white)', fontSize: '14px' }}>
                🎯 Primer Escaneo
              </span>
              <span style={{ color: 'var(--ocb-accent-gold)', fontSize: '12px' }}>
                ✅ Completado
              </span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              background: 'var(--ocb-black)',
              borderRadius: '6px'
            }}>
              <span style={{ color: 'var(--ocb-white)', fontSize: '14px' }}>
                🤝 Primera Conexión
              </span>
              <span style={{ color: 'var(--ocb-accent-gold)', fontSize: '12px' }}>
                ✅ Completado
              </span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              background: 'var(--ocb-black)',
              borderRadius: '6px'
            }}>
              <span style={{ color: 'var(--ocb-white)', fontSize: '14px' }}>
                💎 1000 Puntos
              </span>
              <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '12px' }}>
                {userData.points}/1000
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistorySection;