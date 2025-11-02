"use client";

import { useEffect, useState, useCallback } from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { useAppSelector } from "./store/hooks";
import { Sidebar } from "./components/Sidebar";
import { TopHeader } from "./components/TopHeader";
import { DocumentList } from "./components/DocumentList";
import { DocumentUpload } from "./components/DocumentUpload";
import { ChatInterface } from "./components/ChatInterface";
import { StatsCards } from "./components/StatsCards";
import { Toaster } from "./components/ui/sonner";
import { t } from "./lib/i18n";

function AppContent() {
  const theme = useAppSelector((state) => state.theme.mode);
  const language = useAppSelector((state) => state.language.current);
  const [activeTab, setActiveTab] = useState("overview");
  const isRTL = language === "fa";

  // اعمال تم، زبان و جهت متن
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.setAttribute("dir", isRTL ? "rtl" : "ltr");
    root.setAttribute("lang", language);
  }, [theme, language, isRTL]);

  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab);
  }, []);

  const getBreadcrumbs = useCallback((): string[] => {
    switch (activeTab) {
      case "overview":
        return [t("dashboard", language), t("overview", language)];
      case "documents":
        return [t("dashboard", language), t("documents", language)];
      case "chat":
        return [t("dashboard", language), t("aiChat", language)];
      case "settings":
        return [t("dashboard", language), t("settings", language)];
      default:
        return [t("dashboard", language)];
    }
  }, [activeTab, language]);

  const renderContent = useCallback(() => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl mb-1">
                {language === "fa" ? "خوش آمدید" : "Welcome Back"}
              </h1>
              <p className="text-muted-foreground">
                {language === "fa"
                  ? "امروز چه کاری می‌توانم برایتان انجام دهم؟"
                  : "Here's what's happening with your documents today"}
              </p>
            </div>
            <StatsCards />
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">
                  {language === "fa" ? "دستیار هوشمند" : "AI Assistant"}
                </h2>
                <ChatInterface />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">
                    {language === "fa" ? "اسناد اخیر" : "Recent Documents"}
                  </h2>
                  <DocumentUpload />
                </div>
                <DocumentList />
              </div>
            </div>
          </div>
        );

      case "documents":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl mb-1">{t("documents", language)}</h1>
                <p className="text-muted-foreground">
                  {language === "fa"
                    ? "مدیریت و سازماندهی تمام فایل‌های خود"
                    : "Manage and organize all your files"}
                </p>
              </div>
              <DocumentUpload />
            </div>
            <DocumentList />
          </div>
        );

      case "chat":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl mb-1">{t("chatWithAI", language)}</h1>
              <p className="text-muted-foreground">
                {language === "fa"
                  ? "با دستیار هوشمند خود گفتگو کنید"
                  : "Chat with your AI assistant"}
              </p>
            </div>
            <div className="max-w-4xl">
              <ChatInterface />
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl mb-1">
                {language === "fa" ? "تنظیمات" : "Settings"}
              </h1>
              <p className="text-muted-foreground">
                {language === "fa"
                  ? "تنظیمات حساب کاربری و برنامه خود را مدیریت کنید"
                  : "Manage your account and application settings"}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-lg font-semibold mb-2">
                  {language === "fa" ? "اطلاعات پروفایل" : "Profile Information"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === "fa" ? "در حال توسعه..." : "Coming soon..."}
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-lg font-semibold mb-2">
                  {language === "fa" ? "تنظیمات امنیتی" : "Security Settings"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === "fa" ? "در حال توسعه..." : "Coming soon..."}
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  }, [activeTab, language]);

  return (
    <div
      className={`
        min-h-screen bg-background flex
        ${isRTL ? "flex-row-reverse" : "flex-row"}
      `}
    >
      {/* سایدبار - همیشه در صفحه، سمت راست در RTL، سمت چپ در LTR */}
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* محتوای اصلی - کنار سایدبار */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <TopHeader breadcrumbs={getBreadcrumbs()} />
        <main className="flex-1 overflow-auto bg-background">
          <div className="max-w-[1600px] mx-auto p-6">{renderContent()}</div>
        </main>
      </div>

      <Toaster />
    </div>
  );
}

export default function Home() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}