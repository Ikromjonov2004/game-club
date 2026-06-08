"use client";

import { endSession as endSessionInDb } from "@/firebase/firebaseRoom";

export const useEndSession = () => {
  const endSession = async function (roomId: string, sessionId: string) {
    return endSessionInDb(roomId, sessionId);
  };

  return {
    endSession,
  };
};
