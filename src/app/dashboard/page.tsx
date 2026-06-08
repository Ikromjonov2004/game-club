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
  Stethoscope,
  Ear,
  Microscope,
  Palette,
  Settings,
  Globe
} from "lucide-react";
import { CLINIC_MODULES } from "@/types/clinic";
import { useMediaStorage } from "@/hooks/useMediaStorage";
import { useLanguage } from "@/hooks/useLanguage";

// Mock data - real app da API dan keladi
const mockStats = {
  totalPatients: 1245,
  todaySessions: 48,
  completedWorks: 389,
  revenue: 45750000,
  averageRating: 4.9,
  totalReviews: 892
};

const clinicStats = {
  dental: { patients: 245, sessions: 12, revenue: 8750000 },
  lor: { patients: 189, sessions: 8, revenue: 5230000 },
  uzi: { patients: 156, sessions: 15, revenue: 6780000 },
  cosmetology: { patients: 234, sessions: 13, revenue: 9870000 }
};

const recentWorks = [
  {
    id: "1",
    clinicType: "dental",
    title: "Tish tozalash",
    patient: "Aliyev A.",
    price: 150000,
    image: "/works/dental-cleaning.jpg",
    video: "/videos/dental-cleaning.mp4",
    completedAt: new Date("2024-01-15T14:30:00")
  },
  {
    id: "2", 
    clinicType: "cosmetology",
    title: "Yuz tozalash",
    patient: "Karimova N.",
    price: 350000,
    image: "/works/facial-cleansing.jpg",
    completedAt: new Date("2024-01-15T13:45:00")
  },
  {
    id: "3",
    clinicType: "uzi",
    title: "Qorin bo'shlig'i UZI",
    patient: "To'xtaboyev J.",
    price: 200000,
    image: "/works/abdominal-ultrasound.jpg",
    video: "/videos/ultrasound-procedure.mp4",
    completedAt: new Date("2024-01-15T12:20:00")
  }
];

export default function Dashboard() {
  const { recentWorks, loading, extractYouTubeId } = useMediaStorage();
  const { language, changeLanguage, t, tDisease } = useLanguage();

  // Display recent works from storage or fallback to mock data
  const displayWorks = loading || recentWorks.length === 0 ? [
    {
      id: "1",
      clinicType: "dental",
      title: tDisease('dental', 'cleaning'),
      patient: "Aliyev A.",
      price: 150000,
      image: "/works/dental-cleaning.jpg",
      video: "https://youtu.be/fO9tICd-bTc",
      completedAt: new Date("2024-01-15T14:30:00")
    },
    {
      id: "2", 
      clinicType: "cosmetology",
      title: tDisease('cosmetology', 'acne'),
      patient: "Karimova N.",
      price: 350000,
      image: "/works/facial-cleansing.jpg",
      video: "https://youtu.be/KBPs_y11Nnc",
      completedAt: new Date("2024-01-15T13:45:00")
    },
    {
      id: "3",
      clinicType: "uzi",
      title: tDisease('uzi', 'abdominal'),
      patient: "To'xtaboyev J.",
      price: 200000,
      image: "/works/abdominal-ultrasound.jpg",
      video: "/videos/ultrasound-procedure.mp4",
      completedAt: new Date("2024-01-15T12:20:00")
    }
  ] : recentWorks.slice(0, 6);
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('multiClinicCRM')}</h1>
          <p className="text-gray-600">{t('multiClinicDescription')}</p>
        </div>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString(language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
      </div>

      {/* Umumiy statistika */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('totalPatients')}</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockStats.totalPatients}</div>
            <p className="text-xs text-gray-600">+25 {t('thisMonth')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('todaySessions')}</CardTitle>
            <Calendar className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockStats.todaySessions}</div>
            <p className="text-xs text-gray-600">8 {t('activeSessions')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('completedWorks')}</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{mockStats.completedWorks}</div>
            <p className="text-xs text-gray-600">+18 {t('thisWeek')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('monthlyRevenue')}</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {mockStats.revenue.toLocaleString(language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US')} {language === 'uz' ? "so'm" : language === 'ru' ? "rub" : "$"}
            </div>
            <p className="text-xs text-gray-600">+22% {t('growth')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Klinikalar bo'yicha statistika */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5" />
            {t('clinicStatus')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLINIC_MODULES.map((clinic) => {
              const stats = clinicStats[clinic.type];
              const IconComponent = {
                dental: Stethoscope,
                lor: Ear,
                uzi: Microscope,
                cosmetology: Palette
              }[clinic.type];

              return (
                <Link key={clinic.id} href={`/dashboard/${clinic.name}`}>
                  <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-lg bg-${clinic.color}-100 flex items-center justify-center`}>
                          <IconComponent className={`h-5 w-5 text-${clinic.color}-600`} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{clinic.title}</h3>
                          <p className="text-xs text-gray-600">{clinic.description}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                          <div className="text-lg font-bold text-blue-600">{stats.patients}</div>
                          <div className="text-xs text-gray-500">Bemor</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-green-600">{stats.sessions}</div>
                          <div className="text-xs text-gray-500">Sessiya</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-orange-600">
                            {(stats.revenue / 1000000).toFixed(1)}M
                          </div>
                          <div className="text-xs text-gray-500">So'm</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tezkor amallar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              {t('quickActions')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {CLINIC_MODULES.map((clinic) => (
                <Link key={clinic.id} href={`/dashboard/${clinic.name}/patients`}>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4" />
                    {t('patients')} {clinic.title}
                  </Button>
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {CLINIC_MODULES.map((clinic) => (
                <Link key={clinic.id} href={`/dashboard/${clinic.name}/sessions`}>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="mr-2 h-4 w-4" />
                    {t('sessions')} {clinic.title}
                  </Button>
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {CLINIC_MODULES.map((clinic) => (
                <Link key={clinic.id} href={`/dashboard/${clinic.name}/media`}>
                  <Button variant="outline" className="w-full justify-start">
                    <Image className="mr-2 h-4 w-4" />
                    {t('media')} {clinic.title}
                  </Button>
                </Link>
              ))}
            </div>
            <div className="flex gap-3">
              <Link href="/dashboard/reports">
                <Button className="flex-1">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  {t('reports')}
                </Button>
              </Link>
              <Link href="/dashboard/settings">
                <Button variant="outline" className="flex-1">
                  <Settings className="mr-2 h-4 w-4" />
                  {t('settings')}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              {t('overallRating')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-5xl font-bold text-yellow-500 mb-2">
                {mockStats.averageRating}
              </div>
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-6 w-6 ${
                      i < Math.floor(mockStats.averageRating)
                        ? "text-yellow-500 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-lg text-gray-600 font-medium">
                {mockStats.totalReviews} ta sharh
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Barcha klinikalar bo'yicha o'rtacha reyting
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Oxirgi ishlar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            {t('recentWorks')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayWorks.map((work) => {
              const clinic = CLINIC_MODULES.find(c => c.type === work.clinicType);
              const IconComponent = {
                dental: Stethoscope,
                lor: Ear,
                uzi: Microscope,
                cosmetology: Palette
              }[work.clinicType];

              return (
                <Card key={work.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden">
                      {work.video ? (
                        (() => {
                          const youtubeId = extractYouTubeId(work.video);
                          if (youtubeId) {
                            return (
                              <div className="relative w-full h-full group cursor-pointer" onClick={() => window.open(work.video, '_blank')}>
                                <img 
                                  src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                                  alt={work.title}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                                  <PlayCircle className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-all" />
                                </div>
                                <div className="absolute bottom-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs">
                                  YouTube
                                </div>
                              </div>
                            );
                          } else {
                            return (
                              <div className="relative w-full h-full">
                                <video 
                                  src={work.video} 
                                  className="w-full h-full object-cover"
                                  muted
                                  loop
                                  autoPlay
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                                  <PlayCircle className="h-8 w-8 text-white" />
                                </div>
                              </div>
                            );
                          }
                        })()
                      ) : work.image ? (
                        <img 
                          src={work.image} 
                          alt={work.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center">
                          <Image className="h-8 w-8 mx-auto mb-1 text-gray-400" />
                          <span className="text-xs text-gray-500">{t('not_found')}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {IconComponent && <IconComponent className="h-4 w-4 text-gray-500" />}
                        <Badge variant="outline" className="text-xs">
                          {clinic?.title}
                        </Badge>
                      </div>
                      
                      <h4 className="font-semibold">{work.title}</h4>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">{work.patient}</span>
                        <span className="font-bold text-green-600">
                          {work.price.toLocaleString(language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US')} {t('currency')}
                        </span>
                      </div>
                      
                      <div className="text-xs text-gray-500">
                        {work.completedAt.toLocaleDateString(language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US', {
                          day: '2-digit',
                          month: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Image className="h-3 w-3 mr-1" />
                          {t('image')}
                        </Button>
                        {work.video && (
                          <Button size="sm" variant="outline" className="flex-1">
                            <PlayCircle className="h-3 w-3 mr-1" />
                            {t('video')}
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}