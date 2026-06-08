"use client";

import { deleteSession } from "@/firebase/firebaseRoom";

export const useDeleteSession = () => {
  const deleteSessionFn = async function (sessionId: string) {
    return deleteSession(sessionId);
  };

  return {
    deleteSession: deleteSessionFn,
  };
};
