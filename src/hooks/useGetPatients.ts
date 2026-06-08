"use client";

import { useState, useEffect } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/firebase/firebase.config";
import { TPatient, PatientWithId } from "@/types/patient";

export const useGetPatients = () => {
  const [patients, setPatients] = useState<PatientWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "patients"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const patientsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        firstName: doc.data().firstName || "",
        lastName: doc.data().lastName || "",
        age: doc.data().age || 0,
        diseaseType: doc.data().diseaseType || "",
        diseasePrice: doc.data().diseasePrice || 0,
        appointmentDate: doc.data().appointmentDate || "",
        notes: doc.data().notes || "",
        createdAt: doc.data().createdAt || new Date(),
        updatedAt: doc.data().updatedAt || new Date(),
      })) as PatientWithId[];

      setPatients(patientsData);
      setLoading(false);
    }, (error) => {
      console.error("Error listening to patients:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { patients, loading };
};
