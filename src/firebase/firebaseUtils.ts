import { db } from './firebase.config';
import { connectFirestoreEmulator, disableNetwork, enableNetwork } from 'firebase/firestore';

// Connection status monitoring
let isOnline = true;
let retryCount = 0;
const MAX_RETRIES = 3;

export const initializeFirestoreConnection = async () => {
  try {
    // Test connection with a simple operation
    await enableNetwork(db);
    isOnline = true;
    retryCount = 0;
    console.log('Firestore connection established');
  } catch (error) {
    console.error('Firestore connection failed:', error);
    isOnline = false;
    handleConnectionError();
  }
};

const handleConnectionError = async () => {
  if (retryCount < MAX_RETRIES) {
    retryCount++;
    const delay = Math.pow(2, retryCount) * 1000; // Exponential backoff
    console.log(`Retrying Firestore connection (${retryCount}/${MAX_RETRIES}) in ${delay}ms`);
    
    setTimeout(() => {
      initializeFirestoreConnection();
    }, delay);
  } else {
    console.warn('Max retry attempts reached. Operating in offline mode.');
    await disableNetwork(db);
  }
};

export const checkConnectionStatus = () => isOnline;

// Network status listeners
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    console.log('Network connection restored');
    initializeFirestoreConnection();
  });

  window.addEventListener('offline', () => {
    console.log('Network connection lost');
    isOnline = false;
    disableNetwork(db);
  });
}
