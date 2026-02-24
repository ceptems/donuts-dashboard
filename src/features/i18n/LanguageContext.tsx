import { createContext, useContext, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../../shared/hooks/useLocalStorage';

export type Language = 'en' | 'ar';

type Translations = typeof en;

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  t: <K extends keyof Translations>(key: K) => Translations[K];
};

const en = {
  dashboard: 'Dashboard',
  orders: 'Orders',
  settings: 'Settings',
  logout: 'Log out',
  welcome: 'Welcome back',
  shopName: 'Sunrise Donuts',
  totalSales: 'Total sales',
  today: 'Today',
  thisWeek: 'This week',
  thisMonth: 'This month',
  statusCounts: 'Status overview',
  topDonuts: 'Top donut flavors',
  searchOrders: 'Search by customer or order ID',
  filterStatus: 'Filter by status',
  allStatuses: 'All statuses',
  orderId: 'Order ID',
  customer: 'Customer',
  createdAt: 'Created at',
  total: 'Total',
  status: 'Status',
  details: 'Details',
  paymentMethod: 'Payment method',
  cashOnDelivery: 'Cash on Delivery',
  items: 'Items',
  quantity: 'Qty',
  price: 'Price',
  updateStatus: 'Update status',
  close: 'Close',
  preparing: 'Preparing',
  new: 'New',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  login: 'Login',
  email: 'Email',
  password: 'Password',
  signIn: 'Sign in',
  language: 'Language',
  viewOrder: 'View order',
  statusProgress: 'Status progress',
  noOrders: 'No orders found',
  nextStep: 'Next step',
  stepThrough: 'Advance status',
  top3Flavors: 'Top 3 flavors',
  refresh: 'Refresh',
  refreshing: 'Refreshing...',
  save: 'Save',
  settingsDescription: 'Personalize your dashboard preferences.',
};

const ar: typeof en = {
  dashboard: 'لوحة التحكم',
  orders: 'الطلبات',
  settings: 'الإعدادات',
  logout: 'تسجيل الخروج',
  welcome: 'مرحباً بعودتك',
  shopName: 'مخبز الدونات',
  totalSales: 'إجمالي المبيعات',
  today: 'اليوم',
  thisWeek: 'هذا الأسبوع',
  thisMonth: 'هذا الشهر',
  statusCounts: 'ملخص الحالات',
  topDonuts: 'أفضل نكهات الدونات',
  searchOrders: 'بحث بالعميل أو رقم الطلب',
  filterStatus: 'تصفية حسب الحالة',
  allStatuses: 'جميع الحالات',
  orderId: 'رقم الطلب',
  customer: 'العميل',
  createdAt: 'تاريخ الطلب',
  total: 'الإجمالي',
  status: 'الحالة',
  details: 'التفاصيل',
  paymentMethod: 'طريقة الدفع',
  cashOnDelivery: 'الدفع عند الاستلام',
  items: 'الأصناف',
  quantity: 'الكمية',
  price: 'السعر',
  updateStatus: 'تحديث الحالة',
  close: 'إغلاق',
  preparing: 'قيد التحضير',
  new: 'جديد',
  out_for_delivery: 'خرج للتوصيل',
  delivered: 'تم التوصيل',
  cancelled: 'أُلغي',
  login: 'تسجيل الدخول',
  email: 'البريد الإلكتروني',
  password: 'كلمة المرور',
  signIn: 'دخول',
  language: 'اللغة',
  viewOrder: 'عرض الطلب',
  statusProgress: 'تقدم الحالة',
  noOrders: 'لا توجد طلبات',
  nextStep: 'الخطوة التالية',
  stepThrough: 'تقدم الحالة',
  top3Flavors: 'أفضل ٣ نكهات',
  refresh: 'تحديث',
  refreshing: 'تحديث...',
  save: 'حفظ',
  settingsDescription: 'خصص تفضيلات لوحة التحكم.',
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useLocalStorage<Language>('donuts-lang', 'en');

  useEffect(() => {
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    const dictionary = language === 'ar' ? ar : en;
    return {
      language,
      setLanguage,
      isRTL: language === 'ar',
      t: (key: keyof Translations) => dictionary[key],
    } satisfies LanguageContextValue;
  }, [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useTranslation = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useTranslation must be used within LanguageProvider');
  return ctx;
};
