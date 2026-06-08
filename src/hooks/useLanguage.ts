"use client";

import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

type Language = 'uz' | 'ru' | 'en';

export function useLanguage() {
  const { settings, setLanguage, t: tBase } = useAppSettings();

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  const t = (key: string): string => {
    return tBase(key);
  };

  const tDisease = (clinic: string, disease: string) => {
    return tBase(`diseases.${clinic}.${disease}`);
  };

  const tSymptom = (symptom: string) => {
    return tBase(`symptoms.${symptom}`);
  };

  const tTreatment = (treatment: string) => {
    return tBase(`treatments.${treatment}`);
  };

  const tLabTest = (test: string) => {
    return tBase(`labTests.${test}`);
  };

  const tPatientStatus = (status: string) => {
    return tBase(`patientStatus.${status}`);
  };

  return {
    language: settings.language,
    changeLanguage,
    t,
    tDisease,
    tSymptom,
    tTreatment,
    tLabTest,
    tPatientStatus
  };
}
