"use client";

import { useEffect, useMemo, useState } from "react";
import { getSessionsFromDateOnce } from "@/firebase/firebaseSessions";
import { Spinner } from "@/components/ui/spinner";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";
import { useGetRooms } from "@/hooks/useGetRooms";
import { useGetPatients } from "@/hooks/useGetPatients";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  Users,
  Calendar,
  Coins,
  Printer,
  Stethoscope,
  CreditCard,
  Building,
  Activity,
  Download
} from "lucide-react";
import { formatPrice } from "@/data/dentalServices";

export default function ReportsPage() {
  const { settings, t } = useAppSettings();
  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState<any[]>([]);
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("daily");
  const { rooms } = useGetRooms();
  const { patients } = useGetPatients();

  useEffect(() => {
    if (settings.role !== "admin") {
      setLoading(false);
      return;
    }

    const start = new Date();
    start.setHours(0, 0, 0, 0);
    if (period === "weekly") {
      start.setDate(start.getDate() - 6);
    }
    if (period === "monthly") {
      start.setDate(start.getDate() - 29);
    }

    setLoading(true);
    getSessionsFromDateOnce(start)
      .then((rows) => setSessions(rows))
      .finally(() => setLoading(false));
  }, [settings.role, period]);

  const stats = useMemo(() => {
    const ended = sessions.filter((s) => typeof s.durationMinutes === "number" || s.endedAt);
    const totalAmount = ended.reduce((acc, s) => acc + (typeof s.finalAmount === "number" ? s.finalAmount : (s.totalAmount ?? 0)), 0);
    const totalMinutes = ended.reduce((acc, s) => acc + (s.durationMinutes ?? 0), 0);

    // To'lov turlari bo'yicha
    const payments = {
      cash: 0,
      card: 0,
      electronic: 0 // click, payme
    };

    ended.forEach(s => {
      const amount = typeof s.finalAmount === "number" ? s.finalAmount : (s.totalAmount ?? 0);
      if (s.paymentMethod === "cash") payments.cash += amount;
      else if (s.paymentMethod === "card") payments.card += amount;
      else if (["click", "payme"].includes(s.paymentMethod)) payments.electronic += amount;
    });

    return {
      count: ended.length,
      totalAmount,
      totalMinutes,
      payments
    };
  }, [sessions]);

  const roomNameById = useMemo(() => {
    return new Map(rooms.map((r) => [r.id, r.name] as const));
  }, [rooms]);

  const patientById = useMemo(() => {
    return new Map(patients.map((p) => [p.id, p] as const));
  }, [patients]);

  const treatmentsBreakdown = useMemo(() => {
    const ended = sessions.filter((s) => typeof s.durationMinutes === "number" || s.endedAt);
    const map = new Map<string, { name: string; count: number; amount: number }>();

    for (const s of ended) {
      const patient = s.patientId ? patientById.get(s.patientId) : null;
      const treatmentName = patient?.diseaseType || t("unknown_treatment");

      const cur = map.get(treatmentName) ?? { name: treatmentName, count: 0, amount: 0 };
      cur.count += 1;
      cur.amount += typeof s.finalAmount === "number" ? s.finalAmount : (s.totalAmount ?? 0);
      map.set(treatmentName, cur);
    }

    return Array.from(map.values()).sort((a, b) => b.amount - a.amount);
  }, [sessions, patientById]);

  const byRoom = useMemo(() => {
    const ended = sessions.filter((s) => typeof s.durationMinutes === "number" || s.endedAt);
    const map = new Map<string, { roomId: string; count: number; minutes: number; amount: number }>();

    for (const s of ended) {
      const roomId = s.roomId || "unknown";
      const cur = map.get(roomId) ?? { roomId, count: 0, minutes: 0, amount: 0 };
      cur.count += 1;
      cur.minutes += s.durationMinutes ?? 0;
      cur.amount += typeof s.finalAmount === "number" ? s.finalAmount : (s.totalAmount ?? 0);
      map.set(roomId, cur);
    }
    return Array.from(map.values()).sort((a, b) => b.amount - a.amount);
  }, [sessions]);

  const handleCsvDownload = () => {
    if (sessions.length === 0) return;

    // Prepare CSV data
    const header = [
      t("patient_name"),
      t("disease_type"),
      t("session_started_at"),
      t("session_end_time"),
      t("duration"),
      t("payment_method"),
      t("report_total_amount")
    ];

    const rows = sessions.map(s => {
      const patient = s.patientId ? patientById.get(s.patientId) : null;
      const startedAt = s.startedAt?.toDate?.() ? s.startedAt.toDate().toLocaleString('uz-UZ') : "-";
      const endedAt = s.endedAt?.toDate?.() ? s.endedAt.toDate().toLocaleString('uz-UZ') : "-";
      
      return [
        patient ? `${patient.firstName} ${patient.lastName}` : t("patient_none"),
        patient?.diseaseType || t("unknown_treatment"),
        startedAt,
        endedAt,
        s.durationMinutes || 0,
        s.paymentMethod || "-",
        typeof s.finalAmount === "number" ? s.finalAmount : (s.totalAmount ?? 0)
      ];
    });

    const csvContent = [
      header.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    // Create download link
    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `hisobot_${period}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  if (settings.role !== "admin") {
    return (
      <div className="max-w-xl p-6">
        <h1 className="text-2xl font-semibold mb-4">{t("reports")}</h1>
        <Card className="bg-red-50 border-red-200">
          <CardContent className="pt-6">
            <p className="text-red-800 font-medium">{t("report_admin_required")}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) return <Spinner />;

  return (
    <div className="flex flex-col gap-6 p-1 sm:p-4 print:p-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("reports")}</h1>
          <p className="text-muted-foreground">{t("report_desc")}</p>
        </div>
        <div className="flex gap-2 print:hidden w-full sm:w-auto">
          <Button variant="outline" onClick={handlePrint} className="gap-2 flex-1 sm:flex-none">
            <Printer className="w-4 h-4" />
            {t("report_print")}
          </Button>
          <div className="flex bg-muted p-1 rounded-lg">
            <Button
              size="sm"
              variant={period === "daily" ? "default" : "ghost"}
              onClick={() => setPeriod("daily")}
              className="text-xs px-3"
            >
              {t("report_daily")}
            </Button>
            <Button
              size="sm"
              variant={period === "weekly" ? "default" : "ghost"}
              onClick={() => setPeriod("weekly")}
              className="text-xs px-3"
            >
              {t("report_weekly")}
            </Button>
            <Button
              size="sm"
              variant={period === "monthly" ? "default" : "ghost"}
              onClick={() => setPeriod("monthly")}
              className="text-xs px-3"
            >
              {t("report_monthly")}
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("report_total_amount")}</CardTitle>
            <Coins className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{formatPrice(stats.totalAmount)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <TrendingUp className="h-3 w-3 inline mr-1 text-green-500" />
              {period === "daily" ? t("report_income_today") : t("report_income_period")}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("report_total_sessions")}</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.count} {t("unit_ta") || "ta"}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {t("report_patients_served")}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("report_average_per_patient")}</CardTitle>
            <Activity className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.count > 0 ? formatPrice(Math.round(stats.totalAmount / stats.count)) : 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{t("report_avg_note")}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("report_total_time")}</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.floor(stats.totalMinutes / 60)} {t("hour") || "soat"} {stats.totalMinutes % 60} {t("minute") || "daqiqa"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{t("report_total_time_note")}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Treatment Breakdown */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-primary" />
              <CardTitle>{t("report_treatments_title")}</CardTitle>
            </div>
            <CardDescription>{t("report_treatments_desc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {treatmentsBreakdown.slice(0, 6).map((item, idx) => {
                const percentage = stats.totalAmount > 0 ? (item.amount / stats.totalAmount) * 100 : 0;
                return (
                  <div key={`treat-${idx}`} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-muted-foreground">{item.count} {t("unit_times") || "marta"} — {formatPrice(item.amount)}</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${Math.max(2, percentage)}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
              {treatmentsBreakdown.length === 0 && (
                <p className="text-center text-muted-foreground py-8 italic">{t("report_no_data")}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              <CardTitle>{t("report_payments_title")}</CardTitle>
            </div>
            <CardDescription>{t("report_payments_desc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm">{t("payment_cash")}</span>
                </div>
                <span className="font-semibold">{formatPrice(stats.payments.cash)}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm">{t("payment_card")}</span>
                </div>
                <span className="font-semibold">{formatPrice(stats.payments.card)}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span className="text-sm">{t("electronic_payment") || "Elektron (Click/Payme)"}</span>
                </div>
                <span className="font-semibold">{formatPrice(stats.payments.electronic)}</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1 font-medium">{t("report_total_amount")}</p>
                <p className="text-2xl font-bold text-primary">{formatPrice(stats.totalAmount)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Room Breakdown Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5 text-primary" />
              <CardTitle>{t("report_details_by_room")}</CardTitle>
            </div>
            <CardDescription>{t("report_details_desc")}</CardDescription>
          </div>
          <Button variant="ghost" size="sm" className="print:hidden" onClick={handleCsvDownload}>
            <Download className="w-4 h-4 mr-2" />
            {t("report_csv_download")}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[250px] font-bold">{t("room_name")}</TableHead>
                  <TableHead className="text-center font-bold">{t("report_total_sessions")}</TableHead>
                  <TableHead className="text-center font-bold">{t("report_total_minutes")}</TableHead>
                  <TableHead className="text-right font-bold w-[200px]">{t("report_total_amount")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {byRoom.map((r, index) => (
                  <TableRow key={r.roomId || `room-${index}`}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono text-[10px] uppercase">{t("room_label") || "Room"}</Badge>
                        {roomNameById.get(r.roomId) ?? (r.roomId === "unknown" ? t("unknown_room") : r.roomId)}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{r.count}</TableCell>
                    <TableCell className="text-center">{r.minutes}</TableCell>
                    <TableCell className="text-right font-bold text-green-700">
                      {formatPrice(r.amount)}
                    </TableCell>
                  </TableRow>
                ))}
                {byRoom.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground italic">
                      {t("report_no_data")}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


