import { useState } from 'react';
import { ArrowUpRight, Cloud, Cpu, Database, Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

const BLUEPRINTS = {
  saas: {
    labelAr: 'منصة SaaS ذكية',
    labelEn: 'AI SaaS Platform',
    timelineAr: '6–8 أسابيع للإطلاق الأولي (MVP)',
    timelineEn: '6–8 weeks to production MVP',
    budget: '$4,500 – $7,500',
    layers: [
      {
        icon: Layers,
        titleAr: 'واجهة المستخدم والتجربة',
        titleEn: 'Experience Layer',
        stack: 'React 19 · TypeScript · Tailwind · Realtime Charts',
        descAr: 'لوحات تحكم تفاعلية، دعم 20 لغة، استجابة فورية أقل من 100ms.',
        descEn: 'Interactive dashboards, multi-language UX, sub-100ms transitions.',
      },
      {
        icon: Cpu,
        titleAr: 'الذكاء والـ APIs',
        titleEn: 'API & Intelligence',
        stack: 'Node.js · REST/WebSockets · Gemini AI Workflows',
        descAr: 'محرك صلاحيات، أتمتة ذكية، وربط فوري مع بوابات الدفع.',
        descEn: 'Role-based engine, AI automation pipelines, and billing webhooks.',
      },
      {
        icon: Database,
        titleAr: 'البيانات والأمان',
        titleEn: 'Data & Security',
        stack: 'MongoDB / PostgreSQL · Redis Cache · JWT & RBAC',
        descAr: 'عزل بيانات العملاء، نسخ احتياطي آلي، وتشفير شامل.',
        descEn: 'Multi-tenant isolation, automated backups, and end-to-end encryption.',
      },
      {
        icon: Cloud,
        titleAr: 'السحابة والتوسع',
        titleEn: 'Cloud & Edge Scale',
        stack: 'Vercel Edge · AWS · CI/CD · 99.9% Monitoring',
        descAr: 'نشر عالمي عبر Edge CDN مع مراقبة لحظية للأداء.',
        descEn: 'Global Edge CDN deployment with automated CI/CD and uptime alerts.',
      },
    ],
  },
  ecommerce: {
    labelAr: 'متجر إلكتروني عالمي',
    labelEn: 'Global E-Commerce',
    timelineAr: '4–6 أسابيع جاهز للبيع',
    timelineEn: '4–6 weeks launch-ready',
    budget: '$3,200 – $5,800',
    layers: [
      {
        icon: Layers,
        titleAr: 'واجهة التسوق عالية التحويل',
        titleEn: 'High-Converting Storefront',
        stack: 'Next.js / React · Instant Search · Mobile-First Checkout',
        descAr: 'سلة سريعة، تصفية فورية للمنتجات، وتجربة شراء في خطوتين.',
        descEn: 'Sub-second product filtering, smart cart, and 2-step checkout.',
      },
      {
        icon: Zap,
        titleAr: 'الدفع والشحن والـ APIs',
        titleEn: 'Payments & Logistics',
        stack: 'Stripe · Moyasar · Apple Pay · Automated Shipping',
        descAr: 'دعم العملات المتعددة، تتبع الشحنات، وفواتير إلكترونية فورية.',
        descEn: 'Multi-currency checkout, live shipping rates, and instant invoicing.',
      },
      {
        icon: Database,
        titleAr: 'إدارة المخزون والطلبات',
        titleEn: 'Inventory & CRM Core',
        stack: 'MongoDB · Admin Dashboard · Smart Coupons',
        descAr: 'لوحة تحكم شاملة للمنتجات، الكوبونات، وتقارير المبيعات.',
        descEn: 'Unified admin dashboard for SKUs, promotions, and revenue KPIs.',
      },
      {
        icon: ShieldCheck,
        titleAr: 'الأمان والـ SEO التجاري',
        titleEn: 'Security & Growth SEO',
        stack: 'PCI-Ready Flow · Rich Schema · Core Web Vitals 95+',
        descAr: 'تهيئة كاملة لمحركات البحث وحماية عمليات الدفع.',
        descEn: 'Structured product schema, blazing speed, and hardened security.',
      },
    ],
  },
  mobile: {
    labelAr: 'تطبيق جوال + لوحة تحكم',
    labelEn: 'Mobile App + Cloud',
    timelineAr: '7–10 أسابيع (iOS & Android)',
    timelineEn: '7–10 weeks (iOS & Android)',
    budget: '$6,000 – $10,500',
    layers: [
      {
        icon: Layers,
        titleAr: 'تطبيق أصلي فائق السلاسة',
        titleEn: 'Cross-Platform Mobile',
        stack: 'React Native / Flutter · 60fps Animations · Biometrics',
        descAr: 'كود موحد لنظامي iOS وAndroid مع إشعارات فورية ودعم Offline.',
        descEn: 'Unified iOS & Android codebase with push alerts and offline sync.',
      },
      {
        icon: Cpu,
        titleAr: 'الخدمات الخلفية اللحظية',
        titleEn: 'Realtime Backend',
        stack: 'Node.js · WebSockets · Geo-Tracking · AI Chat',
        descAr: 'تحديثات لحظية للطلبات والمحادثات وتكامل الخرائط.',
        descEn: 'Live order tracking, real-time messaging, and smart AI assistance.',
      },
      {
        icon: Database,
        titleAr: 'لوحة الإدارة والتحليلات',
        titleEn: 'Operations Command Panel',
        stack: 'Web Dashboard · MongoDB · User Analytics',
        descAr: 'إدارة المستخدمين، الطلبات، الإشعارات، والإيرادات من شاشة واحدة.',
        descEn: 'Manage users, orders, campaigns, and analytics from one screen.',
      },
      {
        icon: Cloud,
        titleAr: 'النشر على المتاجر',
        titleEn: 'App Store & Play Release',
        stack: 'CI/CD Fastlane · Crashlytics · Auto-Scaling API',
        descAr: 'تجهيز ورفع التطبيق على App Store وGoogle Play بالكامل.',
        descEn: 'Full store compliance, telemetry monitoring, and auto-scaling cloud.',
      },
    ],
  },
};

export default function AIBlueprint() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [selectedKey, setSelectedKey] = useState('saas');
  const [customIdea, setCustomIdea] = useState('');

  const active = BLUEPRINTS[selectedKey];

  const handleBuildThis = () => {
    const ideaNote = customIdea.trim()
      ? `\n${ar ? 'فكرتي الخاصة' : 'My Custom Idea'}: ${customIdea.trim()}`
      : '';
    const message = ar
      ? `أرغب في بناء معمارية "${active.labelAr}" (${active.timelineAr}).${ideaNote}`
      : `I want to build a "${active.labelEn}" architecture (${active.timelineEn}).${ideaNote}`;

    navigate('/contact', {
      contactDraft: {
        budget: active.budget,
        message,
      },
    });
  };

  return (
    <section className="studio-section section-alt">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} />
              {ar ? 'معماري الذكاء الاصطناعي التفاعلي' : 'INTERACTIVE AI ARCHITECT'}
            </span>
            <h2>
              {ar ? (
                <>
                  شاهد هندسة مشروعك <span className="gradient-text">قبل كتابة أول سطر كود.</span>
                </>
              ) : (
                <>
                  Preview your system blueprint <span className="gradient-text">before line one of code.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'اختر نموذج المنتج أو اكتب فكرتك لتستعرض فورًا الطبقات الهندسية والتقنيات والمدة المتوقعة التي نبني بها مشروعك.'
              : 'Choose a product archetype or describe your idea to inspect the exact 4-layer engineering architecture we will craft for you.'}
          </p>
        </div>

        <div className="blueprint-shell">
          <div className="blueprint-controls">
            <div className="blueprint-tabs" role="tablist">
              {Object.entries(BLUEPRINTS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selectedKey === key}
                  className={selectedKey === key ? 'bp-tab is-active' : 'bp-tab'}
                  onClick={() => setSelectedKey(key)}
                >
                  <Sparkles size={15} />
                  <span>{ar ? item.labelAr : item.labelEn}</span>
                </button>
              ))}
            </div>

            <div className="blueprint-idea-bar">
              <input
                type="text"
                value={customIdea}
                onChange={(e) => setCustomIdea(e.target.value)}
                placeholder={
                  ar
                    ? 'اكتب فكرة مشروعك باختصار (اختياري) لدمجها مع المخطط…'
                    : 'Optionally describe your product idea to attach to this blueprint…'
                }
              />
              <button type="button" className="studio-btn btn-brand" onClick={handleBuildThis}>
                <span>{ar ? 'نفّذ هذا المخطط' : 'Build This Blueprint'}</span>
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>

          <div className="blueprint-grid">
            {active.layers.map((layer, index) => {
              const Icon = layer.icon;
              return (
                <article key={layer.titleEn} className="blueprint-node">
                  <div className="bp-node-head">
                    <span className="bp-icon">
                      <Icon size={20} />
                    </span>
                    <span className="bp-step">LAYER 0{index + 1}</span>
                  </div>
                  <h3>{ar ? layer.titleAr : layer.titleEn}</h3>
                  <p>{ar ? layer.descAr : layer.descEn}</p>
                  <div className="bp-stack" dir="ltr">
                    {layer.stack}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="blueprint-footer">
            <div>
              <small>{ar ? 'المدة الهندسية المتوقعة' : 'Estimated Engineering Timeline'}</small>
              <strong>{ar ? active.timelineAr : active.timelineEn}</strong>
            </div>
            <div>
              <small>{ar ? 'نطاق الاستثمار التقديري' : 'Indicative Investment Range'}</small>
              <strong dir="ltr">{active.budget}</strong>
            </div>
            <button type="button" className="studio-btn btn-glass" onClick={() => navigate('/estimator')}>
              <span>{ar ? 'خصّص التفاصيل في الحاسبة' : 'Customize in Full Estimator'}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
