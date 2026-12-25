import { useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ onOpenCommand }) {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { path, navigate } = useRouter();
  const [open, setOpen] = useState(false);
  const ar = lang === 'ar';

  const links = [
    ['/', ar ? 'الرئيسية' : 'Home'],
    ['/services', ar ? 'خدماتنا' : 'Services'],
    ['/work', ar ? 'أعمالنا' : 'Work'],
    ['/estimator', ar ? 'حاسبة المشروع' : 'Estimator'],
    ['/pricing', ar ? 'الباقات' : 'Pricing'],
    ['/about', ar ? 'عن الاستوديو' : 'Studio'],
    ['/insights', ar ? 'المقالات' : 'Insights'],
  ];

  const go = (to) => (event) => {
    event.preventDefault();
    setOpen(false);
    navigate(to);
  };

  return (
    <header className="studio-nav">
      <div className="studio-container nav-inner">
        <a
          className="studio-brand notranslate"
          href="/"
          onClick={go('/')}
          aria-label={content.settings.brandName}
        >
          <span className="brand-logo-wrap">
            <img src="/logo.png" alt={content.settings.brandName} />
          </span>
          <span className="brand-text" dir="ltr">
            <strong>{content.settings.brandName}</strong>
            <small>DIGITAL ENGINEERING</small>
          </span>
        </a>

        <nav className="desktop-links" aria-label={ar ? 'القائمة الرئيسية' : 'Main navigation'}>
          {links.map(([to, label]) => (
            <a
              key={to}
              href={to}
              onClick={go(to)}
              className={path === to ? 'nav-link is-active' : 'nav-link'}
              aria-current={path === to ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          {onOpenCommand && (
            <button
              type="button"
              className="cmd-trigger notranslate"
              onClick={onOpenCommand}
              aria-label={ar ? 'بحث سريع (Ctrl+K)' : 'Quick command search (Ctrl+K)'}
            >
              <Search size={14} />
              <kbd>Ctrl K</kbd>
            </button>
          )}
          <LanguageSwitcher />
          <a
            href="/contact"
            onClick={go('/contact')}
            className={path === '/contact' ? 'studio-btn btn-brand nav-cta is-current' : 'studio-btn btn-brand nav-cta'}
          >
            <span>{ar ? 'ابدأ مشروعك' : 'Start Project'}</span>
            <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? (ar ? 'إغلاق القائمة' : 'Close menu') : (ar ? 'فتح القائمة' : 'Open menu')}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-links" aria-label={ar ? 'قائمة الجوال' : 'Mobile navigation'}>
          {[...links, ['/contact', ar ? 'ابدأ مشروعك الآن' : 'Start Your Project']].map(([to, label]) => (
            <a
              href={to}
              key={to}
              onClick={go(to)}
              className={path === to ? 'is-active' : ''}
            >
              <span>{label}</span>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
