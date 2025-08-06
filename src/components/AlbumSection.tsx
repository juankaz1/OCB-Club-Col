import React, { useState } from 'react';
import { UserData, Connection } from '../App';

interface AlbumSectionProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: Connection) => void;
}

const AlbumSection: React.FC<AlbumSectionProps> = ({ userData, addPoints }) => {
  const [selectedCategory, setSelectedCategory] = useState('todos');

  const mockPhotos = [
    { id: '1', url: '📸', title: 'Mi primer producto OCB', category: 'productos', points: 50, date: '2024-08-01' },
    { id: '2', url: '🏪', title: 'Visita a OCB Centro', category: 'tiendas', points: 75, date: '2024-08-02' },
    { id: '3', url: '🎨', title: 'Taller de cerámica', category: 'talleres', points: 100, date: '2024-08-03' },
    { id: '4', url: '🤝', title: 'Conocí a María', category: 'conexiones', points: 100, date: '2024-08-04' },
    { id: '5', url: '🏆', title: 'Mi primer premio', category: 'logros', points: 200, date: '2024-08-05' }
  ];

  const categories = [
    { id: 'todos', label: 'Todos', icon: '📷' },
    { id: 'productos', label: 'Productos', icon: '📦' },
    { id: 'tiendas', label: 'Tiendas', icon: '🏪' },
    { id: 'talleres', label: 'Talleres', icon: '🎨' },
    { id: 'conexiones', label: 'Conexiones', icon: '🤝' },
    { id: 'logros', label: 'Logros', icon: '🏆' }
  ];

  const filteredPhotos = selectedCategory === 'todos' 
    ? mockPhotos 
    : mockPhotos.filter(photo => photo.category === selectedCategory);

  const handlePhotoUpload = () => {
    const newPhotoPoints = 25;
    addPoints(newPhotoPoints, 'Foto subida al álbum');
  };

  return (
    <div className="content-section active">
      <div style={{ padding: '20px' }}>
        <h2 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '20px' }}>
          📸 Álbum de Experiencias
        </h2>
        
        {/* Upload Button */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>📤</div>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '10px' }}>
            Sube una nueva foto
          </h3>
          <p style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px', marginBottom: '15px' }}>
            Comparte tus experiencias OCB y gana 25 puntos por cada foto
          </p>
          <button 
            onClick={handlePhotoUpload}
            style={{
              padding: '12px 24px',
              background: 'var(--ocb-accent-gold)',
              color: 'var(--ocb-black)',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            📷 Subir Foto (+25 pts)
          </button>
        </div>

        {/* Category Filter */}
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '20px',
          overflowX: 'auto',
          padding: '10px 0'
        }}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              style={{
                padding: '8px 16px',
                background: selectedCategory === category.id ? 'var(--ocb-accent-gold)' : 'var(--ocb-black)',
                color: selectedCategory === category.id ? 'var(--ocb-black)' : 'var(--ocb-white)',
                border: '1px solid var(--ocb-metallic)',
                borderRadius: '20px',
                fontSize: '14px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease'
              }}
            >
              {category.icon} {category.label}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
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
              {selectedCategory === 'todos' ? 'Todas las fotos' : `Categoría: ${categories.find(c => c.id === selectedCategory)?.label}`}
            </h3>
            <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
              {filteredPhotos.length} fotos
            </span>
          </div>
          
          {filteredPhotos.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: 'var(--ocb-light-metallic)'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>📷</div>
              <p>No hay fotos en esta categoría</p>
              <p style={{ fontSize: '14px', opacity: 0.7 }}>
                ¡Sube tu primera foto y gana puntos!
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
              gap: '15px'
            }}>
              {filteredPhotos.map((photo) => (
                <div key={photo.id} style={{
                  background: 'var(--ocb-black)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease'
                }}>
                  {/* Photo Mock */}
                  <div style={{
                    aspectRatio: '1',
                    background: 'var(--ocb-metallic)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '48px'
                  }}>
                    {photo.url}
                  </div>
                  
                  {/* Photo Info */}
                  <div style={{ padding: '12px' }}>
                    <div style={{
                      color: 'var(--ocb-white)',
                      fontSize: '14px',
                      fontWeight: 500,
                      marginBottom: '5px',
                      lineHeight: '1.3'
                    }}>
                      {photo.title}
                    </div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '12px' }}>
                        {new Date(photo.date).toLocaleDateString()}
                      </span>
                      <span style={{ color: 'var(--ocb-accent-gold)', fontSize: '12px', fontWeight: 600 }}>
                        +{photo.points} pts
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginTop: '20px'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            📊 Estadísticas del Álbum
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--ocb-accent-gold)', fontSize: '24px', fontWeight: 700 }}>
                {userData.photosUploaded || mockPhotos.length}
              </div>
              <div style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
                Fotos Subidas
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--ocb-accent-gold)', fontSize: '24px', fontWeight: 700 }}>
                {mockPhotos.reduce((sum, photo) => sum + photo.points, 0)}
              </div>
              <div style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
                Puntos por Fotos
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlbumSection;