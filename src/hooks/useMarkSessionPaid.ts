"use client";

import { markSessionPaid } from "@/firebase/firebaseSessions";

export const useMarkSessionPaid = () => {
  const savePayment = async (
    sessionId: string,
    payload: { paymentMethod: "cash" | "click" | "payme" | "card"; paidAmount: number; discountAmount?: number; totalAmount?: number | null }
  ) => {
    return markSessionPaid(sessionId, payload);
  };

  return { savePayment };
};
