import { collection, addDoc, query, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp, getDocs } from "firebase/firestore";
import { db } from "./firebase.config";
import { TPatient } from "@/types/patient";
import { initializeFirestoreConnection, checkConnectionStatus } from "./firebaseUtils";

export const createPatient = async (patient: TPatient) => {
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

    return await addDoc(collection(db, "patients"), patientData);
  } catch (error) {
    console.error("Error creating patient:", error);
    throw error;
  }
};

export const getPatients = function(fn: (patients: (TPatient & { id: string })[]) => void) {
  const q = query(collection(db, "patients"));

  return onSnapshot(q, (snapshot) => {
    const patients = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as TPatient) }));
    fn(patients);
  }, (error) => {
    console.error('Firestore patients snapshot error:', error);
    // Attempt to reconnect on error
    initializeFirestoreConnection();
  });
};

export const deletePatient = async function(patientId: string) {
  try {
    // Check connection and attempt to reconnect if needed
    if (!checkConnectionStatus()) {
      await initializeFirestoreConnection();
    }
    
    return await deleteDoc(doc(db, "patients", patientId));
  } catch (error) {
    console.error("Error deleting patient:", error);
    throw error;
  }
};

export const updatePatient = async function(patientId: string, patient: TPatient) {
  try {
    // Check connection and attempt to reconnect if needed
    if (!checkConnectionStatus()) {
      await initializeFirestoreConnection();
    }
    
    return await updateDoc(doc(db, "patients", patientId), {
      ...patient,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating patient:", error);
    throw error;
  }
};

// Function to link patient to session
export const linkPatientToSession = async (sessionId: string, patientId: string) => {
  try {
    // Check connection and attempt to reconnect if needed
    if (!checkConnectionStatus()) {
      await initializeFirestoreConnection();
    }
    
    return await updateDoc(doc(db, "sessions", sessionId), {
      patientId: patientId,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error linking patient to session:", error);
    throw error;
  }
};

// Function to get patient sessions
export const getPatientSessions = async (patientId: string) => {
  try {
    // Check connection and attempt to reconnect if needed
    if (!checkConnectionStatus()) {
      await initializeFirestoreConnection();
    }
    
    const q = query(collection(db, "sessions"));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as any) }))
      .filter(session => session.patientId === patientId);
  } catch (error) {
    console.error("Error getting patient sessions:", error);
    throw error;
  }
};
