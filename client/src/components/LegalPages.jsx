import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';

const LEGAL_COPY = {
  privacy: {
    badgeAr: 'الخصوصية وحماية البيانات',
    badgeEn: 'PRIVACY POLICY',
    titleAr: 'سياسة الخصوصية',
    titleEn: 'Privacy Policy',
    sections: [
      {
        hAr: '1. البيانات التي نجمعها',
        hEn: '1. Information We Collect',
        pAr: 'عند إرسال طلب مشروع عبر نموذج التواصل، نجمع فقط البيانات التي تقدمها طوعًا مثل الاسم، البريد الإلكتروني، رقم الهاتف، اسم الشركة، وتفاصيل المشروع.',
        pEn: 'When you submit a project inquiry, we only collect the information you voluntarily provide: name, email, optional phone/company, and project brief.',
      },
      {
        hAr: '2. كيف نستخدم بياناتك',
        hEn: '2. How We Use Your Data',
        pAr: 'تُستخدم بياناتك حصريًا للرد على استفسارك، إعداد العرض الفني والمالي، والتواصل بخصوص مشروعك. لا نقوم أبدًا ببيع أو مشاركة بياناتك مع أطراف تسويقية ثالثة.',
        pEn: 'Your details are used strictly to respond to your inquiry, prepare technical proposals, and communicate about your project. We never sell or share your data with third-party marketers.',
      },
      {
        hAr: '3. حقوقك وحذف البيانات',
        hEn: '3. Your Rights & Data Deletion',
        pAr: 'يمكنك في أي وقت طلب الاطلاع على بياناتك أو تعديلها أو حذفها نهائيًا من سجلاتنا عبر التواصل معنا مباشرة.',
        pEn: 'You may request access to, correction of, or permanent deletion of your inquiry data at any time by contacting our team.',
      },
    ],
  },
  terms: {
    badgeAr: 'الشروط والأحكام',
    badgeEn: 'TERMS OF SERVICE',
    titleAr: 'شروط الاستخدام والخدمة',
    titleEn: 'Terms of Service',
    sections: [
      {
        hAr: '1. نطاق العمل والتعاقد',
        hEn: '1. Scope & Engagement',
        pAr: 'إرسال طلب عبر الموقع لا يُنشئ التزامًا تعاقديًا. تبدأ جميع المشاريع بعد الموافقة الرسمية على عرض فني ومالي يوضح المخرجات والمدة والدفعات.',
        pEn: 'Submitting a form on this website does not create a binding contract. Projects begin only after written approval of a scope, timeline, and fee proposal.',
      },
      {
        hAr: '2. الملكية الفكرية وتسليم الكود',
        hEn: '2. Intellectual Property & Code Ownership',
        pAr: 'بعد سداد كامل مستحقات المشروع، تنتقل ملكية الكود المصدري والتصاميم المخصصة بالكامل للعميل دون قيود.',
        pEn: 'Upon final settlement of agreed project fees, 100% of custom source code and design deliverables transfer directly to the client.',
      },
      {
        hAr: '3. السرية وحماية الأفكار (NDA)',
        hEn: '3. Confidentiality & NDA',
        pAr: 'نلتزم بالحفاظ على سرية جميع الأفكار والوثائق والبيانات التي يشاركها العميل معنا خلال مرحلة النقاش أو التنفيذ.',
        pEn: 'We treat all project briefs, documents, and business data shared during discovery or delivery as strictly confidential.',
      },
    ],
  },
  security: {
    badgeAr: 'الأمان ومعايير الجودة',
    badgeEn: 'SECURITY & SLA',
    titleAr: 'معايير الأمان ومستوى الخدمة',
    titleEn: 'Security & SLA Standards',
    sections: [
      {
        hAr: '1. هندسة برمجية آمنة',
        hEn: '1. Secure-by-Design Engineering',
        pAr: 'نطبق أفضل ممارسات الأمان: تشفير الاتصال HTTPS/TLS، التحقق الصارم من المدخلات، حماية نقاط الـ API، وفصل صلاحيات لوحات التحكم.',
        pEn: 'We follow modern security best practices: HTTPS/TLS encryption, strict input validation, authenticated admin routes, and least-privilege access.',
      },
      {
        hAr: '2. الأداء والاستقرار',
        hEn: '2. Performance & Uptime',
        pAr: 'نبني التطبيقات على بنية سحابية حديثة مع اختبارات آلية وتجارب تحميل سريعة لضمان أعلى استقرار ممكن لعملائك.',
        pEn: 'We deploy on modern cloud infrastructure with automated testing and performance optimization to maximize reliability.',
      },
      {
        hAr: '3. الدعم الفني ما بعد الإطلاق',
        hEn: '3. Post-Launch Support',
        pAr: 'نوفر خطط صيانة وتحديثات أمنية ومراقبة مستمرة لضمان استمرار نمو منتجك الرقمي بثبات.',
        pEn: 'We offer structured maintenance plans, security updates, and monitoring to keep your product fast and protected.',
      },
    ],
  },
};

export default function LegalPage({ pageKey, onBack }) {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const ar = lang === 'ar';
  const doc = LEGAL_COPY[pageKey] || LEGAL_COPY.privacy;

  return (
    <section className="legal-page">
      <div className="studio-container">
        <div className="legal-card">
          <button type="button" className="studio-btn btn-glass" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>{ar ? 'العودة للصفحة الرئيسية' : 'Back to Home'}</span>
          </button>

          <div style={{ marginTop: 28 }}>
            <span className="eyebrow">
              <ShieldCheck size={14} />
              {ar ? doc.badgeAr : doc.badgeEn}
            </span>
            <h1>{ar ? doc.titleAr : doc.titleEn}</h1>
            <p style={{ marginTop: 10, color: 'var(--muted)' }}>
              {content.settings.brandName} · {content.settings.email}
            </p>
          </div>

          {doc.sections.map((sec) => (
            <div key={sec.hEn}>
              <h2>{ar ? sec.hAr : sec.hEn}</h2>
              <p>{ar ? sec.pAr : sec.pEn}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
