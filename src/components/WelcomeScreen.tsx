import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface WelcomeScreenProps {
  onLoginSuccess?: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLoginSuccess }) => {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'phone' | 'verify-phone'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState(''); 
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  
  const { signInWithGoogle, signInWithEmail, signUpWithEmail, signInWithPhone, verifyPhoneCode, error } = useAuth();

  // Auto-show auth after 3 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowAuth(true);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const user = await signInWithGoogle();
      if (user && onLoginSuccess) {
        onLoginSuccess();
      }
    } catch (error) {
      console.error('Error with Google sign in:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async () => {
    if (!email || !password) {
      alert('Por favor completa email y contraseña');
      return;
    }

    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      setLoading(true);
      console.log(`🔄 Attempting ${authMode} with:`, email);
      
      const user = authMode === 'login' 
        ? await signInWithEmail(email, password)
        : await signUpWithEmail(email, password);
      
      console.log('✅ Auth successful:', user);
      
      if (user && onLoginSuccess) {
        onLoginSuccess();
      }
    } catch (error: any) {
      console.error('❌ Error with email auth:', error);
      
      // Mensaje de error más claro
      let errorMessage = 'Error de autenticación';
      if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Email o contraseña incorrectos';
      } else if (error.code === 'auth/user-not-found') {
        errorMessage = 'Usuario no encontrado. ¿Quieres registrarte?';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Contraseña incorrecta';
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Este email ya está registrado. Intenta iniciar sesión.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'La contraseña es muy débil. Usa al menos 6 caracteres.';
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneAuth = async () => {
    if (!phone) {
      alert('Por favor ingresa tu número de teléfono');
      return;
    }

    // Format phone number to international format
    let formattedPhone = phone.trim();
    if (!formattedPhone.startsWith('+')) {
      if (formattedPhone.startsWith('3')) {
        formattedPhone = '+57' + formattedPhone;
      } else if (formattedPhone.startsWith('57')) {
        formattedPhone = '+' + formattedPhone;
      } else {
        formattedPhone = '+57' + formattedPhone;
      }
    }

    setLoading(true);
    try {
      const confirmResult = await signInWithPhone(formattedPhone);
      setConfirmationResult(confirmResult);
      setAuthMode('verify-phone');
      alert('📱 Te hemos enviado un código SMS. Revisa tu teléfono.');
    } catch (error: any) {
      console.error('❌ Phone auth error:', error);
      
      let errorMessage = 'Error al enviar SMS. Verifica tu número.';
      if (error.code === 'auth/billing-not-enabled') {
        errorMessage = '⚠️ Autenticación por teléfono no habilitada. Contacta soporte.';
      } else if (error.code === 'auth/invalid-phone-number') {
        errorMessage = 'Número de teléfono inválido. Usa formato: +57XXXXXXXXXX';
      } else if (error.code === 'auth/quota-exceeded') {
        errorMessage = 'Límite de SMS excedido. Intenta más tarde.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Demasiados intentos. Espera 15 minutos antes de intentar de nuevo.';
      } else if (error.code === 'auth/operation-not-allowed') {
        errorMessage = 'Para desarrollo, agrega tu número como "número de prueba" en Firebase Console.';
      } else {
        errorMessage = `Error: ${error.message}. Para desarrollo, usa números de prueba configurados en Firebase.`;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPhone = async () => {
    if (!verificationCode || !confirmationResult) {
      alert('Por favor ingresa el código de verificación');
      return;
    }

    setLoading(true);
    try {
      await verifyPhoneCode(confirmationResult, verificationCode);
      console.log('✅ Phone authentication successful!');
      onLoginSuccess?.();
    } catch (error: any) {
      console.error('Phone verification error:', error);
      alert(error.message || 'Código inválido. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (!showAuth) {
    return (
      <div className="welcome-screen">
        <div className="welcome-logo">OCB</div>
        <div className="welcome-subtitle">Club Colombia</div>
        <div className="loading-dots">
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  return (
    <div className="welcome-screen">
      <div className="welcome-logo">OCB</div>
      <div className="welcome-subtitle">Club Colombia</div>
      
      <div className="auth-container" style={{
        background: 'var(--ocb-deep-black)',
        padding: '30px',
        borderRadius: '12px',
        border: '1px solid var(--ocb-metallic)',
        margin: '20px',
        maxWidth: '400px',
        width: '100%'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '25px',
          color: 'var(--ocb-white)',
          fontSize: '18px',
          fontWeight: 600
        }}>
          {authMode === 'login' ? 'Iniciar Sesión' : 
           authMode === 'register' ? 'Registrarse' :
           authMode === 'phone' ? 'Autenticación por Teléfono' :
           'Verificar Código SMS'}
        </div>

        {/* Google Auth Button */}
        <button 
          onClick={handleGoogleSignIn}
          disabled={loading}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '16px 24px',
            background: 'var(--ocb-white)',
            color: '#333',
            border: 'none',
            borderRadius: '8px',
            fontFamily: "'Inter', sans-serif",
            fontSize: '16px',
            fontWeight: 500,
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            marginBottom: '20px',
            opacity: loading ? 0.7 : 1
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuar con Google
        </button>

        {/* Separator */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          margin: '20px 0',
          color: 'var(--ocb-metallic)',
          fontSize: '14px'
        }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(184, 184, 184, 0.2)' }}></div>
          <span style={{ margin: '0 15px' }}>o</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(184, 184, 184, 0.2)' }}></div>
        </div>

        {/* Conditional Input Fields */}
        {(authMode === 'login' || authMode === 'register') && (
          <>
            {/* Email Input */}
            <div style={{ marginBottom: '15px' }}>
              <input 
                type="email" 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'var(--ocb-black)',
                  border: '1px solid var(--ocb-metallic)',
                  borderRadius: '6px',
                  color: 'var(--ocb-white)',
                  fontSize: '16px',
                  fontFamily: "'Inter', sans-serif"
                }}
              />
            </div>

            {/* Password Input */}
            <div style={{ marginBottom: '15px' }}>
              <input 
                type="password" 
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'var(--ocb-black)',
                  border: '1px solid var(--ocb-metallic)',
                  borderRadius: '6px',
                  color: 'var(--ocb-white)',
                  fontSize: '16px',
                  fontFamily: "'Inter', sans-serif"
                }}
              />
            </div>
          </>
        )}

        {/* Phone Input */}
        {authMode === 'phone' && (
          <div style={{ marginBottom: '15px' }}>
            <input 
              type="tel" 
              placeholder="+57 3XX XXX XXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'var(--ocb-black)',
                border: '1px solid var(--ocb-metallic)',
                borderRadius: '6px',
                color: 'var(--ocb-white)',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif"
              }}
            />
            <div style={{ 
              fontSize: '12px', 
              color: 'var(--ocb-light-metallic)', 
              marginTop: '5px',
              textAlign: 'center'
            }}>
              Formato: +57XXXXXXXXXX o solo XXXXXXXXXX
            </div>
          </div>
        )}

        {/* Verification Code Input */}
        {authMode === 'verify-phone' && (
          <div style={{ marginBottom: '15px' }}>
            <input 
              type="text" 
              placeholder="Código de 6 dígitos"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              maxLength={6}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'var(--ocb-black)',
                border: '1px solid var(--ocb-metallic)',
                borderRadius: '6px',
                color: 'var(--ocb-white)',
                fontSize: '16px',
                fontFamily: "'Inter', sans-serif",
                textAlign: 'center',
                letterSpacing: '2px'
              }}
            />
            <div style={{ 
              fontSize: '12px', 
              color: 'var(--ocb-light-metallic)', 
              marginTop: '5px',
              textAlign: 'center'
            }}>
              Ingresa el código de 6 dígitos enviado a tu teléfono
            </div>
          </div>
        )}

        {/* Auth Button */}
        <button 
          onClick={
            authMode === 'phone' ? handlePhoneAuth :
            authMode === 'verify-phone' ? handleVerifyPhone :
            handleEmailAuth
          }
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px 24px',
            background: 'var(--ocb-accent-gold)',
            color: 'var(--ocb-black)',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            marginBottom: '15px',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? 'Procesando...' : 
            authMode === 'login' ? 'Iniciar Sesión' : 
            authMode === 'register' ? 'Registrarse' :
            authMode === 'phone' ? '📱 Enviar SMS' :
            '✅ Verificar Código'
          }
        </button>

        {/* Switch Mode */}
        {authMode === 'verify-phone' ? (
          <div style={{
            textAlign: 'center',
            color: 'var(--ocb-light-metallic)',
            fontSize: '14px'
          }}>
            <div style={{ marginBottom: '10px' }}>
              ¿No recibiste el código?
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button 
                onClick={() => {
                  setAuthMode('phone');
                  setVerificationCode('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--ocb-accent-gold)',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  fontSize: '14px'
                }}
              >
                Reenviar SMS
              </button>
              <span>|</span>
              <button 
                onClick={() => {
                  setAuthMode('login');
                  setConfirmationResult(null);
                  setVerificationCode('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--ocb-accent-gold)',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  fontSize: '14px'
                }}
              >
                Usar Email
              </button>
            </div>
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            color: 'var(--ocb-light-metallic)',
            fontSize: '14px'
          }}>
            {authMode === 'phone' ? (
              <div>
                <div style={{ marginBottom: '10px' }}>¿Prefieres usar email?</div>
                <button 
                  onClick={() => setAuthMode('login')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--ocb-accent-gold)',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    fontSize: '14px'
                  }}
                >
                  Usar Email/Contraseña
                </button>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: '10px' }}>
                  {authMode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                  <button 
                    onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                    style={{
                      marginLeft: '5px',
                      background: 'none',
                      border: 'none',
                      color: 'var(--ocb-accent-gold)',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontSize: '14px'
                    }}
                  >
                    {authMode === 'login' ? 'Regístrate' : 'Inicia sesión'}
                  </button>
                </div>
                <div style={{ opacity: 0.5 }}>
                  📱 Teléfono (próximamente)
                  {/* <button 
                    onClick={() => setAuthMode('phone')}
                    style={{
                      marginLeft: '5px',
                      background: 'none',
                      border: 'none',
                      color: 'var(--ocb-accent-gold)',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontSize: '14px'
                    }}
                  >
                    📱 Usar Teléfono
                  </button> */}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div style={{ 
            marginTop: '15px', 
            padding: '10px', 
            background: 'rgba(239, 68, 68, 0.1)', 
            color: '#ef4444', 
            borderRadius: '6px',
            fontSize: '14px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}
        
        {/* reCAPTCHA container - only when needed */}
        <div id="recaptcha-container" style={{ 
          display: authMode === 'phone' ? 'block' : 'none',
          marginTop: '15px',
          padding: '10px',
          background: 'var(--ocb-deep-black)',
          borderRadius: '8px',
          border: '1px solid var(--ocb-metallic)',
          textAlign: 'center',
          zIndex: 9999,
          position: 'relative'
        }}>
          {authMode === 'phone' && (
            <div style={{ 
              color: 'var(--ocb-light-metallic)', 
              fontSize: '12px', 
              marginBottom: '10px' 
            }}>
              Verificación de seguridad (completa para habilitar SMS):
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;