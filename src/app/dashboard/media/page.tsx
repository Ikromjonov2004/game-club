"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Image, 
  Plus, 
  Search, 
  Filter, 
  Upload,
  Download,
  PlayCircle,
  Eye,
  Trash2,
  Calendar,
  FileText,
  Stethoscope,
  Ear,
  Microscope,
  Palette
} from "lucide-react";
import { CLINIC_MODULES } from "@/types/clinic";

// Mock data - real app da API dan keladi
const mockMedia = [
  {
    id: "1",
    clinicType: "dental",
    clinicName: "Stomatologiya",
    title: "Tish tozalash jarayoni",
    description: "Professional tish tozalash namunasi",
    type: "video",
    url: "/media/dental-cleaning.mp4",
    thumbnail: "/media/dental-cleaning-thumb.jpg",
    size: 15728640, // 15MB
    duration: "02:30",
    uploadDate: "2024-01-19T14:30:00",
    tags: ["tish tozalash", "gigiena", "namuna"],
    patientId: "1",
    patientName: "Ali Karimov"
  },
  {
    id: "2",
    clinicType: "lor",
    clinicName: "LOR",
    title: "Burun shilliq qavati yuvish",
    description: "Burun shilliq qavatini yuvish protsedurasi",
    type: "image",
    url: "/media/nasal-wash.jpg",
    size: 2048576, // 2MB
    uploadDate: "2024-01-19T10:45:00",
    tags: ["burun", "lor", "davolash"],
    patientId: "2",
    patientName: "Gulnora Toshmatova"
  },
  {
    id: "3",
    clinicType: "uzi",
    clinicName: "UZI",
    title: "Qorin bo'shlig'i UZI natijasi",
    description: "Qorin bo'shlig'i ultratovush tekshiruvi",
    type: "image",
    url: "/media/abdominal-ultrasound.jpg",
    size: 3145728, // 3MB
    uploadDate: "2024-01-18T16:15:00",
    tags: ["uzi", "qorin", "diagnostika"],
    patientId: "3",
    patientName: "Sardor Rahimov"
  },
  {
    id: "4",
    clinicType: "cosmetology",
    clinicName: "Kosmetologiya",
    title: "Yuz tozalash protsedurasi",
    description: "Professional yuz tozalash va namlash",
    type: "video",
    url: "/media/facial-cleansing.mp4",
    thumbnail: "/media/facial-cleansing-thumb.jpg",
    size: 25165824, // 24MB
    duration: "05:45",
    uploadDate: "2024-01-18T15:20:00",
    tags: ["yuz", "kosmetologiya", "tozalash"],
    patientId: "4",
    patientName: "Dilnoza Abdullayeva"
  },
  {
    id: "5",
    clinicType: "dental",
    clinicName: "Stomatologiya",
    title: "Plomba qo'yish natijasi",
    description: "Kariesni davolash va plomba qo'yish",
    type: "image",
    url: "/media/filling-result.jpg",
    size: 4194304, // 4MB
    uploadDate: "2024-01-17T11:30:00",
    tags: ["plomba", "tish", "davolash"],
    patientId: "5",
    patientName: "Jahongir Otajonov"
  }
];

const mockStats = {
  totalFiles: mockMedia.length,
  totalSize: mockMedia.reduce((sum, m) => sum + m.size, 0),
  imageCount: mockMedia.filter(m => m.type === "image").length,
  videoCount: mockMedia.filter(m => m.type === "video").length
};

const getClinicIcon = (clinicType: string) => {
  switch (clinicType) {
    case "dental": return <Stethoscope className="h-4 w-4" />;
    case "lor": return <Ear className="h-4 w-4" />;
    case "uzi": return <Microscope className="h-4 w-4" />;
    case "cosmetology": return <Palette className="h-4 w-4" />;
    default: return <Image className="h-4 w-4" />;
  }
};

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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

export default function MediaPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedClinic, setSelectedClinic] = useState("all");
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);

  const filteredMedia = mockMedia.filter(media => {
    const matchesSearch = media.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      media.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      media.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = selectedType === "all" || media.type === selectedType;
    const matchesClinic = selectedClinic === "all" || media.clinicType === selectedClinic;
    
    return matchesSearch && matchesType && matchesClinic;
  });

  const handlePreview = (file: any) => {
    setSelectedFile(file);
    setShowPreviewDialog(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">Media fayllar</h1>
          <p className="text-gray-600">Barcha klinikalar media fayllari</p>
        </div>
        <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Yuklash
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Media fayl yuklash</DialogTitle>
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
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-2">Faylni bu yerga torting yoki tanlang</p>
                <input type="file" className="w-full" accept="image/*,video/*" />
              </div>
              <Input placeholder="Sarlavha" />
              <textarea 
                placeholder="Tavsif" 
                className="w-full p-2 border rounded-lg resize-none h-20"
              />
              <Input placeholder="Taglar (vergul bilan ajrating)" />
              <div className="flex gap-2">
                <Button className="flex-1">Yuklash</Button>
                <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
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
            <CardTitle className="text-sm font-medium">Jami fayllar</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockStats.totalFiles}</div>
            <p className="text-xs text-gray-600">Barcha turlar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami hajm</CardTitle>
            <Image className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatFileSize(mockStats.totalSize)}
            </div>
            <p className="text-xs text-gray-600">Barcha fayllar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rasmlar</CardTitle>
            <Image className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{mockStats.imageCount}</div>
            <p className="text-xs text-gray-600">Tasvir fayllari</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Videolar</CardTitle>
            <PlayCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{mockStats.videoCount}</div>
            <p className="text-xs text-gray-600">Video fayllari</p>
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
                placeholder="Media fayllarni qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Barcha turlar</option>
              <option value="image">Rasmlar</option>
              <option value="video">Videolar</option>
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
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Media fayllar ro'yxati */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="h-5 w-5" />
            Media fayllar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedia.map((media) => (
              <div key={media.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-video bg-gray-100 relative">
                  {media.type === "video" ? (
                    <>
                      <img 
                        src={media.thumbnail} 
                        alt={media.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                        <PlayCircle className="h-12 w-12 text-white" />
                      </div>
                    </>
                  ) : (
                    <img 
                      src={media.url} 
                      alt={media.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      {getClinicIcon(media.clinicType)}
                      <Badge variant="secondary" className="text-xs">
                        {media.clinicName}
                      </Badge>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {media.type === "video" ? "Video" : "Rasm"}
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold text-sm mb-1 line-clamp-1">{media.title}</h3>
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">{media.description}</p>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500">{formatFileSize(media.size)}</span>
                    {media.duration && (
                      <span className="text-xs text-gray-500">{media.duration}</span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-3 w-3 text-gray-500" />
                    <span className="text-xs text-gray-500">{formatDate(media.uploadDate)}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-2">
                    {media.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500">Bemor:</span>
                    <span className="text-xs font-medium">{media.patientName}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handlePreview(media)}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Ko'rish
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="h-3 w-3 mr-1" />
                      Yuklab olish
                    </Button>
                    <Button size="sm" variant="outline">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredMedia.length === 0 && (
            <div className="text-center py-8">
              <Image className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">Media fayllar topilmadi</h3>
              <p className="text-gray-500">
                {searchTerm ? "Qidiruv bo'yicha natija yo'q" : "Hozircha media fayllar mavjud emas"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedFile?.title}</DialogTitle>
          </DialogHeader>
          {selectedFile && (
            <div className="space-y-4">
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                {selectedFile.type === "video" ? (
                  <video 
                    src={selectedFile.url} 
                    controls
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img 
                    src={selectedFile.url} 
                    alt={selectedFile.title}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Tavsif:</span>
                  <p className="text-gray-600">{selectedFile.description}</p>
                </div>
                <div>
                  <span className="font-medium">Hajm:</span>
                  <p className="text-gray-600">{formatFileSize(selectedFile.size)}</p>
                </div>
                <div>
                  <span className="font-medium">Yuklangan sana:</span>
                  <p className="text-gray-600">{formatDate(selectedFile.uploadDate)}</p>
                </div>
                <div>
                  <span className="font-medium">Bemor:</span>
                  <p className="text-gray-600">{selectedFile.patientName}</p>
                </div>
              </div>
              
              <div>
                <span className="font-medium">Taglar:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedFile.tags.map((tag: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
