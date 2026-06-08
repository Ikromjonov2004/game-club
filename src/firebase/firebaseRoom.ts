import { collection, addDoc, query, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp, getDoc } from "firebase/firestore";
import { db } from "./firebase.config";
import { TRoom } from "@/types/room";
import { FullRoomType } from "@/types/types";
import { initializeFirestoreConnection, checkConnectionStatus } from "./firebaseUtils";

export const createRoom = async (room: TRoom) => {

    return addDoc(collection(db, "rooms"), {
        price: room.price,
        name: room.name,
        isVip: room.isVip ?? false,
        isBusy: false,
        sessionId: null,
    });
};

export const getRoom = function (fn: (room: FullRoomType[]) => void) {
    const q = query(collection(db, "rooms"));

    return onSnapshot(q, (snapshot) => {
        const rooms: FullRoomType[] = snapshot.docs.map((r) => {
            const data = r.data() as Omit<FullRoomType, "id"> & { isVip?: boolean };
            return {
                id: r.id,
                ...data,
                isVip: data.isVip ?? false,
            };
        });
        fn(rooms);
    });
};

export const deleteRoom = async function (roomId: string) {
    try {
        // Check connection and attempt to reconnect if needed
        if (!checkConnectionStatus()) {
            await initializeFirestoreConnection();
        }

        return await deleteDoc(doc(db, "rooms", roomId));
    } catch (error) {
        console.error("Error deleting room:", error);
        throw error;
    }
};

export const updateRoom = async function (roomId: string, room: TRoom) {
    try {
        // Check connection and attempt to reconnect if needed
        if (!checkConnectionStatus()) {
            await initializeFirestoreConnection();
        }

        return await updateDoc(doc(db, "rooms", roomId), {
            price: room.price,
            name: room.name,
            isVip: room.isVip ?? false,
        });
    } catch (error) {
        console.error("Error updating room:", error);
        throw error;
    }
};

export const startSession = async function (roomId: string, diseasePrice?: number, patientId?: string) {
    try {
        // Check connection and attempt to reconnect if needed
        if (!checkConnectionStatus()) {
            await initializeFirestoreConnection();
        }

        const price = diseasePrice ?? 0;
        const sessionRef = await addDoc(collection(db, "sessions"), {
            roomId: roomId,
            patientId: patientId || null,
            startedAt: serverTimestamp(),
            endedAt: null,
            durationMinutes: null,
            totalAmount: price,
            diseasePrice: price,
        });

        // Update room to mark it as busy
        await updateDoc(doc(db, "rooms", roomId), {
            isBusy: true,
            sessionId: sessionRef.id,
            sessionStartedAt: serverTimestamp(),
        });

        return sessionRef;
    } catch (error) {
        console.error("Error starting session:", error);
        throw error;
    }
};

export const deleteSession = async function (sessionId: string) {
    try {
        // Check connection and attempt to reconnect if needed
        if (!checkConnectionStatus()) {
            await initializeFirestoreConnection();
        }

        return await deleteDoc(doc(db, "sessions", sessionId));
    } catch (error) {
        console.error("Error deleting session:", error);
        throw error;
    }
};

export const endSession = async function (roomId: string, sessionId: string) {
    try {
        // Check connection and attempt to reconnect if needed
        if (!checkConnectionStatus()) {
            await initializeFirestoreConnection();
        }

        const sessionSnap = await getDoc(doc(db, "sessions", sessionId));
        const sessionData = sessionSnap.data() as { startedAt?: { toDate: () => Date }; diseasePrice?: number; totalAmount?: number } | undefined;

        const startedAtDate = sessionData?.startedAt?.toDate?.();
        if (!startedAtDate) {
            throw new Error("Session startedAt topilmadi");
        }

        const now = new Date();
        const diffMs = Math.max(0, now.getTime() - startedAtDate.getTime());
        const minutes = Math.max(1, Math.ceil(diffMs / (60 * 1000)));
        const totalAmount = sessionData?.diseasePrice ?? sessionData?.totalAmount ?? 0;

        await updateDoc(doc(db, "sessions", sessionId), {
            endedAt: serverTimestamp(),
            durationMinutes: minutes,
            totalAmount,
        });

        // Update room to mark it as available
        await updateDoc(doc(db, "rooms", roomId), {
            isBusy: false,
            sessionId: null,
            sessionStartedAt: null,
        });

        return {
            durationMinutes: minutes,
            totalAmount,
        };
    } catch (error) {
        console.error("Error ending session:", error);
        throw error;
    }
};