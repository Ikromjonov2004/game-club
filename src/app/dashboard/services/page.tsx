"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  DollarSign,
  Edit,
  Trash2,
  Star,
  CheckCircle,
  X,
  Stethoscope,
  Ear,
  Microscope,
  Palette
} from "lucide-react";
import { CLINIC_MODULES } from "@/types/clinic";

// Mock data - real app da API dan keladi
const mockServices = [
  {
    id: "1",
    clinicType: "dental",
    clinicName: "Stomatologiya",
    name: "Tish tozalash",
    description: "Professional tish tozalash va parvarish",
    price: 150000,
    duration: 30,
    category: "Gigiena",
    isActive: true,
    rating: 4.8,
    reviewCount: 45,
    image: "/services/dental-cleaning.jpg"
  },
  {
    id: "2",
    clinicType: "dental",
    clinicName: "Stomatologiya",
    name: "Plomba qo'yish",
    description: "Kariesni davolash va plomba qo'yish",
    price: 200000,
    duration: 45,
    category: "Davolash",
    isActive: true,
    rating: 4.7,
    reviewCount: 38,
    image: "/services/filling.jpg"
  },
  {
    id: "3",
    clinicType: "lor",
    clinicName: "LOR",
    name: "Burun shilliq qavati yuvish",
    description: "Burun shilliq qavatini davo yuvish",
    price: 80000,
    duration: 20,
    category: "Davolash",
    isActive: true,
    rating: 4.6,
    reviewCount: 22,
    image: "/services/nasal-wash.jpg"
  },
  {
    id: "4",
    clinicType: "uzi",
    clinicName: "UZI",
    name: "Qorin bo'shlig'i UZI",
    description: "Qorin bo'shlig'i a'zolarini ultratovush tekshiruvi",
    price: 200000,
    duration: 30,
    category: "Diagnostika",
    isActive: true,
    rating: 4.9,
    reviewCount: 67,
    image: "/services/abdominal-ultrasound.jpg"
  },
  {
    id: "5",
    clinicType: "cosmetology",
    clinicName: "Kosmetologiya",
    name: "Yuz tozalash",
    description: "Professional yuz tozalash va namlash",
    price: 350000,
    duration: 60,
    category: "Gigiena",
    isActive: true,
    rating: 4.8,
    reviewCount: 89,
    image: "/services/facial-cleansing.jpg"
  },
  {
    id: "6",
    clinicType: "cosmetology",
    clinicName: "Kosmetologiya",
    name: "Botoks in'ektsiyasi",
    description: "Yuz burishlarini botoks bilan yo'qotish",
    price: 800000,
    duration: 45,
    category: "In'ektsiya",
    isActive: false,
    rating: 4.5,
    reviewCount: 12,
    image: "/services/botox.jpg"
  }
];

const mockStats = {
  totalServices: mockServices.length,
  activeServices: mockServices.filter(s => s.isActive).length,
  averagePrice: Math.round(mockServices.reduce((sum, s) => sum + s.price, 0) / mockServices.length),
  averageDuration: Math.round(mockServices.reduce((sum, s) => sum + s.duration, 0) / mockServices.length)
};

const getClinicIcon = (clinicType: string) => {
  switch (clinicType) {
    case "dental": return <Stethoscope className="h-4 w-4" />;
    case "lor": return <Ear className="h-4 w-4" />;
    case "uzi": return <Microscope className="h-4 w-4" />;
    case "cosmetology": return <Palette className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Gigiena": return "bg-blue-100 text-blue-800";
    case "Davolash": return "bg-green-100 text-green-800";
    case "Diagnostika": return "bg-purple-100 text-purple-800";
    case "In'ektsiya": return "bg-orange-100 text-orange-800";
    case "Jarrohlik": return "bg-red-100 text-red-800";
    default: return "bg-gray-100 text-gray-800";
  }
};

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClinic, setSelectedClinic] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);

  const categories = [...new Set(mockServices.map(s => s.category))];

  const filteredServices = mockServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClinic = selectedClinic === "all" || service.clinicType === selectedClinic;
    const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
    
    return matchesSearch && matchesClinic && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">Xizmatlar</h1>
          <p className="text-gray-600">Barcha klinikalar xizmatlari</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Yangi xizmat
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Yangi xizmat qo'shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <select className="w-full p-2 border rounded-lg">
                <option value="">Klinikani tanlang</option>
                {CLINIC_MODULES.map(clinic => (
                  <option key={clinic.id} value={clinic.type}>
                    {clinic.title}
                  </option>
                ))}
              </select>
              <Input placeholder="Xizmat nomi" />
              <textarea 
                placeholder="Xizmat tavsifi" 
                className="w-full p-2 border rounded-lg resize-none h-20"
              />
              <div className="grid grid-cols-2 gap-4">
                <Input type="number" placeholder="Narx (so'm)" />
                <Input type="number" placeholder="Davomiyligi (daqiqa)" />
              </div>
              <Input placeholder="Kategoriya" />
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
            <CardTitle className="text-sm font-medium">Jami xizmatlar</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockStats.totalServices}</div>
            <p className="text-xs text-gray-600">Barcha klinikalar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faol xizmatlar</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockStats.activeServices}</div>
            <p className="text-xs text-gray-600">Hozirda faol</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">O'rtacha narx</CardTitle>
            <DollarSign className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {mockStats.averagePrice.toLocaleString('uz-UZ')} so'm
            </div>
            <p className="text-xs text-gray-600">Bir xizmat uchun</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">O'rtacha davomiyligi</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{mockStats.averageDuration} daq</div>
            <p className="text-xs text-gray-600">O'rtacha vaqt</p>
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
                placeholder="Xizmatlarni qidirsh..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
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
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Barcha kategoriyalar</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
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

      {/* Xizmatlar ro'yxati */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Xizmatlar ro'yxati
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredServices.map((service) => (
              <div key={service.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    {getClinicIcon(service.clinicType)}
                    <Badge variant="secondary" className="text-xs">
                      {service.clinicName}
                    </Badge>
                  </div>
                  <Badge variant={service.isActive ? "default" : "secondary"}>
                    {service.isActive ? "Faol" : "Nofaol"}
                  </Badge>
                </div>
                
                <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {service.description}
                </p>
                
                <div className="flex items-center gap-2 mb-3">
                  <Badge className={getCategoryColor(service.category)}>
                    {service.category}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    <span className="font-bold text-green-600">
                      {service.price.toLocaleString('uz-UZ')} so'm
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{service.duration} daqiqa</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(service.rating)
                            ? "text-yellow-500 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {service.rating} ({service.reviewCount} ta sharh)
                  </span>
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Tahrirlash
                  </Button>
                  <Button size="sm" variant="outline">
                    {service.isActive ? <X className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredServices.length === 0 && (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">Xizmatlar topilmadi</h3>
              <p className="text-gray-500">
                {searchTerm ? "Qidiruv bo'yicha natija yo'q" : "Hozircha xizmatlar mavjud emas"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
