import React, { useState } from 'react';
import { UserData, Connection } from '../App';

interface RewardsSectionProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: Connection) => void;
}

const RewardsSection: React.FC<RewardsSectionProps> = ({ userData, addPoints }) => {
  const [selectedCategory, setSelectedCategory] = useState('todos');

  const mockRewards = [
    { 
      id: '1', 
      title: 'Descuento 10% OCB', 
      category: 'descuentos', 
      cost: 100, 
      description: '10% de descuento en cualquier producto OCB',
      icon: '🏷️',
      available: true
    },
    { 
      id: '2', 
      title: 'Taller Gratis Cerámica', 
      category: 'talleres', 
      cost: 500, 
      description: 'Taller completo de cerámica artesanal',
      icon: '🎨',
      available: true
    },
    { 
      id: '3', 
      title: 'Producto Exclusivo', 
      category: 'productos', 
      cost: 800, 
      description: 'Acceso a producto de edición limitada',
      icon: '⭐',
      available: true
    },
    { 
      id: '4', 
      title: 'Visita Taller Principal', 
      category: 'experiencias', 
      cost: 1200, 
      description: 'Tour exclusivo por el taller principal OCB',
      icon: '🏭',
      available: true
    },
    { 
      id: '5', 
      title: 'Camiseta OCB Club', 
      category: 'productos', 
      cost: 300, 
      description: 'Camiseta oficial del OCB Club Colombia',
      icon: '👕',
      available: false
    }
  ];

  const categories = [
    { id: 'todos', label: 'Todos', icon: '🎁' },
    { id: 'descuentos', label: 'Descuentos', icon: '🏷️' },
    { id: 'productos', label: 'Productos', icon: '📦' },
    { id: 'talleres', label: 'Talleres', icon: '🎨' },
    { id: 'experiencias', label: 'Experiencias', icon: '✨' }
  ];

  const filteredRewards = selectedCategory === 'todos' 
    ? mockRewards 
    : mockRewards.filter(reward => reward.category === selectedCategory);

  const handleRewardClaim = (reward: any) => {
    if (userData.points >= reward.cost) {
      addPoints(-reward.cost, `Canje: ${reward.title}`);
      alert(`¡Felicidades! Has canjeado: ${reward.title}`);
    } else {
      alert(`Necesitas ${reward.cost - userData.points} puntos más para este premio`);
    }
  };

  return (
    <div className="content-section active">
      <div style={{ padding: '20px' }}>
        <h2 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '20px' }}>
          🎁 Catálogo de Premios
        </h2>
        
        {/* Points Balance */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>💎</div>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '5px' }}>
            Puntos Disponibles
          </h3>
          <div style={{ 
            color: 'var(--ocb-accent-gold)', 
            fontSize: '32px', 
            fontWeight: 700,
            marginBottom: '10px'
          }}>
            {userData.points}
          </div>
          <p style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
            ¡Usa tus puntos para obtener increíbles premios!
          </p>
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

        {/* Rewards Grid */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            {selectedCategory === 'todos' ? 'Todos los premios' : `Categoría: ${categories.find(c => c.id === selectedCategory)?.label}`}
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '15px'
          }}>
            {filteredRewards.map((reward) => {
              const canAfford = userData.points >= reward.cost;
              const isAvailable = reward.available;
              
              return (
                <div key={reward.id} style={{
                  background: 'var(--ocb-black)',
                  borderRadius: '8px',
                  padding: '20px',
                  border: `1px solid ${canAfford && isAvailable ? 'var(--ocb-accent-gold)' : 'var(--ocb-metallic)'}`,
                  opacity: isAvailable ? 1 : 0.6,
                  transition: 'all 0.3s ease'
                }}>
                  {/* Reward Icon */}
                  <div style={{
                    fontSize: '48px',
                    textAlign: 'center',
                    marginBottom: '15px'
                  }}>
                    {reward.icon}
                  </div>
                  
                  {/* Reward Info */}
                  <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                    <h4 style={{
                      color: 'var(--ocb-white)',
                      fontSize: '16px',
                      fontWeight: 600,
                      marginBottom: '8px'
                    }}>
                      {reward.title}
                    </h4>
                    <p style={{
                      color: 'var(--ocb-light-metallic)',
                      fontSize: '14px',
                      lineHeight: '1.4',
                      marginBottom: '15px'
                    }}>
                      {reward.description}
                    </p>
                    <div style={{
                      color: 'var(--ocb-accent-gold)',
                      fontSize: '20px',
                      fontWeight: 700,
                      marginBottom: '15px'
                    }}>
                      {reward.cost} puntos
                    </div>
                  </div>
                  
                  {/* Action Button */}
                  {!isAvailable ? (
                    <button style={{
                      width: '100%',
                      padding: '12px',
                      background: 'var(--ocb-metallic)',
                      color: 'var(--ocb-light-metallic)',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'not-allowed'
                    }}>
                      No Disponible
                    </button>
                  ) : !canAfford ? (
                    <button style={{
                      width: '100%',
                      padding: '12px',
                      background: 'var(--ocb-metallic)',
                      color: 'var(--ocb-light-metallic)',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'not-allowed'
                    }}>
                      Necesitas {reward.cost - userData.points} puntos más
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleRewardClaim(reward)}
                      style={{
                        width: '100%',
                        padding: '12px',
                        background: 'var(--ocb-accent-gold)',
                        color: 'var(--ocb-black)',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      🎁 Canjear Ahora
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Rewards Tips */}
        <div style={{
          background: 'var(--ocb-deep-black)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--ocb-metallic)',
          marginTop: '20px'
        }}>
          <h3 style={{ color: 'var(--ocb-white)', marginBottom: '15px' }}>
            💡 Consejos para ganar más puntos
          </h3>
          
          <div style={{ display: 'grid', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>📱</span>
              <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
                Escanea productos para ganar hasta 100 puntos
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>📸</span>
              <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
                Sube fotos al álbum y gana 25 puntos cada una
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>🤝</span>
              <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
                Conecta con otros artesanos para 100 puntos
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>🏪</span>
              <span style={{ color: 'var(--ocb-light-metallic)', fontSize: '14px' }}>
                Visita tiendas OCB para puntos de ubicación
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RewardsSection;