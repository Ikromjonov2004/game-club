"use client";

import { useState, useEffect } from 'react';

export interface MediaFile {
  id: string;
  name: string;
  type: 'image' | 'video' | 'youtube';
  url: string;
  thumbnail?: string;
  size: number;
  uploadDate: Date;
  clinicType?: string;
  patientId?: string;
  patientName?: string;
  description?: string;
  tags?: string[];
}

export interface RecentWork {
  id: string;
  clinicType: string;
  title: string;
  patient: string;
  price: number;
  image?: string;
  video?: string;
  completedAt: Date;
  mediaFiles?: MediaFile[];
}

const STORAGE_KEY = 'dentwork_media_files';
const RECENT_WORKS_KEY = 'dentwork_recent_works';
const LANGUAGE_KEY = 'dentwork_language';

export function useMediaStorage() {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [recentWorks, setRecentWorks] = useState<RecentWork[]>([]);
  const [language, setLanguage] = useState<'uz' | 'ru' | 'en'>('uz');
  const [loading, setLoading] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadData = () => {
      try {
        const storedMedia = localStorage.getItem(STORAGE_KEY);
        const storedWorks = localStorage.getItem(RECENT_WORKS_KEY);
        const storedLanguage = localStorage.getItem(LANGUAGE_KEY);
        
        if (storedMedia) {
          const parsedMedia = JSON.parse(storedMedia);
          setMediaFiles(parsedMedia.map((file: any) => ({
            ...file,
            uploadDate: new Date(file.uploadDate)
          })));
        }
        
        if (storedWorks) {
          const parsedWorks = JSON.parse(storedWorks);
          setRecentWorks(parsedWorks.map((work: any) => ({
            ...work,
            completedAt: new Date(work.completedAt)
          })));
        }

        if (storedLanguage) {
          setLanguage(storedLanguage as 'uz' | 'ru' | 'en');
        }
      } catch (error) {
        console.error('Error loading media data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Save language to localStorage
  const saveLanguage = (lang: 'uz' | 'ru' | 'en') => {
    try {
      localStorage.setItem(LANGUAGE_KEY, lang);
      setLanguage(lang);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  // Save media files to localStorage
  const saveMediaFiles = (files: MediaFile[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
      setMediaFiles(files);
    } catch (error) {
      console.error('Error saving media files:', error);
    }
  };

  // Save recent works to localStorage
  const saveRecentWorks = (works: RecentWork[]) => {
    try {
      localStorage.setItem(RECENT_WORKS_KEY, JSON.stringify(works));
      setRecentWorks(works);
    } catch (error) {
      console.error('Error saving recent works:', error);
    }
  };

  // Extract YouTube video ID from URL
  const extractYouTubeId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/watch\?.*v=([^&\n?#]+)/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  // Get YouTube thumbnail URL
  const getYouTubeThumbnail = (videoId: string): string => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  // Add new media file
  const addMediaFile = (file: Omit<MediaFile, 'id' | 'uploadDate'>) => {
    const newFile: MediaFile = {
      ...file,
      id: Date.now().toString(),
      uploadDate: new Date()
    };

    // If it's a YouTube URL, extract video ID and set thumbnail
    if (file.type === 'video' && file.url.includes('youtube')) {
      const videoId = extractYouTubeId(file.url);
      if (videoId) {
        newFile.type = 'youtube';
        newFile.thumbnail = getYouTubeThumbnail(videoId);
      }
    }

    const updatedFiles = [...mediaFiles, newFile];
    saveMediaFiles(updatedFiles);
    return newFile;
  };

  // Add new recent work
  const addRecentWork = (work: Omit<RecentWork, 'id'>) => {
    const newWork: RecentWork = {
      ...work,
      id: Date.now().toString()
    };

    const updatedWorks = [newWork, ...recentWorks].slice(0, 10); // Keep only last 10 works
    saveRecentWorks(updatedWorks);
    return newWork;
  };

  // Update recent work with media
  const updateRecentWorkWithMedia = (workId: string, mediaFile: MediaFile) => {
    const updatedWorks = recentWorks.map(work => {
      if (work.id === workId) {
        return {
          ...work,
          mediaFiles: [...(work.mediaFiles || []), mediaFile],
          image: mediaFile.type === 'image' ? mediaFile.url : work.image,
          video: mediaFile.url
        };
      }
      return work;
    });

    saveRecentWorks(updatedWorks);
  };

  // Delete media file
  const deleteMediaFile = (fileId: string) => {
    const updatedFiles = mediaFiles.filter(file => file.id !== fileId);
    saveMediaFiles(updatedFiles);

    // Remove from recent works
    const updatedWorks = recentWorks.map(work => ({
      ...work,
      mediaFiles: work.mediaFiles?.filter(file => file.id !== fileId) || []
    }));
    saveRecentWorks(updatedWorks);
  };

  // Get media files by clinic type
  const getMediaFilesByClinic = (clinicType: string) => {
    return mediaFiles.filter(file => file.clinicType === clinicType);
  };

  // Get recent works by clinic type
  const getRecentWorksByClinic = (clinicType: string) => {
    return recentWorks.filter(work => work.clinicType === clinicType);
  };

  // Get latest media files (for dashboard)
  const getLatestMediaFiles = (limit: number = 6) => {
    return mediaFiles
      .sort((a, b) => b.uploadDate.getTime() - a.uploadDate.getTime())
      .slice(0, limit);
  };

  return {
    mediaFiles,
    recentWorks,
    language,
    loading,
    saveLanguage,
    addMediaFile,
    addRecentWork,
    updateRecentWorkWithMedia,
    deleteMediaFile,
    getMediaFilesByClinic,
    getRecentWorksByClinic,
    getLatestMediaFiles,
    extractYouTubeId,
    getYouTubeThumbnail
  };
}
