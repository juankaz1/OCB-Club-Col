import React, { useState } from 'react';
import { UserData, Connection } from '../App';

interface ConnectSectionProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: Connection) => void;
}

const ConnectSection: React.FC<ConnectSectionProps> = ({ userData, addPoints, addConnection }) => {
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleConnect = (connectionName: string) => {
    const newConnection: Connection = {
      name: connectionName,
      email: '',
      phone: '',
      instagram: '',
      twitter: '',
      tiktok: '',
      userId: `user_${Date.now()}`,
      connectedDate: new Date().toISOString(),
      pointsEarned: 0
    };
    
    addConnection(newConnection);
    addPoints(100, `Conectado con ${connectionName}`);
  };

  return (
    <div className="content-section active">
      <div style={{ padding: '20px' }}>
        <h2 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '20px' }}>
          🤝 Conectar con otros artesanos
        </h2>
        
        {/* QR Scanner Mock */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '30px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginBottom: '20px'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>📱</div>
            <h3 style={{ color: 'var(--ocb-white)', marginBottom: '10px' }}>
              Escanea código QR
            </h3>
            <p style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
              Escanea el código QR de otro artesano para conectarte
            </p>
          </div>
          
          <button 
            onClick={() => setShowQRScanner(!showQRScanner)}
            style={{
              width: '100%',
              padding: '15px',
              background: 'var(--ocb-accent-gold)',
              color: 'var(--ocb-black)',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {showQRScanner ? 'Cerrar Escáner' : 'Abrir Escáner QR'}
          </button>
          
          {showQRScanner && (
            <div style={{
              marginTop: '20px',
              padding: '20px',
              background: 'var(--ocb-black)',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '100px', marginBottom: '10px' }}>📷</div>
              <p style={{ color: 'var(--ocb-light-metallic)', marginBottom: '15px' }}>
                Mock: Cámara QR Scanner
              </p>
              <button 
                onClick={() => handleConnect('María Artesana')}
                style={{
                  padding: '10px 20px',
                  background: 'var(--ocb-accent-gold)',
                  color: 'var(--ocb-black)',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Simular Conexión
              </button>
            </div>
          )}
        </div>

        {/* My QR Code */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '30px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginBottom: '20px'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px', textAlign: 'center' }}>
            Mi Código QR
          </h3>
          <div style={{
            background: 'var(--ocb-white)',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            marginBottom: '15px'
          }}>
            <div style={{ fontSize: '80px', color: '#000' }}>🔳</div>
            <p style={{ color: '#000', fontSize: '12px' }}>
              {userData.userId || 'OCB-USER-2024-001'}
            </p>
          </div>
          <p style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px', textAlign: 'center' }}>
            Comparte este código para que otros artesanos se conecten contigo
          </p>
        </div>

        {/* Connections List */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            Conexiones ({userData.connections.length})
          </h3>
          
          {userData.connections.length === 0 ? (
            <p style={{ color: 'var(--ocb-light-metallic)', textAlign: 'center', padding: '20px' }}>
              Aún no tienes conexiones. ¡Conecta con otros artesanos para compartir experiencias!
            </p>
          ) : (
            userData.connections.map((connection, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                background: 'var(--ocb-black)',
                borderRadius: '8px',
                marginBottom: '10px'
              }}>
                <div>
                  <div style={{ color: 'var(--ocb-white)', fontWeight: 500 }}>
                    {connection.name}
                  </div>
                  <div style={{ color: 'var(--ocb-light-metallic)', fontSize: '12px' }}>
                    Conectado: {new Date(connection.connectedDate).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ color: 'var(--ocb-accent-gold)', fontSize: '14px' }}>
                  +{connection.pointsEarned} pts
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ConnectSection;