"use client"

import { useState, useMemo, useCallback } from 'react';
import { FileText, Image as ImageIcon, File, Trash2, Search, Download, Eye, MoreVertical } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { deleteDocument, setFilter, setSearchQuery } from '../store/slices/documentsSlice';
import { t } from '../lib/i18n';
import { ScrollArea } from './ui/scroll-area';

type DocumentFilter = 'all' | 'photo' | 'text' | 'file';

export function DocumentList() {
  const dispatch = useAppDispatch();
  const { items, filter, searchQuery } = useAppSelector((state) => state.documents);
  const language = useAppSelector((state) => state.language.current);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredDocuments = useMemo(() => {
    return items.filter((doc) => {
      const matchesFilter = filter === 'all' || doc.type === filter;
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [items, filter, searchQuery]);

  const getIcon = useCallback((type: string) => {
    switch (type) {
      case 'photo':
        return <ImageIcon className="h-5 w-5" />;
      case 'text':
        return <FileText className="h-5 w-5" />;
      default:
        return <File className="h-5 w-5" />;
    }
  }, []);

  const formatSize = useCallback((bytes?: number) => {
    if (!bytes) return 'N/A';
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  }, []);

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }, [language]);

  const handleFilterChange = useCallback((value: string) => {
    dispatch(setFilter(value as DocumentFilter));
  }, [dispatch]);

  const handleSearchChange = useCallback((value: string) => {
    dispatch(setSearchQuery(value));
  }, [dispatch]);

  const handleDelete = useCallback((id: string) => {
    dispatch(deleteDocument(id));
    setDeleteId(null);
  }, [dispatch]);

  const handleViewDocument = useCallback((doc: any) => {
    // منطق مشاهده سند
    console.log('View document:', doc);
  }, []);

  const handleDownloadDocument = useCallback((doc: any) => {
    // منطق دانلود سند
    console.log('Download document:', doc);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('search', language)}
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10 h-10 bg-muted border-border"
            aria-label={t('search', language)}
          />
        </div>
        <Tabs value={filter} onValueChange={handleFilterChange} className="w-full sm:w-auto">
          <TabsList className="grid w-full grid-cols-4 h-10 bg-muted">
            <TabsTrigger value="all">{language === 'fa' ? 'همه' : 'All'}</TabsTrigger>
            <TabsTrigger value="photo">{language === 'fa' ? 'تصاویر' : 'Photos'}</TabsTrigger>
            <TabsTrigger value="text">{language === 'fa' ? 'متن' : 'Text'}</TabsTrigger>
            <TabsTrigger value="file">{language === 'fa' ? 'فایل' : 'Files'}</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="h-[calc(100vh-320px)]">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDocuments.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <FileText className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-muted-foreground">{t('noDocuments', language)}</p>
            </div>
          ) : (
            filteredDocuments.map((doc) => (
              <Card 
                key={doc.id} 
                className="overflow-hidden border-border hover:shadow-md transition-shadow"
              >
                <CardContent className="p-0">
                  {doc.type === 'photo' && doc.url && (
                    <div className="relative overflow-hidden bg-muted aspect-video">
                      <img
                        src={doc.url}
                        alt={doc.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                  
                  {doc.type !== 'photo' && (
                    <div className="aspect-video bg-muted flex items-center justify-center border-b border-border">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        {getIcon(doc.type)}
                      </div>
                    </div>
                  )}

                  <div className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium truncate mb-1">{doc.name}</h3>
                        <p className="text-xs text-muted-foreground">{formatSize(doc.size)}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 shrink-0"
                            aria-label={language === 'fa' ? 'منوی عملیات' : 'Actions menu'}
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDocument(doc)}>
                            <Eye className="h-4 w-4 mr-2" />
                            {language === 'fa' ? 'مشاهده' : 'View'}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownloadDocument(doc)}>
                            <Download className="h-4 w-4 mr-2" />
                            {language === 'fa' ? 'دانلود' : 'Download'}
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive focus:text-destructive"
                            onClick={() => setDeleteId(doc.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            {language === 'fa' ? 'حذف' : 'Delete'}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="capitalize text-xs">
                        {doc.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{formatDate(doc.uploadedAt)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('deleteDocument', language)}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('deleteConfirm', language)}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel', language)}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && handleDelete(deleteId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t('delete', language)}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}