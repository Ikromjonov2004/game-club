"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  DollarSign,
  PlayCircle,
  StopCircle,
  Users,
  Timer,
  CheckCircle,
  XCircle,
  PauseCircle
} from "lucide-react";
import { useGetSessions } from "@/hooks/useGetSessions";
import { useGetPatients } from "@/hooks/useGetPatients";
import { useStartSession } from "@/hooks/useStartSession";
import { useEndSession } from "@/hooks/useEndSession";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/lib/toast";

interface ClinicSessionsProps {
  clinicType: "dental" | "lor" | "uzi" | "cosmetology";
  clinicTitle: string;
}

export function ClinicSessions({ clinicType, clinicTitle }: ClinicSessionsProps) {
  const { sessions, loading: sessionsLoading } = useGetSessions();
  const { patients, loading: patientsLoading } = useGetPatients();
  const { startSession } = useStartSession();
  const { endSession } = useEndSession();
  const { t, ratePerMinute } = useAppSettings();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [showStartDialog, setShowStartDialog] = useState(false);
  const [newSession, setNewSession] = useState({
    patientId: "",
    rate: ratePerMinute.toString(),
    notes: ""
  });

  const filteredSessions = sessions.filter(s => {
    // In a real app, you might filter by clinicType if sessions have that field
    // For now, let's assume all sessions are visible or filtered by roomId if linked to clinic
    const patient = patients.find(p => p.id === s.patientId);
    const searchMatch = !searchTerm || 
      patient?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient?.lastName.toLowerCase().includes(searchTerm.toLowerCase());
    
    return searchMatch;
  });

  const handleStartSession = async () => {
    if (!newSession.patientId) {
      toast({ title: "Xatolik", description: "Bemorni tanlang" });
      return;
    }

    try {
      // Use a default room for now, or find one based on clinicType
      const roomId = `room-${clinicType}-1`; 
      await startSession(roomId, parseInt(newSession.rate), newSession.patientId);
      setShowStartDialog(false);
      toast({ title: "Muvaffaqiyatli", description: "Sessiya boshlandi" });
    } catch (error) {
      toast({ title: "Xatolik", description: "Sessiyani boshlashda xatolik yuz berdi" });
    }
  };

  const handleEndSession = async (roomId: string, sessionId: string) => {
    try {
      await endSession(roomId, sessionId);
      toast({ title: "Muvaffaqiyatli", description: "Sessiya yakunlandi" });
    } catch (error) {
      toast({ title: "Xatolik", description: "Sessiyani yakunlashda xatolik yuz berdi" });
    }
  };

  const formatTime = (ts: any) => {
    const d = ts?.toDate?.() as Date | undefined;
    if (!d) return "-";
    return d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (ts: any) => {
    const d = ts?.toDate?.() as Date | undefined;
    if (!d) return "-";
    return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  if (sessionsLoading || patientsLoading) return <Spinner />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">{clinicTitle} - {t('sessions')}</h1>
          <p className="text-gray-600">Qabul jadvali va sessiyalarni boshqarish</p>
        </div>
        <Dialog open={showStartDialog} onOpenChange={setShowStartDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              {t('session_start')}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{t('session_start')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <select 
                className="w-full p-2 border rounded-lg"
                value={newSession.patientId}
                onChange={(e) => setNewSession({...newSession, patientId: e.target.value})}
              >
                <option value="">Bemorni tanlang</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>
                    {patient.firstName} {patient.lastName}
                  </option>
                ))}
              </select>
              <Input 
                type="number" 
                placeholder="Daqiqa narxi (so'm)" 
                value={newSession.rate}
                onChange={(e) => setNewSession({...newSession, rate: e.target.value})}
              />
              <textarea 
                placeholder="Izohlar" 
                className="w-full p-2 border rounded-lg resize-none h-20"
                value={newSession.notes}
                onChange={(e) => setNewSession({...newSession, notes: e.target.value})}
              />
              <div className="flex gap-2">
                <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={handleStartSession}>
                  <PlayCircle className="mr-2 h-4 w-4" />
                  {t('add')}
                </Button>
                <Button variant="outline" onClick={() => setShowStartDialog(false)}>
                  {t('cancel')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Sessiyalarni qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {t('sessions_list')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredSessions.map((session) => {
              const patient = patients.find(p => p.id === session.patientId);
              const isActive = !session.endedAt;
              
              return (
                <div key={session.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {isActive ? <PlayCircle className="h-4 w-4 text-green-600" /> : <CheckCircle className="h-4 w-4 text-blue-600" />}
                        <h3 className="font-semibold text-lg">
                          {patient ? `${patient.firstName} ${patient.lastName}` : "Bemor topilmadi"}
                        </h3>
                        <Badge className={isActive ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}>
                          {isActive ? t('active') : t('finished')}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span>Boshlangan: {formatTime(session.startedAt)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Timer className="h-4 w-4 text-gray-500" />
                          <span>Davomiyligi: {session.durationMinutes || "Davom etmoqda"} daqiqa</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span>Summa: {session.totalAmount ? `${session.totalAmount.toLocaleString('uz-UZ')} so'm` : "Hisoblanmoqda"}</span>
                        </div>
                      </div>
                      
                      <div className="mt-3 text-xs text-gray-500">
                        Sana: {formatDate(session.startedAt)}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      {isActive && (
                        <Button size="sm" className="bg-red-600 hover:bg-red-700" onClick={() => handleEndSession(session.roomId, session.id)}>
                          <StopCircle className="h-3 w-3 mr-1" />
                          {t('session_end')}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {filteredSessions.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">{t('not_found')}</h3>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
