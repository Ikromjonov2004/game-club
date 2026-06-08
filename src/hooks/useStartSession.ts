"use client";

import { startSession as startSessionInDb } from "@/firebase/firebaseRoom";
import { toast } from "@/lib/toast";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

export const useStartSession = () => {
  const { t } = useAppSettings();

  const startSession = async function (roomId: string, ratePerMinute?: number, patientId?: string) {
    return startSessionInDb(roomId, ratePerMinute, patientId);
  };

  const startPatientSession = async (patientId: string, patientName: string, ratePerMinute: number = 250) => {
    try {
      // Find an available room (you'll need to implement this logic)
      // For now, we'll use a default room - you should replace this with actual room finding logic
      const defaultRoomId = "default-room";
      
      const sessionRef = await startSession(defaultRoomId, ratePerMinute, patientId);
      
      toast({
        title: "Sessiya boshlandi",
        description: `${patientName} uchun sessiya boshlandi`,
      });

      return sessionRef;
    } catch (error) {
      console.error("Error starting session:", error);
      toast({
        title: "Xatolik",
        description: "Sessiyani boshlashda xatolik",
      });
      return null;
    }
  };

  return {
    startSession,
    startPatientSession,
  };
};
