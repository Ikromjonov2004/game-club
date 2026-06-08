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
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Stethoscope,
  Ear,
  Microscope,
  Palette
} from "lucide-react";
import { CLINIC_MODULES } from "@/types/clinic";

// Mock data - real app da API dan keladi
const mockAppointments = [
  {
    id: "1",
    patientId: "1",
    patientName: "Ali Karimov",
    clinicType: "dental",
    clinicName: "Stomatologiya",
    service: "Tish tozalash",
    date: "2024-01-20",
    time: "14:00",
    duration: 30,
    status: "scheduled",
    phone: "+998901234567",
    email: "ali.karimov@email.com",
    notes: "Muntazam bemor"
  },
  {
    id: "2",
    patientId: "2",
    patientName: "Gulnora Toshmatova",
    clinicType: "lor",
    clinicName: "LOR",
    service: "Burun shilliq qavati yuvish",
    date: "2024-01-19",
    time: "10:30",
    duration: 20,
    status: "in-progress",
    phone: "+998933456789",
    email: "gulnora.t@email.com",
    notes: "Og'riq bor"
  },
  {
    id: "3",
    patientId: "3",
    patientName: "Sardor Rahimov",
    clinicType: "uzi",
    clinicName: "UZI",
    service: "Qorin bo'shlig'i UZI",
    date: "2024-01-18",
    time: "16:00",
    duration: 45,
    status: "completed",
    phone: "+998945678901",
    email: "sardor.r@email.com",
    notes: "Tekshiruv kerak"
  },
  {
    id: "4",
    patientId: "4",
    patientName: "Dilnoza Abdullayeva",
    clinicType: "cosmetology",
    clinicName: "Kosmetologiya",
    service: "Yuz tozalash",
    date: "2024-01-19",
    time: "15:00",
    duration: 60,
    status: "cancelled",
    phone: "+998956789012",
    email: "dilnoza.a@email.com",
    notes: "Oylik parvarish"
  }
];

const mockStats = {
  totalAppointments: mockAppointments.length,
  todayAppointments: 3,
  thisWeekAppointments: 8,
  completedAppointments: mockAppointments.filter(a => a.status === "completed").length,
  cancelledAppointments: mockAppointments.filter(a => a.status === "cancelled").length
};

const getClinicIcon = (clinicType: string) => {
  switch (clinicType) {
    case "dental": return <Stethoscope className="h-4 w-4" />;
    case "lor": return <Ear className="h-4 w-4" />;
    case "uzi": return <Microscope className="h-4 w-4" />;
    case "cosmetology": return <Palette className="h-4 w-4" />;
    default: return <Calendar className="h-4 w-4" />;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "scheduled":
      return <Badge className="bg-blue-100 text-blue-800">Rejalashtirilgan</Badge>;
    case "in-progress":
      return <Badge className="bg-green-100 text-green-800">Jarayonda</Badge>;
    case "completed":
      return <Badge className="bg-purple-100 text-purple-800">Tugagan</Badge>;
    case "cancelled":
      return <Badge className="bg-red-100 text-red-800">Bekor qilingan</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "scheduled":
      return <Calendar className="h-4 w-4 text-blue-600" />;
    case "in-progress":
      return <AlertCircle className="h-4 w-4 text-green-600" />;
    case "completed":
      return <CheckCircle className="h-4 w-4 text-purple-600" />;
    case "cancelled":
      return <XCircle className="h-4 w-4 text-red-600" />;
    default:
      return <Clock className="h-4 w-4 text-gray-600" />;
  }
};

export default function AppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedClinic, setSelectedClinic] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredAppointments = mockAppointments.filter(appointment => {
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.phone?.includes(searchTerm);
    
    const matchesClinic = selectedClinic === "all" || appointment.clinicType === selectedClinic;
    const matchesDate = !selectedDate || appointment.date === selectedDate;
    
    return matchesSearch && matchesClinic && matchesDate;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('uz-UZ', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">Qabul jadvali</h1>
          <p className="text-gray-600">Barcha klinikalar qabul jadvali</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Yangi qabul
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Yangi qabul qo'shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <select className="w-full p-2 border rounded-lg">
                <option value="">Bemorni tanlang</option>
                <option value="1">Ali Karimov</option>
                <option value="2">Gulnora Toshmatova</option>
                <option value="3">Sardor Rahimov</option>
                <option value="4">Dilnoza Abdullayeva</option>
              </select>
              <select className="w-full p-2 border rounded-lg">
                <option value="">Klinikani tanlang</option>
                {CLINIC_MODULES.map(clinic => (
                  <option key={clinic.id} value={clinic.type}>
                    {clinic.title}
                  </option>
                ))}
              </select>
              <Input type="date" placeholder="Sana" />
              <Input type="time" placeholder="Vaqt" />
              <Input type="number" placeholder="Davomiyligi (daqiqa)" />
              <Input placeholder="Xizmat turi" />
              <textarea 
                placeholder="Izohlar" 
                className="w-full p-2 border rounded-lg resize-none h-20"
              />
              <div className="flex gap-2">
                <Button className="flex-1">Saqlash</Button>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                  Bekor qilish
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistika kartalari */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami qabullar</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockStats.totalAppointments}</div>
            <p className="text-xs text-gray-600">Bu oy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bugungi qabullar</CardTitle>
            <AlertCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockStats.todayAppointments}</div>
            <p className="text-xs text-gray-600">1 ta faol</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Haftalik qabullar</CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{mockStats.thisWeekAppointments}</div>
            <p className="text-xs text-gray-600">+3 o'tgan haftaga</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tugagan</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockStats.completedAppointments}</div>
            <p className="text-xs text-gray-600">Muvaffaqiyatli</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bekor qilingan</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{mockStats.cancelledAppointments}</div>
            <p className="text-xs text-gray-600">Bekor qilingan</p>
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
                placeholder="Qabullarni qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Input 
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full md:w-auto"
            />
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
            <Button variant="outline">
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Qabullar ro'yxati */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Qabullar jadvali
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div key={appointment.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(appointment.status)}
                      <h3 className="font-semibold text-lg">
                        {appointment.patientName}
                      </h3>
                      {getStatusBadge(appointment.status)}
                      <div className="flex items-center gap-1">
                        {getClinicIcon(appointment.clinicType)}
                        <Badge variant="secondary" className="text-xs">
                          {appointment.clinicName}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(appointment.date)} - {appointment.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{appointment.duration} daqiqa</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-blue-600">Xizmat:</span>
                        <span className="text-gray-700">{appointment.service}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="h-4 w-4" />
                        <span>{appointment.phone}</span>
                      </div>
                    </div>
                    
                    {appointment.notes && (
                      <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                        <span className="font-medium">Izohlar:</span> {appointment.notes}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    {appointment.status === "scheduled" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Boshlash
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <Users className="h-3 w-3 mr-1" />
                      Bemor
                    </Button>
                    <Button size="sm" variant="outline">
                      <XCircle className="h-3 w-3 mr-1" />
                      Bekor qilish
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredAppointments.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">Qabullar topilmadi</h3>
              <p className="text-gray-500">
                {searchTerm ? "Qidiruv bo'yicha natija yo'q" : "Hozircha qabullar mavjud emas"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
