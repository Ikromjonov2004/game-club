"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  DollarSign,
  Clock,
  Activity,
  Target,
  PieChart,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

// Mock data - real app da API dan keladi
const mockAnalytics = {
  overview: {
    totalRevenue: 8750000,
    totalPatients: 245,
    totalSessions: 156,
    averageSessionValue: 56100,
    revenueGrowth: 22.5,
    patientGrowth: 15.3,
    sessionGrowth: 18.7
  },
  monthlyData: [
    { month: "Yanvar", revenue: 6500000, patients: 180, sessions: 120 },
    { month: "Fevral", revenue: 7200000, patients: 195, sessions: 135 },
    { month: "Mart", revenue: 8750000, patients: 245, sessions: 156 }
  ],
  topServices: [
    { name: "Tish tozalash", count: 45, revenue: 6750000, percentage: 28.9 },
    { name: "Plomba qo'yish", count: 38, revenue: 7600000, percentage: 24.4 },
    { name: "Implantatsiya", count: 12, revenue: 18000000, percentage: 7.7 },
    { name: "Tez yordam", count: 28, revenue: 4200000, percentage: 18.0 },
    { name: "Ortodontiya", count: 33, revenue: 6600000, percentage: 21.0 }
  ],
  patientStats: {
    newPatients: 45,
    returningPatients: 200,
    averageAge: 34,
    genderDistribution: { male: 45, female: 55 },
    topAgeGroups: [
      { range: "18-25", count: 35 },
      { range: "26-35", count: 78 },
      { range: "36-45", count: 65 },
      { range: "46-55", count: 42 },
      { range: "56+", count: 25 }
    ]
  },
  timeStats: {
    busiestHours: ["09:00-11:00", "14:00-16:00"],
    busiestDays: ["Dushanba", "Juma"],
    averageSessionDuration: 45,
    peakHourSessions: 12
  }
};

import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

export default function DentalAnalyticsPage() {
  const { t } = useAppSettings();
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('uz-UZ') + " " + t('currency');
  };

  const handleExport = () => {
    // Export summarized analytics data
    const header = [t("clinic"), t("monthlyRevenue"), t("totalPatients"), t("report_total_sessions")];
    const rows = mockAnalytics.monthlyData.map(d => [
      d.month,
      d.revenue,
      d.patients,
      d.sessions
    ]);

    const csvContent = [
      header.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `dental_analytics_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getGrowthIcon = (growth: number) => {
    return growth > 0 ? (
      <ArrowUpRight className="h-4 w-4 text-green-600" />
    ) : (
      <ArrowDownRight className="h-4 w-4 text-red-600" />
    );
  };

  const getGrowthColor = (growth: number) => {
    return growth > 0 ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">{t('dental')} - Analitika</h1>
          <p className="text-gray-600">Statistika va hisobotlar</p>
        </div>
        <div className="flex gap-2">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border rounded-lg"
          >
            <option value="week">{t('report_weekly')}</option>
            <option value="month">{t('report_monthly')}</option>
            <option value="quarter">Oxirgi chorak</option>
            <option value="year">Oxirgi yil</option>
          </select>
          <Button variant="outline" className="flex items-center gap-2" onClick={handleExport}>
            <Download className="h-4 w-4" />
            {t('report_csv_download')}
          </Button>
        </div>
      </div>

      {/* Umumiy ko'rsatkichlar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('report_total_amount')}</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {formatCurrency(mockAnalytics.overview.totalRevenue)}
            </div>
            <div className="flex items-center gap-1 text-xs">
              {getGrowthIcon(mockAnalytics.overview.revenueGrowth)}
              <span className={getGrowthColor(mockAnalytics.overview.revenueGrowth)}>
                {mockAnalytics.overview.revenueGrowth}% {t('growth')}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('totalPatients')}</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {mockAnalytics.overview.totalPatients}
            </div>
            <div className="flex items-center gap-1 text-xs">
              {getGrowthIcon(mockAnalytics.overview.patientGrowth)}
              <span className={getGrowthColor(mockAnalytics.overview.patientGrowth)}>
                {mockAnalytics.overview.patientGrowth}% {t('growth')}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('report_total_sessions')}</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {mockAnalytics.overview.totalSessions}
            </div>
            <div className="flex items-center gap-1 text-xs">
              {getGrowthIcon(mockAnalytics.overview.sessionGrowth)}
              <span className={getGrowthColor(mockAnalytics.overview.sessionGrowth)}>
                {mockAnalytics.overview.sessionGrowth}% {t('growth')}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('report_average_per_patient')}</CardTitle>
            <Target className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(mockAnalytics.overview.averageSessionValue)}
            </div>
            <p className="text-xs text-gray-600">{t('report_avg_note')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Oylik daromad grafigi */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Oylik daromad dinamikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAnalytics.monthlyData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span className="font-medium">{data.month}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600">
                      {formatCurrency(data.revenue)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {data.patients} bemor, {data.sessions} sessiya
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Xizmat turlari bo'yicha taqsimot
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAnalytics.topServices.map((service, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{service.name}</span>
                    <span className="text-sm text-gray-600">{service.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${service.percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{service.count} marta</span>
                    <span>{formatCurrency(service.revenue)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bemorlar statistikasi */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Bemorlar dinamikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div>
                  <div className="font-semibold text-green-800">Yangi bemorlar</div>
                  <div className="text-sm text-green-600">Bu oy qo'shilgan</div>
                </div>
                <div className="text-2xl font-bold text-green-800">
                  {mockAnalytics.patientStats.newPatients}
                </div>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <div>
                  <div className="font-semibold text-blue-800">Qaytgan bemorlar</div>
                  <div className="text-sm text-blue-600">Takror qabul</div>
                </div>
                <div className="text-2xl font-bold text-blue-800">
                  {mockAnalytics.patientStats.returningPatients}
                </div>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <div>
                  <div className="font-semibold text-purple-800">O'rtacha yoshi</div>
                  <div className="text-sm text-purple-600">Barcha bemorlar</div>
                </div>
                <div className="text-2xl font-bold text-purple-800">
                  {mockAnalytics.patientStats.averageAge}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Jinsiy taqsimot
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Erkaklar</span>
                <span className="font-bold text-blue-600">{mockAnalytics.patientStats.genderDistribution.male}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-600 h-3 rounded-full" 
                  style={{ width: `${mockAnalytics.patientStats.genderDistribution.male}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="font-medium">Ayollar</span>
                <span className="font-bold text-pink-600">{mockAnalytics.patientStats.genderDistribution.female}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-pink-600 h-3 rounded-full" 
                  style={{ width: `${mockAnalytics.patientStats.genderDistribution.female}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Vaqt statistikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="font-semibold text-orange-800 mb-1">Eng gavjum soatlar</div>
                <div className="text-sm text-orange-600">
                  {mockAnalytics.timeStats.busiestHours.join(", ")}
                </div>
              </div>
              
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="font-semibold text-purple-800 mb-1">Eng gavjum kunlar</div>
                <div className="text-sm text-purple-600">
                  {mockAnalytics.timeStats.busiestDays.join(", ")}
                </div>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="font-semibold text-green-800 mb-1">O'rt sessiya davomiyligi</div>
                <div className="text-sm text-green-600">
                  {mockAnalytics.timeStats.averageSessionDuration} daqiqa
                </div>
              </div>
              
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="font-semibold text-blue-800 mb-1">Pik soatdagi sessiyalar</div>
                <div className="text-sm text-blue-600">
                  {mockAnalytics.timeStats.peakHourSessions} ta
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
