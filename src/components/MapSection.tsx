import React, { useState } from 'react';
import { UserData, Connection } from '../App';

interface MapSectionProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: Connection) => void;
}

const MapSection: React.FC<MapSectionProps> = ({ addPoints }) => {
  const [selectedStore, setSelectedStore] = useState<string | null>(null);

  const mockStores = [
    { id: '1', name: 'Tienda OCB Centro', address: 'Carrera 7 #12-34', distance: '0.5 km', points: 50 },
    { id: '2', name: 'OCB Plaza Mayor', address: 'Calle 15 #8-42', distance: '1.2 km', points: 75 },
    { id: '3', name: 'Artesanías OCB Norte', address: 'Av. 68 #45-67', distance: '2.1 km', points: 100 }
  ];

  const handleStoreVisit = (store: any) => {
    addPoints(store.points, `Check-in en ${store.name}`);
    setSelectedStore(store.id);
  };

  return (
    <div className="content-section active">
      <div style={{ padding: '20px' }}>
        <h2 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '20px' }}>
          🗺️ Mapa de Tiendas OCB
        </h2>
        
        {/* Map Mock */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '30px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '120px', marginBottom: '15px' }}>🗺️</div>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '10px' }}>
            Mapa Interactivo
          </h3>
          <p style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
            Mock: Aquí se mostraría el mapa con ubicaciones de tiendas OCB
          </p>
        </div>

        {/* Stores List */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            Tiendas Cercanas
          </h3>
          
          {mockStores.map((store) => (
            <div key={store.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '15px',
              background: selectedStore === store.id ? 'var(--ocb-accent-gold)' : 'var(--ocb-black)',
              borderRadius: '8px',
              marginBottom: '10px',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ 
                  color: selectedStore === store.id ? 'var(--ocb-black)' : 'var(--ocb-white)', 
                  fontWeight: 500,
                  marginBottom: '5px'
                }}>
                  📍 {store.name}
                </div>
                <div style={{ 
                  color: selectedStore === store.id ? 'var(--ocb-black)' : 'var(--ocb-light-metallic)', 
                  fontSize: '12px',
                  marginBottom: '3px'
                }}>
                  {store.address}
                </div>
                <div style={{ 
                  color: selectedStore === store.id ? 'var(--ocb-black)' : 'var(--ocb-light-metallic)', 
                  fontSize: '12px'
                }}>
                  📏 {store.distance}
                </div>
              </div>
              
              <div style={{ textAlign: 'right', marginLeft: '15px' }}>
                <div style={{ 
                  color: selectedStore === store.id ? 'var(--ocb-black)' : 'var(--ocb-accent-gold)', 
                  fontSize: '14px',
                  fontWeight: 600,
                  marginBottom: '8px'
                }}>
                  +{store.points} pts
                </div>
                <button 
                  onClick={() => handleStoreVisit(store)}
                  disabled={selectedStore === store.id}
                  style={{
                    padding: '8px 12px',
                    background: selectedStore === store.id ? 'var(--ocb-black)' : 'var(--ocb-accent-gold)',
                    color: selectedStore === store.id ? 'var(--ocb-white)' : 'var(--ocb-black)',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: selectedStore === store.id ? 'not-allowed' : 'pointer',
                    opacity: selectedStore === store.id ? 0.6 : 1
                  }}
                >
                  {selectedStore === store.id ? 'Visitado ✓' : 'Check-in'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Location Services */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginTop: '20px'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            🎯 Servicios de Ubicación
          </h3>
          
          <div style={{ marginBottom: '15px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px'
            }}>
              <span style={{ fontSize: '20px', marginRight: '10px' }}>📱</span>
              <span style={{ color: 'var(--ocb-white)' }}>GPS Activado</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px'
            }}>
              <span style={{ fontSize: '20px', marginRight: '10px' }}>🔔</span>
              <span style={{ color: 'var(--ocb-white)' }}>Notificaciones de Proximidad</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: '20px', marginRight: '10px' }}>🎁</span>
              <span style={{ color: 'var(--ocb-white)' }}>Ofertas Basadas en Ubicación</span>
            </div>
          </div>
          
          <p style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
            Gana puntos extras visitando tiendas OCB. ¡Mientras más cerca estés, más puntos obtienes!
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapSection;