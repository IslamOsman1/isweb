import { Cloud, Cpu, Database, Layout } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const STACK_GROUPS = [
  {
    icon: Layout,
    titleAr: 'واجهات المستخدم',
    titleEn: 'Frontend & UI',
    items: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
  },
  {
    icon: Database,
    titleAr: 'الأنظمة وقواعد البيانات',
    titleEn: 'Backend & Data',
    items: ['Node.js', 'Express', 'Python', 'MongoDB', 'PostgreSQL', 'Redis', 'REST & GraphQL'],
  },
  {
    icon: Cloud,
    titleAr: 'السحابة والبنية التحتية',
    titleEn: 'Cloud & DevOps',
    items: ['Vercel', 'AWS', 'Docker', 'CI/CD Pipelines', 'Cloudflare', 'Nginx'],
  },
  {
    icon: Cpu,
    titleAr: 'الجوال والذكاء الاصطناعي',
    titleEn: 'Mobile & AI',
    items: ['React Native', 'Flutter', 'OpenAI / Gemini APIs', 'Stripe & Moyasar', 'WebSockets'],
  },
];

export default function TechStack() {
  const { lang } = useLanguage();
  const ar = lang === 'ar';

  return (
    <section id="tech" className="studio-section">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{ar ? 'التقنيات والمعمارية' : 'ENGINEERING & TECH STACK'}</span>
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
          <p>
            {ar
              ? 'نختار لكل مشروع التقنية الأنسب للأداء والأمان وسهولة التطوير المستقبلي، بعيدًا عن التعقيد غير الضروري.'
              : 'We pick battle-tested technologies tailored to your performance, security, and long-term maintainability goals.'}
          </p>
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
                    <span key={tech}>{tech}</span>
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
