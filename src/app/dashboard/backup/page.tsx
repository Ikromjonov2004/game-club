"use client";

import React, { useState } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Database, 
  Download, 
  Upload, 
  RefreshCw, 
  Calendar, 
  Clock, 
  CheckCircle,
  XCircle,
  AlertTriangle,
  Trash2,
  Settings,
  Shield,
  FileText
} from "lucide-react";

// Mock data - real app da API dan keladi
const mockBackups = [
  {
    id: "1",
    name: "daily_backup_2024_01_19",
    type: "daily",
    size: 157286400, // 150MB
    status: "completed",
    createdAt: "2024-01-19T23:00:00",
    completedAt: "2024-01-19T23:15:00",
    description: "Kunlik avtomatik zaxira",
    files: 1247,
    compressed: true
  },
  {
    id: "2",
    name: "weekly_backup_2024_01_15",
    type: "weekly",
    size: 1048576000, // 1GB
    status: "completed",
    createdAt: "2024-01-15T00:00:00",
    completedAt: "2024-01-15T00:45:00",
    description: "Haftalik to'liq zaxira",
    files: 8965,
    compressed: true
  },
  {
    id: "3",
    name: "manual_backup_2024_01_10",
    type: "manual",
    size: 894784800, // 854MB
    status: "completed",
    createdAt: "2024-01-10T14:30:00",
    completedAt: "2024-01-10T15:20:00",
    description: "Qo'lda yaratilgan zaxira",
    files: 7543,
    compressed: true
  },
  {
    id: "4",
    name: "daily_backup_2024_01_18",
    type: "daily",
    size: 0,
    status: "failed",
    createdAt: "2024-01-18T23:00:00",
    completedAt: "2024-01-18T23:05:00",
    description: "Kunlik avtomatik zaxira (xatolik)",
    files: 0,
    compressed: false,
    error: "Storage limit exceeded"
  }
];

const mockSettings = {
  autoBackup: {
    daily: true,
    weekly: true,
    monthly: false
  },
  schedule: {
    dailyTime: "23:00",
    weeklyDay: "monday",
    monthlyDay: 1
  },
  retention: {
    daily: 7,
    weekly: 4,
    monthly: 12
  },
  storage: {
    type: "local",
    path: "/backups",
    maxSize: 10737418240, // 10GB
    currentSize: 2147483648 // 2GB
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

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="bg-green-100 text-green-800">Muvaffaqiyatli</Badge>;
    case "in-progress":
      return <Badge className="bg-blue-100 text-blue-800">Jarayonda</Badge>;
    case "failed":
      return <Badge className="bg-red-100 text-red-800">Xatolik</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case "in-progress":
      return <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />;
    case "failed":
      return <XCircle className="h-4 w-4 text-red-600" />;
    default:
      return <Clock className="h-4 w-4 text-gray-600" />;
  }
};

export default function BackupPage() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showRestoreDialog, setShowRestoreDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [selectedBackup, setSelectedBackup] = useState<any>(null);

  const handleCreateBackup = () => {
    setShowCreateDialog(false);
    // Real app da API ga so'rov yuboriladi
    console.log("Creating backup...");
  };

  const handleRestoreBackup = (backup: any) => {
    setSelectedBackup(backup);
    setShowRestoreDialog(true);
  };

  const confirmRestore = () => {
    setShowRestoreDialog(false);
    // Real app da API ga so'rov yuboriladi
    console.log("Restoring backup:", selectedBackup?.name);
  };

  const handleDeleteBackup = (backupId: string) => {
    // Real app da API ga so'rov yuboriladi
    console.log("Deleting backup:", backupId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">Zaxira</h1>
          <p className="text-gray-600">Ma'lumotlarni zaxiralash va tiklash</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Database className="mr-2 h-4 w-4" />
                Yangi zaxira
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Yangi zaxira yaratish</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Zaxira turi</label>
                  <select className="w-full mt-2 p-2 border rounded-lg">
                    <option value="full">To'liq zaxira</option>
                    <option value="incremental">Qo'shimcha zaxira</option>
                    <option value="custom">Tanlangan jadvallar</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Izoh</label>
                  <textarea 
                    placeholder="Zaxira haqida izoh..." 
                    className="w-full mt-2 p-2 border rounded-lg resize-none h-20"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="compress" defaultChecked />
                  <label htmlFor="compress" className="text-sm">Arxivlash (siqish)</label>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={handleCreateBackup}>
                    <Database className="mr-2 h-4 w-4" />
                    Yaratish
                  </Button>
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Bekor qilish
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Sozlamalar
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Zaxira sozlamalari</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Avtomatik zaxira</label>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="daily" defaultChecked />
                      <label htmlFor="daily" className="text-sm">Kunlik zaxira</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="weekly" defaultChecked />
                      <label htmlFor="weekly" className="text-sm">Haftalik zaxira</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="monthly" />
                      <label htmlFor="monthly" className="text-sm">Oylik zaxira</label>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Kunlik zaxira vaqti</label>
                  <input 
                    type="time" 
                    defaultValue="23:00"
                    className="w-full mt-2 p-2 border rounded-lg" 
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Saqlash muddati</label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <input type="number" placeholder="Kunlik (kun)" defaultValue="7" className="p-2 border rounded" />
                    <input type="number" placeholder="Haftalik (hafta)" defaultValue="4" className="p-2 border rounded" />
                    <input type="number" placeholder="Oylik (oy)" defaultValue="12" className="p-2 border rounded" />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1">Saqlash</Button>
                  <Button variant="outline" onClick={() => setShowSettingsDialog(false)}>
                    Bekor qilish
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistika kartalari */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami zaxiralar</CardTitle>
            <Database className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockBackups.length}</div>
            <p className="text-xs text-gray-600">Barcha turlar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami hajm</CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatFileSize(mockBackups.reduce((sum, b) => sum + b.size, 0))}
            </div>
            <p className="text-xs text-gray-600">Barcha zaxiralar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Oxirgi zaxira</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">1 kun oldin</div>
            <p className="text-xs text-gray-600">Muvaffaqiyatli</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Xotira joyi</CardTitle>
            <Shield className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">19%</div>
            <p className="text-xs text-gray-600">
              {formatFileSize(mockSettings.storage.currentSize)} / {formatFileSize(mockSettings.storage.maxSize)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Storage holati */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Xotira holati
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Ishlatilgan joy</span>
                <span className="text-sm text-gray-600">
                  {formatFileSize(mockSettings.storage.currentSize)} / {formatFileSize(mockSettings.storage.maxSize)}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${(mockSettings.storage.currentSize / mockSettings.storage.maxSize) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Turi:</span>
                <p className="text-gray-600">Lokal xotira</p>
              </div>
              <div>
                <span className="font-medium">Manzil:</span>
                <p className="text-gray-600">{mockSettings.storage.path}</p>
              </div>
              <div>
                <span className="font-medium">Cheklov:</span>
                <p className="text-gray-600">{formatFileSize(mockSettings.storage.maxSize)}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Zaxiralar ro'yxati */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Zaxiralar tarixi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockBackups.map((backup) => (
              <div key={backup.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(backup.status)}
                      <h3 className="font-semibold text-lg">{backup.name}</h3>
                      {getStatusBadge(backup.status)}
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{backup.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span>Yaratilgan: {formatDate(backup.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span>Tugagan: {backup.completedAt ? formatDate(backup.completedAt) : "-"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-500" />
                        <span>Hajm: {formatFileSize(backup.size)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Database className="h-4 w-4 text-gray-500" />
                        <span>Fayllar: {backup.files.toLocaleString('uz-UZ')}</span>
                      </div>
                    </div>
                    
                    {backup.error && (
                      <div className="mt-3 p-2 bg-red-50 rounded text-sm">
                        <div className="flex items-center gap-2 text-red-700">
                          <AlertTriangle className="h-4 w-4" />
                          <span className="font-medium">Xatolik:</span>
                          <span>{backup.error}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    {backup.status === "completed" && (
                      <>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3 mr-1" />
                          Yuklab olish
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleRestoreBackup(backup)}
                        >
                          <Upload className="h-3 w-3 mr-1" />
                          Tiklash
                        </Button>
                      </>
                    )}
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDeleteBackup(backup.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Restore Dialog */}
      <Dialog open={showRestoreDialog} onOpenChange={setShowRestoreDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Zaxiradan tiklash</DialogTitle>
          </DialogHeader>
          {selectedBackup && (
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800">Diqqat!</span>
                </div>
                <p className="text-sm text-yellow-700">
                  Zaxiradan tiklash mavjud ma'lumotlarni almashtirishi mumkin. Iltimos, avval joriy ma'lumotlarni zaxiralang.
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Zaxira:</span>
                  <span>{selectedBackup.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Yaratilgan:</span>
                  <span>{formatDate(selectedBackup.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Hajm:</span>
                  <span>{formatFileSize(selectedBackup.size)}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button className="flex-1 bg-red-600 hover:bg-red-700" onClick={confirmRestore}>
                  <Upload className="mr-2 h-4 w-4" />
                  Tiklash
                </Button>
                <Button variant="outline" onClick={() => setShowRestoreDialog(false)}>
                  Bekor qilish
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
