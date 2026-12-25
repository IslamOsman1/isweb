import { ArrowUpRight, CheckCircle2, Compass, Layers, Rocket, Wrench } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const STEPS = {
  ar: [
    {
      icon: Compass,
      title: 'الاستكشاف وهندسة النطاق',
      desc: 'نفهم نموذج عملك وجمهورك بدقة، ونضع خارطة طريق واضحة تحدد المخرجات والمدة والتكلفة قبل البدء.',
      deliverable: 'وثيقة نطاق + مخطط معماري',
    },
    {
      icon: Layers,
      title: 'التصميم التفاعلي UI/UX',
      desc: 'نصمم واجهات مستقبلية متوافقة مع هويتك وتجربة مستخدم سلسة تراجعها وتعتمدها قبل كتابة الكود.',
      deliverable: 'نظام تصميم + نماذج تفاعلية',
    },
    {
      icon: Wrench,
      title: 'التطوير والاختبار الأسبوعي',
      desc: 'نبني الواجهات والأنظمة الخلفية بسباقات أسبوعية واضحة مع اختبارات سرعة وأمان وتجاوب كامل.',
      deliverable: 'كود نظيف + مراجعات أسبوعية',
    },
    {
      icon: Rocket,
      title: 'الإطلاق والنمو المستمر',
      desc: 'ننشر المشروع على السحابة بأعلى أداء، ونسلّمك الكود ولوحة التحكم كاملة مع دعم فني مستمر.',
      deliverable: 'إطلاق سحابي + ملكية 100%',
    },
  ],
  en: [
    {
      icon: Compass,
      title: 'Discovery & Architecture',
      desc: 'We align on business outcomes, user journeys, and technical architecture with fixed milestones.',
      deliverable: 'Scope spec + system blueprint',
    },
    {
      icon: Layers,
      title: 'Flagship UI/UX Design',
      desc: 'We craft a bespoke design system and clickable prototypes you review and approve before engineering.',
      deliverable: 'Design system + interactive flows',
    },
    {
      icon: Wrench,
      title: 'Agile Sprint Engineering',
      desc: 'Full-stack development in transparent weekly sprints with automated QA, speed tuning, and security checks.',
      deliverable: 'Clean codebase + weekly demos',
    },
    {
      icon: Rocket,
      title: 'Cloud Launch & Scale',
      desc: 'Production deployment, full source-code handover, dashboard training, and ongoing growth support.',
      deliverable: 'Edge launch + 100% IP ownership',
    },
  ],
};

export default function Process() {
  const { lang } = useLanguage();
  const ar = lang === 'ar';

  return (
    <section id="process" className="studio-section">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">03 / {ar ? 'منهجية التنفيذ الهندسي' : 'DELIVERY METHODOLOGY'}</span>
            <h2>
              {ar ? (
                <>
                  4 خطوات منظمة من الفكرة <span className="gradient-text">حتى الإطلاق العالمي.</span>
                </>
              ) : (
                <>
                  Four clear stages from idea <span className="gradient-text">to global launch.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'شفافية كاملة في كل أسبوع — تعرف دائمًا ما تم إنجازه وما هي الخطوة التالية بدون أي تعقيد.'
              : 'Radical transparency every sprint — you always see live progress, milestones, and deliverables.'}
          </p>
        </div>

        <div className="process-grid">
          {STEPS[lang].map((step, i) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="process-step">
                <div className="step-number">
                  <span>0{i + 1}</span>
                  <span className="service-icon-box" style={{ width: 40, height: 40, borderRadius: 11 }}>
                    <Icon size={18} />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <span className="step-deliverable">
                  <CheckCircle2 size={14} />
                  <span>{step.deliverable}</span>
                  <ArrowUpRight size={13} style={{ marginInlineStart: 'auto' }} />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
