import { collection, onSnapshot, orderBy, query, limit, where, Timestamp, getDocs, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase.config";
import { initializeFirestoreConnection, checkConnectionStatus } from "./firebaseUtils";

export type SessionDoc = {
  roomId: string;
  patientId?: string;
  startedAt: any;
  endedAt: any;
  durationMinutes: number | null;
  totalAmount: number | null;
  ratePerMinute: number | null;
  discountAmount?: number | null;
  finalAmount?: number | null;
  paymentMethod?: "cash" | "click" | "payme" | "card" | null;
  paidAmount?: number | null;
  paidAt?: any;
};

export const getSessions = (fn: (sessions: (SessionDoc & { id: string })[]) => void) => {
  // Initialize connection if needed
  if (!checkConnectionStatus()) {
    initializeFirestoreConnection();
  }

  const q = query(collection(db, "sessions"), orderBy("startedAt", "desc"), limit(100));

  return onSnapshot(q, (snapshot) => {
    const sessions = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as SessionDoc) }));
    fn(sessions);
  }, (error) => {
    console.error('Firestore sessions snapshot error:', error);
    // Attempt to reconnect on error
    initializeFirestoreConnection();
  });
};

export const getTodaySessionsOnce = async () => {
  try {
    // Check connection and attempt to reconnect if needed
    if (!checkConnectionStatus()) {
      await initializeFirestoreConnection();
    }
    
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const startTs = Timestamp.fromDate(start);

    const q = query(collection(db, "sessions"), where("startedAt", ">=", startTs));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as SessionDoc) }));
  } catch (error) {
    console.error("Error getting today sessions:", error);
    throw error;
  }
};

export const getSessionsFromDateOnce = async (startDate: Date) => {
  try {
    // Check connection and attempt to reconnect if needed
    if (!checkConnectionStatus()) {
      await initializeFirestoreConnection();
    }
    
    const start = new Date(startDate);
    const startTs = Timestamp.fromDate(start);
    const q = query(collection(db, "sessions"), where("startedAt", ">=", startTs));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as SessionDoc) }));
  } catch (error) {
    console.error("Error getting sessions from date:", error);
    throw error;
  }
};

export const markSessionPaid = async (
  sessionId: string,
  payload: { paymentMethod: "cash" | "click" | "payme" | "card"; paidAmount: number; discountAmount?: number; totalAmount?: number | null }
) => {
  try {
    // Check connection and attempt to reconnect if needed
    if (!checkConnectionStatus()) {
      await initializeFirestoreConnection();
    }
    
    const total = typeof payload.totalAmount === "number" ? payload.totalAmount : null;
    const discount = typeof payload.discountAmount === "number" ? payload.discountAmount : 0;
    const finalAmount = typeof total === "number" ? Math.max(0, total - Math.max(0, discount)) : null;

    return updateDoc(doc(db, "sessions", sessionId), {
      paymentMethod: payload.paymentMethod,
      paidAmount: payload.paidAmount,
      discountAmount: discount,
      finalAmount,
      paidAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error marking session paid:", error);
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
