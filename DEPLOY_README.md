# 🚀 OCB Club Colombia - Deploy Guide

## Deploy a Vercel

### 1. Setup inicial:
```bash
npm install -g vercel
vercel login
```

### 2. Configurar variables de entorno en Vercel:
- `REACT_APP_FIREBASE_API_KEY` = `AIzaSyDltDcFkpZKrmLBL4QwoefxsbnOPpwsKw8`
- `REACT_APP_FIREBASE_AUTH_DOMAIN` = `ocb-club-colombia.firebaseapp.com`
- `REACT_APP_FIREBASE_PROJECT_ID` = `ocb-club-colombia`
- `REACT_APP_FIREBASE_STORAGE_BUCKET` = `ocb-club-colombia.firebasestorage.app`
- `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` = `933457596198`
- `REACT_APP_FIREBASE_APP_ID` = `1:933457596198:web:33ea3b1b997f9a9cb43be7`
- `GENERATE_SOURCEMAP` = `false`

### 3. Deploy:
```bash
vercel --prod
```

### 4. Configurar dominio en Firebase:
- Firebase Console → Authentication → Settings → Authorized domains
- Agregar: `tu-app.vercel.app`

## 🔧 Funcionalidades Activas:
✅ Google OAuth
✅ Email/Password con verificación
✅ Registro de 3 pasos
✅ 7 secciones interactivas
✅ Logout automático
✅ Firestore hooks listos

## 📱 Por implementar:
- SMS Authentication (requiere Enterprise setup)
- Email verification forzada
- Firestore persistence real