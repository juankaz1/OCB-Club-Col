import React, { useState, useEffect } from 'react';
import { UserData } from '../App';
import { useAuth } from '../hooks/useAuth';

interface RegistrationFlowProps {
  onComplete: (userData: Partial<UserData>) => void;
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
}

const RegistrationFlow: React.FC<RegistrationFlowProps> = ({ onComplete, userData, setUserData }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const { user } = useAuth();

  // Pre-fill email and phone from authentication
  useEffect(() => {
    if (user?.email && !userData.email) {
      setUserData(prev => ({
        ...prev,
        email: user.email || ''
      }));
    }
    if (user?.phoneNumber && !userData.phone) {
      setUserData(prev => ({
        ...prev,
        phone: user.phoneNumber || ''
      }));
    }
  }, [user, userData.email, userData.phone, setUserData]);

  const cities = [
    { value: '', label: 'Selecciona tu ciudad' },
    { value: 'bogota', label: 'Bogotá' },
    { value: 'medellin', label: 'Medellín' },
    { value: 'cali', label: 'Cali' },
    { value: 'barranquilla', label: 'Barranquilla' },
    { value: 'cartagena', label: 'Cartagena' }
  ];

  const interests = [
    { emoji: '🎵', text: 'Música' },
    { emoji: '🎨', text: 'Arte' },
    { emoji: '⚽', text: 'Deportes' },
    { emoji: '💻', text: 'Tecnología' },
    { emoji: '✈️', text: 'Viajes' },
    { emoji: '🍽️', text: 'Gastronomía' }
  ];

  const updateField = (field: keyof UserData, value: any) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInterest = (interest: string) => {
    setUserData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const nextStep = (targetStep: number) => {
    if (currentStep === 1 && (!userData.name || !userData.email || !userData.phone)) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }
    if (currentStep === 2 && (!userData.birthDate || !userData.city)) {
      alert('Por favor completa la fecha de nacimiento y la ciudad');
      return;
    }
    setCurrentStep(targetStep);
  };

  const prevStep = (targetStep: number) => {
    setCurrentStep(targetStep);
  };

  const handleCompleteRegistration = () => {
    // Add initial 200 points for registration
    const finalUserData = {
      ...userData,
      points: userData.points + 200
    };
    onComplete(finalUserData);
  };

  return (
    <div className="registration-flow active">
      <div className="reg-header">
        <div className="reg-logo">OCB</div>
        <div className="reg-subtitle">Club Colombia</div>
      </div>

      <div className="step-indicator">
        <div className={`step-dot ${currentStep >= 1 ? 'active' : ''}`}></div>
        <div className={`step-dot ${currentStep >= 2 ? 'active' : ''}`}></div>
        <div className={`step-dot ${currentStep >= 3 ? 'active' : ''}`}></div>
      </div>

      {/* Step 1: Personal Information */}
      {currentStep === 1 && (
        <div className="reg-content">
          <div className="step-title">Información Personal</div>
          <div className="step-description">Ingresa tus datos personales para crear tu perfil artesanal OCB</div>
          
          <div className="form-group">
            <label className="form-label">Nombre Completo</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Tu nombre completo"
              value={userData.name}
              onChange={(e) => updateField('name', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="tu@email.com"
              value={userData.email}
              onChange={(e) => updateField('email', e.target.value)}
              readOnly={user?.email ? true : false}
              style={{
                backgroundColor: user?.email ? 'var(--ocb-metallic)' : 'var(--ocb-deep-black)',
                opacity: user?.email ? 0.8 : 1,
                cursor: user?.email ? 'not-allowed' : 'text'
              }}
            />
            {user?.email && (
              <div style={{ 
                fontSize: '12px', 
                color: 'var(--ocb-accent-gold)', 
                marginTop: '5px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                ✅ Email verificado desde autenticación
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Teléfono</label>
            <input 
              type="tel" 
              className="form-input" 
              placeholder="+57 300 123 4567"
              value={userData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              readOnly={user?.phoneNumber ? true : false}
              style={{
                backgroundColor: user?.phoneNumber ? 'var(--ocb-metallic)' : 'var(--ocb-deep-black)',
                opacity: user?.phoneNumber ? 0.8 : 1,
                cursor: user?.phoneNumber ? 'not-allowed' : 'text'
              }}
            />
            {user?.phoneNumber && (
              <div style={{ 
                fontSize: '12px', 
                color: 'var(--ocb-accent-gold)', 
                marginTop: '5px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                ✅ Teléfono verificado desde autenticación
              </div>
            )}
          </div>

          <div className="btn-navigation">
            <button className="btn btn-primary" onClick={() => nextStep(2)}>Continuar</button>
          </div>
        </div>
      )}

      {/* Step 2: Demographics */}
      {currentStep === 2 && (
        <div className="reg-content">
          <div className="step-title">Información Demográfica</div>
          <div className="step-description">Ayúdanos a personalizar tu experiencia OCB con estos datos adicionales</div>
          
          <div className="form-group">
            <label className="form-label">Fecha de Nacimiento</label>
            <input 
              type="date" 
              className="form-input"
              value={userData.birthDate}
              onChange={(e) => updateField('birthDate', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Ciudad</label>
            <select 
              className="form-select"
              value={userData.city}
              onChange={(e) => updateField('city', e.target.value)}
            >
              {cities.map((city) => (
                <option key={city.value} value={city.value}>
                  {city.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Instagram (Opcional)</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="@tuusuario"
              value={userData.instagram}
              onChange={(e) => updateField('instagram', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Twitter (Opcional)</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="@tuusuario"
              value={userData.twitter}
              onChange={(e) => updateField('twitter', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">TikTok (Opcional)</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="@tuusuario"
              value={userData.tiktok}
              onChange={(e) => updateField('tiktok', e.target.value)}
            />
          </div>

          <div className="btn-navigation">
            <button className="btn btn-secondary" onClick={() => prevStep(1)}>Atrás</button>
            <button className="btn btn-primary" onClick={() => nextStep(3)}>Continuar</button>
          </div>
        </div>
      )}

      {/* Step 3: Interests */}
      {currentStep === 3 && (
        <div className="reg-content">
          <div className="step-title">Tus Intereses</div>
          <div className="step-description">Selecciona tus intereses para recibir recompensas artesanales personalizadas</div>
          
          <div className="interests-grid">
            {interests.map((interest) => (
              <div 
                key={interest.text}
                className={`interest-tag ${userData.interests.includes(interest.text) ? 'selected' : ''}`}
                onClick={() => toggleInterest(interest.text)}
              >
                <span>{interest.emoji} {interest.text}</span>
              </div>
            ))}
          </div>

          <div className="btn-navigation">
            <button className="btn btn-secondary" onClick={() => prevStep(2)}>Atrás</button>
            <button className="btn btn-primary" onClick={handleCompleteRegistration}>Crear Cuenta</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegistrationFlow;