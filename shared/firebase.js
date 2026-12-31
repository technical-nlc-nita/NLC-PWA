// Shared Firebase Initialization — Nita Literary Club (NLC)
// Project: nlc---web (Firestore region: asia-south1, Mumbai)

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';

export const firebaseConfig = {
  apiKey: 'AIzaSyCKmXcOHtJzbUybcs_7Q8s3xZW4S4XnW3w',
  authDomain: 'nlc---web.firebaseapp.com',
  projectId: 'nlc---web',
  storageBucket: 'nlc---web.firebasestorage.app',
  messagingSenderId: '231351487550',
  appId: '1:231351487550:web:e19831685c99eaf7bb956f'
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Enable persistent local cache for ultra-low latency & instant repeat opens
let firestoreDb;
try {
  firestoreDb = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
  });
} catch (_) {
  firestoreDb = getFirestore(app);
}
export const db = firestoreDb;
