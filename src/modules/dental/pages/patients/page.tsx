"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin,
  Edit,
  Trash2,
  Clock,
  DollarSign
} from "lucide-react";
import { ClinicPatient } from "@/types/clinic";

// Mock data - real app da API dan keladi
const mockPatients: ClinicPatient[] = [
  {
    id: "1",
    clinicType: "dental",
    firstName: "Ali",
    lastName: "Karimov",
    age: 35,
    phone: "+998901234567",
    email: "ali.karimov@email.com",
    address: "Toshkent, Shayxontohur tumani",
    diseaseType: "Karies",
    notes: "Muntazam tekshiruv kerak, oldin plomba qilingan",
    appointmentDate: "2024-01-20T14:00:00",
    createdAt: new Date("2024-01-15T10:30:00"),
    updatedAt: new Date("2024-01-18T16:45:00"),
    mediaFiles: []
  },
  {
    id: "2",
    clinicType: "dental",
    firstName: "Gulnora",
    lastName: "Toshmatova",
    age: 28,
    phone: "+998933456789",
    email: "gulnora.t@email.com",
    address: "Toshkent, Yunusobod tumani",
    diseaseType: "Periodontit",
    notes: "Og'riq bor, tez yordam kerak",
    appointmentDate: "2024-01-19T10:30:00",
    createdAt: new Date("2024-01-10T09:15:00"),
    updatedAt: new Date("2024-01-18T11:20:00"),
    mediaFiles: []
  },
  {
    id: "3",
    clinicType: "dental",
    firstName: "Sardor",
    lastName: "Rahimov",
    age: 42,
    phone: "+998945678901",
    diseaseType: "Pulpit",
    notes: "O'tkir og'riq, antibiotik kerak",
    appointmentDate: "2024-01-18T16:00:00",
    createdAt: new Date("2024-01-08T14:20:00"),
    updatedAt: new Date("2024-01-17T10:30:00"),
    mediaFiles: []
  }
];

const mockStats = {
  totalPatients: mockPatients.length,
  todayAppointments: 2,
  thisWeekAppointments: 5,
  totalRevenue: 1250000
};

export default function DentalPatientsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<ClinicPatient | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredPatients = mockPatients.filter(patient =>
    `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.diseaseType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone?.includes(searchTerm)
  );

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
          <h1 className="text-3xl font-bold text-blue-600">Stomatologiya - Bemorlar</h1>
          <p className="text-gray-600">Bemorlarni boshqarish va qabul jadvali</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Yangi bemor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Yangi bemor qo'shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Ism" />
                <Input placeholder="Familiya" />
              </div>
              <Input type="number" placeholder="Yosh" />
              <Input placeholder="Telefon" />
              <Input placeholder="Email" />
              <Input placeholder="Manzil" />
              <Input placeholder="Kasallik turi" />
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami bemorlar</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockStats.totalPatients}</div>
            <p className="text-xs text-gray-600">+2 bu oy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bugungi qabullar</CardTitle>
            <Calendar className="h-4 w-4 text-green-600" />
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
            <p className="text-xs text-gray-600">+3 o'tgan haftaga nisbatan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Oylik daromad</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {mockStats.totalRevenue.toLocaleString('uz-UZ')} so'm
            </div>
            <p className="text-xs text-gray-600">+15% o'sish</p>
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
                placeholder="Bemorlarni qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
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

      {/* Bemorlar ro'yxati */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Bemorlar ro'yxati
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPatients.map((patient) => (
              <div key={patient.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">
                        {patient.firstName} {patient.lastName}
                      </h3>
                      <Badge variant="outline">{patient.age} yosh</Badge>
                      {patient.appointmentDate && (
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Bugun
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="h-4 w-4" />
                        {patient.phone || "Telefon raqami yo'q"}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="h-4 w-4" />
                        {patient.email || "Email yo'q"}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        {patient.address || "Manzil ko'rsatilmagan"}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-blue-600">Kasallik:</span>
                        <span className="text-gray-700">{patient.diseaseType}</span>
                      </div>
                    </div>
                    
                    {patient.notes && (
                      <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                        <span className="font-medium">Izohlar:</span> {patient.notes}
                      </div>
                    )}
                    
                    {patient.appointmentDate && (
                      <div className="mt-3 p-2 bg-blue-50 rounded text-sm">
                        <div className="flex items-center gap-2 text-blue-700">
                          <Calendar className="h-4 w-4" />
                          <span className="font-medium">Navbatdagi qabul:</span>
                          <span>{formatDate(patient.appointmentDate)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredPatients.length === 0 && (
            <div className="text-center py-8">
              <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">Bemorlar topilmadi</h3>
              <p className="text-gray-500">
                {searchTerm ? "Qidiruv bo'yicha natija yo'q" : "Hozircha bemorlar mavjud emas"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
