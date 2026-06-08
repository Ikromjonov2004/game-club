"use client";

import { ClinicSessions } from "@/components/common/ClinicSessions/ClinicSessions";
import { useLanguage } from "@/hooks/useLanguage";

export default function LorSessionsPage() {
  const { t } = useLanguage();
  return <ClinicSessions clinicType="lor" clinicTitle={t('lor')} />;
}
