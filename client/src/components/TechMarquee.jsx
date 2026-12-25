import { Sparkles } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const ITEMS_AR = [
  'منصات SaaS السحابية',
  'متاجر إلكترونية عالمية',
  'تطبيقات iOS و Android',
  'دمج الذكاء الاصطناعي AI',
  'لوحات تحكم وتحليلات لحظية',
  'تصميم UI/UX مستقبلي',
  'أمان وحماية المؤسسات',
  'تحسين محركات البحث SEO',
];

const ITEMS_EN = [
  'Cloud SaaS Platforms',
  'Global E-Commerce',
  'iOS & Android Apps',
  'AI & Workflow Automation',
  'Real-Time Dashboards',
  'Flagship UI/UX Systems',
  'Enterprise Cloud Security',
  'Technical SEO & Speed',
];

export default function TechMarquee() {
  const { lang } = useLanguage();
  const list = lang === 'ar' ? ITEMS_AR : ITEMS_EN;
  const repeated = [...list, ...list];

  return (
    <div className="marquee-band" aria-hidden="true" dir="ltr">
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="marquee-item">
            <Sparkles size={13} />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
