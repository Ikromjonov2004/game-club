"use client";

import { ClinicSessions } from "@/components/common/ClinicSessions/ClinicSessions";
import { useLanguage } from "@/hooks/useLanguage";

export default function CosmetologySessionsPage() {
  const { t } = useLanguage();
  return <ClinicSessions clinicType="cosmetology" clinicTitle={t('cosmetology')} />;
}
