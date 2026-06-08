"use client";

import { ClinicSessions } from "@/components/common/ClinicSessions/ClinicSessions";
import { useLanguage } from "@/hooks/useLanguage";

export default function DentalSessionsPage() {
  const { t } = useLanguage();
  return <ClinicSessions clinicType="dental" clinicTitle={t('dental')} />;
}
