// --- auth.js (VERSIÓN FINAL Y COMPLETA PARA HITO 1) ---

// 1. CONFIGURACIÓN (TUS CLAVES REALES)
const firebaseConfig = {
  apiKey: "AIzaSyC7mTqUOp_U8mEgImmRF2p7Xu4z-T2Us_g",
  authDomain: "legado-campeones-mvp.firebaseapp.com",
  projectId: "legado-campeones-mvp",
  storageBucket: "legado-campeones-mvp.firebasestorage.app",
  messagingSenderId: "1001181420182",
  appId: "1:1001181420182:web:4168e646ff7bfdd99600b7",
  measurementId: "G-CD1L3Z1C6Q"
};

// 2. INICIALIZAR FIREBASE
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// ===============================================
// 3. FUNCIONES DE AUTENTICACIÓN
// ===============================================

// FUNCIÓN DE REGISTRO
window.registerUser = function(email, password) {
  return auth.createUserWithEmailAndPassword(email, password)
    .catch((error) => {
      alert("Error de Registro: " + error.message);
    });
}

// FUNCIÓN DE INICIO DE SESIÓN
window.loginUser = function(email, password) {
  return auth.signInWithEmailAndPassword(email, password)
    .catch((error) => {
      alert("Error de Login: " + error.message);
    });
}

// FUNCIÓN DE CIERRE DE SESIÓN
window.logoutUser = function() {
  return auth.signOut()
    .then(() => {
      console.log("Usuario cerró sesión correctamente.");
      // Limpieza adicional
      if (window.resetGame) {
        window.resetGame();
      }
    })
    .catch((error) => {
      alert("Error al cerrar sesión: " + error.message);
    });
}

// ===============================================
// 4. ESCUCHAR EL ESTADO DEL USUARIO
// ===============================================
auth.onAuthStateChanged(function(user) {
  if (user) {
    // USUARIO ACTIVO
    window.gameStarted = true;
    document.getElementById('login-view').style.display = 'none';
    document.getElementById('game-view').style.display = 'flex';

    // LLAMAMOS A LA FUNCIÓN CRÍTICA DE INICIALIZACIÓN
    if (window.showGame) {
      window.setTimeout(window.showGame, 50);
    }

    console.log("LOGIN EXITOSO: Juego habilitado para el usuario: " + user.email);
  } else {
    // USUARIO NO ACTIVO
    window.gameStarted = false;
    document.getElementById('login-view').style.display = 'flex';
    document.getElementById('game-view').style.display = 'none';

    // Limpieza opcional: reinicia tablero/motor si estaban activos
    if (window.resetGame) {
      window.resetGame();
    }

    console.log("LOGOUT: Juego deshabilitado.");
  }
});
