"use client";

import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/firebase/firebase.config";

export const useDeleteAllSessions = () => {
  const deleteAllSessions = async function () {
    try {
      const sessionsRef = collection(db, "sessions");
      const snapshot = await getDocs(sessionsRef);
      
      const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deletePromises);
      
      return { success: true, count: snapshot.docs.length };
    } catch (error) {
      console.error("Error deleting all sessions:", error);
      throw error;
    }
  };

  return {
    deleteAllSessions,
  };
};
