"use client";

import { linkPatientToSession } from "@/firebase/firebaseSessions";
import { toast } from "@/lib/toast";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

export const useLinkPatientToSession = () => {
  const { t } = useAppSettings();

  const linkPatient = async (sessionId: string, patientId: string) => {
    try {
      await linkPatientToSession(sessionId, patientId);
      toast({
        title: "Bemor sessiyaga ulandi",
        description: "Bemor muvaffaqiyatli sessiyaga bog'landi",
      });
    } catch (error) {
      console.error("Error linking patient to session:", error);
      toast({
        title: t("error"),
        description: "Bemorni sessiyaga ulashda xatolik",
      });
    }
  };

  return {
    linkPatient,
  };
};
