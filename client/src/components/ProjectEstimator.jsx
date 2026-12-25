import { useState } from 'react';
import { ArrowUpRight, Calculator, Check, Copy } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

const PROJECT_TYPES = [
  { id: 'website', ar: 'موقع شركة احترافي', en: 'Corporate Website', baseCost: 1500, baseWeeks: 2 },
  { id: 'ecommerce', ar: 'متجر إلكتروني متكامل', en: 'E-Commerce Platform', baseCost: 3200, baseWeeks: 4 },
  { id: 'saas', ar: 'منصة SaaS / لوحة تحكم', en: 'SaaS / Custom Dashboard', baseCost: 5500, baseWeeks: 7 },
  { id: 'mobile', ar: 'تطبيق جوال (iOS & Android)', en: 'Mobile App (iOS & Android)', baseCost: 6500, baseWeeks: 8 },
];

const ADDONS = [
  { id: 'uiux', ar: 'تصميم UI/UX مخصص', en: 'Custom UI/UX System', cost: 800, weeks: 1 },
  { id: 'admin', ar: 'لوحة تحكم وإدارة محتوى', en: 'Admin CMS & Analytics', cost: 1100, weeks: 1.5 },
  { id: 'payments', ar: 'ربط الدفع الإلكتروني والشحن', en: 'Payments & Shipping APIs', cost: 900, weeks: 1 },
  { id: 'multilang', ar: 'دعم تعدد اللغات و RTL', en: 'Multi-Language & RTL', cost: 500, weeks: 0.5 },
  { id: 'ai', ar: 'دمج الذكاء الاصطناعي والأتمتة', en: 'AI & Workflow Automation', cost: 1800, weeks: 2 },
  { id: 'seo', ar: 'تحسين SEO وسرعة الأداء', en: 'Technical SEO & Speed', cost: 600, weeks: 0.5 },
];

const SPEEDS = [
  { id: 'standard', ar: 'الجدول الطبيعي', en: 'Standard Pace', mult: 1, weekMult: 1 },
  { id: 'fast', ar: 'تنفيذ سريع (Fast-Track)', en: 'Fast-Track', mult: 1.25, weekMult: 0.75 },
  { id: 'dedicated', ar: 'فريق مخصص (Sprint)', en: 'Dedicated Squad', mult: 1.45, weekMult: 0.6 },
];

export default function ProjectEstimator({ hideHeading = false }) {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [typeId, setTypeId] = useState('saas');
  const [selectedAddons, setSelectedAddons] = useState(['uiux', 'admin']);
  const [speedId, setSpeedId] = useState('standard');
  const [copied, setCopied] = useState(false);

  const project = PROJECT_TYPES.find((p) => p.id === typeId) || PROJECT_TYPES[0];
  const speed = SPEEDS.find((s) => s.id === speedId) || SPEEDS[0];

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonsCost = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((sum, a) => sum + a.cost, 0);
  const addonsWeeks = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((sum, a) => sum + a.weeks, 0);

  const minCost = Math.round(((project.baseCost + addonsCost) * speed.mult) / 100) * 100;
  const maxCost = Math.round((minCost * 1.3) / 100) * 100;
  const minWeeks = Math.max(1, Math.round((project.baseWeeks + addonsWeeks) * speed.weekMult));
  const maxWeeks = minWeeks + Math.max(1, Math.round(minWeeks * 0.35));

  const buildSummary = () => {
    const addonLabels = ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => (ar ? a.ar : a.en));
    return ar
      ? `تقدير أولي للمشروع:\n- النوع: ${project.ar}\n- الإضافات: ${addonLabels.join('، ') || 'بدون إضافات'}\n- السرعة: ${speed.ar}\n- المدة المتوقعة: ${minWeeks}–${maxWeeks} أسابيع\n- الميزانية التقديرية: $${minCost.toLocaleString()} – $${maxCost.toLocaleString()}`
      : `Project Estimate:\n- Type: ${project.en}\n- Features: ${addonLabels.join(', ') || 'Core only'}\n- Pace: ${speed.en}\n- Estimated Timeline: ${minWeeks}–${maxWeeks} weeks\n- Indicative Budget: $${minCost.toLocaleString()} – $${maxCost.toLocaleString()}`;
  };

  const applyToContact = () => {
    navigate('/contact', {
      contactDraft: {
        budget: `$${minCost.toLocaleString()} – $${maxCost.toLocaleString()}`,
        message: buildSummary(),
      },
    });
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="estimator" className="studio-section section-alt">
      <div className="studio-container">
        {!hideHeading && (
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <Calculator size={14} />
                {ar ? 'حاسبة المشروع الذكية' : 'INTERACTIVE PROJECT ESTIMATOR'}
              </span>
              <h2>
                {ar ? (
                  <>
                    احسب تكلفة ومدة مشروعك <span className="gradient-text">في ثوانٍ.</span>
                  </>
                ) : (
                  <>
                    Estimate scope &amp; timeline <span className="gradient-text">in seconds.</span>
                  </>
                )}
              </h2>
            </div>
          </div>
        )}

        <div className="estimator-shell">
          <div className="estimator-panel">
            <div className="estimator-group">
              <h3>
                <span>1</span>
                {ar ? 'ما نوع المشروع الذي تريد بناءه؟' : 'What are we building?'}
              </h3>
              <div className="estimator-options">
                {PROJECT_TYPES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={typeId === item.id ? 'est-chip is-selected' : 'est-chip'}
                    onClick={() => setTypeId(item.id)}
                  >
                    <span>{ar ? item.ar : item.en}</span>
                    {typeId === item.id && <Check size={16} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="estimator-group">
              <h3>
                <span>2</span>
                {ar ? 'اختر المميزات والربط المطلوب' : 'Select capabilities & integrations'}
              </h3>
              <div className="estimator-options">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      className={active ? 'est-chip is-selected' : 'est-chip'}
                      onClick={() => toggleAddon(addon.id)}
                    >
                      <span>{ar ? addon.ar : addon.en}</span>
                      {active && <Check size={16} />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="estimator-group">
              <h3>
                <span>3</span>
                {ar ? 'وتيرة التنفيذ المطلوبة' : 'Preferred delivery pace'}
              </h3>
              <div className="estimator-options three-col">
                {SPEEDS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={speedId === item.id ? 'est-chip is-selected' : 'est-chip'}
                    onClick={() => setSpeedId(item.id)}
                  >
                    <span>{ar ? item.ar : item.en}</span>
                    {speedId === item.id && <Check size={16} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="estimator-summary">
            <h3>{ar ? 'التقدير الفوري لمشروعك' : 'Your Instant Estimate'}</h3>
            <div className="est-metric">
              <small>{ar ? 'الميزانية التقديرية (USD)' : 'Indicative Investment (USD)'}</small>
              <strong dir="ltr">
                ${minCost.toLocaleString()} – ${maxCost.toLocaleString()}
              </strong>
            </div>
            <div className="est-metric">
              <small>{ar ? 'المدة المتوقعة للتسليم' : 'Estimated Delivery Timeline'}</small>
              <strong>
                {minWeeks}–{maxWeeks} {ar ? 'أسابيع' : 'weeks'}
              </strong>
            </div>
            <p className="est-note">
              {ar
                ? 'هذا تقدير مبدئي لمساعدتك في التخطيط. بعد جلسة الاستكشاف نقدم عرضًا نهائيًا ثابت النطاق والمدة.'
                : 'This is a planning ballpark. After a quick discovery session we share a fixed-scope technical proposal.'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button type="button" className="studio-btn btn-brand" style={{ width: '100%' }} onClick={applyToContact}>
                <span>{ar ? 'أرسل التقدير للفريق' : 'Send Estimate to Team'}</span>
                <ArrowUpRight size={18} />
              </button>
              <button type="button" className="studio-btn btn-glass" style={{ width: '100%' }} onClick={copyBrief}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? (ar ? 'تم نسخ ملخص المشروع ✓' : 'Project Brief Copied ✓') : ar ? 'نسخ ملخص المشروع' : 'Copy Technical Brief'}</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
