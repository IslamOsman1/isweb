import { ArrowUpRight, Github, Instagram } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';

export default function Footer() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const settings = content.settings;

  const go = (to) => (event) => {
    event.preventDefault();
    navigate(to);
  };

  const socials = [
    [settings.instagramUrl, 'Instagram', <Instagram key="ig" size={14} />],
    [settings.githubUrl, 'GitHub', <Github key="gh" size={14} />],
    [settings.facebookUrl, 'Facebook', <ArrowUpRight key="fb" size={14} />],
  ].filter(([url]) => url);

  return (
    <footer className="studio-footer">
      <div className="studio-container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="/" onClick={go('/')} className="studio-brand notranslate">
              <span className="brand-logo-wrap">
                <img src="/logo.png" alt={settings.brandName} />
              </span>
              <span className="brand-text" dir="ltr">
                <strong>{settings.brandName}</strong>
                <small>DIGITAL ENGINEERING</small>
              </span>
            </a>
            <p>
              {ar
                ? 'شريكك التقني في تصميم وتطوير المواقع والمتاجر والمنتجات الرقمية بمعايير عالمية.'
                : 'Your engineering partner for high-velocity websites, e-commerce platforms, and custom digital products.'}
            </p>
            <div className="footer-status-pill">
              <span className="live-dot" />
              <span>{ar ? 'جميع الأنظمة تعمل بكفاءة · 99.9% استقرار' : 'All Systems Operational · 99.9% Uptime'}</span>
            </div>
          </div>

          <div className="footer-links">
            <div>
              <h3>{ar ? 'الصفحات' : 'Pages'}</h3>
              <a href="/services" onClick={go('/services')}>{ar ? 'الخدمات والتقنيات' : 'Services & Stack'}</a>
              <a href="/work" onClick={go('/work')}>{ar ? 'أعمالنا' : 'Case Studies'}</a>
              <a href="/estimator" onClick={go('/estimator')}>{ar ? 'حاسبة المشروع' : 'Project Estimator'}</a>
              <a href="/pricing" onClick={go('/pricing')}>{ar ? 'الباقات والأسعار' : 'Pricing Plans'}</a>
            </div>
            <div>
              <h3>{ar ? 'الاستوديو' : 'Studio'}</h3>
              <a href="/about" onClick={go('/about')}>{ar ? 'عن الاستوديو والفريق' : 'About & Team'}</a>
              <a href="/insights" onClick={go('/insights')}>{ar ? 'المقالات الهندسية' : 'Engineering Insights'}</a>
              <a href="/contact" onClick={go('/contact')}>{ar ? 'تواصل معنا' : 'Contact Us'}</a>
            </div>
            <div>
              <h3>{ar ? 'قانوني والأمان' : 'Legal & Trust'}</h3>
              <a href="/privacy" onClick={go('/privacy')}>{ar ? 'سياسة الخصوصية' : 'Privacy Policy'}</a>
              <a href="/terms" onClick={go('/terms')}>{ar ? 'شروط الاستخدام' : 'Terms of Service'}</a>
              <a href="/security" onClick={go('/security')}>{ar ? 'الأمان و SLA' : 'Security & SLA'}</a>
            </div>
            <div>
              <h3>{ar ? 'تواصل' : 'Connect'}</h3>
              {socials.map(([url, label, icon]) => (
                <a key={label} href={url} target="_blank" rel="noreferrer">
                  <span>{label}</span>
                  {icon}
                </a>
              ))}
              <a href="/admin">
                <span>{ar ? 'لوحة الإدارة' : 'Admin Portal'}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {settings.brandName}. {ar ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </span>
          <span>{ar ? 'مبني بأعلى معايير الأداء والأمان.' : 'Engineered for speed, clarity, and scale.'}</span>
        </div>
      </div>
    </footer>
  );
}
