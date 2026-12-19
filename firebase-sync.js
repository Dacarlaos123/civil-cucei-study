/* CivilCUCEI Study — Sincronización offline-first con Firebase Auth (Google) + Cloud Firestore */
const FIREBASE_SDK_VERSION = '11.6.0';
const DEBOUNCE_MS = 1200;

const firebaseConfig = {
  apiKey: 'AIzaSyCAUUhjk8cfk6Wx2LEo4jUfeBTJQpUPSps',
  authDomain: 'civil-cucei-study.firebaseapp.com',
  projectId: 'civil-cucei-study',
  storageBucket: 'civil-cucei-study.firebasestorage.app',
  messagingSenderId: '208893713845',
  appId: '1:208893713845:web:75c83384e027abe8068dfc',
  measurementId: 'G-TDG6VQ60DK'
};

let sdk = null;
let auth = null;
let db = null;
let googleProvider = null;
let currentUser = null;
let debounceTimer = null;
let pendingUpload = false;
let initialSyncDone = false;
let initPromise = null;

const cloudState = {
  status: navigator.onLine ? 'signed_out' : 'offline',
  label: navigator.onLine ? 'Sin sesión' : 'Sin conexión',
  user: null,
  lastSyncedAt: null,
  error: null,
  ready: false
};

const getBridge = () => window.CivilCUCEIStorage || null;

const emitStatus = (patch = {}) => {
  Object.assign(cloudState, patch);
  const bridge = getBridge();
  if (bridge && typeof bridge.notifyCloudStatus === 'function') {
    bridge.notifyCloudStatus({ ...cloudState });
  }
};

const toast = (msg, type = '') => {
  const bridge = getBridge();
  if (bridge && typeof bridge.showToast === 'function') {
    bridge.showToast(msg, type);
  }
};

const toCloudDoc = (st) => {
  const updatedAt = typeof st.updatedAt === 'string' && st.updatedAt
    ? st.updatedAt
    : new Date().toISOString();

  return {
    app: 'CivilCUCEI Study',
    schemaVersion: Number(st.schemaVersion) || 4,
    progreso: {
      teoriaComprendida: st.teoriaComprendida && typeof st.teoriaComprendida === 'object'
        ? { ...st.teoriaComprendida }
        : {},
      ejerciciosResueltos: st.ejerciciosResueltos && typeof st.ejerciciosResueltos === 'object'
        ? { ...st.ejerciciosResueltos }
        : {},
      quizzes: st.quizzes && typeof st.quizzes === 'object'
        ? { ...st.quizzes }
        : {}
    },
    errores: st.errores && typeof st.errores === 'object' ? { ...st.errores } : {},
    checkpoint: st.checkpoint && typeof st.checkpoint === 'object' ? { ...st.checkpoint } : null,
    racha: st.racha && typeof st.racha === 'object'
      ? { ...st.racha }
      : { actual: 0, mejor: 0, ultimaFecha: null },
    xp: st.xp && typeof st.xp === 'object'
      ? { ...st.xp }
      : { total: 0, hoy: 0, fechaHoy: '' },
    metaDiaria: [20, 50, 100].includes(Number(st.metaDiaria)) ? Number(st.metaDiaria) : 50,
    vidasActivas: Boolean(st.vidasActivas),
    corazones: Number.isFinite(Number(st.corazones)) ? Number(st.corazones) : 5,
    modoLectura: Boolean(st.modoLectura),
    updatedAt
  };
};

const fromCloudDoc = (docData) => {
  if (!docData || typeof docData !== 'object') return null;
  const prog = docData.progreso && typeof docData.progreso === 'object' ? docData.progreso : {};

  return {
    schemaVersion: docData.schemaVersion || 4,
    updatedAt: typeof docData.updatedAt === 'string' ? docData.updatedAt : new Date().toISOString(),
    teoriaComprendida: prog.teoriaComprendida || docData.teoriaComprendida || {},
    ejerciciosResueltos: prog.ejerciciosResueltos || docData.ejerciciosResueltos || {},
    quizzes: prog.quizzes || docData.quizzes || {},
    errores: docData.errores || {},
    checkpoint: docData.checkpoint || null,
    racha: docData.racha || {},
    xp: docData.xp || {},
    metaDiaria: docData.metaDiaria,
    vidasActivas: docData.vidasActivas,
    corazones: docData.corazones,
    modoLectura: docData.modoLectura
  };
};

const parseTimestamp = (iso) => {
  if (!iso || typeof iso !== 'string') return 0;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : 0;
};

const getUserDocRef = (uid) => {
  if (!sdk || !db || !uid) return null;
  return sdk.doc(db, 'users', uid, 'state', 'civilcucei');
};

const formatFriendlyError = (err) => {
  const code = err && err.code ? String(err.code) : '';
  if (code === 'auth/popup-closed-by-user') return 'Inicio de sesión cancelado.';
  if (code === 'auth/unauthorized-domain') {
    return 'Dominio no autorizado en Firebase Auth. Agrégalo en Firebase Console.';
  }
  if (code === 'auth/network-request-failed' || code === 'unavailable') {
    return 'Sin conexión a internet. Tu progreso sigue seguro en este dispositivo.';
  }
  if (code === 'permission-denied') {
    return 'Permiso denegado en Firestore. Revisa las reglas de seguridad de users/{uid}/state/civilcucei.';
  }
  return (err && err.message) ? err.message : 'Error al sincronizar con la nube.';
};

const writeToFirestore = async (st) => {
  if (!currentUser || !db || !sdk) return false;
  if (!navigator.onLine) {
    pendingUpload = true;
    emitStatus({ status: 'offline', label: 'Sin conexión', error: null });
    return false;
  }

  emitStatus({ status: 'syncing', label: 'Sincronizando...', error: null });
  try {
    const ref = getUserDocRef(currentUser.uid);
    const payload = toCloudDoc(st);
    await sdk.setDoc(ref, payload, { merge: false });
    pendingUpload = false;
    emitStatus({
      status: 'synced',
      label: 'Sincronizado',
      lastSyncedAt: payload.updatedAt,
      error: null
    });
    return true;
  } catch (err) {
    console.warn('Error escribiendo en Firestore:', err);
    if (!navigator.onLine || err?.code === 'unavailable') {
      pendingUpload = true;
      emitStatus({ status: 'offline', label: 'Sin conexión', error: null });
    } else {
      emitStatus({ status: 'error', label: 'Error de nube', error: formatFriendlyError(err) });
    }
    return false;
  }
};

const syncOnSignIn = async (user) => {
  const bridge = getBridge();
  if (!user || !bridge || !sdk || !db) return;

  if (!navigator.onLine) {
    initialSyncDone = false;
    emitStatus({ status: 'offline', label: 'Sin conexión', error: null });
    return;
  }

  emitStatus({ status: 'syncing', label: 'Sincronizando...', error: null });
  try {
    const ref = getUserDocRef(user.uid);
    const snap = await sdk.getDoc(ref);
    const localState = bridge.getState();
    const hasLocal = typeof bridge.hasLocalData === 'function' ? bridge.hasLocalData() : false;
    const localMs = hasLocal ? parseTimestamp(localState.updatedAt) : 0;

    if (!snap.exists()) {
      const ok = await writeToFirestore(localState);
      initialSyncDone = true;
      if (ok && hasLocal) {
        toast('Progreso local respaldado en la nube.', 'success');
      }
      return;
    }

    const cloudRaw = snap.data();
    const cloudMs = parseTimestamp(cloudRaw.updatedAt);

    if (cloudMs > localMs) {
      const normalized = fromCloudDoc(cloudRaw);
      bridge.applyRemoteState(normalized);
      initialSyncDone = true;
      pendingUpload = false;
      emitStatus({
        status: 'synced',
        label: 'Sincronizado',
        lastSyncedAt: cloudRaw.updatedAt || new Date().toISOString(),
        error: null
      });
      toast('Progreso actualizado desde la nube.', 'success');
    } else if (localMs > cloudMs) {
      const ok = await writeToFirestore(localState);
      initialSyncDone = true;
      if (ok) {
        toast('Progreso local más reciente sincronizado en la nube.', 'success');
      }
    } else {
      initialSyncDone = true;
      pendingUpload = false;
      emitStatus({
        status: 'synced',
        label: 'Sincronizado',
        lastSyncedAt: cloudRaw.updatedAt || localState.updatedAt || new Date().toISOString(),
        error: null
      });
    }
  } catch (err) {
    console.warn('Error en sincronización inicial:', err);
    if (!navigator.onLine || err?.code === 'unavailable') {
      emitStatus({ status: 'offline', label: 'Sin conexión', error: null });
    } else {
      emitStatus({ status: 'error', label: 'Error de nube', error: formatFriendlyError(err) });
      toast(formatFriendlyError(err), 'error');
    }
  }
};

const scheduleDebouncedUpload = (st) => {
  if (!currentUser) return;
  if (!navigator.onLine) {
    pendingUpload = true;
    emitStatus({ status: 'offline', label: 'Sin conexión', error: null });
    return;
  }

  pendingUpload = true;
  clearTimeout(debounceTimer);
  emitStatus({ status: 'syncing', label: 'Sincronizando...', error: null });
  debounceTimer = setTimeout(() => {
    const bridge = getBridge();
    const latest = bridge && typeof bridge.getState === 'function' ? bridge.getState() : st;
    writeToFirestore(latest);
  }, DEBOUNCE_MS);
};

const ensureFirebaseReady = async () => {
  if (sdk && auth && db) return true;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      const base = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
      const [appMod, authMod, fsMod] = await Promise.all([
        import(`${base}/firebase-app.js`),
        import(`${base}/firebase-auth.js`),
        import(`${base}/firebase-firestore.js`)
      ]);

      sdk = {
        initializeApp: appMod.initializeApp,
        getAuth: authMod.getAuth,
        GoogleAuthProvider: authMod.GoogleAuthProvider,
        signInWithPopup: authMod.signInWithPopup,
        signInWithRedirect: authMod.signInWithRedirect,
        getRedirectResult: authMod.getRedirectResult,
        signOut: authMod.signOut,
        onAuthStateChanged: authMod.onAuthStateChanged,
        getFirestore: fsMod.getFirestore,
        doc: fsMod.doc,
        getDoc: fsMod.getDoc,
        setDoc: fsMod.setDoc
      };

      const app = sdk.initializeApp(firebaseConfig);
      auth = sdk.getAuth(app);
      db = sdk.getFirestore(app);
      googleProvider = new sdk.GoogleAuthProvider();
      googleProvider.setCustomParameters({ prompt: 'select_account' });

      // Procesar resultado si regresó de signInWithRedirect en móvil
      sdk.getRedirectResult(auth).catch((err) => {
        if (err && err.code && err.code !== 'auth/no-auth-event') {
          toast(formatFriendlyError(err), 'error');
        }
      });

      sdk.onAuthStateChanged(auth, (user) => {
        currentUser = user || null;
        clearTimeout(debounceTimer);

        if (!currentUser) {
          initialSyncDone = false;
          pendingUpload = false;
          emitStatus({
            status: navigator.onLine ? 'signed_out' : 'offline',
            label: navigator.onLine ? 'Sin sesión' : 'Sin conexión',
            user: null,
            lastSyncedAt: null,
            error: null,
            ready: true
          });
          return;
        }

        emitStatus({
          user: {
            uid: currentUser.uid,
            displayName: currentUser.displayName || 'Estudiante CUCEI',
            email: currentUser.email || '',
            photoURL: currentUser.photoURL || ''
          },
          ready: true,
          error: null
        });

        syncOnSignIn(currentUser);
      });

      emitStatus({ ready: true });
      return true;
    } catch (err) {
      console.warn('Firebase SDK no disponible (modo offline):', err);
      initPromise = null;
      emitStatus({
        status: navigator.onLine ? 'signed_out' : 'offline',
        label: navigator.onLine ? 'Sin sesión' : 'Sin conexión',
        ready: false
      });
      return false;
    }
  })();

  return initPromise;
};

const signIn = async () => {
  if (!navigator.onLine) {
    toast('Necesitas conexión a internet para iniciar sesión con Google.', 'error');
    emitStatus({ status: 'offline', label: 'Sin conexión' });
    return;
  }

  const ok = await ensureFirebaseReady();
  if (!ok || !auth || !googleProvider) {
    toast('No se pudo cargar Firebase. Verifica tu conexión e intenta de nuevo.', 'error');
    return;
  }

  try {
    emitStatus({ status: 'syncing', label: 'Conectando...', error: null });
    await sdk.signInWithPopup(auth, googleProvider);
  } catch (err) {
    const code = err && err.code ? err.code : '';
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/operation-not-supported-in-this-environment'
    ) {
      try {
        await sdk.signInWithRedirect(auth, googleProvider);
        return;
      } catch (redirErr) {
        toast(formatFriendlyError(redirErr), 'error');
      }
    } else if (code !== 'auth/popup-closed-by-user') {
      toast(formatFriendlyError(err), 'error');
    }
    emitStatus({
      status: currentUser ? 'synced' : (navigator.onLine ? 'signed_out' : 'offline'),
      label: currentUser ? 'Sincronizado' : (navigator.onLine ? 'Sin sesión' : 'Sin conexión')
    });
  }
};

const signOut = async () => {
  clearTimeout(debounceTimer);
  pendingUpload = false;
  if (!auth || !sdk) return;
  try {
    await sdk.signOut(auth);
    toast('Sesión cerrada. Tu progreso sigue guardado localmente.');
  } catch (err) {
    toast(formatFriendlyError(err), 'error');
  }
};

const uploadLocal = async () => {
  const bridge = getBridge();
  if (!currentUser || !bridge) {
    toast('Inicia sesión con Google primero.', 'error');
    return;
  }
  if (!navigator.onLine) {
    toast('Sin conexión. Conéctate a internet para subir tu progreso.', 'error');
    emitStatus({ status: 'offline', label: 'Sin conexión' });
    return;
  }

  clearTimeout(debounceTimer);
  const st = bridge.getState();
  st.updatedAt = new Date().toISOString();
  bridge.save(st, { skipCloud: true, preserveUpdatedAt: true });
  const ok = await writeToFirestore(st);
  if (ok) {
    toast('Progreso local subido a la nube.', 'success');
  } else {
    toast(cloudState.error || 'No se pudo subir el progreso.', 'error');
  }
};

const downloadCloud = async () => {
  const bridge = getBridge();
  if (!currentUser || !bridge || !sdk || !db) {
    toast('Inicia sesión con Google primero.', 'error');
    return;
  }
  if (!navigator.onLine) {
    toast('Sin conexión. Conéctate a internet para descargar de la nube.', 'error');
    emitStatus({ status: 'offline', label: 'Sin conexión' });
    return;
  }

  clearTimeout(debounceTimer);
  emitStatus({ status: 'syncing', label: 'Descargando...', error: null });
  try {
    const ref = getUserDocRef(currentUser.uid);
    const snap = await sdk.getDoc(ref);
    if (!snap.exists()) {
      emitStatus({ status: 'synced', label: 'Sincronizado', error: null });
      toast('No existe todavía progreso guardado en la nube para esta cuenta.');
      return;
    }

    const cloudRaw = snap.data();
    bridge.applyRemoteState(fromCloudDoc(cloudRaw));
    pendingUpload = false;
    initialSyncDone = true;
    emitStatus({
      status: 'synced',
      label: 'Sincronizado',
      lastSyncedAt: cloudRaw.updatedAt || new Date().toISOString(),
      error: null
    });
    toast('Progreso descargado de la nube.', 'success');
  } catch (err) {
    const msg = formatFriendlyError(err);
    emitStatus({ status: 'error', label: 'Error de nube', error: msg });
    toast(msg, 'error');
  }
};

// Conectar adaptador y API global para app.js
const attachToApp = () => {
  const bridge = getBridge();
  if (bridge && typeof bridge.setCloudAdapter === 'function') {
    bridge.setCloudAdapter({
      save: (st) => scheduleDebouncedUpload(st)
    });
  }
  emitStatus();
};

window.CivilCUCEICloud = {
  signIn,
  signOut,
  uploadLocal,
  downloadCloud,
  getStatus: () => ({ ...cloudState })
};

window.addEventListener('online', async () => {
  if (!currentUser) {
    emitStatus({ status: 'signed_out', label: 'Sin sesión', error: null });
    await ensureFirebaseReady();
    return;
  }
  if (!initialSyncDone) {
    syncOnSignIn(currentUser);
  } else if (pendingUpload) {
    const bridge = getBridge();
    if (bridge && typeof bridge.getState === 'function') {
      const ok = await writeToFirestore(bridge.getState());
      if (ok) toast('Cambios offline sincronizados en la nube.', 'success');
    }
  } else {
    emitStatus({ status: 'synced', label: 'Sincronizado', error: null });
  }
});

window.addEventListener('offline', () => {
  clearTimeout(debounceTimer);
  emitStatus({ status: 'offline', label: 'Sin conexión', error: null });
});

// Arrancar sin bloquear la carga offline de app.js
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    attachToApp();
    if (navigator.onLine) ensureFirebaseReady();
  });
} else {
  attachToApp();
  if (navigator.onLine) ensureFirebaseReady();
}
