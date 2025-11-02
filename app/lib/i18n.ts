export const translations = {
  en: {
    // Navigation & Layout
    dashboard: 'Dashboard',
    documents: 'Documents',
    aiChat: 'AI Chat',
    
    // Theme & Language
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    language: 'Language',
    
    // Documents
    allDocuments: 'All Documents',
    photos: 'Photos',
    textFiles: 'Text Files',
    files: 'Files',
    search: 'Search documents...',
    uploadDocument: 'Upload Document',
    deleteDocument: 'Delete Document',
    deleteConfirm: 'Are you sure you want to delete this document?',
    cancel: 'Cancel',
    delete: 'Delete',
    upload: 'Upload',
    uploadedAt: 'Uploaded',
    noDocuments: 'No documents found',
    
    // AI Chat
    chatWithAI: 'Chat with AI',
    typeMessage: 'Type your message...',
    send: 'Send',
    clearChat: 'Clear Chat',
    
    // Upload
    dropFiles: 'Drop files here or click to upload',
    supportedFormats: 'Supported formats: Images, Text, PDF, Documents',
    
    // Common
    close: 'Close',
    edit: 'Edit',
    save: 'Save',
  },
  fa: {
    // Navigation & Layout
    dashboard: 'داشبورد',
    documents: 'اسناد',
    aiChat: 'گفتگو با هوش مصنوعی',
    
    // Theme & Language
    darkMode: 'حالت تاریک',
    lightMode: 'حالت روشن',
    language: 'زبان',
    
    // Documents
    allDocuments: 'همه اسناد',
    photos: 'تصاویر',
    textFiles: 'فایل‌های متنی',
    files: 'فایل‌ها',
    search: 'جستجوی اسناد...',
    uploadDocument: 'بارگذاری سند',
    deleteDocument: 'حذف سند',
    deleteConfirm: 'آیا مطمئن هستید که می‌خواهید این سند را حذف کنید؟',
    cancel: 'لغو',
    delete: 'حذف',
    upload: 'بارگذاری',
    uploadedAt: 'بارگذاری شده در',
    noDocuments: 'سندی یافت نشد',
    
    // AI Chat
    chatWithAI: 'گفتگو با هوش مصنوعی',
    typeMessage: 'پیام خود را تایپ کنید...',
    send: 'ارسال',
    clearChat: 'پاک کردن گفتگو',
    
    // Upload
    dropFiles: 'فایل‌ها را اینجا رها کنید یا کلیک کنید',
    supportedFormats: 'فرمت‌های پشتیبانی شده: تصاویر، متن، PDF، اسناد',
    
    // Common
    close: 'بستن',
    edit: 'ویرایش',
    save: 'ذخیره',
  },
};

export type Language = 'en' | 'fa';
export type TranslationKey = keyof typeof translations.en;

export const t = (key: TranslationKey, lang: Language): string => {
  return translations[lang][key] || translations.en[key] || key;
};