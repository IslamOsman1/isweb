import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calculator,
  Compass,
  Globe,
  Layers,
  Mail,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

export default function CommandPalette({ open, onClose }) {
  const { lang, languages, setLanguage } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo(
    () => [
      { id: 'home', group: ar ? 'الصفحات' : 'Pages', label: ar ? 'الصفحة الرئيسية' : 'Home', icon: Compass, run: () => navigate('/') },
      { id: 'services', group: ar ? 'الصفحات' : 'Pages', label: ar ? 'الخدمات والتقنيات' : 'Services & Tech Stack', icon: Layers, run: () => navigate('/services') },
      { id: 'work', group: ar ? 'الصفحات' : 'Pages', label: ar ? 'أعمالنا ودراسات الحالة' : 'Work & Case Studies', icon: Sparkles, run: () => navigate('/work') },
      { id: 'estimator', group: ar ? 'أدوات ذكية' : 'Smart Tools', label: ar ? 'حاسبة تكلفة ومدة المشروع' : 'Interactive Project Estimator', icon: Calculator, run: () => navigate('/estimator') },
      { id: 'pricing', group: ar ? 'الصفحات' : 'Pages', label: ar ? 'الباقات ونماذج التعاون' : 'Pricing & Engagement Plans', icon: ArrowUpRight, run: () => navigate('/pricing') },
      { id: 'about', group: ar ? 'الصفحات' : 'Pages', label: ar ? 'عن الاستوديو والفريق والوظائف' : 'About Studio, Team & Careers', icon: Compass, run: () => navigate('/about') },
      { id: 'insights', group: ar ? 'الصفحات' : 'Pages', label: ar ? 'المقالات والرؤى الهندسية' : 'Engineering Insights & Blog', icon: Sparkles, run: () => navigate('/insights') },
      { id: 'contact', group: ar ? 'تواصل سريع' : 'Quick Action', label: ar ? 'ابدأ مشروعك الآن / تواصل معنا' : 'Start a Project / Contact Us', icon: Mail, run: () => navigate('/contact') },
      { id: 'security', group: ar ? 'قانوني' : 'Trust & Legal', label: ar ? 'معايير الأمان و SLA' : 'Security & SLA Standards', icon: ShieldCheck, run: () => navigate('/security') },
      { id: 'admin', group: ar ? 'الإدارة' : 'Admin', label: ar ? 'فتح لوحة تحكم الأدمن (/admin)' : 'Open Admin Command Center (/admin)', icon: ShieldCheck, run: () => { window.location.href = '/admin'; } },
    ],
    [ar, navigate]
  );

  const q = query.trim().toLowerCase();

  const filteredActions = actions.filter((item) => !q || item.label.toLowerCase().includes(q) || item.id.includes(q));
  const filteredLangs = q
    ? languages.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.englishName.toLowerCase().includes(q) ||
          l.code.toLowerCase().includes(q)
      )
    : languages.slice(0, 6);

  if (!open) return null;

  return (
    <div className="cmd-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick Command Palette">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={18} className="cmd-search-icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              ar
                ? 'ابحث عن صفحة، أداة، أو اختر من 20 لغة…'
                : 'Jump to any page, tool, or switch among 20 languages…'
            }
            autoFocus
          />
          <button type="button" className="cmd-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="cmd-body">
          {filteredActions.length > 0 && (
            <div className="cmd-section">
              <p className="cmd-label">{ar ? 'التنقل والأدوات' : 'Navigation & Smart Tools'}</p>
              <div className="cmd-list">
                {filteredActions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="cmd-item"
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                    >
                      <span className="cmd-item-left">
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </span>
                      <span className="cmd-tag">{item.group}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredLangs.length > 0 && (
            <div className="cmd-section notranslate">
              <p className="cmd-label">
                <Globe size={12} style={{ display: 'inline', marginInlineEnd: 6 }} />
                {ar ? 'تبديل فوري للغة (20 لغة)' : 'Instant Language Switch (20 Languages)'}
              </p>
              <div className="cmd-lang-chips">
                {filteredLangs.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    className="cmd-lang-chip"
                    onClick={() => {
                      setLanguage(l.code);
                      onClose();
                    }}
                  >
                    <strong>{l.name}</strong>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="cmd-footer">
          <span>{ar ? 'اضغط ESC للإغلاق' : 'Press ESC to close'}</span>
          <span dir="ltr">IsWeb Command · Ctrl + K</span>
        </div>
      </div>
    </div>
  );
}
