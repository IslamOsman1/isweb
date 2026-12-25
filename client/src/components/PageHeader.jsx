import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

export default function PageHeader({ eyebrow, title, highlight }) {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  return (
    <section className="page-hero is-compact">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="studio-container page-hero-inner">
        <div className="page-breadcrumb">
          <button type="button" onClick={() => navigate('/')}>
            {ar ? 'الرئيسية' : 'Home'}
          </button>
          <ChevronRight size={14} className="breadcrumb-sep" />
          <span>{eyebrow}</span>
        </div>
        <h1>
          {title} {highlight && <span className="gradient-text">{highlight}</span>}
        </h1>
      </div>
    </section>
  );
}
