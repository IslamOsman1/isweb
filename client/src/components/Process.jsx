import { ArrowUpRight, Check } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const steps = {
  ar: [['نسمع ونفهم', 'نبدأ بأهدافك وجمهورك، ونرتب الأولويات ونحدد نطاق المشروع.', 'أهداف واضحة + نطاق عمل'], ['نرسم التجربة', 'نحوّل الفكرة إلى رحلة استخدام وتصميم تراجعه معانا قبل البرمجة.', 'واجهات + تصور قابل للمراجعة'], ['نبني ونراجع', 'نطوّر الوظائف ونختبر التجاوب والنماذج والأداء على الأجهزة المختلفة.', 'تطوير + اختبار'], ['نطلق ونكمل', 'نجهز الموقع للنشر ونسلّم طريقة إدارته، ونحدد خطة الدعم معك.', 'إطلاق + تسليم']],
  en: [['Listen & discover', 'We start with your goals and audience, prioritize needs, and define the scope.', 'Clear goals + project scope'], ['Shape the experience', 'We turn the idea into a user journey and interfaces for you to review before development.', 'User journeys + interface design'], ['Build & refine', 'We develop the features and check responsive layouts, forms, and performance.', 'Development + testing'], ['Launch & hand over', 'We prepare the release, show you how to manage the site, and agree on support.', 'Launch + handover']],
};
export default function Process() {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  return <section id="process" className="studio-section process-section"><div className="studio-container"><div className="section-heading"><div><span className="eyebrow">03 / {ar ? 'طريقتنا في الشغل' : 'HOW WE WORK'}</span><h2>{ar ? <>خطوات واضحة.<br /><span className="muted-heading">من البداية للنهاية.</span></> : <>A clear path.<br /><span className="muted-heading">From start to finish.</span></>}</h2></div><p>{ar ? 'مش لازم تكون خبير تقني علشان تبدأ. هنشرح الخيارات، ونتفق على التفاصيل، وتبقى عارف إحنا فين والخطوة الجاية إيه.' : 'You don’t need a technical background to get started. We explain the options, agree on the details, and keep you informed along the way.'}</p></div>
    <div className="process-grid">{steps[lang].map(([title, description, deliverable], i) => <article key={title} className="process-step"><div className="step-number"><span>{String(i + 1).padStart(2, '0')}</span><ArrowUpRight size={22} /></div><h3>{title}</h3><p>{description}</p><span className="step-deliverable"><Check size={14} />{deliverable}</span></article>)}</div>
  </div></section>;
}