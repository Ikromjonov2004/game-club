"use client";

import { collection, addDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase/firebase.config";
import { TPatient } from "@/types/patient";
import { initializeFirestoreConnection, checkConnectionStatus } from "@/firebase/firebaseUtils";

export const useSetPatients = () => {
  const setPatient = async function (patient: TPatient) {
    try {
      // Check connection and attempt to reconnect if needed
      if (!checkConnectionStatus()) {
        await initializeFirestoreConnection();
      }
      
      const patientData = {
        ...patient,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "patients"), patientData);
      console.log("Patient added successfully with ID:", docRef.id);
      return docRef.id;
    } catch (error) {
      console.error("Error adding patient:", error);
      throw error;
    }
  };

  const updatePatient = async function (patientId: string, patient: TPatient) {
    try {
      // Check connection and attempt to reconnect if needed
      if (!checkConnectionStatus()) {
        await initializeFirestoreConnection();
      }
      
      await updateDoc(doc(db, "patients", patientId), {
        ...patient,
        updatedAt: serverTimestamp(),
      });
      console.log("Patient updated successfully:", patientId);
    } catch (error) {
      console.error("Error updating patient:", error);
      throw error;
    }
  };

  return {
    setPatient,
    updatePatient,
  };
};
