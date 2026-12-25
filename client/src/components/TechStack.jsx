import { useState } from 'react';
import { Cloud, Cpu, Database, Layout, Sparkles } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const TECH_DETAILS = {
  'React 19': { metric: '60fps Interactive UI', useAr: 'واجهات SaaS ومنصات فائقة السلاسة', useEn: 'High-velocity SaaS & web apps' },
  'Next.js': { metric: '98+ SEO & SSR', useAr: 'مواقع شركات ومتاجر بمحركات بحث قوية', useEn: 'SEO-first storefronts & portals' },
  TypeScript: { metric: 'Type-Safe Codebase', useAr: 'أنظمة مؤسسية بأقل نسبة أخطاء', useEn: 'Enterprise-grade reliability' },
  'Tailwind CSS': { metric: 'Bespoke Design Tokens', useAr: 'تصاميم مخصصة ومتجاوبة 100%', useEn: 'Pixel-accurate responsive systems' },
  Vite: { metric: '< 1s Cold Build', useAr: 'أسرع تجربة بناء وتطوير حديثة', useEn: 'Sub-second bundling & HMR' },
  'Framer Motion': { metric: 'Spring Physics', useAr: 'حركات وانتقالات ناعمة بمستوى التطبيقات', useEn: 'Tactile micro-interactions' },
  'Node.js': { metric: 'High Concurrency API', useAr: 'خوادم سريعة وربط لحظي مع التطبيقات', useEn: 'Scalable APIs & real-time services' },
  Express: { metric: 'Modular REST Core', useAr: 'خدمات خلفية مرنة وسهلة التوسع', useEn: 'Clean, auditable API routes' },
  Python: { metric: 'AI & Data Pipelines', useAr: 'أتمتة وذكاء اصطناعي وتحليل بيانات', useEn: 'AI automation & analytics engines' },
  MongoDB: { metric: 'Atomic Cloud NoSQL', useAr: 'قواعد بيانات مرنة للمنتجات الحديثة', useEn: 'Flexible high-throughput storage' },
  PostgreSQL: { metric: 'ACID Relational Core', useAr: 'أنظمة مالية ومخزون بدقة مطلقة', useEn: 'Financial & transactional integrity' },
  Redis: { metric: '< 2ms Cache Layer', useAr: 'تسريع الاستجابة وتقليل ضغط الخادم', useEn: 'Ultra-low latency caching' },
  Vercel: { metric: 'Global Edge CDN', useAr: 'نشر عالمي فوري بأعلى استقرار', useEn: 'Zero-downtime global edge hosting' },
  AWS: { metric: '99.99% Cloud Scale', useAr: 'بنية سحابية قابلة للتوسع لملايين المستخدمين', useEn: 'Enterprise cloud infrastructure' },
  Docker: { metric: 'Portable Containers', useAr: 'بيئة تشغيل موحدة وآمنة للإنتاج', useEn: 'Consistent production containers' },
  'CI/CD Pipelines': { metric: 'Automated QA Tests', useAr: 'اختبارات ونشر تلقائي بدون توقف', useEn: 'Automated testing & safe releases' },
  Cloudflare: { metric: 'DDoS & Edge Shield', useAr: 'حماية متقدمة وتسريع عالمي للشبكة', useEn: 'Edge firewall & global acceleration' },
  'React Native': { metric: 'iOS + Android Core', useAr: 'تطبيقات جوال بأداء أصلي وتكلفة أذكى', useEn: 'Unified cross-platform mobile apps' },
  Flutter: { metric: 'Native 120Hz UI', useAr: 'واجهات جوال انسيابية ومبهرة', useEn: 'Silky multi-platform experiences' },
  'Gemini / OpenAI APIs': { metric: 'Agentic AI Workflows', useAr: 'مساعدين أذكياء وأتمتة عمليات العمل', useEn: 'Smart assistants & AI automation' },
  'Stripe & Moyasar': { metric: 'PCI-Ready Checkout', useAr: 'بوابات دفع عالمية ومحلية آمنة', useEn: 'Global & MENA payment gateways' },
};

const STACK_GROUPS = [
  { icon: Layout, titleAr: 'واجهات المستخدم', titleEn: 'Frontend & UI', items: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'] },
  { icon: Database, titleAr: 'الأنظمة وقواعد البيانات', titleEn: 'Backend & Data', items: ['Node.js', 'Express', 'Python', 'MongoDB', 'PostgreSQL', 'Redis'] },
  { icon: Cloud, titleAr: 'السحابة والبنية التحتية', titleEn: 'Cloud & DevOps', items: ['Vercel', 'AWS', 'Docker', 'CI/CD Pipelines', 'Cloudflare'] },
  { icon: Cpu, titleAr: 'الجوال والذكاء الاصطناعي', titleEn: 'Mobile & AI', items: ['React Native', 'Flutter', 'Gemini / OpenAI APIs', 'Stripe & Moyasar'] },
];

export default function TechStack() {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  const [selectedTech, setSelectedTech] = useState('React 19');
  const active = TECH_DETAILS[selectedTech] || TECH_DETAILS['React 19'];

  return (
    <section id="tech" className="studio-section">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{ar ? 'التقنيات والمعمارية التفاعلية' : 'INSPECTABLE TECH MATRIX'}</span>
            <h2>
              {ar ? (
                <>
                  تقنيات حديثة تبني منتجات <span className="gradient-text">قابلة للتوسع.</span>
                </>
              ) : (
                <>
                  Modern architecture built to <span className="gradient-text">scale effortlessly.</span>
                </>
              )}
            </h2>
          </div>
          <div className="tech-inspector">
            <span className="tech-inspector-badge" dir="ltr">
              <Sparkles size={13} />
              {selectedTech} · {active.metric}
            </span>
            <p>{ar ? active.useAr : active.useEn}</p>
          </div>
        </div>

        <div className="tech-grid">
          {STACK_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <article key={group.titleEn} className="tech-card">
                <h3>
                  <Icon size={18} />
                  <span>{ar ? group.titleAr : group.titleEn}</span>
                </h3>
                <div className="tech-pills" dir="ltr">
                  {group.items.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      className={selectedTech === tech ? 'tech-pill-btn is-active' : 'tech-pill-btn'}
                      onMouseEnter={() => setSelectedTech(tech)}
                      onClick={() => setSelectedTech(tech)}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
