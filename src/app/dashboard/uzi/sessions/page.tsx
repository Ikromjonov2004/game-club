"use client";

import { ClinicSessions } from "@/components/common/ClinicSessions/ClinicSessions";
import { useLanguage } from "@/hooks/useLanguage";

export default function UziSessionsPage() {
  const { t } = useLanguage();
  return <ClinicSessions clinicType="uzi" clinicTitle={t('uzi')} />;
}
