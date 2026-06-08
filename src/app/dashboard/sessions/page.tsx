"use client";

import { useGetSessions } from "@/hooks/useGetSessions";
import { useGetRooms } from "@/hooks/useGetRooms";
import { useDeleteAllSessions } from "@/hooks/useDeleteAllSessions";
import { useDeleteSession } from "@/hooks/useDeleteSession";
import { useGetPatients } from "@/hooks/useGetPatients";
import { useLinkPatientToSession } from "@/hooks/useLinkPatientToSession";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Trash2, UserPlus, Calendar, Clock, User, Stethoscope, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";
import { useState } from "react";

function formatTime(ts: any) {
  const d = ts?.toDate?.() as Date | undefined;
  if (!d) return "-";
  return d.toLocaleString('uz-UZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatDuration(minutes: number | null, t: (key: string) => string): string {
  if (!minutes) return "-";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours} ${t("hour") || "soat"} ${mins} ${t("minute") || "daqiqa"}`;
  }
  return `${mins} ${t("minute") || "daqiqa"}`;
}

export default function SessionsPage() {
  const { sessions, loading } = useGetSessions();
  const { rooms } = useGetRooms();
  const { patients } = useGetPatients();
  const { deleteAllSessions } = useDeleteAllSessions();
  const { deleteSession } = useDeleteSession();
  const { linkPatient } = useLinkPatientToSession();
  const { t, searchQuery } = useAppSettings();
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const filteredSessions = sessions.filter((s) => {
    const patient = s.patientId ? patients.find(p => p.id === s.patientId) : null;
    const query = searchQuery.toLowerCase();
    
    // Filter by patient dropdown
    if (selectedPatient && s.patientId !== selectedPatient) return false;

    // Filter by search query
    if (query) {
      const patientName = patient ? `${patient.firstName} ${patient.lastName}`.toLowerCase() : "";
      const diseaseType = patient?.diseaseType?.toLowerCase() || "";
      const phone = patient?.phone || "";
      
      const matchesSearch = patientName.includes(query) || 
        diseaseType.includes(query) || 
        phone.includes(query);
        
      if (!matchesSearch) return false;
    }

    return true;
  });

  const roomNameById = new Map(rooms.map((r) => [r.id, r.name] as const));
  const patientNameById = new Map(patients.map((p) => [p.id, `${p.firstName} ${p.lastName}`] as const));

  const handleDeleteAllSessions = async () => {
    if (!confirm(t("delete_all_sessions_confirm"))) {
      return;
    }

    try {
      const result = await deleteAllSessions();
      alert(`${result.count} ${t("toast_all_sessions_deleted")}`);
    } catch (error) {
      alert(t("form_save_error"));
    }
  };

  const handleDeleteSession = async (sessionId: string) => {
    if (!confirm(t("delete_session_confirm"))) {
      return;
    }

    try {
      await deleteSession(sessionId);
      alert(t("toast_session_deleted"));
    } catch (error) {
      alert(t("form_save_error"));
    }
  };

  const handleLinkPatient = async (sessionId: string) => {
    if (!selectedPatient) {
      alert(t("link_patient_prompt"));
      return;
    }

    try {
      await linkPatient(sessionId, selectedPatient);
      setSelectedPatient(null);
    } catch (error) {
      console.error("Error linking patient:", error);
    }
  };

  const handleExport = () => {
    if (sessions.length === 0) return;

    const header = [
      t("patient_name"),
      t("disease_type"),
      t("age"),
      t("session_started_at"),
      t("session_end_time"),
      t("duration"),
      t("payment_amount"),
      t("rooms_status_col")
    ];

    const rows = sessions.map(s => {
      const patient = s.patientId ? patients.find(p => p.id === s.patientId) : null;
      return [
        patient ? `${patient.firstName} ${patient.lastName}` : t("patient_none"),
        patient?.diseaseType || "-",
        patient?.age || "-",
        formatTime(s.startedAt),
        formatTime(s.endedAt),
        s.durationMinutes || 0,
        s.totalAmount || 0,
        !s.endedAt ? t("active") : t("finished")
      ];
    });

    const csvContent = [
      header.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `sessiyalar_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <Spinner />;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">{t("sessions")}</h1>
        <div className="flex gap-3">
          <Button
            onClick={handleExport}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Activity className="w-4 h-4" />
            CSV
          </Button>
          <select
            value={selectedPatient || ""}
            onChange={(e) => setSelectedPatient(e.target.value || null)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">{t("all_patients")}</option>
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.firstName} {patient.lastName}
              </option>
            ))}
          </select>
          <Button
            onClick={handleDeleteAllSessions}
            variant="destructive"
            className="flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            {t("delete_all_sessions")}
          </Button>
        </div>
      </div>

      {/* Statistika kartalari */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{t("report_total_sessions")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{sessions.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 font-medium">{t("report_active_sessions")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {sessions.filter(s => !s.endedAt).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{t("report_daily")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {sessions.filter(s => {
                const today = new Date();
                const sessionDate = s.startedAt?.toDate?.();
                return sessionDate &&
                  sessionDate.getDate() === today.getDate() &&
                  sessionDate.getMonth() === today.getMonth() &&
                  sessionDate.getFullYear() === today.getFullYear();
              }).length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sessiyalar jadvali */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            {t("sessions_list")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">{t("patient_name")}</TableHead>
                <TableHead className="w-[150px]">{t("disease_type")}</TableHead>
                <TableHead className="w-[80px]">{t("age")}</TableHead>
                <TableHead className="w-[150px]">{t("session_started_at")}</TableHead>
                <TableHead className="w-[150px]">{t("session_end_time")}</TableHead>
                <TableHead className="w-[100px] text-right">{t("duration")}</TableHead>
                <TableHead className="w-[100px] text-right">{t("payment_amount")}</TableHead>
                <TableHead className="w-[80px] text-center">{t("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSessions.map((s) => {
                const patient = s.patientId ? patients.find(p => p.id === s.patientId) : null;
                const room = rooms.find(r => r.id === s.roomId);
                const isActive = !s.endedAt;

                return (
                  <TableRow key={s.id} className={isActive ? "bg-green-50" : ""}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-500" />
                        {patient ? (
                          <div>
                            <div className="font-semibold">{patient.firstName} {patient.lastName}</div>
                            <div className="text-xs text-gray-500">{patient.age} {t("age_unit") || "yosh"}</div>
                          </div>
                        ) : (
                          <span className="text-gray-400">{t("patient_none")}</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {patient?.diseaseType || "-"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-medium">{patient?.age || "-"}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-green-500" />
                        <span>{formatTime(s.startedAt)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-red-500" />
                        <span>{formatTime(s.endedAt)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-medium">
                        {formatDuration(s.durationMinutes, t)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-bold text-green-600">
                        {s.totalAmount ? `${s.totalAmount} ${t("currency") || "so'm"}` : "-"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={isActive ? "destructive" : "success"} className="w-fit">
                        {isActive ? t("active") : t("finished")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex gap-1 justify-center">
                        {!s.patientId && selectedPatient && (
                          <button
                            onClick={() => handleLinkPatient(s.id)}
                            className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                            title={t("link_patient")}
                          >
                            <UserPlus className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteSession(s.id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                          title={t("delete_session")}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {filteredSessions.length === 0 && (
            <div className="text-center py-10">
              <Activity className="h-12 w-12 mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-500">Sessiyalar topilmadi</h3>
              <p className="text-gray-400">Qidiruv bo'yicha natija yo'q</p>
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  );
}
