import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Play,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

const CHART_DATA = {
  '7d': { revenue: '$18,420', growth: '+24.8%', latency: '42ms', bars: [42, 58, 51, 74, 68, 86, 94] },
  '30d': { revenue: '$74,900', growth: '+41.2%', latency: '38ms', bars: [38, 50, 62, 59, 77, 89, 98] },
  '1y': { revenue: '$892,400', growth: '+168%', latency: '34ms', bars: [26, 39, 48, 63, 74, 88, 100] },
};

export default function LiveSandbox() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [mode, setMode] = useState('saas');
  const [range, setRange] = useState('30d');
  const [liveBoost, setLiveBoost] = useState(0);

  // Commerce sandbox state
  const [qty, setQty] = useState(1);
  const [tier, setTier] = useState('pro');
  const [promoApplied, setPromoApplied] = useState(false);

  // AI Pipeline sandbox state
  const [runningStep, setRunningStep] = useState(-1);
  const [pipelineDone, setPipelineDone] = useState(false);

  const chart = CHART_DATA[range];
  const basePrice = tier === 'pro' ? 249 : 129;
  const subtotal = basePrice * qty;
  const finalTotal = promoApplied ? Math.round(subtotal * 0.8) : subtotal;

  const runPipeline = () => {
    setPipelineDone(false);
    setRunningStep(0);
    setTimeout(() => setRunningStep(1), 420);
    setTimeout(() => setRunningStep(2), 860);
    setTimeout(() => setRunningStep(3), 1300);
    setTimeout(() => {
      setRunningStep(4);
      setPipelineDone(true);
    }, 1750);
  };

  const pipelineNodes = ar
    ? [
        ['استقبال طلب العميل', '24ms'],
        ['تحليل النطاق بالذكاء الاصطناعي', '118ms'],
        ['مزامنة فورية مع MongoDB & CRM', '39ms'],
        ['إرسال إشعار فوري للفريق والعميل', '52ms'],
      ]
    : [
        ['Capture Lead Payload', '24ms'],
        ['AI Scope & Intent Scoring', '118ms'],
        ['Atomic MongoDB & CRM Sync', '39ms'],
        ['Instant Client & Team Alert', '52ms'],
      ];

  return (
    <section className="studio-section section-alt">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <Cpu size={14} />
              {ar ? 'مختبر التجربة الحية (Live Sandbox)' : 'INTERACTIVE PRODUCT SANDBOX'}
            </span>
            <h2>
              {ar ? (
                <>
                  لا تكتفِ بالصور… <span className="gradient-text">جرّب برمجياتنا مباشرة.</span>
                </>
              ) : (
                <>
                  Don’t just view screenshots. <span className="gradient-text">Test-drive our engineering.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'اختر نموذجًا وتفاعل معه الآن لترى سرعة الاستجابة وجودة واجهات الأنظمة التي نبنيها لعملائنا.'
              : 'Interact with live mini-demos of the analytics dashboards, commerce flows, and AI pipelines we build.'}
          </p>
        </div>

        <div className="sandbox-shell">
          <div className="sandbox-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'saas'}
              className={mode === 'saas' ? 'bp-tab is-active' : 'bp-tab'}
              onClick={() => setMode('saas')}
            >
              <Activity size={15} />
              <span>{ar ? 'لوحة SaaS لحظية' : 'Live SaaS Analytics'}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'commerce'}
              className={mode === 'commerce' ? 'bp-tab is-active' : 'bp-tab'}
              onClick={() => setMode('commerce')}
            >
              <ShoppingBag size={15} />
              <span>{ar ? 'متجر ودفع فوري' : 'Instant E-Commerce'}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'ai'}
              className={mode === 'ai' ? 'bp-tab is-active' : 'bp-tab'}
              onClick={() => setMode('ai')}
            >
              <Zap size={15} />
              <span>{ar ? 'أتمتة AI حية' : 'Live AI Pipeline'}</span>
            </button>
          </div>

          <div className="sandbox-viewport">
            {mode === 'saas' && (
              <div className="sb-panel">
                <div className="sb-toolbar">
                  <div className="sb-pills">
                    {['7d', '30d', '1y'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={range === r ? 'sb-mini-btn is-active' : 'sb-mini-btn'}
                        onClick={() => setRange(r)}
                      >
                        {r.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="sb-mini-btn is-accent"
                    onClick={() => setLiveBoost((b) => b + 1)}
                  >
                    <TrendingUp size={14} />
                    <span>{ar ? 'محاكاة عملية بيع جديدة +' : 'Simulate Live Order +'}</span>
                  </button>
                </div>

                <div className="sb-kpis">
                  <div>
                    <small>{ar ? 'الإيرادات النشطة' : 'Active Revenue'}</small>
                    <strong dir="ltr">{chart.revenue}</strong>
                    <span className="sb-delta" dir="ltr">{chart.growth}</span>
                  </div>
                  <div>
                    <small>{ar ? 'طلبات محاكاة حية' : 'Live Simulated Events'}</small>
                    <strong dir="ltr">{142 + liveBoost}</strong>
                    <span className="sb-delta">{ar ? 'مباشر الآن' : 'Realtime'}</span>
                  </div>
                  <div>
                    <small>{ar ? 'زمن استجابة API' : 'API Latency'}</small>
                    <strong dir="ltr">{chart.latency}</strong>
                    <span className="sb-delta">99.98% SLA</span>
                  </div>
                </div>

                <div className="sb-bars" aria-label="Interactive performance bars">
                  {chart.bars.map((height, idx) => (
                    <div key={idx} className="sb-bar-col">
                      <div
                        className="sb-bar-fill"
                        style={{ height: `${Math.min(100, height + (liveBoost % 3) * 4)}%` }}
                      />
                      <span dir="ltr">D{idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {mode === 'commerce' && (
              <div className="sb-panel sb-commerce">
                <div>
                  <span className="eyebrow">
                    <Sparkles size={13} />
                    {ar ? 'تجربة شراء فورية' : 'SUB-SECOND CHECKOUT'}
                  </span>
                  <h3 style={{ marginTop: 14, fontSize: 22 }}>
                    {ar ? 'باقة إطلاق متجر ذكي' : 'Smart Flagship Product'}
                  </h3>
                  <div className="sb-pills" style={{ marginTop: 16 }}>
                    <button
                      type="button"
                      className={tier === 'standard' ? 'sb-mini-btn is-active' : 'sb-mini-btn'}
                      onClick={() => setTier('standard')}
                    >
                      Standard ($129)
                    </button>
                    <button
                      type="button"
                      className={tier === 'pro' ? 'sb-mini-btn is-active' : 'sb-mini-btn'}
                      onClick={() => setTier('pro')}
                    >
                      Pro Edition ($249)
                    </button>
                  </div>
                  <div className="sb-qty-row">
                    <span>{ar ? 'الكمية:' : 'Quantity:'}</span>
                    <button type="button" className="sb-mini-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
                    <strong dir="ltr">{qty}</strong>
                    <button type="button" className="sb-mini-btn" onClick={() => setQty((q) => q + 1)}>+</button>
                  </div>
                </div>

                <div className="sb-checkout-box">
                  <div className="sb-checkout-line">
                    <span>{ar ? 'المجموع الفرعي' : 'Subtotal'}</span>
                    <strong dir="ltr">${subtotal}</strong>
                  </div>
                  <button
                    type="button"
                    className={promoApplied ? 'sb-mini-btn is-active' : 'sb-mini-btn is-accent'}
                    style={{ width: '100%', justifyContent: 'center', marginBlock: 12 }}
                    onClick={() => setPromoApplied((v) => !v)}
                  >
                    {promoApplied
                      ? ar ? 'تم تطبيق خصم ISWEB20 (-20%) ✓' : 'Promo ISWEB20 Applied (-20%) ✓'
                      : ar ? 'تطبيق كود خصم ISWEB20 (-20%)' : 'Apply Instant Code ISWEB20 (-20%)'}
                  </button>
                  <div className="sb-checkout-total">
                    <span>{ar ? 'الإجمالي النهائي' : 'Instant Total'}</span>
                    <strong dir="ltr">${finalTotal}</strong>
                  </div>
                </div>
              </div>
            )}

            {mode === 'ai' && (
              <div className="sb-panel">
                <div className="sb-toolbar">
                  <span style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>
                    {ar
                      ? 'اضغط لتشغيل خط أتمتة ذكي حي ومراقبة كل مرحلة بالميلي ثانية:'
                      : 'Trigger a live automated workflow and watch each stage execute:'}
                  </span>
                  <button type="button" className="studio-btn btn-brand" style={{ minHeight: 42, padding: '8px 18px' }} onClick={runPipeline}>
                    <Play size={15} />
                    <span>{ar ? 'تشغيل الأتمتة الآن' : 'Run Live Pipeline'}</span>
                  </button>
                </div>

                <div className="sb-pipeline-grid">
                  {pipelineNodes.map(([label, ms], idx) => {
                    const done = runningStep > idx;
                    const active = runningStep === idx;
                    return (
                      <div
                        key={label}
                        className={`sb-pipe-node ${done ? 'is-done' : active ? 'is-running' : ''}`}
                      >
                        <div className="sb-pipe-head">
                          <span>0{idx + 1}</span>
                          {done ? <CheckCircle2 size={16} className="text-[#7ce832]" /> : <span dir="ltr">{ms}</span>}
                        </div>
                        <strong>{label}</strong>
                      </div>
                    );
                  })}
                </div>

                {pipelineDone && (
                  <p className="sb-pipe-done">
                    {ar
                      ? '✓ اكتمل التنفيذ بالكامل في 233ms فقط — هكذا تعمل أنظمتنا في الإنتاج الحقيقي!'
                      : '✓ Full pipeline executed in 233ms end-to-end — production-ready engineering!'}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="sandbox-foot">
            <span>
              {ar ? 'تريد نظامًا بهذه السرعة والسلاسة لمشروعك؟' : 'Want this level of speed and interactivity in your product?'}
            </span>
            <button type="button" className="text-link" style={{ background: 'transparent', border: 0 }} onClick={() => navigate('/contact')}>
              <span>{ar ? 'اطلب نموذجًا مخصصًا لمشروعك' : 'Request a custom prototype'}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
