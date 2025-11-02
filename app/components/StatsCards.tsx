import { TrendingUp, TrendingDown, FileText, Image, FolderOpen, File } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { useAppSelector } from '../store/hooks';
import { useMemo } from 'react';

interface StatCard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

export function StatsCards() {
  const language = useAppSelector((state) => state.language.current);
  const documents = useAppSelector((state) => state.documents.items);
  
  const stats = useMemo((): StatCard[] => {
    const photoCount = documents.filter(d => d.type === 'photo').length;
    const textCount = documents.filter(d => d.type === 'text').length;
    const fileCount = documents.filter(d => d.type === 'file').length;
    const totalCount = documents.length;
    
    return [
      {
        title: language === 'fa' ? 'کل اسناد' : 'Total Documents',
        value: totalCount.toString(),
        change: '+12.5%',
        trend: 'up',
        icon: FolderOpen,
        color: 'bg-blue-500',
      },
      {
        title: language === 'fa' ? 'تصاویر' : 'Images',
        value: photoCount.toString(),
        change: '+8.2%',
        trend: 'up',
        icon: Image,
        color: 'bg-purple-500',
      },
      {
        title: language === 'fa' ? 'فایل‌های متنی' : 'Text Files',
        value: textCount.toString(),
        change: '-3.1%',
        trend: 'down',
        icon: FileText,
        color: 'bg-cyan-500',
      },
      {
        title: language === 'fa' ? 'سایر فایل‌ها' : 'Other Files',
        value: fileCount.toString(),
        change: '+15.3%',
        trend: 'up',
        icon: File,
        color: 'bg-emerald-500',
      },
    ];
  }, [documents, language]);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index} className="border-border hover:shadow-lg transition-all hover:-translate-y-0.5">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`h-12 w-12 rounded-xl ${stat.color} flex items-center justify-center shadow-md`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
                stat.trend === 'up' 
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400' 
                  : 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400'
              }`}>
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>{stat.change}</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}