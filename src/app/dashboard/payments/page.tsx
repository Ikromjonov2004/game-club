"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  DollarSign, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Users,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Stethoscope,
  Ear,
  Microscope,
  Palette
} from "lucide-react";
import { CLINIC_MODULES } from "@/types/clinic";

// Mock data - real app da API dan keladi
const mockPayments = [
  {
    id: "1",
    patientId: "1",
    patientName: "Ali Karimov",
    clinicType: "dental",
    clinicName: "Stomatologiya",
    service: "Tish tozalish",
    amount: 150000,
    paymentMethod: "cash",
    status: "completed",
    date: "2024-01-19T14:30:00",
    invoiceNumber: "INV-001",
    notes: "Naqd to'lov"
  },
  {
    id: "2",
    patientId: "2",
    patientName: "Gulnora Toshmatova",
    clinicType: "lor",
    clinicName: "LOR",
    service: "Burun shilliq qavati yuvish",
    amount: 80000,
    paymentMethod: "card",
    status: "completed",
    date: "2024-01-19T10:45:00",
    invoiceNumber: "INV-002",
    notes: "Karta orqali to'lov"
  },
  {
    id: "3",
    patientId: "3",
    patientName: "Sardor Rahimov",
    clinicType: "uzi",
    clinicName: "UZI",
    service: "Qorin bo'shlig'i UZI",
    amount: 200000,
    paymentMethod: "click",
    status: "pending",
    date: "2024-01-18T16:15:00",
    invoiceNumber: "INV-003",
    notes: "Click orqali to'lov (kutilmoqda)"
  },
  {
    id: "4",
    patientId: "4",
    patientName: "Dilnoza Abdullayeva",
    clinicType: "cosmetology",
    clinicName: "Kosmetologiya",
    service: "Yuz tozalash",
    amount: 350000,
    paymentMethod: "cash",
    status: "failed",
    date: "2024-01-18T15:20:00",
    invoiceNumber: "INV-004",
    notes: "To'lov amalga oshmadi"
  }
];

const mockStats = {
  totalRevenue: mockPayments.filter(p => p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
  todayRevenue: 230000,
  thisMonthRevenue: 8750000,
  totalTransactions: mockPayments.length,
  completedTransactions: mockPayments.filter(p => p.status === "completed").length,
  pendingTransactions: mockPayments.filter(p => p.status === "pending").length,
  failedTransactions: mockPayments.filter(p => p.status === "failed").length
};

const getClinicIcon = (clinicType: string) => {
  switch (clinicType) {
    case "dental": return <Stethoscope className="h-4 w-4" />;
    case "lor": return <Ear className="h-4 w-4" />;
    case "uzi": return <Microscope className="h-4 w-4" />;
    case "cosmetology": return <Palette className="h-4 w-4" />;
    default: return <DollarSign className="h-4 w-4" />;
  }
};

const getPaymentMethodIcon = (method: string) => {
  switch (method) {
    case "cash": return <Banknote className="h-4 w-4" />;
    case "card": return <CreditCard className="h-4 w-4" />;
    case "click": return <Smartphone className="h-4 w-4" />;
    default: return <DollarSign className="h-4 w-4" />;
  }
};

const getPaymentMethodName = (method: string) => {
  switch (method) {
    case "cash": return "Naqd pul";
    case "card": return "Plastik karta";
    case "click": return "Click";
    default: return method;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="bg-green-100 text-green-800">To'langan</Badge>;
    case "pending":
      return <Badge className="bg-yellow-100 text-yellow-800">Kutilmoqda</Badge>;
    case "failed":
      return <Badge className="bg-red-100 text-red-800">Amalga oshmadi</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case "pending":
      return <Clock className="h-4 w-4 text-yellow-600" />;
    case "failed":
      return <XCircle className="h-4 w-4 text-red-600" />;
    default:
      return <DollarSign className="h-4 w-4 text-gray-600" />;
  }
};

import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

export default function PaymentsPage() {
  const { t, searchQuery, setSearchQuery } = useAppSettings();
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedClinic, setSelectedClinic] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredPayments = mockPayments.filter(payment => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = !query || 
      payment.patientName.toLowerCase().includes(query) ||
      payment.service.toLowerCase().includes(query) ||
      payment.invoiceNumber.toLowerCase().includes(query);
    
    const matchesClinic = selectedClinic === "all" || payment.clinicType === selectedClinic;
    const matchesStatus = selectedStatus === "all" || payment.status === selectedStatus;
    
    return matchesSearch && matchesClinic && matchesStatus;
  });

  const handleExport = () => {
    if (filteredPayments.length === 0) return;

    const header = [
      t("patient_name"),
      t("clinic"),
      t("services"),
      t("price"),
      t("payment_method"),
      t("rooms_status_col"),
      t("appointment_date"),
      "Invoice"
    ];

    const rows = filteredPayments.map(p => [
      p.patientName,
      p.clinicName,
      p.service,
      p.amount,
      getPaymentMethodName(p.paymentMethod),
      p.status === "completed" ? t("paid") : p.status === "pending" ? t("pending") : t("cancelled"),
      formatDate(p.date),
      p.invoiceNumber
    ]);

    const csvContent = [
      header.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `tolovlar_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('uz-UZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">{t('payment')}</h1>
          <p className="text-gray-600">Barcha klinikalar to'lovlar tarixi</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Yangi to'lov
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Yangi to'lov qo'shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <select className="w-full p-2 border rounded-lg">
                <option value="">{t('patient_none')}</option>
                <option value="1">Ali Karimov</option>
                <option value="2">Gulnora Toshmatova</option>
                <option value="3">Sardor Rahimov</option>
                <option value="4">Dilnoza Abdullayeva</option>
              </select>
              <select className="w-full p-2 border rounded-lg">
                <option value="">{t('payment_method')}</option>
                <option value="cash">{t('payment_cash')}</option>
                <option value="card">{t('payment_card')}</option>
                <option value="click">Click</option>
              </select>
              <Input type="number" placeholder={`${t('payment_amount')} (${t('currency')})`} />
              <Input placeholder={t('disease_type')} />
              <textarea 
                placeholder={t('notes')} 
                className="w-full p-2 border rounded-lg resize-none h-20"
              />
              <div className="flex gap-2">
                <Button className="flex-1">{t('save')}</Button>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                  {t('cancel')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistika kartalari */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('report_total_amount')}</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {mockStats.totalRevenue.toLocaleString('uz-UZ')} {t('currency')}
            </div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+22% {t('growth')}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('report_income_today')}</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {mockStats.todayRevenue.toLocaleString('uz-UZ')} {t('currency')}
            </div>
            <p className="text-xs text-gray-600">Bugun tushgan daromad</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('monthlyRevenue')}</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {mockStats.thisMonthRevenue.toLocaleString('uz-UZ')} {t('currency')}
            </div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-purple-600" />
              <span className="text-purple-600">+15% {t('growth')}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tranzaksiyalar</CardTitle>
            <CheckCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{mockStats.totalTransactions}</div>
            <div className="text-xs text-gray-600">
              {mockStats.completedTransactions} {t('paid')}, {mockStats.pendingTransactions} {t('pending')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Qidiruv va filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="To'lovlarni qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Barcha statuslar</option>
              <option value="completed">{t('paid')}</option>
              <option value="pending">{t('pending')}</option>
              <option value="failed">{t('cancelled')}</option>
            </select>
            <select 
              value={selectedClinic}
              onChange={(e) => setSelectedClinic(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Barcha klinikalar</option>
              {CLINIC_MODULES.map(clinic => (
                <option key={clinic.id} value={clinic.type}>
                  {clinic.title}
                </option>
              ))}
            </select>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" onClick={handleExport}>
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* To'lovlar ro'yxati */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            To'lovlar tarixi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPayments.map((payment) => (
              <div key={payment.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(payment.status)}
                      <h3 className="font-semibold text-lg">
                        {payment.patientName}
                      </h3>
                      {getStatusBadge(payment.status)}
                      <div className="flex items-center gap-1">
                        {getClinicIcon(payment.clinicType)}
                        <Badge variant="secondary" className="text-xs">
                          {payment.clinicName}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-blue-600">Xizmat:</span>
                        <span className="text-gray-700">{payment.service}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-green-600">Summa:</span>
                        <span className="text-gray-700 font-bold">
                          {payment.amount.toLocaleString('uz-UZ')} so'm
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(payment.date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getPaymentMethodIcon(payment.paymentMethod)}
                        <span className="text-gray-700">{getPaymentMethodName(payment.paymentMethod)}</span>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600">Invoice:</span>
                      <span className="text-sm text-blue-600 font-mono">{payment.invoiceNumber}</span>
                    </div>
                    
                    {payment.notes && (
                      <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                        <span className="font-medium">Izohlar:</span> {payment.notes}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    {payment.status === "pending" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Tasdiqlash
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <DollarSign className="h-3 w-3 mr-1" />
                      Qayta to'lov
                    </Button>
                    <Button size="sm" variant="outline">
                      <Users className="h-3 w-3 mr-1" />
                      Bemor
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredPayments.length === 0 && (
            <div className="text-center py-8">
              <DollarSign className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">To'lovlar topilmadi</h3>
              <p className="text-gray-500">
                {searchQuery ? "Qidiruv bo'yicha natija yo'q" : "Hozircha to'lovlar mavjud emas"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
