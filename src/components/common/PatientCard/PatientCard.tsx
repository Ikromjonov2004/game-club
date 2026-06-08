"use client";

import { PatientWithId } from "@/types/patient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Edit, Trash2, PlayCircle, StopCircle, User, FileText } from "lucide-react";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";
import { useState } from "react";
import { useGetSessions } from "@/hooks/useGetSessions";
import { useGetRooms } from "@/hooks/useGetRooms";
import { startSession, endSession } from "@/firebase/firebaseRoom";
import { deletePatient } from "@/firebase/firebasePatients";
import { toast } from "@/lib/toast";
import { formatPrice } from "@/data/dentalServices";

interface PatientCardProps {
  patient: PatientWithId;
  onEdit: (patient: PatientWithId) => void;
  onDelete: (patientId: string) => void;
}

function formatTime(ts: any, language: string) {
  const d = ts?.toDate?.() as Date | undefined;
  if (!d) return "-";
  const locale = language === "uz" ? "uz-UZ" : language === "ru" ? "ru-RU" : "en-US";
  return d.toLocaleString(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function PatientCard({ patient, onEdit, onDelete }: PatientCardProps) {
  const { t, settings } = useAppSettings();
  const { sessions } = useGetSessions();
  const { rooms } = useGetRooms();
  const [loading, setLoading] = useState(false);

  // Find active session for this patient
  const activeSession = sessions.find(s => s.patientId === patient.id && !s.endedAt);
  const patientSessions = sessions.filter(s => s.patientId === patient.id);

  const handleStartSession = async () => {
    if (activeSession) {
      toast({
        title: t("error"),
        description: t("toast_active_session_exists"),
      });
      return;
    }

    setLoading(true);
    try {
      // Find first available room
      const availableRoom = rooms.find(room => !room.isBusy);
      if (!availableRoom) {
        toast({
          title: t("error"),
          description: t("toast_no_free_room"),
        });
        return;
      }

      await startSession(availableRoom.id, patient.diseasePrice || 0, patient.id);
      toast({
        title: t("toast_session_started"),
        description: `${patient.firstName} ${patient.lastName} ${t("toast_session_started_for")}`,
      });   
    } catch (error) {
      toast({
        title: t("error"),
        description: t("form_save_error"),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEndSession = async () => {
    if (!activeSession) return;

    setLoading(true);
    try {
      // Find the room for this session
      const sessionRoom = rooms.find(room => room.sessionId === activeSession.id);
      if (!sessionRoom) {
        toast({
          title: t("error"),
          description: t("toast_room_not_found"),
        });
        return;
      }

      await endSession(sessionRoom.id, activeSession.id);
      toast({
        title: t("toast_session_ended"),
        description: `${patient.firstName} ${patient.lastName} ${t("toast_session_ended_for")}`,
      });
    } catch (error) {
      toast({
        title: t("error"),
        description: t("form_save_error"),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCard = () => {
    const cardContent = `
BEMOR KARTASI / PATIENT CARD
---------------------------
Ism: ${patient.firstName} ${patient.lastName}
Yosh: ${patient.age}
Kasallik turi: ${patient.diseaseType}
Narxi: ${patient.diseasePrice || 0} ${t("currency")}
Navbatdagi qabul: ${patient.appointmentDate || "-"}
Izohlar: ${patient.notes || "-"}

Sessiyalar tarixi:
---------------------------
${patientSessions.map((s, idx) => `
${idx + 1}. Sana: ${formatTime(s.startedAt, settings.language)}
   Davomiyligi: ${s.durationMinutes || 0} daqiqa
   Summa: ${s.totalAmount || 0} ${t("currency")}
`).join('\n')}
    `.trim();

    const blob = new Blob([cardContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `bemor_${patient.firstName}_${patient.lastName}.txt`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = async () => {
    if (!confirm(`${patient.firstName} ${patient.lastName} ${t("confirm_patient_delete")}`)) {
      return;
    }

    setLoading(true);
    try {
      await deletePatient(patient.id);
      onDelete(patient.id);
      toast({
        title: t("toast_room_deleted"),
        description: `${patient.firstName} ${patient.lastName}`,
      });
    } catch (error) {
      toast({
        title: t("error"),
        description: t("form_save_error"),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5" />
            <span>{patient.firstName} {patient.lastName}</span>
          </div>
          <div className="flex gap-1 items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownloadCard}
              className="h-8 w-8 p-0 text-blue-600 hover:text-blue-800"
              title={t("help_manual")}
            >
              <FileText className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              disabled={loading}
              className="h-8 w-8 p-0 text-red-600 hover:text-red-800"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Bemor asosiy ma'lumotlari */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{t("age")}:</span>
            <span>{patient.age} {t("age_unit")}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{t("appointment_date")}:</span>
            <span>{patient.appointmentDate || "-"}</span>
          </div>
        </div>

        {/* Kasallik turi */}
        <div className="text-sm">
          <span className="font-medium text-blue-600">{t("disease_type")}:</span>
          <p className="text-muted-foreground mt-1">{patient.diseaseType}</p>
        </div>

        {/* Kasallik narxi */}
        {patient.diseasePrice > 0 && (
          <div className="flex items-center gap-2 p-2 bg-green-50 border border-green-200 rounded-lg">
            <span className="text-sm font-medium text-green-700">{t("form_price_label")}</span>
            <span className="text-sm font-bold text-green-800">{formatPrice(patient.diseasePrice)}</span>
          </div>
        )}

        {/* Izohlar */}
        {patient.notes && (
          <div className="text-sm">
            <div className="flex items-center gap-2 mb-1">
              <FileText className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-600">{t("notes")}:</span>
            </div>
            <p className="text-muted-foreground bg-gray-50 p-3 rounded border-l-4 border-green-500">
              {patient.notes}
            </p>
          </div>
        )}

        {/* Sessiya ma'lumotlari */}
        <div className="border-t pt-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{t("total_sessions")}: {patientSessions.length}</span>
            </div>
            {activeSession && (
              <div className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                {t("active_session")}
              </div>
            )}
          </div>

          {activeSession ? (
            <div className="space-y-2">
              <div className="text-sm bg-blue-50 p-2 rounded">
                <div className="font-medium text-blue-800">{t("session_started_at")}:</div>
                <div className="text-blue-600">{formatTime(activeSession.startedAt, settings.language)}</div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleEndSession}
                  disabled={loading}
                  className="flex-1"
                  variant="destructive"
                >
                  <StopCircle className="h-4 w-4 mr-2" />
                  {t("end")}
                </Button>
                <Button
                  onClick={() => onEdit(patient)}
                  disabled={loading}
                  className="flex-1"
                  variant="outline"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  {t("edit")}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button
                onClick={handleStartSession}
                disabled={loading}
                className="flex-1"
              >
                <PlayCircle className="h-4 w-4 mr-2" />
                {t("session_start")}
              </Button>
              <Button
                onClick={() => onEdit(patient)}
                disabled={loading}
                className="flex-1"
                variant="outline"
              >
                <Edit className="h-4 w-4 mr-2" />
                {t("edit")}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
