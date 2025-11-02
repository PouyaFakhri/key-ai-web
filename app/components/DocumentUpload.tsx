"use client"

import { useState, useRef, useCallback } from 'react';
import { Upload, CloudUpload } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addDocument } from '../store/slices/documentsSlice';
import { t } from '../lib/i18n';

interface UploadedDocument {
  id: string;
  name: string;
  type: 'photo' | 'text' | 'file';
  url?: string;
  content?: string;
  size?: number;
  uploadedAt: string;
}

export function DocumentUpload() {
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.language.current);
  const [open, setOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  }, []);

  const handleFiles = useCallback(async (files: FileList) => {
    setUploading(true);
    
    try {
      const fileArray = Array.from(files);
      
      for (const file of fileArray) {
        await new Promise<void>((resolve) => {
          const reader = new FileReader();

          let type: 'photo' | 'text' | 'file' = 'file';
          if (file.type.startsWith('image/')) {
            type = 'photo';
          } else if (file.type.startsWith('text/')) {
            type = 'text';
          }

          reader.onload = (e) => {
            const newDoc: UploadedDocument = {
              id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
              name: file.name,
              type,
              url: type === 'photo' ? e.target?.result as string : undefined,
              content: type === 'text' ? e.target?.result as string : undefined,
              size: file.size,
              uploadedAt: new Date().toISOString(),
            };

            dispatch(addDocument(newDoc));
            resolve();
          };

          reader.onerror = () => {
            console.error('Failed to read file:', file.name);
            resolve();
          };

          if (type === 'photo') {
            reader.readAsDataURL(file);
          } else if (type === 'text') {
            reader.readAsText(file);
          } else {
            reader.readAsDataURL(file);
          }
        });
      }
      
      setOpen(false);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  }, [dispatch]);

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          className="bg-blue-500 hover:bg-blue-600 text-white shadow-sm"
          aria-label={t('uploadDocument', language)}
        >
          <Upload className="h-4 w-4 mr-2" />
          {t('uploadDocument', language)}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{t('uploadDocument', language)}</DialogTitle>
        </DialogHeader>
        <div
          className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${
            dragActive 
              ? 'border-primary bg-primary/5 scale-[1.02]' 
              : 'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleChange}
            className="hidden"
            accept="image/*,.txt,.pdf,.doc,.docx"
            disabled={uploading}
          />
          
          <div className="flex flex-col items-center gap-4">
            <div className="h-16 w-16 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg">
              <CloudUpload className="h-8 w-8 text-white" />
            </div>
            
            <div className="space-y-2">
              <p className="font-medium">{t('dropFiles', language)}</p>
              <p className="text-sm text-muted-foreground">
                {t('supportedFormats', language)}
              </p>
            </div>
            
            <Button 
              onClick={handleUploadClick}
              disabled={uploading}
              className="mt-2 bg-blue-500 hover:bg-blue-600 text-white"
            >
              {uploading ? (language === 'fa' ? 'در حال آپلود...' : 'Uploading...') : t('upload', language)}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}