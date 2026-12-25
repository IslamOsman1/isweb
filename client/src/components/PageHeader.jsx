import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

export default function PageHeader({ eyebrow, title, highlight, subtitle }) {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  return (
    <section className="page-hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="studio-container page-hero-inner">
        <div className="page-breadcrumb">
          <button type="button" onClick={() => navigate('/')}>
            {ar ? 'الرئيسية' : 'Home'}
          </button>
          <ChevronRight size={14} className="breadcrumb-sep" />
          <span>{eyebrow}</span>
        </div>
        <span className="eyebrow">
          <span className="live-dot" />
          {eyebrow}
        </span>
        <h1>
          {title} {highlight && <span className="gradient-text">{highlight}</span>}
        </h1>
        {subtitle && <p className="page-hero-sub">{subtitle}</p>}
      </div>
    </section>
  );
}
