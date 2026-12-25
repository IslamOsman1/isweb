import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  CheckCircle2,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Globe,
  ImagePlus,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  PlusCircle,
  Save,
  Search,
  Settings,
  Sparkles,
  Trash2,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { loginAdmin, useSiteData } from '../data/DataContext';
import RequestInbox from './RequestInbox';
import LanguageSwitcher from './LanguageSwitcher';

/* Single-input field definitions: each bilingual pair syncs automatically on save */
const SECTION_FIELDS = {
  services: [
    { key: 'titleAr', sync: 'titleEn', labelAr: 'عنوان الخدمة', labelEn: 'Service Title', type: 'text', required: true },
    { key: 'icon', labelAr: 'الأيقونة', labelEn: 'Icon', type: 'select', options: ['layout', 'smartphone', 'code', 'cart', 'palette', 'wrench'] },
    { key: 'descAr', sync: 'descEn', labelAr: 'وصف الخدمة', labelEn: 'Description', type: 'textarea', full: true },
    { key: 'img', labelAr: 'صورة اختيارية', labelEn: 'Optional Image', type: 'image', full: true },
  ],
  projects: [
    { key: 'titleAr', sync: 'titleEn', labelAr: 'اسم المشروع', labelEn: 'Project Name', type: 'text', required: true },
    { key: 'statusAr', sync: 'statusEn', labelAr: 'حالة المشروع', labelEn: 'Status', type: 'text', placeholder: 'مكتمل / قيد التطوير' },
    { key: 'tags', labelAr: 'التصنيفات (مفصولة بفاصلة)', labelEn: 'Tags (comma separated)', type: 'text', dir: 'ltr', placeholder: 'SaaS, Dashboard, React' },
    { key: 'projectUrl', labelAr: 'رابط المشروع (اختياري)', labelEn: 'Live URL (optional)', type: 'text', dir: 'ltr', placeholder: 'https://...' },
    { key: 'progress', labelAr: 'نسبة الإنجاز', labelEn: 'Completion %', type: 'range', full: true },
    { key: 'descAr', sync: 'descEn', labelAr: 'وصف المشروع', labelEn: 'Project Description', type: 'textarea', full: true },
    { key: 'img', labelAr: 'صورة المشروع', labelEn: 'Cover Image', type: 'image', full: true },
  ],
  jobs: [
    { key: 'titleAr', sync: 'titleEn', labelAr: 'المسمى الوظيفي', labelEn: 'Job Title', type: 'text', required: true },
    { key: 'locationAr', sync: 'locationEn', labelAr: 'مكان العمل', labelEn: 'Location', type: 'text', placeholder: 'عن بُعد / هجين' },
    { key: 'typeAr', sync: 'typeEn', labelAr: 'نوع الدوام', labelEn: 'Employment Type', type: 'text', placeholder: 'دوام كامل / تعاقد' },
    { key: 'descAr', sync: 'descEn', labelAr: 'وصف الوظيفة والمتطلبات', labelEn: 'Job Description', type: 'textarea', full: true },
  ],
  testimonials: [
    { key: 'nameAr', sync: 'nameEn', labelAr: 'اسم العميل', labelEn: 'Client Name', type: 'text', required: true },
    { key: 'roleAr', sync: 'roleEn', labelAr: 'المنصب / الشركة', labelEn: 'Role / Company', type: 'text' },
    { key: 'quoteAr', sync: 'quoteEn', labelAr: 'رأي العميل', labelEn: 'Testimonial Quote', type: 'textarea', full: true },
    { key: 'img', labelAr: 'صورة العميل (اختياري)', labelEn: 'Avatar (optional)', type: 'image', full: true },
  ],
  team: [
    { key: 'name', labelAr: 'الاسم', labelEn: 'Full Name', type: 'text', required: true },
    { key: 'roleAr', sync: 'roleEn', labelAr: 'الدور الوظيفي', labelEn: 'Role', type: 'text' },
    { key: 'img', labelAr: 'الصورة الشخصية', labelEn: 'Portrait Image', type: 'image', full: true },
  ],
  posts: [
    { key: 'titleAr', sync: 'titleEn', labelAr: 'عنوان المقال', labelEn: 'Article Title', type: 'text', required: true },
    { key: 'date', labelAr: 'التاريخ', labelEn: 'Publish Date', type: 'text', dir: 'ltr' },
    { key: 'descAr', sync: 'descEn', labelAr: 'محتوى / ملخص المقال', labelEn: 'Article Content', type: 'textarea', full: true },
    { key: 'img', labelAr: 'صورة الغلاف', labelEn: 'Cover Image', type: 'image', full: true },
  ],
  faqs: [
    { key: 'qAr', sync: 'qEn', labelAr: 'السؤال', labelEn: 'Question', type: 'text', full: true, required: true },
    { key: 'aAr', sync: 'aEn', labelAr: 'الإجابة', labelEn: 'Answer', type: 'textarea', full: true, required: true },
  ],
};

const SETTING_FIELDS = [
  { key: 'brandName', labelAr: 'اسم العلامة التجارية', labelEn: 'Brand Name', type: 'text', dir: 'ltr' },
  { key: 'siteUrl', labelAr: 'رابط الموقع', labelEn: 'Site URL', type: 'text', dir: 'ltr' },
  { key: 'email', labelAr: 'البريد الإلكتروني الرسمي', labelEn: 'Contact Email', type: 'text', dir: 'ltr' },
  { key: 'phone', labelAr: 'رقم الهاتف / واتساب', labelEn: 'Phone / WhatsApp', type: 'text', dir: 'ltr' },
  { key: 'addressAr', sync: 'addressEn', labelAr: 'الموقع / نطاق العمل', labelEn: 'Location / Coverage', type: 'text', full: true },
  { key: 'seoTitleAr', sync: 'seoTitleEn', labelAr: 'عنوان محركات البحث (SEO Title)', labelEn: 'SEO Title', type: 'text', full: true },
  { key: 'seoDescriptionAr', sync: 'seoDescriptionEn', labelAr: 'وصف محركات البحث (SEO Description)', labelEn: 'SEO Description', type: 'textarea', full: true },
  { key: 'seoKeywordsAr', sync: 'seoKeywordsEn', labelAr: 'الكلمات المفتاحية (SEO Keywords)', labelEn: 'SEO Keywords', type: 'text', full: true },
  { key: 'facebookUrl', labelAr: 'رابط فيسبوك', labelEn: 'Facebook URL', type: 'text', dir: 'ltr' },
  { key: 'instagramUrl', labelAr: 'رابط إنستغرام', labelEn: 'Instagram URL', type: 'text', dir: 'ltr' },
  { key: 'githubUrl', labelAr: 'رابط GitHub', labelEn: 'GitHub URL', type: 'text', dir: 'ltr' },
  { key: 'heroImage', labelAr: 'صورة الواجهة الرئيسية', labelEn: 'Hero Image', type: 'image', full: true },
  { key: 'seoImage', labelAr: 'صورة المشاركة (OpenGraph)', labelEn: 'SEO Share Image', type: 'image', full: true },
];

const EMPTY_BY_SECTION = {
  services: { titleAr: '', titleEn: '', descAr: '', descEn: '', icon: 'layout', img: '' },
  projects: { titleAr: '', titleEn: '', descAr: '', descEn: '', img: '', projectUrl: '', tags: '', progress: 100, statusAr: 'مكتمل', statusEn: 'مكتمل' },
  jobs: { titleAr: '', titleEn: '', descAr: '', descEn: '', locationAr: 'عن بُعد', locationEn: 'عن بُعد', typeAr: 'دوام كامل', typeEn: 'دوام كامل', img: '' },
  testimonials: { nameAr: '', nameEn: '', roleAr: '', roleEn: '', quoteAr: '', quoteEn: '', img: '' },
  team: { name: '', roleAr: '', roleEn: '', img: '' },
  posts: { titleAr: '', titleEn: '', descAr: '', descEn: '', img: '', date: new Date().toISOString().slice(0, 10) },
  faqs: { qAr: '', qEn: '', aAr: '', aEn: '' },
};

function LoginScreen({ onLogin }) {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setPending(true);
    setError('');
    try {
      await loginAdmin(password);
      onLogin();
    } catch {
      setError(ar ? 'تعذر الدخول. تحقق من كلمة المرور واتصال الخادم.' : 'Unable to sign in. Check your password and server connection.');
    } finally {
      setPending(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
      style={{
        background:
          'radial-gradient(760px 440px at 18% 10%, rgba(14,111,255,0.22), transparent 60%), radial-gradient(640px 420px at 84% 90%, rgba(124,232,50,0.14), transparent 60%), #050810',
      }}
    >
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-3xl p-8 border border-sky-400/20 bg-[#0a101f]/90 backdrop-blur-xl shadow-2xl"
      >
        <div className="flex items-center justify-between mb-7">
          <div className="flex items-center gap-3">
            <span className="brand-logo-wrap">
              <img src="/logo.png" alt="IsWeb Studio" />
            </span>
            <div dir="ltr">
              <strong className="block text-white text-lg font-bold">IsWeb Studio</strong>
              <span className="text-[10px] tracking-[0.2em] text-sky-300 font-semibold">ADMIN COMMAND</span>
            </div>
          </div>
          <LanguageSwitcher />
        </div>

        <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center mb-5 text-[#7ce832]">
          <Lock size={22} />
        </div>

        <h1 className="text-2xl font-extrabold text-white mb-2">
          {ar ? 'دخول لوحة التحكم' : 'Admin Portal Login'}
        </h1>
        <p className="text-slate-400 text-sm mb-6">
          {ar
            ? 'أدخل كلمة مرور الإدارة للتحكم في المحتوى والطلبات.'
            : 'Enter your administrator password to manage content and client inquiries.'}
        </p>

        <label className="block text-xs font-semibold text-slate-300 mb-2">
          {ar ? 'كلمة المرور' : 'Password'}
        </label>
        <div className="relative">
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={show ? 'text' : 'password'}
            className="w-full bg-[#050810] border border-slate-700/80 rounded-xl px-4 py-3 pe-12 text-white focus:outline-none focus:border-cyan-400"
            placeholder="••••••••"
            autoFocus
            required
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute top-1/2 -translate-y-1/2 end-3 text-slate-400 hover:text-white"
            aria-label="Toggle password visibility"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error && (
          <p className="mt-3 text-sm text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <button
          disabled={pending}
          className="studio-btn btn-brand w-full mt-6 disabled:opacity-50"
        >
          <span>{pending ? (ar ? 'جاري التحقق…' : 'Signing in…') : ar ? 'دخول لوحة التحكم' : 'Sign In'}</span>
        </button>

        <a
          href="/"
          className="block text-center mt-5 text-sm text-sky-300 hover:text-[#7ce832] transition-colors"
        >
          {ar ? '← العودة إلى الموقع' : '← Back to website'}
        </a>
      </form>
    </div>
  );
}

function SmartField({ field, data, onUpdate, uploadImage, ar }) {
  const [uploading, setUploading] = useState(false);
  const val = data[field.key] ?? (field.sync ? data[field.sync] : '') ?? '';
  const inputCls =
    'w-full bg-[#050810] border border-slate-700/70 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors';

  const handleChange = (nextVal) => {
    onUpdate(field.key, nextVal, field.sync);
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      handleChange(url);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={field.full ? 'md:col-span-2' : ''}>
      <label className="block">
        <span className="block text-xs font-semibold text-slate-300 mb-1.5">
          {ar ? field.labelAr : field.labelEn}
        </span>

        {field.type === 'image' ? (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 rounded-xl bg-[#050810]/80 border border-slate-700/70">
            <input
              value={val}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="https://... or /images/..."
              className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              dir="ltr"
            />
            <div className="flex items-center gap-2">
              <label className="cursor-pointer px-3 py-2 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-300 hover:text-white text-xs font-semibold flex items-center gap-1.5">
                <ImagePlus size={14} />
                <span>{uploading ? (ar ? 'جاري الرفع…' : 'Uploading…') : ar ? 'رفع صورة' : 'Upload'}</span>
                <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
              </label>
              {val && (
                <>
                  <img
                    src={val}
                    alt="preview"
                    className="w-10 h-10 rounded-lg object-cover border border-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() => handleChange('')}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-300 hover:bg-red-500/10"
                    title={ar ? 'إزالة الصورة' : 'Clear image'}
                  >
                    <X size={14} />
                  </button>
                </>
              )}
            </div>
          </div>
        ) : field.type === 'textarea' ? (
          <textarea
            rows={3}
            value={val}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={field.placeholder || ''}
            className={inputCls}
            required={field.required}
          />
        ) : field.type === 'select' ? (
          <select
            value={val || field.options[0]}
            onChange={(e) => handleChange(e.target.value)}
            className={inputCls}
          >
            {field.options.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0a101f]">
                {opt}
              </option>
            ))}
          </select>
        ) : field.type === 'range' ? (
          <div className="flex items-center gap-4 p-3 rounded-xl bg-[#050810] border border-slate-700/70">
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={Number(val) || 0}
              onChange={(e) => handleChange(Number(e.target.value))}
              className="flex-1 accent-[#7ce832]"
            />
            <span className="text-sm font-bold text-[#7ce832] min-w-[44px] text-center" dir="ltr">
              {Number(val) || 0}%
            </span>
          </div>
        ) : (
          <input
            value={val}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={field.placeholder || ''}
            dir={field.dir}
            className={inputCls}
            required={field.required}
          />
        )}
      </label>
    </div>
  );
}

function DashboardInner() {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  const { content, isOnlineDb, addItem, updateItem, deleteItem, updateSettings, uploadImage } = useSiteData();
  const [activeTab, setActiveTab] = useState('requests');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});
  const [settingsDraft, setSettingsDraft] = useState(content.settings);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => setSettingsDraft(content.settings), [content.settings]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const tabs = [
    { id: 'requests', label: ar ? 'طلبات العملاء' : 'Client Requests', count: content.requests?.length || 0, icon: MessageSquare },
    { id: 'services', label: ar ? 'الخدمات' : 'Services', count: content.services?.length || 0, icon: LayoutDashboard },
    { id: 'projects', label: ar ? 'الأعمال والمشاريع' : 'Projects', count: content.projects?.length || 0, icon: FolderKanban },
    { id: 'posts', label: ar ? 'المقالات' : 'Insights', count: content.posts?.length || 0, icon: FileText },
    { id: 'testimonials', label: ar ? 'آراء العملاء' : 'Testimonials', count: content.testimonials?.length || 0, icon: Sparkles },
    { id: 'team', label: ar ? 'الفريق' : 'Team', count: content.team?.length || 0, icon: Users },
    { id: 'jobs', label: ar ? 'الوظائف' : 'Careers', count: content.jobs?.length || 0, icon: BriefcaseBusiness },
    { id: 'faqs', label: ar ? 'الأسئلة الشائعة' : 'FAQ', count: content.faqs?.length || 0, icon: CheckCircle2 },
    { id: 'settings', label: ar ? 'إعدادات الموقع' : 'Settings', count: null, icon: Settings },
  ];

  const newRequestsCount = useMemo(
    () => (content.requests || []).filter((r) => r.status === 'new').length,
    [content.requests]
  );

  const stats = [
    {
      label: ar ? 'طلبات العملاء' : 'Client Requests',
      value: content.requests?.length || 0,
      sub: ar ? `${newRequestsCount} جديد` : `${newRequestsCount} new`,
      accent: 'text-sky-400',
      icon: MessageSquare,
    },
    {
      label: ar ? 'المشاريع المنشورة' : 'Live Projects',
      value: content.projects?.length || 0,
      sub: ar ? `${content.services?.length || 0} خدمات` : `${content.services?.length || 0} services`,
      accent: 'text-[#7ce832]',
      icon: FolderKanban,
    },
    {
      label: ar ? 'اللغات المدعومة' : 'Global Languages',
      value: '20',
      sub: ar ? 'ترجمة تلقائية من المتصفح' : 'Auto browser translation',
      accent: 'text-cyan-400',
      icon: Globe,
    },
    {
      label: ar ? 'حالة MongoDB' : 'Database Status',
      value: isOnlineDb ? (ar ? 'متصل' : 'Online') : ar ? 'محلي' : 'Local',
      sub: isOnlineDb ? (ar ? 'مزامنة سحابية فورية' : 'Cloud synced') : ar ? 'وضع محلي مؤقت' : 'Local fallback',
      accent: isOnlineDb ? 'text-emerald-400' : 'text-amber-400',
      icon: isOnlineDb ? Database : WifiOff,
    },
  ];

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setEditing(null);
    setSearch('');
    setDraft(EMPTY_BY_SECTION[tabId] || {});
  };

  const updateDraftField = (key, value, syncKey) => {
    setDraft((prev) => ({
      ...prev,
      [key]: value,
      ...(syncKey ? { [syncKey]: value } : {}),
    }));
  };

  const updateSettingsField = (key, value, syncKey) => {
    setSettingsDraft((prev) => ({
      ...prev,
      [key]: value,
      ...(syncKey ? { [syncKey]: value } : {}),
    }));
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateItem(activeTab, editing, draft);
        showToast(ar ? 'تم تحديث العنصر بنجاح ✓' : 'Item updated successfully ✓');
      } else {
        await addItem(activeTab, draft);
        showToast(ar ? 'تمت الإضافة بنجاح ✓' : 'Item added successfully ✓');
      }
      setEditing(null);
      setDraft(EMPTY_BY_SECTION[activeTab] || {});
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(settingsDraft);
      showToast(ar ? 'تم حفظ الإعدادات بنجاح ✓' : 'Settings saved successfully ✓');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    await deleteItem(activeTab, id);
    if (editing === id) {
      setEditing(null);
      setDraft(EMPTY_BY_SECTION[activeTab] || {});
    }
    showToast(ar ? 'تم الحذف ✓' : 'Deleted ✓');
  };

  const logout = () => {
    sessionStorage.removeItem('isweb_admin_password');
    window.location.href = '/admin';
  };

  const activeTabMeta = tabs.find((t) => t.id === activeTab);
  const currentItems = (content[activeTab] || []).filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return [item.titleAr, item.titleEn, item.nameAr, item.name, item.descAr, item.qAr, item.roleAr, item.tags]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q));
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen text-slate-100 pb-16"
      style={{
        background:
          'radial-gradient(900px 460px at 10% 0%, rgba(14,111,255,0.14), transparent 60%), radial-gradient(760px 420px at 92% 4%, rgba(124,232,50,0.09), transparent 58%), #050810',
      }}
    >
      {/* Top Command Bar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#050810]/85 backdrop-blur-xl">
        <div className="max-w-[1360px] mx-auto px-5 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="brand-logo-wrap">
              <img src="/logo.png" alt="IsWeb Studio" />
            </span>
            <div>
              <h1 className="text-lg font-extrabold text-white leading-tight">
                {ar ? 'مركز إدارة IsWeb Studio' : 'IsWeb Studio Command Center'}
              </h1>
              <p className="text-xs text-slate-400">
                {ar ? 'إدخال بلغة واحدة فقط · ترجمة تلقائية لـ 20 لغة' : 'Single-language input · Auto-translated to 20 languages'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />
            <a
              href="/"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-cyan-400 text-xs font-semibold text-slate-200 transition-colors"
            >
              <span>{ar ? 'عرض الموقع' : 'View Site'}</span>
              <ExternalLink size={14} />
            </a>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 text-xs font-semibold text-red-200 transition-colors"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">{ar ? 'خروج' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1360px] mx-auto px-5 pt-7">
        {/* Toast notification */}
        {toast && (
          <div className="fixed bottom-6 end-6 z-50 px-5 py-3 rounded-2xl bg-[#0a1426] border border-[#7ce832]/50 text-[#7ce832] text-sm font-bold shadow-2xl">
            {toast}
          </div>
        )}

        {/* Single-language auto-translation notice */}
        <div className="mb-6 rounded-2xl border border-sky-400/25 bg-gradient-to-r from-[#0e6fff]/12 via-[#06b6d4]/10 to-[#7ce832]/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-sm text-slate-200">
            <Globe size={18} className="text-[#7ce832] flex-shrink-0" />
            <span>
              {ar
                ? 'تم تحديث لوحة التحكم: اكتب المحتوى مرة واحدة فقط بدون تكرار العربي والإنجليزي — الموقع يترجمه تلقائيًا إلى 20 لغة.'
                : 'Upgraded workflow: Enter content once without duplicate Arabic/English fields — the site auto-translates across 20 languages.'}
            </span>
          </div>
          {!isOnlineDb && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300">
              <WifiOff size={13} />
              {ar ? 'قاعدة البيانات غير متصلة' : 'DB Offline'}
            </span>
          )}
        </div>

        {/* KPI Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-800/90 bg-[#0b1222]/85 p-5 flex items-start justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-400">{stat.label}</p>
                  <p className="text-2xl font-extrabold text-white mt-2">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.sub}</p>
                </div>
                <span className={`w-10 h-10 rounded-xl bg-white/[0.04] border border-slate-700/60 flex items-center justify-center ${stat.accent}`}>
                  <Icon size={19} />
                </span>
              </div>
            );
          })}
        </div>

        {/* Main Workspace Grid */}
        <div className="grid lg:grid-cols-[260px_1fr] gap-6 items-start">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-slate-800/90 bg-[#0b1222]/85 p-3 lg:sticky lg:top-24">
            <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchTab(tab.id)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#0e6fff]/25 to-[#7ce832]/15 text-white border border-sky-400/40'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon size={16} className={active ? 'text-[#7ce832]' : ''} />
                      <span className="truncate">{tab.label}</span>
                    </span>
                    {tab.count !== null && (
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                          active ? 'bg-[#7ce832]/20 text-[#7ce832]' : 'bg-white/[0.05] text-slate-400'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content Panel */}
          <main className="rounded-3xl border border-slate-800/90 bg-[#0b1222]/85 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800/80">
              <div>
                <h2 className="text-2xl font-extrabold text-white">{activeTabMeta?.label}</h2>
                <p className="text-xs text-slate-400 mt-1">
                  {activeTab === 'requests'
                    ? ar
                      ? 'تابع طلبات العملاء وغيّر حالة كل طلب فورًا.'
                      : 'Track incoming inquiries and update lead statuses in real time.'
                    : activeTab === 'settings'
                    ? ar
                      ? 'تحديث الهوية وروابط التواصل وإعدادات SEO بحقول موحدة.'
                      : 'Update brand details, social links, and SEO with unified fields.'
                    : ar
                    ? 'أضف أو عدّل العناصر بسهولة — حقل واحد لكل معلومة بدون تكرار.'
                    : 'Add or edit entries cleanly — one field per attribute, no duplicate typing.'}
                </p>
              </div>
              {activeTab !== 'requests' && activeTab !== 'settings' && editing && (
                <button
                  type="button"
                  onClick={() => {
                    setEditing(null);
                    setDraft(EMPTY_BY_SECTION[activeTab] || {});
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
                >
                  <PlusCircle size={15} />
                  <span>{ar ? 'إلغاء التعديل وإضافة جديد' : 'Cancel Edit / New'}</span>
                </button>
              )}
            </div>

            {activeTab === 'requests' ? (
              <RequestInbox />
            ) : activeTab === 'settings' ? (
              <form onSubmit={handleSaveSettings} className="grid md:grid-cols-2 gap-4">
                {SETTING_FIELDS.map((field) => (
                  <SmartField
                    key={field.key}
                    field={field}
                    data={settingsDraft}
                    onUpdate={updateSettingsField}
                    uploadImage={uploadImage}
                    ar={ar}
                  />
                ))}
                <div className="md:col-span-2 pt-2">
                  <button disabled={saving} className="studio-btn btn-brand w-full">
                    <Save size={17} />
                    <span>{saving ? (ar ? 'جاري الحفظ…' : 'Saving…') : ar ? 'حفظ إعدادات الموقع' : 'Save Website Settings'}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-7">
                {/* Unified Single-Language Editor Form */}
                <form
                  onSubmit={handleSaveItem}
                  className="rounded-2xl border border-sky-400/20 bg-[#070c17] p-5"
                >
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    {editing ? <Edit3 size={16} className="text-[#7ce832]" /> : <PlusCircle size={16} className="text-sky-400" />}
                    <span>
                      {editing
                        ? ar
                          ? 'تعديل العنصر المحدد'
                          : 'Edit Selected Entry'
                        : ar
                        ? 'إضافة عنصر جديد'
                        : 'Add New Entry'}
                    </span>
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    {(SECTION_FIELDS[activeTab] || []).map((field) => (
                      <SmartField
                        key={field.key}
                        field={field}
                        data={draft}
                        onUpdate={updateDraftField}
                        uploadImage={uploadImage}
                        ar={ar}
                      />
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button disabled={saving} className="studio-btn btn-brand flex-1">
                      <Save size={17} />
                      <span>
                        {saving
                          ? ar
                            ? 'جاري الحفظ…'
                            : 'Saving…'
                          : editing
                          ? ar
                            ? 'حفظ التعديلات'
                            : 'Save Changes'
                          : ar
                          ? 'إضافة للموقع'
                          : 'Publish Entry'}
                      </span>
                    </button>
                    {editing && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(null);
                          setDraft(EMPTY_BY_SECTION[activeTab] || {});
                        }}
                        className="studio-btn btn-glass"
                      >
                        {ar ? 'إلغاء' : 'Cancel'}
                      </button>
                    )}
                  </div>
                </form>

                {/* Search + Modern Card List */}
                <div className="space-y-4">
                  <div className="relative">
                    <Search size={16} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={ar ? 'ابحث في العناصر…' : 'Filter entries…'}
                      className="w-full rounded-xl border border-slate-800 bg-[#050810] py-2.5 ps-10 pe-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {currentItems.length === 0 ? (
                    <p className="text-center py-10 text-sm text-slate-500">
                      {ar ? 'لا توجد عناصر مطابقة.' : 'No matching entries.'}
                    </p>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-4">
                      {currentItems.map((item) => {
                        const primaryTitle = item.titleAr || item.titleEn || item.nameAr || item.name || item.qAr || item.qEn;
                        const primaryDesc = item.descAr || item.descEn || item.quoteAr || item.quoteEn || item.roleAr || item.roleEn || item.aAr || item.aEn;
                        return (
                          <article
                            key={item.id}
                            className={`rounded-2xl border p-4 bg-[#070c17]/90 flex flex-col gap-3 transition-colors ${
                              editing === item.id ? 'border-[#7ce832]/60' : 'border-slate-800 hover:border-sky-400/35'
                            }`}
                          >
                            <div className="flex items-start gap-3.5">
                              {item.img && (
                                <img
                                  src={item.img}
                                  alt=""
                                  className="w-16 h-16 rounded-xl object-cover border border-slate-700/70 flex-shrink-0"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <h4 className="font-bold text-white text-sm leading-snug truncate">{primaryTitle}</h4>
                                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{primaryDesc}</p>
                                {item.tags && (
                                  <p className="text-[11px] text-sky-300 mt-2 truncate" dir="ltr">
                                    {item.tags}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800/80">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditing(item.id);
                                  setDraft(item);
                                  window.scrollTo({ top: 180, behavior: 'smooth' });
                                }}
                                className="px-3 py-1.5 rounded-lg bg-sky-500/12 border border-sky-400/25 text-sky-300 hover:text-white text-xs font-semibold flex items-center gap-1.5"
                              >
                                <Edit3 size={13} />
                                <span>{ar ? 'تعديل' : 'Edit'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/25 text-red-300 hover:bg-red-500/20 text-xs font-semibold flex items-center gap-1.5"
                              >
                                <Trash2 size={13} />
                                <span>{ar ? 'حذف' : 'Delete'}</span>
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </motion.div>
  );
}

function Dashboard() {
  const [authed, setAuthed] = useState(() => Boolean(sessionStorage.getItem('isweb_admin_password')));
  return authed ? <DashboardInner /> : <LoginScreen onLogin={() => setAuthed(true)} />;
}

export default Dashboard;
