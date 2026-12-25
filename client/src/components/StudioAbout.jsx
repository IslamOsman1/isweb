import { Check, Code2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';

export default function StudioAbout() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const ar = lang === 'ar';

  const values = ar
    ? [
        ['تفكير يبدأ من هدفك التجاري', 'نفهم نموذج عملك وجمهورك أولًا قبل اختيار التصميم أو التقنية.'],
        ['هندسة واجهات وتجربة مستخدم دقيقة', 'نهتم بكل تفصيلة في السرعة وسهولة الاستخدام لرفع معدل التحويل.'],
        ['تسليم احترافي وملكية كاملة', 'تستلم الكود المصدري كاملًا مع توثيق واضح ولوحة تحكم سهلة الإدارة.'],
      ]
    : [
        ['Business outcomes before buzzwords', 'We align on your growth goal and audience before writing a single line of code.'],
        ['Precision UI & performance engineering', 'Every interaction is tuned for clarity, responsiveness, and conversion.'],
        ['Clean handover & 100% ownership', 'You receive complete source code, documentation, and an intuitive admin workflow.'],
      ];

  return (
    <section id="studio" className="studio-section">
      <div className="studio-container">
        <div className="about-layout">
          <div className="studio-manifesto">
            <span className="eyebrow">04 / {ar ? 'عن الاستوديو' : 'ABOUT THE STUDIO'}</span>
            <h2>
              {ar ? (
                <>
                  تصميم جريء. هندسة متقنة. <span className="gradient-text">ونتائج ملموسة.</span>
                </>
              ) : (
                <>
                  Bold design. Solid code. <span className="gradient-text">Real outcomes.</span>
                </>
              )}
            </h2>
            <p>
              {ar
                ? `في ${content.settings.brandName} نرى أن الموقع أو التطبيق ليس مجرد واجهة جميلة، بل محرك نمو حقيقي يمثّل علامتك التجارية أمام العالم.`
                : `At ${content.settings.brandName}, we treat every website and application as a growth engine built to represent your brand at the highest level.`}
            </p>
            <div className="manifesto-signature">
              <Code2 size={20} />
              <span dir="ltr">Design · Engineering · Growth</span>
            </div>
          </div>

          <div className="values-list">
            {values.map(([title, description], i) => (
              <div key={title}>
                <span className="value-index">0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <Check size={19} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
