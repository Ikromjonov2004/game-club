"use client";

import { useEffect, useState } from "react";
import { getSessions } from "@/firebase/firebaseSessions";

export type SessionRow = {
  id: string;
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

export const useGetSessions = () => {
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = getSessions((data) => {
      setSessions(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return { sessions, loading };
};
