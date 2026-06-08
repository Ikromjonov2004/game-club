"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ThemeController } from "@/components/common/ThemeController/ThemeController";
import { useMediaStorage } from "@/hooks/useMediaStorage";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";
import { 
  Settings, 
  Users, 
  Globe, 
  Palette, 
  DollarSign, 
  Bell, 
  Shield, 
  Database,
  Smartphone,
  Mail,
  Lock,
  Building,
  Download,
  Upload,
  Save,
  CheckCircle,
  Info,
  PlayCircle,
  Image
} from "lucide-react";

function SettingsPage() {
  const { addMediaFile, addRecentWork, extractYouTubeId } = useMediaStorage();
  const { settings, setLanguage, t } = useAppSettings();
  const [activeTab, setActiveTab] = useState("general");
  const [showMediaUpload, setShowMediaUpload] = useState(false);
  const [selectedWork, setSelectedWork] = useState({
    clinicType: "dental",
    title: "",
    patient: "",
    price: 0,
    image: "",
    video: "",
    youtubeUrl: ""
  });
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    appointments: true,
    payments: true,
    reports: false
  });

  const [clinicSettings, setClinicSettings] = useState({
    name: "DentWork Clinic",
    phone: "+998901234567",
    email: "info@dentwork.uz",
    address: "Toshkent shahar, Shayxontohur tumani",
    workingHours: "09:00 - 18:00",
    currency: "UZS",
    timezone: "Asia/Tashkent"
  });

  const [pricing, setPricing] = useState({
    dental: { hourly: 5000, vipHourly: 8000 },
    lor: { hourly: 4000, vipHourly: 6000 },
    uzi: { hourly: 6000, vipHourly: 9000 },
    cosmetology: { hourly: 7000, vipHourly: 10000 }
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginNotifications: true
  });

  const tabs = [
    { id: "general", label: t('tab_general'), icon: Settings },
    { id: "clinic", label: t('tab_clinic'), icon: Building },
    { id: "pricing", label: t('tab_pricing'), icon: DollarSign },
    { id: "notifications", label: t('tab_notifications'), icon: Bell },
    { id: "security", label: t('tab_security'), icon: Shield },
    { id: "backup", label: t('tab_backup'), icon: Database },
    { id: "media", label: t('tab_media'), icon: Upload }
  ];

  const handleMediaUpload = (event: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedWork(prev => ({
        ...prev,
        [type]: url
      }));
    }
  };

  const handleYouTubeUrlChange = (url: string) => {
    setSelectedWork(prev => ({
      ...prev,
      youtubeUrl: url,
      video: url // Set video URL to YouTube URL
    }));
  };

  const handleSaveWork = () => {
    if (selectedWork.title && selectedWork.patient && selectedWork.price > 0) {
      // Add recent work
      addRecentWork({
        clinicType: selectedWork.clinicType,
        title: selectedWork.title,
        patient: selectedWork.patient,
        price: selectedWork.price,
        image: selectedWork.image || undefined,
        video: selectedWork.video || undefined,
        completedAt: new Date()
      });

      // Add media files to storage
      if (selectedWork.image) {
        addMediaFile({
          name: `image_${Date.now()}`,
          type: 'image',
          url: selectedWork.image,
          size: 0, // Mock size
          clinicType: selectedWork.clinicType,
          description: `Work image for ${selectedWork.title}`
        });
      }

      if (selectedWork.video) {
        addMediaFile({
          name: `video_${Date.now()}`,
          type: 'video',
          url: selectedWork.video,
          size: 0, // Mock size
          clinicType: selectedWork.clinicType,
          description: `Work video for ${selectedWork.title}`
        });
      }

      // Reset form
      setSelectedWork({
        clinicType: "dental",
        title: "",
        patient: "",
        price: 0,
        image: "",
        video: "",
        youtubeUrl: ""
      });
      setShowMediaUpload(false);
    }
  };

  const renderMediaSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            {t('tab_media')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Dialog open={showMediaUpload} onOpenChange={setShowMediaUpload}>
            <DialogTrigger asChild>
              <Button className="w-full">
                <Upload className="mr-2 h-4 w-4" />
                {t('uploadMedia')}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{t('uploadMedia')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t('clinic')}</Label>
                    <select 
                      value={selectedWork.clinicType}
                      onChange={(e) => setSelectedWork(prev => ({...prev, clinicType: e.target.value}))}
                      className="w-full mt-2 p-2 border rounded-lg"
                    >
                      <option value="dental">{t('dental')}</option>
                      <option value="lor">{t('lor')}</option>
                      <option value="uzi">{t('uzi')}</option>
                      <option value="cosmetology">{t('cosmetology')}</option>
                    </select>
                  </div>
                  <div>
                    <Label>{t('price')} ({t('currency')})</Label>
                    <Input 
                      type="number"
                      value={selectedWork.price}
                      onChange={(e) => setSelectedWork(prev => ({...prev, price: parseInt(e.target.value) || 0}))}
                      className="mt-2"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t('workTitle')}</Label>
                    <Input 
                      value={selectedWork.title}
                      onChange={(e) => setSelectedWork(prev => ({...prev, title: e.target.value}))}
                      placeholder={t('workTitle')}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label>{t('patientName')}</Label>
                    <Input 
                      value={selectedWork.patient}
                      onChange={(e) => setSelectedWork(prev => ({...prev, patient: e.target.value}))}
                      placeholder={t('patientName')}
                      className="mt-2"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t('uploadImage')}</Label>
                    <div className="mt-2">
                      <Input 
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleMediaUpload(e, 'image')}
                        className="w-full"
                      />
                      {selectedWork.image && (
                        <div className="mt-2">
                          <img 
                            src={selectedWork.image} 
                            alt="Preview" 
                            className="w-full h-32 object-cover rounded"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label>{t('uploadVideo')}</Label>
                    <div className="mt-2">
                      <Input 
                        type="file"
                        accept="video/*"
                        onChange={(e) => handleMediaUpload(e, 'video')}
                        className="w-full"
                      />
                      {selectedWork.video && !selectedWork.youtubeUrl && (
                        <div className="mt-2">
                          <video 
                            src={selectedWork.video} 
                            className="w-full h-32 object-cover rounded"
                            controls
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label>{t('uploadYouTube')}</Label>
                  <Input 
                    value={selectedWork.youtubeUrl}
                    onChange={(e) => handleYouTubeUrlChange(e.target.value)}
                    placeholder="https://youtu.be/..."
                    className="mt-2"
                  />
                  {selectedWork.youtubeUrl && (
                    <div className="mt-2">
                      {(() => {
                        const youtubeId = extractYouTubeId(selectedWork.youtubeUrl);
                        if (youtubeId) {
                          return (
                            <div className="relative w-full h-32">
                              <img 
                                src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                                alt="YouTube Preview" 
                                className="w-full h-32 object-cover rounded"
                              />
                              <div className="absolute bottom-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs">
                                YouTube
                              </div>
                            </div>
                          );
                        }
                        return null;
                      })()}
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={handleSaveWork}
                    disabled={!selectedWork.title || !selectedWork.patient || selectedWork.price <= 0}
                    className="flex-1"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    {t('saveAndAddToDashboard')}
                  </Button>
                  <Button variant="outline" onClick={() => setShowMediaUpload(false)}>
                    {t('cancel')}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-blue-800">{t('mediaUploadInstructions')}</span>
            </div>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>{t('step1')}</li>
              <li>{t('step2')}</li>
              <li>{t('step3')}</li>
              <li>{t('step4')}</li>
              <li>{t('step5')}</li>
              <li>{t('step6')}</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            {t('settings_lang_region')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>{t('settings_language')}</Label>
            <div className="flex gap-2 mt-2">
              <Button variant={settings.language === "uz" ? "default" : "outline"} onClick={() => setLanguage("uz")}>
                O'zbekcha
              </Button>
              <Button variant={settings.language === "ru" ? "default" : "outline"} onClick={() => setLanguage("ru")}>
                Русский
              </Button>
              <Button variant={settings.language === "en" ? "default" : "outline"} onClick={() => setLanguage("en")}>
                English
              </Button>
            </div>
          </div>
          
          <div>
            <Label>{t('settings_timezone')}</Label>
            <select 
              value={clinicSettings.timezone}
              onChange={(e) => setClinicSettings({...clinicSettings, timezone: e.target.value})}
              className="w-full mt-2 p-2 border rounded-lg"
            >
              <option value="Asia/Tashkent">O'zbekiston (GMT+5)</option>
              <option value="Europe/Moscow">Moskva (GMT+3)</option>
              <option value="UTC">UTC (GMT+0)</option>
            </select>
          </div>
          
          <div>
            <Label>{t('settings_currency')}</Label>
            <select 
              value={clinicSettings.currency}
              onChange={(e) => setClinicSettings({...clinicSettings, currency: e.target.value})}
              className="w-full mt-2 p-2 border rounded-lg"
            >
              <option value="UZS">So'm (UZS)</option>
              <option value="USD">AQSH dollari (USD)</option>
              <option value="RUB">Rubl (RUB)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            {t('settings_interface')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>{t('settings_theme')}</Label>
            <div className="mt-2">
              <ThemeController />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_theme_compact')}</Label>
              <p className="text-sm text-gray-600">{t('settings_theme_desc')}</p>
            </div>
            <input type="checkbox" className="w-4 h-4" />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderClinicSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            {t('settings_clinic_info')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>{t('settings_clinic_name')}</Label>
              <Input 
                value={clinicSettings.name}
                onChange={(e) => setClinicSettings({...clinicSettings, name: e.target.value})}
                className="mt-2"
              />
            </div>
            <div>
              <Label>{t('settings_phone')}</Label>
              <Input 
                value={clinicSettings.phone}
                onChange={(e) => setClinicSettings({...clinicSettings, phone: e.target.value})}
                className="mt-2"
              />
            </div>
            <div>
              <Label>{t('settings_email')}</Label>
              <Input 
                type="email"
                value={clinicSettings.email}
                onChange={(e) => setClinicSettings({...clinicSettings, email: e.target.value})}
                className="mt-2"
              />
            </div>
            <div>
              <Label>{t('settings_working_hours')}</Label>
              <Input 
                value={clinicSettings.workingHours}
                onChange={(e) => setClinicSettings({...clinicSettings, workingHours: e.target.value})}
                className="mt-2"
              />
            </div>
          </div>
          
          <div>
            <Label>{t('settings_address')}</Label>
            <Input 
              value={clinicSettings.address}
              onChange={(e) => setClinicSettings({...clinicSettings, address: e.target.value})}
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            {t('settings_staff')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-blue-800">{t('settings_staff_roles')}</span>
            </div>
            <p className="text-sm text-blue-700">
              {t('settings_staff_desc')}
            </p>
          </div>
          
          <Button variant="outline" className="w-full">
            <Users className="mr-2 h-4 w-4" />
            {t('settings_manage_staff')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderPricingSettings = () => (
    <div className="space-y-6">
      {Object.entries(pricing).map(([clinic, rates]) => (
        <Card key={clinic}>
          <CardHeader>
            <CardTitle className="capitalize">
              {t(clinic)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>{t('settings_pricing_regular')}</Label>
                <Input 
                  type="number"
                  value={rates.hourly}
                  onChange={(e) => setPricing({
                    ...pricing,
                    [clinic]: { ...rates, hourly: parseInt(e.target.value) || 0 }
                  })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>{t('settings_pricing_vip')}</Label>
                <Input 
                  type="number"
                  value={rates.vipHourly}
                  onChange={(e) => setPricing({
                    ...pricing,
                    [clinic]: { ...rates, vipHourly: parseInt(e.target.value) || 0 }
                  })}
                  className="mt-2"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            {t('settings_payment_methods')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_payment_cash')}</Label>
              <p className="text-sm text-gray-600">{t('settings_payment_cash_desc')}</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_payment_card')}</Label>
              <p className="text-sm text-gray-600">{t('settings_payment_card_desc')}</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_payment_mobile')}</Label>
              <p className="text-sm text-gray-600">{t('electronic_payment')}</p>
            </div>
            <input type="checkbox" className="w-4 h-4" />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            {t('settings_notif_types')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gray-500" />
              <div>
                <Label>{t('settings_notif_email')}</Label>
                <p className="text-sm text-gray-600">{t('settings_notif_email_desc')}</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.email}
              onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="h-4 w-4 text-gray-500" />
              <div>
                <Label>{t('settings_notif_sms')}</Label>
                <p className="text-sm text-gray-600">{t('settings_notif_sms_desc')}</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.sms}
              onChange={(e) => setNotifications({...notifications, sms: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-4 w-4 text-gray-500" />
              <div>
                <Label>{t('settings_notif_push')}</Label>
                <p className="text-sm text-gray-600">{t('settings_notif_push_desc')}</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.push}
              onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('settings_notif_events')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_notif_appointment')}</Label>
              <p className="text-sm text-gray-600">{t('settings_notif_appointment_desc')}</p>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.appointments}
              onChange={(e) => setNotifications({...notifications, appointments: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_notif_payment')}</Label>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.payments}
              onChange={(e) => setNotifications({...notifications, payments: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_notif_reports')}</Label>
              <p className="text-sm text-gray-600">{t('settings_notif_reports_desc')}</p>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.reports}
              onChange={(e) => setNotifications({...notifications, reports: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            {t('tab_security')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_security_2fa')}</Label>
              <p className="text-sm text-gray-600">{t('settings_security_2fa_desc')}</p>
            </div>
            <input 
              type="checkbox" 
              checked={security.twoFactorAuth}
              onChange={(e) => setSecurity({...security, twoFactorAuth: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
          
          <div>
            <Label>{t('settings_security_timeout')}</Label>
            <Input 
              type="number"
              value={security.sessionTimeout}
              onChange={(e) => setSecurity({...security, sessionTimeout: parseInt(e.target.value) || 30})}
              className="mt-2"
            />
            <p className="text-sm text-gray-600 mt-1">{t('settings_security_timeout_desc')}</p>
          </div>
          
          <div>
            <Label>{t('settings_security_expiry')}</Label>
            <Input 
              type="number"
              value={security.passwordExpiry}
              onChange={(e) => setSecurity({...security, passwordExpiry: parseInt(e.target.value) || 90})}
              className="mt-2"
            />
            <p className="text-sm text-gray-600 mt-1">{t('settings_security_expiry_desc')}</p>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_security_login_notif')}</Label>
              <p className="text-sm text-gray-600">{t('settings_security_login_notif_desc')}</p>
            </div>
            <input 
              type="checkbox" 
              checked={security.loginNotifications}
              onChange={(e) => setSecurity({...security, loginNotifications: e.target.checked})}
              className="w-4 h-4" 
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('settings_security_change_pwd')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>{t('settings_security_current_pwd')}</Label>
            <Input type="password" className="mt-2" />
          </div>
          <div>
            <Label>{t('settings_security_new_pwd')}</Label>
            <Input type="password" className="mt-2" />
          </div>
          <div>
            <Label>{t('settings_security_confirm_pwd')}</Label>
            <Input type="password" className="mt-2" />
          </div>
          <Button className="w-full">
            <Lock className="mr-2 h-4 w-4" />
            {t('settings_security_change_pwd')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderBackupSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            {t('settings_backup_auto')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-800">{t('settings_backup_last')}</span>
            </div>
            <p className="text-sm text-green-700">2024-01-19 14:30:25 - {t('settings_backup_success')}</p>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_backup_daily')}</Label>
              <p className="text-sm text-gray-600">{t('settings_backup_daily_desc')}</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>{t('settings_backup_weekly')}</Label>
              <p className="text-sm text-gray-600">{t('settings_backup_weekly_desc')}</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            {t('settings_backup_manage')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="w-full">
              <Download className="mr-2 h-4 w-4" />
              {t('settings_backup_download')}
            </Button>
            <Button variant="outline" className="w-full">
              <Upload className="mr-2 h-4 w-4" />
              {t('settings_backup_restore')}
            </Button>
          </div>
          
          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Save className="h-4 w-4 text-yellow-600" />
              <span className="font-medium text-yellow-800">{t('settings_backup_warning')}</span>
            </div>
            <p className="text-sm text-yellow-700">
              {t('settings_backup_warning_desc')}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "general": return renderGeneralSettings();
      case "clinic": return renderClinicSettings();
      case "pricing": return renderPricingSettings();
      case "notifications": return renderNotificationSettings();
      case "security": return renderSecuritySettings();
      case "backup": return renderBackupSettings();
      case "media": return renderMediaSettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('settings_title')}</h1>
          <p className="text-gray-600">{t('settings_desc')}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-1 p-1 rounded-lg border bg-background">
            <button
              onClick={() => setLanguage('uz')}
              className={`px-3 py-1 rounded text-sm ${
                settings.language === 'uz' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
            >
              O'zbek
            </button>
            <button
              onClick={() => setLanguage('ru')}
              className={`px-3 py-1 rounded text-sm ${
                settings.language === 'ru' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
            >
              Русский
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded text-sm ${
                settings.language === 'en' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
            >
              English
            </button>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Save className="mr-2 h-4 w-4" />
            {t('settings_save_all')}
          </Button>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex flex-wrap gap-2 border-b">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {renderContent()}
    </div>
  );
}

export default SettingsPage;
