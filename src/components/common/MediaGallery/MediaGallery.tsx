"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { PlayCircle, Image as ImageIcon, Download, Share2, Calendar, Clock, User } from "lucide-react";
import { MediaFile } from "@/types/clinic";

interface MediaGalleryProps {
  mediaFiles: MediaFile[];
  title?: string;
  showFilters?: boolean;
}

export function MediaGallery({ mediaFiles, title = "Media kutubxona", showFilters = true }: MediaGalleryProps) {
  const [selectedType, setSelectedType] = useState<"all" | "image" | "video">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMedia = mediaFiles.filter((media) => {
    const matchesType = selectedType === "all" || media.type === selectedType;
    const matchesSearch = media.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (media.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    return matchesType && matchesSearch;
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('uz-UZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Yuklab olish
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Ulashish
          </Button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex gap-2">
                <Button
                  variant={selectedType === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType("all")}
                >
                  Barchasi ({mediaFiles.length})
                </Button>
                <Button
                  variant={selectedType === "image" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType("image")}
                >
                  <ImageIcon className="h-4 w-4 mr-1" />
                  Rasmlar ({mediaFiles.filter(m => m.type === "image").length})
                </Button>
                <Button
                  variant={selectedType === "video" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType("video")}
                >
                  <PlayCircle className="h-4 w-4 mr-1" />
                  Videolar ({mediaFiles.filter(m => m.type === "video").length})
                </Button>
              </div>
              
              <input
                type="text"
                placeholder="Qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredMedia.map((media) => (
          <Card key={media.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-square relative">
              {media.type === "image" ? (
                <img
                  src={media.url}
                  alt={media.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  <div className="text-center">
                    <PlayCircle className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-500">Video</p>
                  </div>
                </div>
              )}
              
              {/* Type badge */}
              <div className="absolute top-2 right-2">
                <Badge variant={media.type === "image" ? "default" : "secondary"}>
                  {media.type === "image" ? "Rasm" : "Video"}
                </Badge>
              </div>
            </div>

            <CardContent className="p-4">
              <div className="space-y-2">
                <h3 className="font-semibold truncate">{media.title}</h3>
                
                {media.description && (
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {media.description}
                  </p>
                )}

                <div className="text-xs text-gray-500 space-y-1">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(media.uploadedAt)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatFileSize(media.size)}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="flex-1">
                        {media.type === "image" ? (
                          <ImageIcon className="h-3 w-3 mr-1" />
                        ) : (
                          <PlayCircle className="h-3 w-3 mr-1" />
                        )}
                        Ko'rish
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      {media.type === "image" ? (
                        <img
                          src={media.url}
                          alt={media.title}
                          className="w-full h-auto max-h-[70vh] object-contain"
                        />
                      ) : (
                        <div className="aspect-video bg-black rounded-lg">
                          <video
                            src={media.url}
                            controls
                            className="w-full h-full rounded-lg"
                          />
                        </div>
                      )}
                      <div className="mt-4">
                        <h3 className="text-lg font-semibold">{media.title}</h3>
                        {media.description && (
                          <p className="text-gray-600 mt-2">{media.description}</p>
                        )}
                        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                          <span>{formatDate(media.uploadedAt)}</span>
                          <span>{formatFileSize(media.size)}</span>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <Button size="sm" variant="outline">
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMedia.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-gray-400">
              <ImageIcon className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Media topilmadi</h3>
              <p className="text-gray-500">
                {searchTerm ? "Qidiruv bo'yicha natija yo'q" : "Hozircha media fayllari mavjud emas"}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
