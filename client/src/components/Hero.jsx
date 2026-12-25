import { ArrowUpRight, Calculator, Check, Cpu, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

export default function Hero() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  const metrics = ar
    ? [
        ['99.9%', 'جاهزية واستقرار معماري'],
        ['< 1.2s', 'متوسط سرعة تحميل الصفحات'],
        ['20+', 'لغة مدعومة تلقائيًا لعملائك'],
        ['100%', 'ملكية كاملة للكود والتصميم'],
      ]
    : [
        ['99.9%', 'Production uptime architecture'],
        ['< 1.2s', 'Average page load performance'],
        ['20+', 'Global languages supported'],
        ['100%', 'Full IP & source code ownership'],
      ];

  return (
    <section id="home" className="studio-hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="studio-container">
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="live-dot" />
              {ar ? 'استوديو هندسة البرمجيات والمنتجات الرقمية' : 'FLAGSHIP SOFTWARE & PRODUCT STUDIO'}
            </span>

            <h1>
              {ar ? (
                <>
                  نبني منتجات رقمية <span className="gradient-text">فائقة السرعة</span> تصنع فارقًا حقيقيًا.
                </>
              ) : (
                <>
                  Engineering <span className="gradient-text">high-velocity</span> digital products that scale.
                </>
              )}
            </h1>

            <p className="hero-description">
              {ar
                ? 'من التصميم المعماري والواجهات المستقبلية إلى أنظمة Full-Stack والمتاجر وتطبيقات الجوال — نُحوّل فكرتك إلى منتج جاهز للنمو والمنافسة عالميًا.'
                : 'From precision UI/UX systems to scalable full-stack web platforms, e-commerce stores, and mobile apps — we engineer digital products built to win.'}
            </p>

            <div className="hero-buttons">
              <button type="button" onClick={() => navigate('/contact')} className="studio-btn btn-brand">
                <span>{ar ? 'احجز استشارة مجانية' : 'Start Your Project'}</span>
                <ArrowUpRight size={18} />
              </button>
              <button type="button" onClick={() => navigate('/estimator')} className="studio-btn btn-glass">
                <Calculator size={17} />
                <span>{ar ? 'احسب تكلفة مشروعك' : 'Estimate Your Project'}</span>
              </button>
            </div>

            <div className="hero-proof">
              {(ar
                ? ['كود نظيف قابل للتوسع', 'تسليم في الموعد المحدد', 'دعم فني مستمر بعد الإطلاق']
                : ['Clean scalable architecture', 'Predictable sprint delivery', 'Ongoing post-launch support']
              ).map((item) => (
                <span key={item}>
                  <Check size={15} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-float-card hero-float-top">
              <span className="float-badge-icon">
                <Sparkles size={18} />
              </span>
              <div>
                <strong>{ar ? 'تصميم مستقبلي متكامل' : 'Next-Gen Product UI'}</strong>
                <small>{ar ? 'متجاوب وسريع على كل الأجهزة' : 'Responsive across every screen'}</small>
              </div>
            </div>

            <div className="hero-frame">
              <div className="hero-frame-inner">
                <img
                  src="/images/hero-showcase.jpg"
                  alt={ar ? 'عرض تفاعلي لمنصة رقمية من تطوير IsWeb Studio' : 'IsWeb Studio futuristic product interface showcase'}
                />
              </div>
            </div>

            <div className="hero-float-card hero-float-bottom">
              <span className="float-badge-icon">
                <ShieldCheck size={18} />
              </span>
              <div>
                <strong>{ar ? 'أمان وأداء بمعايير عالمية' : 'Enterprise-Grade Stack'}</strong>
                <small dir="ltr">
                  <Cpu size={11} style={{ display: 'inline', marginInlineEnd: 4 }} />
                  React · Node · Cloud · AI
                </small>
              </div>
            </div>
          </div>
        </div>

        <div className="metrics-strip">
          {metrics.map(([value, label]) => (
            <div key={label} className="metric-card">
              <strong dir="ltr">{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
