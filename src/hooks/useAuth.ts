import { useState, useEffect } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, signInWithPhoneNumber, ConfirmationResult, RecaptchaVerifier } from 'firebase/auth';
import { auth, googleProvider, setupRecaptcha } from '../config/firebase';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  phoneNumber: string | null;
  emailVerified: boolean;
}

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: User | null) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          phoneNumber: firebaseUser.phoneNumber,
          emailVerified: firebaseUser.emailVerified
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      setError(null);
      setLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result.user;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signUpWithEmail = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Enviar verificación de email automáticamente
      if (result.user && !result.user.emailVerified) {
        await sendEmailVerification(result.user);
        console.log('📧 Email verification sent');
        alert('Te hemos enviado un email de verificación. Por favor revisa tu bandeja de entrada.');
      }
      
      return result.user;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
      await sendPasswordResetEmail(auth, email);
      alert('Te hemos enviado un email para restablecer tu contraseña.');
    } catch (error: any) {
      console.error('Error sending password reset email:', error);
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  // Phone authentication with rate limiting protection
  const signInWithPhone = async (phoneNumber: string): Promise<ConfirmationResult> => {
    setError(null);
    
    // Client-side rate limiting (REMOVED for debugging)
    // const lastSMSKey = `lastSMS_${phoneNumber}`;
    // const lastSMSTime = localStorage.getItem(lastSMSKey);
    // const now = new Date().getTime();
    
    // if (lastSMSTime && (now - parseInt(lastSMSTime)) < 60000) { // 1 minute cooldown
    //   const remainingTime = Math.ceil((60000 - (now - parseInt(lastSMSTime))) / 1000);
    //   setError(`Espera ${remainingTime} segundos antes de solicitar otro SMS`);
    //   throw new Error('Rate limit exceeded');
    // }
    
    try {
      const recaptchaVerifier = setupRecaptcha();
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
      
      // Store timestamp for rate limiting (REMOVED)
      // localStorage.setItem(lastSMSKey, now.toString());
      
      console.log('📱 SMS sent successfully to real number');
      return confirmationResult;
    } catch (err: any) {
      console.error('❌ Phone sign-in error:', err);
      setError(getPhoneAuthErrorMessage(err.code));
      throw err;
    }
  };

  const verifyPhoneCode = async (confirmationResult: ConfirmationResult, code: string): Promise<User> => {
    setError(null);
    try {
      const result = await confirmationResult.confirm(code);
      console.log('✅ Phone verification successful');
      return result.user;
    } catch (err: any) {
      console.error('❌ Phone verification error:', err);
      setError(getPhoneAuthErrorMessage(err.code));
      throw err;
    }
  };

  const resendEmailVerification = async (): Promise<void> => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      try {
        await sendEmailVerification(auth.currentUser);
        console.log('📧 Email verification resent');
      } catch (err: any) {
        console.error('❌ Error resending verification:', err);
        setError('Error al reenviar email de verificación');
        throw err;
      }
    }
  };

  const getPhoneAuthErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
      case 'auth/invalid-phone-number':
        return 'Número de teléfono inválido. Usa el formato +57XXXXXXXXXX';
      case 'auth/missing-phone-number':
        return 'Debes proporcionar un número de teléfono.';
      case 'auth/quota-exceeded':
        return 'Se excedió el límite de SMS. Intenta más tarde.';
      case 'auth/user-disabled':
        return 'Esta cuenta ha sido deshabilitada.';
      case 'auth/operation-not-allowed':
        return 'Autenticación por teléfono no habilitada.';
      case 'auth/invalid-verification-code':
        return 'Código de verificación inválido.';
      case 'auth/invalid-verification-id':
        return 'ID de verificación inválido.';
      case 'auth/code-expired':
        return 'El código de verificación ha expirado.';
      case 'auth/too-many-requests':
        return 'Demasiados intentos. Espera antes de intentar de nuevo.';
      default:
        return 'Error en la verificación del teléfono. Intenta de nuevo.';
    }
  };

  return {
    user,
    loading,
    error,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    signInWithPhone,
    verifyPhoneCode,
    logout,
    resetPassword,
    resendEmailVerification
  };
};