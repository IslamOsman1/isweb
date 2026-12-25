import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Gauge, MoveHorizontal, Sparkles, XCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

export default function TransformationShowcase() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [split, setSplit] = useState(54);

  const beforePoints = ar
    ? ['تحميل بطيء يتجاوز 4.8 ثوانٍ', 'قالب تقليدي مكرر لا يعكس هويتك', 'لغة واحدة فقط وتجربة موبايل ضعيفة', 'تعديلات معقدة بدون لوحة تحكم واضحة']
    : ['Sluggish 4.8s+ load time hurting SEO', 'Generic template that blends in', 'Single language & clunky mobile UX', 'Painful manual content updates'];

  const afterPoints = ar
    ? ['سرعة فائقة أقل من 1.0 ثانية (Lighthouse 98+)', 'تصميم مستقبلي مخصص 100% لهوية علامتك', 'دعم تلقائي لـ 20 لغة عالمية و RTL/LTR', 'لوحة تحكم Command Center + حاسبة ذكية و AI']
    : ['Sub-1.0s velocity (98+ Lighthouse)', 'Bespoke flagship identity & glass UI', '20 global languages auto-translated', 'Admin Command Center + AI Concierge'];

  return (
    <section className="studio-section">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <Gauge size={14} />
              {ar ? 'الفرق الهندسي بالأرقام' : 'ENGINEERING IMPACT COMPARISON'}
            </span>
            <h2>
              {ar ? (
                <>
                  اسحب المؤشر وشاهد <span className="gradient-text">التحول الحقيقي.</span>
                </>
              ) : (
                <>
                  Drag to compare <span className="gradient-text">the IsWeb upgrade.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'الفرق بين موقع تقليدي يضيّع العملاء، ومنتج رقمي هندسناه للسرعة، الثقة، ومضاعفة التحويل.'
              : 'See the measurable leap from an ordinary slow template to a high-velocity IsWeb Studio product.'}
          </p>
        </div>

        <div className="compare-stage" dir="ltr">
          {/* AFTER Layer (Full width base) */}
          <div className="compare-pane compare-after" dir={ar ? 'rtl' : 'ltr'}>
            <div className="compare-head">
              <span className="compare-pill is-after">
                <Sparkles size={13} />
                {ar ? 'بعد — هندسة IsWeb Studio' : 'AFTER · ISWEB STUDIO ARCHITECTURE'}
              </span>
              <strong className="compare-score is-after" dir="ltr">99 / 100</strong>
            </div>
            <div className="compare-metrics-row">
              <div><small>{ar ? 'سرعة التحميل' : 'Load Time'}</small><strong>0.8s</strong></div>
              <div><small>{ar ? 'نمو التحويل' : 'Conversion Lift'}</small><strong>+3.8x</strong></div>
              <div><small>{ar ? 'اللغات' : 'Global Reach'}</small><strong>20 Langs</strong></div>
            </div>
            <ul className="compare-list is-after">
              {afterPoints.map((pt) => (
                <li key={pt}><CheckCircle2 size={16} /><span>{pt}</span></li>
              ))}
            </ul>
          </div>

          {/* BEFORE Layer (Clipped by slider) */}
          <div
            className="compare-pane compare-before"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            dir={ar ? 'rtl' : 'ltr'}
          >
            <div className="compare-head">
              <span className="compare-pill is-before">
                {ar ? 'قبل — موقع تقليدي بطيء' : 'BEFORE · LEGACY TEMPLATE'}
              </span>
              <strong className="compare-score is-before" dir="ltr">42 / 100</strong>
            </div>
            <div className="compare-metrics-row">
              <div><small>{ar ? 'سرعة التحميل' : 'Load Time'}</small><strong>4.8s</strong></div>
              <div><small>{ar ? 'معدل التحويل' : 'Conversion'}</small><strong>1.1%</strong></div>
              <div><small>{ar ? 'اللغات' : 'Global Reach'}</small><strong>1 Lang</strong></div>
            </div>
            <ul className="compare-list is-before">
              {beforePoints.map((pt) => (
                <li key={pt}><XCircle size={16} /><span>{pt}</span></li>
              ))}
            </ul>
          </div>

          {/* Visual Divider + Accessible Range Input */}
          <div className="compare-divider" style={{ left: `${split}%` }} aria-hidden="true">
            <span className="compare-handle">
              <MoveHorizontal size={18} />
            </span>
          </div>
          <input
            type="range"
            min={12}
            max={88}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="compare-range"
            aria-label={ar ? 'اسحب لمقارنة قبل وبعد التطوير' : 'Drag to compare before and after'}
          />
        </div>

        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
          <button type="button" className="studio-btn btn-brand" onClick={() => navigate('/contact')}>
            <span>{ar ? 'طوّر موقعك إلى هذا المستوى' : 'Upgrade Your Product to This Level'}</span>
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
