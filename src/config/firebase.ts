import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, RecaptchaVerifier } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "demo-api-key",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "ocb-club-demo.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "ocb-club-demo",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "ocb-club-demo.appspot.com",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "demo-app-id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Configure Google provider with additional settings
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

// Initialize reCAPTCHA verifier for phone auth
export const setupRecaptcha = () => {
  // Clear any existing recaptcha
  const existingRecaptcha = document.getElementById('recaptcha-container');
  if (existingRecaptcha) {
    existingRecaptcha.innerHTML = '';
  }

  return new RecaptchaVerifier(auth, 'recaptcha-container', {
    size: 'normal', // Visible to avoid input blocking
    callback: (response: any) => {
      console.log('✅ reCAPTCHA solved - SMS authorized:', response);
    },
    'expired-callback': () => {
      console.log('❌ reCAPTCHA expired');
      alert('reCAPTCHA expirado. Por favor intenta de nuevo.');
    },
    'error-callback': (error: any) => {
      console.error('❌ reCAPTCHA error:', error);
      alert('Error en reCAPTCHA. Recarga la página.');
    }
  });
};

export const db = getFirestore(app);