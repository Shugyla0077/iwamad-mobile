import { initializeApp } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyBHzx_j6B6ffV_C0OuO-SSrsnCnJyBYlQc',
  authDomain: 'iwamad-chat-5e30f.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-5e30f-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-5e30f',
  storageBucket: 'iwamad-chat-5e30f.firebasestorage.app',
  messagingSenderId: '963050634473',
  appId: '1:963050634473:web:a2a4ecf35e3a9e31b68478',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
