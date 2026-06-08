"use client";

import { MediaGallery } from "@/components/common/MediaGallery/MediaGallery";
import { MediaFile } from "@/types/clinic";

// Mock data - real app da API dan keladi
const mockMediaFiles: MediaFile[] = [
  {
    id: "1",
    clinicType: "dental",
    patientId: "patient-1",
    sessionId: "session-1",
    workTypeId: "work-1",
    type: "image",
    url: "/media/dental/before-after-1.jpg",
    title: "Tish tozalash - Oldindan",
    description: "Professional tish tozalashdan oldingi holat",
    uploadedAt: new Date("2024-01-15T10:30:00"),
    size: 2048576 // 2MB
  },
  {
    id: "2",
    clinicType: "dental",
    patientId: "patient-1",
    sessionId: "session-1",
    workTypeId: "work-1",
    type: "image",
    url: "/media/dental/before-after-2.jpg",
    title: "Tish tozalash - Keyin",
    description: "Professional tish tozalashdan keyingi holat",
    uploadedAt: new Date("2024-01-15T10:30:00"),
    size: 1843200 // 1.8MB
  },
  {
    id: "3",
    clinicType: "dental",
    patientId: "patient-2",
    sessionId: "session-2",
    workTypeId: "work-2",
    type: "video",
    url: "/media/dental/implant-procedure.mp4",
    title: "Implantatsiya jarayoni",
    description: "Titan implantni o'rnatish jarayoni to'liq video",
    uploadedAt: new Date("2024-01-14T14:20:00"),
    size: 15728640 // 15MB
  },
  {
    id: "4",
    clinicType: "dental",
    patientId: "patient-3",
    sessionId: "session-3",
    workTypeId: "work-3",
    type: "image",
    url: "/media/dental/orthodontic-treatment.jpg",
    title: "Ortodontik muolaja",
    description: "Braketlar bilan tishlarni to'g'rilash",
    uploadedAt: new Date("2024-01-13T09:15:00"),
    size: 3145728 // 3MB
  }
];

export default function DentalMediaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blue-600">Stomatologiya - Media</h1>
        <p className="text-gray-600">Rasm va videolar kutubxonasi</p>
      </div>
      
      <MediaGallery 
        mediaFiles={mockMediaFiles}
        title="Stomatologiya media fayllari"
        showFilters={true}
      />
    </div>
  );
}
