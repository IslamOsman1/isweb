import { useState } from 'react';
import { ArrowUpRight, Calculator, Monitor, Terminal } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';
import AuroraCanvas from './AuroraCanvas';

export default function Hero() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [viewMode, setViewMode] = useState('visual');

  const handleTiltMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -(py * 9), y: px * 11 });
  };

  const metrics = ar
    ? [
        ['99.9%', 'استقرار سحابي'],
        ['< 1s', 'سرعة تحميل'],
        ['20+', 'لغة تلقائية'],
        ['100%', 'ملكية الكود'],
      ]
    : [
        ['99.9%', 'Cloud Uptime'],
        ['< 1s', 'Load Velocity'],
        ['20+', 'Auto Languages'],
        ['100%', 'Code Ownership'],
      ];

  return (
    <section id="home" className="studio-hero">
      <AuroraCanvas />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="studio-container">
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="live-dot" />
              {ar ? 'استوديو هندسة رقمية' : 'DIGITAL ENGINEERING STUDIO'}
            </span>

            <h1>
              {ar ? (
                <>
                  نُهندس <span className="gradient-text">المستقبل الرقمي.</span>
                </>
              ) : (
                <>
                  We engineer <span className="gradient-text">what’s next.</span>
                </>
              )}
            </h1>

            <p className="hero-description">
              {ar
                ? 'مواقع فائقة السرعة، متاجر ذكية، ومنصات SaaS وتطبيقات تُبنى للنمو العالمي.'
                : 'High-velocity websites, e-commerce, SaaS platforms, and mobile apps built to scale.'}
            </p>

            <div className="hero-buttons">
              <button type="button" onClick={() => navigate('/contact')} className="studio-btn btn-brand">
                <span>{ar ? 'ابدأ مشروعك' : 'Start Your Project'}</span>
                <ArrowUpRight size={18} />
              </button>
              <button type="button" onClick={() => navigate('/estimator')} className="studio-btn btn-glass">
                <Calculator size={17} />
                <span>{ar ? 'احسب التكلفة' : 'Estimate Cost'}</span>
              </button>
            </div>
          </div>

          <div
            className="hero-visual"
            onPointerMove={handleTiltMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div
              className="hero-frame"
              style={{
                transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.5s ease' : 'transform 0.08s linear',
              }}
            >
              <div className="hero-frame-inner">
                {viewMode === 'visual' ? (
                  <img
                    src="/images/hero-showcase.jpg"
                    alt={ar ? 'عرض منصة رقمية من تطوير IsWeb Studio' : 'IsWeb Studio futuristic product showcase'}
                  />
                ) : (
                  <div className="hero-code-view" dir="ltr">
                    <div className="hero-code-head">
                      <span>isweb deploy --prod</span>
                      <span className="hero-code-ok">● LIVE</span>
                    </div>
                    <pre>{`$ isweb build --target=edge
✓ Design System compiled (Liquid Glass)
✓ 20 Languages auto-translator synced
✓ MongoDB & Admin API verified (7/7 tests)
✓ Core Web Vitals: 99 / 100  (< 0.8s)
✓ Production live → https://iswebstudio.tech`}</pre>
                  </div>
                )}
              </div>
            </div>

            <div className="hero-mode-switch" dir="ltr">
              <button
                type="button"
                className={viewMode === 'visual' ? 'is-active' : ''}
                onClick={() => setViewMode('visual')}
              >
                <Monitor size={13} />
                <span>UI Preview</span>
              </button>
              <button
                type="button"
                className={viewMode === 'code' ? 'is-active' : ''}
                onClick={() => setViewMode('code')}
              >
                <Terminal size={13} />
                <span>Live Deploy</span>
              </button>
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
