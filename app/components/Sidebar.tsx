"use client";

import { useState, useCallback } from 'react';
import { 
  LayoutDashboard, FileText, MessageSquare, Settings,
  ChevronLeft, ChevronRight, FolderOpen
} from 'lucide-react';
import { Button } from './ui/button';
import { useAppSelector } from '../store/hooks';
import { t } from '../lib/i18n';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const language = useAppSelector((state) => state.language.current);
  const [collapsed, setCollapsed] = useState(false);
  const isRTL = language === 'fa';

  const menuItems = [
    { id: 'overview', label: language === 'fa' ? 'نمای کلی' : 'Overview', icon: LayoutDashboard },
    { id: 'documents', label: t('documents', language), icon: FileText },
    { id: 'chat', label: t('aiChat', language), icon: MessageSquare },
    { id: 'settings', label: language === 'fa' ? 'تنظیمات' : 'Settings', icon: Settings },
  ];

  const toggleCollapse = useCallback(() => {
    setCollapsed(prev => !prev);
  }, []);

  return (
    <aside 
      className={`
        flex-shrink-0 h-screen sticky top-0 bg-sidebar 
        transition-all duration-300 ease-in-out z-10
        ${collapsed ? 'w-16' : 'w-64'}
        ${isRTL ? 'border-l ml-auto' : 'border-r mr-auto'} border-sidebar-border
      `}
      style={{
        // این خط خیلی مهمه: در RTL، سایدبار رو به راست بچسبون
        order: isRTL ? 1 : 0,
      }}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className={`h-16 px-4 flex items-center ${collapsed ? 'justify-center' : 'justify-between'} border-b border-sidebar-border`}>
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <FolderOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-sm font-semibold tracking-tight">DocuManage</h2>
                <p className="text-xs text-muted-foreground">
                  {language === 'fa' ? 'مدیریت اسناد' : 'Document Manager'}
                </p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={toggleCollapse}
          >
            {collapsed ? (
              isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
            ) : (
              isRTL ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {!collapsed && (
            <p className="px-3 py-2 text-xs text-muted-foreground uppercase tracking-wider">
              {language === 'fa' ? 'منو' : 'Menu'}
            </p>
          )}
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        <Separator />

        {/* User Profile */}
        <div className="p-3">
          <div className={`flex items-center gap-3 p-2 rounded-lg hover:bg-sidebar-accent/50 transition-colors ${collapsed ? 'justify-center' : ''}`}>
            <Avatar className="h-8 w-8 border border-sidebar-border">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                {language === 'fa' ? 'پ' : 'P'}
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {language === 'fa' ? 'پویا دهامارا' : 'Pouya Dhamara'}
                </p>
                <p className="text-xs text-muted-foreground truncate">Admin</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}