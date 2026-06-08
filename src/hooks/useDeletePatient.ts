"use client";

import { doc, deleteDoc } from "firebase/firestore";
import { db } from "@/firebase/firebase.config";
import { initializeFirestoreConnection, checkConnectionStatus } from "@/firebase/firebaseUtils";

export const useDeletePatient = () => {
  const deletePatient = async function (patientId: string) {
    try {
      console.log("Attempting to delete patient with ID:", patientId);
      
      // Check connection and attempt to reconnect if needed
      if (!checkConnectionStatus()) {
        console.log("Connection lost, attempting to reconnect...");
        await initializeFirestoreConnection();
      }
      
      const result = await deleteDoc(doc(db, "patients", patientId));
      console.log("Patient deleted successfully:", patientId);
      return result;
    } catch (error) {
      console.error("Error deleting patient:", error);
      console.error("Patient ID that failed to delete:", patientId);
      throw error;
    }
  };

  return {
    deletePatient,
  };
};
