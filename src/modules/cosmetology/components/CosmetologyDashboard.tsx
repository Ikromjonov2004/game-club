"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { 
  Users, 
  Calendar, 
  Image, 
  BarChart3, 
  Clock, 
  DollarSign,
  TrendingUp,
  Star,
  PlayCircle,
  Camera,
  Palette
} from "lucide-react";
import { WorkType } from "@/types/clinic";

// Mock data - real app da API dan keladi
const mockWorkTypes: WorkType[] = [
  {
    id: "1",
    clinicType: "cosmetology",
    name: "Yuz tozalash",
    description: "Professional yuz tozalash va namlash",
    price: 350000,
    duration: 60,
    image: "/works/facial-cleansing.jpg",
    video: "/videos/facial-cleansing.mp4",
    category: "Gigiena",
    isActive: true
  },
  {
    id: "2", 
    clinicType: "cosmetology",
    name: "Botoks in'ektsiyasi",
    description: "Yuz burishlarini botoks bilan yo'qotish",
    price: 800000,
    duration: 45,
    image: "/works/botox-injection.jpg",
    category: "In'ektsiya",
    isActive: true
  },
  {
    id: "3",
    clinicType: "cosmetology", 
    name: "Lazer epilyatsiya",
    description: "Lazer bilan soch olib tashlash",
    price: 500000,
    duration: 90,
    image: "/works/laser-hair-removal.jpg",
    video: "/videos/laser-hair-removal.mp4",
    category: "Loterapiya",
    isActive: true
  },
  {
    id: "4",
    clinicType: "cosmetology", 
    name: "Kimyoviy pilling",
    description: "Yuz terisini yangilash uchun kimyoviy pilling",
    price: 400000,
    duration: 40,
    image: "/works/chemical-peeling.jpg",
    category: "Pilling",
    isActive: true
  },
  {
    id: "5",
    clinicType: "cosmetology", 
    name: "Massaj",
    description: "Relaksatsiya va davolovchi massaj",
    price: 250000,
    duration: 50,
    image: "/works/massage.jpg",
    category: "Massaj",
    isActive: true
  }
];

const mockStats = {
  totalPatients: 234,
  todaySessions: 13,
  completedWorks: 134,
  revenue: 9870000,
  averageRating: 4.9,
  totalReviews: 167
};

import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

export function CosmetologyDashboard() {
  const { t } = useAppSettings();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-pink-600">{t('cosmetology')}</h1>
          <p className="text-gray-600">Estetik va tibbiy kosmetologiya bo'limi</p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/cosmetology/patients">
            <Button className="bg-pink-600 hover:bg-pink-700">
              <Users className="mr-2 h-4 w-4" />
              {t('add_room')}
            </Button>
          </Link>
          <Link href="/dashboard/cosmetology/sessions">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              {t('session_start')}
            </Button>
          </Link>
        </div>
      </div>

      {/* Statistika kartalari */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('totalPatients')}</CardTitle>
            <Users className="h-4 w-4 text-pink-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pink-600">{mockStats.totalPatients}</div>
            <p className="text-xs text-gray-600">+18 {t('thisMonth')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('todaySessions')}</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockStats.todaySessions}</div>
            <p className="text-xs text-gray-600">4 {t('activeSessions')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('completedWorks')}</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{mockStats.completedWorks}</div>
            <p className="text-xs text-gray-600">+12 {t('thisWeek')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('monthlyRevenue')}</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {mockStats.revenue.toLocaleString('uz-UZ')} {t('currency')}
            </div>
            <p className="text-xs text-gray-600">+25% {t('growth')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tezkor havolalar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Link href="/dashboard/cosmetology/patients">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-pink-600" />
              <h3 className="font-semibold">{t('patients')}</h3>
              <p className="text-sm text-gray-600">Bemorlarni boshqarish</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/cosmetology/sessions">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Calendar className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold">{t('sessions')}</h3>
              <p className="text-sm text-gray-600">Qabul jadvali</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/cosmetology/media">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Image className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <h3 className="font-semibold">{t('media')}</h3>
              <p className="text-sm text-gray-600">Rasm va videolar</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/cosmetology/analytics">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <BarChart3 className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <h3 className="font-semibold">Analitika</h3>
              <p className="text-sm text-gray-600">Statistika va hisobotlar</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Ish turlari */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Xizmat turlari va narxlar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockWorkTypes.map((work) => (
              <Card key={work.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="aspect-video bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                    {work.video ? (
                      <div className="text-center">
                        <PlayCircle className="h-8 w-8 mx-auto mb-1 text-gray-400" />
                        <span className="text-xs text-gray-500">Video mavjud</span>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Image className="h-8 w-8 mx-auto mb-1 text-gray-400" />
                        <span className="text-xs text-gray-500">Rasm mavjud</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold">{work.name}</h4>
                      <Badge variant={work.isActive ? "default" : "secondary"}>
                        {work.isActive ? "Faol" : "Nofaol"}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {work.description}
                    </p>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {work.duration} daqiqa
                      </span>
                      <span className="font-bold text-pink-600">
                        {work.price.toLocaleString('uz-UZ')} so'm
                      </span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Image className="h-3 w-3 mr-1" />
                        Rasm
                      </Button>
                      {work.video && (
                        <Button size="sm" variant="outline" className="flex-1">
                          <PlayCircle className="h-3 w-3 mr-1" />
                          Video
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reyting va sharhlar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              Reyting
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500 mb-2">
                {mockStats.averageRating}
              </div>
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(mockStats.averageRating)
                        ? "text-yellow-500 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">
                {mockStats.totalReviews} ta sharh
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Oxirgi ishlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium">Bemor {i}</div>
                    <div className="text-sm text-gray-600">Yuz tozalash</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">350,000 so'm</div>
                    <div className="text-xs text-gray-500">1 soat oldin</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
