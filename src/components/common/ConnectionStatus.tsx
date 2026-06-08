'use client';

import { useEffect, useState } from 'react';
import { checkConnectionStatus } from '@/firebase/firebaseUtils';
import { Wifi, WifiOff } from 'lucide-react';

export const ConnectionStatus = () => {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const updateStatus = () => {
      setIsOnline(checkConnectionStatus() && navigator.onLine);
    };

    // Initial check
    updateStatus();

    // Listen for online/offline events
    const handleOnline = () => {
      setIsOnline(true);
      updateStatus();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Periodic status check
    const interval = setInterval(updateStatus, 5000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, []);

  if (isOnline) {
    return (
      <div className="flex items-center gap-2 text-green-600 text-sm">
        <Wifi className="w-4 h-4" />
        <span>Online</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-red-600 text-sm">
      <WifiOff className="w-4 h-4" />
      <span>Offline Mode</span>
    </div>
  );
};
