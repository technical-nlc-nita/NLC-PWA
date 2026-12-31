// Module: auth — Nita Literary Club (NLC)
// Handles Username (full name) + Password login via Firebase Auth
// and loads strictly the signed-in user's own profile from Firestore.

import {
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';
import {
  doc,
  getDoc
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';
import { auth, db } from '../../shared/firebase.js';

const CLUB_EMAIL_RE = /^[a-z0-9._-]+@nlc\.club$/;
let currentProfile = null;

function mapAuthError(err) {
  const code = err && err.code ? err.code : '';
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/user-not-found' ||
    code === 'auth/wrong-password' ||
    code === 'auth/invalid-email'
  ) {
    return 'Invalid credentials.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  if (code === 'auth/network-request-failed') {
    return 'No internet connection. Please check your network.';
  }
  return 'Invalid credentials.';
}

async function fetchProfile(user) {
  if (!user) return null;
  try {
    const snap = await getDoc(doc(db, 'Users', user.uid));
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: user.uid,
        name: data.name || data.full_name || 'Club Member',
        house_id: String(data.house_id || '').trim().toLowerCase() || null,
        role: String(data.role || 'member').trim().toLowerCase(),
        personal_points: Number(data.personal_points) || 0,
        profileMissing: false
      };
    }
    return {
      uid: user.uid,
      name: user.email ? user.email.replace('@nlc.club', '') : 'Club Member',
      house_id: null,
      role: 'member',
      personal_points: 0,
      profileMissing: true
    };
  } catch (err) {
    console.warn('Could not fetch user profile:', err);
    return {
      uid: user.uid,
      name: user.email ? user.email.replace('@nlc.club', '') : 'Club Member',
      house_id: null,
      role: 'member',
      personal_points: 0,
      profileMissing: true
    };
  }
}

export const AuthService = {
  /**
   * Signs in strictly using club handle format (<handle>@nlc.club) + password.
   */
  async signIn(username, password) {
    const email = String(username || '').trim().toLowerCase();
    if (!password || !CLUB_EMAIL_RE.test(email)) {
      throw new Error('Invalid credentials.');
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      currentProfile = await fetchProfile(cred.user);
      return currentProfile;
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  },

  async signOut() {
    currentProfile = null;
    await fbSignOut(auth);
  },

  getCurrentProfile() {
    return currentProfile;
  },

  /**
   * Fires immediately with the restored profile (or null) on page load/refresh.
   */
  onAuthChange(callback) {
    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        currentProfile = null;
        callback(null);
        return;
      }
      currentProfile = await fetchProfile(user);
      callback(currentProfile);
    });
  }
};
