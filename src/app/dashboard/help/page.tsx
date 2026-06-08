"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  HelpCircle, 
  Search, 
  Book, 
  Video, 
  FileText, 
  Phone, 
  Mail, 
  MessageCircle,
  ExternalLink,
  Clock,
  Users,
  Shield,
  Settings,
  Database,
  DollarSign,
  Calendar
} from "lucide-react";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

export default function HelpPage() {
  const { t } = useAppSettings();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  // Mock data - real app da API dan keladi
  const mockHelpArticles = [
    {
      id: "1",
      title: "Bemor qanday qo'shiladi?",
      category: t('patients'),
      description: "Yangi bemorni qo'shish bo'yicha to'liq ko'rsatma",
      content: "1. Bemorlar bo'limiga o'ting\n2. 'Yangi bemor' tugmasini bosing\n3. Bemor ma'lumotlarini to'ldiring\n4. Kerakli klinikani tanlang\n5. Saqlash tugmasini bosing",
      icon: <Users className="h-4 w-4" />,
      readTime: `3 ${t('minute')}`,
      views: 156,
      helpful: 89
    },
    {
      id: "2",
      title: "Sessiyani qanday boshlash kerak?",
      category: t('sessions'),
      description: "Yangi sessiya boshlash va tugatish tartibi",
      content: "1. Sessiyalar bo'limiga o'ting\n2. 'Yangi sessiya' tugmasini bosing\n3. Bemorni tanlang\n4. Xizmat turini tanlang\n5. 'Boshlash' tugmasini bosing",
      icon: <Calendar className="h-4 w-4" />,
      readTime: `2 ${t('minute')}`,
      views: 234,
      helpful: 167
    }
  ];

  const mockVideos = [
    {
      id: "1",
      title: "CRM tizimiga kirish",
      duration: "02:30",
      thumbnail: "/videos/intro-thumb.jpg",
      views: 523,
      category: "Boshlang'ich"
    }
  ];

  const mockFAQ = [
    {
      id: "1",
      question: "Tizimga kirish uchun nima kerak?",
      answer: "Email va parol kifoya."
    }
  ];

  const categories = [...new Set(mockHelpArticles.map(a => a.category))];

  const filteredArticles = mockHelpArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-blue-600">{t('help_title')}</h1>
          <p className="text-gray-600">{t('help_desc')}</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <MessageCircle className="mr-2 h-4 w-4" />
          {t('help_support')}
        </Button>
      </div>

      {/* Qidiruv */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder={t('help_search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tezkor havolalar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Book className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-semibold mb-1">{t('help_manual')}</h3>
            <p className="text-sm text-gray-600">{t('help_manual_desc')}</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Video className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <h3 className="font-semibold mb-1">{t('help_videos')}</h3>
            <p className="text-sm text-gray-600">{t('help_videos_desc')}</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Phone className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <h3 className="font-semibold mb-1">{t('help_support')}</h3>
            <p className="text-sm text-gray-600">{t('help_support_desc')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Maqolalar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t('help_guides')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1 border rounded-lg text-sm"
            >
              <option value="all">{t('help_all_categories')}</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          
          <div className="space-y-4">
            {filteredArticles.map((article) => (
              <div key={article.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    {article.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{article.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {article.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{article.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{article.views} {t('help_times_viewed')}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>?</span>
                        <span>{article.helpful}% {t('help_helpful')}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    {t('help_details')}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            {t('help_faq')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockFAQ.map((faq) => (
              <div key={faq.id} className="border rounded-lg">
                <button
                  className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">{faq.question}</h3>
                    <span className="text-gray-500">
                      {expandedFAQ === faq.id ? "×" : "+"}
                    </span>
                  </div>
                </button>
                {expandedFAQ === faq.id && (
                  <div className="px-4 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bog'lanish */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            {t('help_support_service')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Phone className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold mb-1">{t('help_phone')}</h3>
              <p className="text-gray-600">+998 90 123 45 67</p>
              <p className="text-sm text-gray-500">{t('help_phone_hours')}</p>
            </div>
            
            <div className="text-center">
              <Mail className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <h3 className="font-semibold mb-1">Email</h3>
              <p className="text-gray-600">support@dentwork.uz</p>
              <p className="text-sm text-gray-500">{t('help_email_resp')}</p>
            </div>
            
            <div className="text-center">
              <MessageCircle className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <h3 className="font-semibold mb-1">{t('help_live_chat')}</h3>
              <p className="text-gray-600">{t('help_live_chat')}</p>
              <p className="text-sm text-gray-500">{t('help_live_chat_resp')}</p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-blue-800">{t('help_additional_res')}</span>
            </div>
            <div className="space-y-2">
              <a href="#" className="flex items-center gap-2 text-blue-700 hover:underline">
                <ExternalLink className="h-4 w-4" />
                {t('help_api_doc')}
              </a>
              <a href="#" className="flex items-center gap-2 text-blue-700 hover:underline">
                <ExternalLink className="h-4 w-4" />
                {t('help_forums')}
              </a>
              <a href="#" className="flex items-center gap-2 text-blue-700 hover:underline">
                <ExternalLink className="h-4 w-4" />
                {t('help_video_guides')}
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
