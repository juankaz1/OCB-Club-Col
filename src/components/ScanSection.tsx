import React, { useState } from 'react';
import { UserData } from '../App';

interface ScanSectionProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  addPoints: (points: number, description: string) => void;
  addConnection: (connection: any) => void;
}

const ScanSection: React.FC<ScanSectionProps> = ({ addPoints }) => {
  const [manualCode, setManualCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const simulateScan = (type: 'barcode' | 'qr') => {
    const typeText = type === 'barcode' ? 'código de barras' : 'código QR';
    const points = type === 'qr' ? 75 : 50; // QR codes give more points
    
    setIsScanning(true);
    
    setTimeout(() => {
      addPoints(points, `${typeText.charAt(0).toUpperCase() + typeText.slice(1)} escaneado`);
      setIsScanning(false);
    }, 2000);
  };

  const submitManualCode = () => {
    const code = manualCode.trim();
    
    if (code.length < 6) {
      alert('Por favor ingresa un código válido (mínimo 6 caracteres)');
      return;
    }
    
    const points = 50;
    addPoints(points, 'Código manual validado');
    setManualCode('');
  };

  return (
    <>
      <div className="scanner-interface">
        <div className="scanner-icon">📱</div>
        <h2 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '18px', fontFamily: "'Playfair Display', serif" }}>
          Escanear Producto
        </h2>
        <p style={{ color: 'var(--ocb-metallic)', marginBottom: '35px', fontFamily: "'Inter', sans-serif", fontWeight: 300, lineHeight: 1.6 }}>
          Escanea códigos de barras o códigos QR de productos OCB artesanales para ganar puntos exclusivos
        </p>
        <button 
          className="btn-scan" 
          onClick={() => simulateScan('barcode')}
          disabled={isScanning}
        >
          {isScanning ? '📊 Escaneando código de barras...' : '📊 Escanear Código de Barras'}
        </button>
        <button 
          className="btn-scan" 
          onClick={() => simulateScan('qr')}
          disabled={isScanning}
        >
          {isScanning ? '📱 Escaneando código QR...' : '📱 Escanear Código QR'}
        </button>
      </div>

      <div className="card">
        <h3 style={{ color: 'var(--ocb-accent-gold)', marginBottom: '18px', fontFamily: "'Playfair Display', serif" }}>
          Código Manual
        </h3>
        <div className="form-group">
          <input 
            type="text" 
            className="form-input" 
            placeholder="Ingresa el código del producto"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
          />
        </div>
        <button 
          className="btn btn-primary" 
          style={{ width: '100%' }} 
          onClick={submitManualCode}
        >
          Validar Código
        </button>
      </div>
    </>
  );
};

export default ScanSection;