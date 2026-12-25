import { ArrowUpRight, Check } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

const PACKAGES = [
  {
    id: 'launch',
    featured: false,
    titleAr: 'باقة الانطلاق',
    titleEn: 'Launch Starter',
    subAr: 'مثالية للشركات الناشئة والمواقع التعريفية عالية التحويل.',
    subEn: 'Ideal for startups and high-converting company websites.',
    priceAr: 'ابتداءً من $1,500',
    priceEn: 'From $1,500',
    timelineAr: 'التسليم خلال 2–3 أسابيع',
    timelineEn: 'Delivered in 2–3 weeks',
    featuresAr: [
      'تصميم UI/UX مخصص متجاوب بالكامل',
      'لوحة تحكم لإدارة المحتوى والطلبات',
      'تهيئة SEO تقني وسرعة تحميل فائقة',
      'دعم تعدد اللغات ونشر كامل على السحابة',
    ],
    featuresEn: [
      'Custom responsive UI/UX design system',
      'Admin dashboard for content & leads',
      'Technical SEO & high Lighthouse performance',
      'Multi-language ready & cloud deployment',
    ],
  },
  {
    id: 'growth',
    featured: true,
    badgeAr: 'الأكثر طلبًا',
    badgeEn: 'Most Popular',
    titleAr: 'منتج رقمي / متجر متكامل',
    titleEn: 'Growth Product & Store',
    subAr: 'للشركات التي تبني متجرًا احترافيًا أو منصة SaaS متكاملة.',
    subEn: 'For businesses launching a full e-commerce store or SaaS MVP.',
    priceAr: 'ابتداءً من $3,800',
    priceEn: 'From $3,800',
    timelineAr: 'التسليم خلال 4–8 أسابيع',
    timelineEn: 'Delivered in 4–8 weeks',
    featuresAr: [
      'معمارية Full-Stack متكاملة مع قاعدة بيانات',
      'ربط بوابات الدفع الإلكتروني والشحن والـ APIs',
      'لوحة تحكم متقدمة للعملاء والتقارير والصلاحيات',
      'اختبارات جودة شاملة ودعم فني بعد الإطلاق',
    ],
    featuresEn: [
      'Full-stack architecture with scalable database',
      'Payment gateways, shipping & 3rd-party APIs',
      'Role-based admin panel, analytics & reporting',
      'End-to-end QA testing & post-launch support',
    ],
  },
  {
    id: 'enterprise',
    featured: false,
    titleAr: 'شريك تقني مخصص',
    titleEn: 'Dedicated Tech Partner',
    subAr: 'فريق هندسي وتصميم مستمر لتطوير أنظمة كبرى وتطبيقات جوال.',
    subEn: 'Ongoing engineering & design squad for custom platforms & apps.',
    priceAr: 'حسب النطاق / شهري',
    priceEn: 'Custom / Retainer',
    timelineAr: 'سباقات تطوير أسبوعية (Sprints)',
    timelineEn: 'Weekly agile sprint delivery',
    featuresAr: [
      'تطوير تطبيقات الويب والجوال ودمج الذكاء الاصطناعي',
      'مراجعة مستمرة للأمان والأداء والبنية السحابية',
      'تواصل مباشر مع قائد تقني ومصمم منتج',
      'اتفاقية مستوى خدمة SLA وتسليم كامل للكود',
    ],
    featuresEn: [
      'Web, mobile apps & AI workflow integrations',
      'Continuous security, cloud & performance audits',
      'Direct access to Tech Lead & Product Designer',
      'SLA guarantee & 100% IP / source code ownership',
    ],
  },
];

export default function PricingPackages() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  const selectPackage = (pkg) => {
    navigate('/contact', {
      contactDraft: {
        budget: ar ? pkg.priceAr : pkg.priceEn,
        message: ar
          ? `أرغب في الاستفسار عن باقة "${pkg.titleAr}" (${pkg.priceAr}).`
          : `I would like to discuss the "${pkg.titleEn}" package (${pkg.priceEn}).`,
      },
    });
  };

  return (
    <section id="pricing" className="studio-section section-alt">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{ar ? 'الباقات ونماذج التعاون' : 'ENGAGEMENT & PRICING'}</span>
            <h2>
              {ar ? (
                <>
                  استثمار واضح <span className="gradient-text">ومخرجات مضمونة.</span>
                </>
              ) : (
                <>
                  Transparent investment. <span className="gradient-text">Predictable delivery.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'اختر نموذج التعاون الأنسب لمرحلة مشروعك، مع ملكية كاملة للكود والتصميم من اليوم الأول.'
              : 'Choose the engagement model that fits your stage — with 100% source code ownership and zero hidden fees.'}
          </p>
        </div>

        <div className="pricing-grid">
          {PACKAGES.map((pkg) => (
            <article key={pkg.id} className={pkg.featured ? 'pricing-card is-featured' : 'pricing-card'}>
              {pkg.featured && <span className="pricing-badge">{ar ? pkg.badgeAr : pkg.badgeEn}</span>}
              <h3>{ar ? pkg.titleAr : pkg.titleEn}</h3>
              <p className="pricing-sub">{ar ? pkg.subAr : pkg.subEn}</p>
              <div className="pricing-price">
                {ar ? pkg.priceAr : pkg.priceEn}
                <small>{ar ? pkg.timelineAr : pkg.timelineEn}</small>
              </div>
              <ul className="pricing-features">
                {(ar ? pkg.featuresAr : pkg.featuresEn).map((feat) => (
                  <li key={feat}>
                    <Check size={16} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={pkg.featured ? 'studio-btn btn-brand' : 'studio-btn btn-glass'}
                onClick={() => selectPackage(pkg)}
              >
                <span>{ar ? 'ابدأ بهذه الباقة' : 'Start with this plan'}</span>
                <ArrowUpRight size={17} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
