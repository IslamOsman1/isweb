import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';

export default function FAQ() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [open, setOpen] = useState(null);

  const extra = ar
    ? [
        [
          'ما الذي أحتاج لتجهيزه قبل بدء المشروع؟',
          'يكفي أن تشاركنا هدف المشروع والجمهور المستهدف وأهم الوظائف المطلوبة. لو لديك هوية بصرية أو أمثلة تعجبك شاركها معنا، وسنساعدك في صياغة باقي التفاصيل.',
        ],
        [
          'هل أمتلك الكود المصدري والتصميم بالكامل؟',
          'نعم بنسبة 100%. بمجرد إتمام المشروع وتسوية الدفعات، تنتقل ملكية الكود المصدري والتصاميم وحسابات الاستضافة إليك بالكامل.',
        ],
        [
          'هل يمكنكم تطوير وإعادة تصميم موقع قائم بالفعل؟',
          'بكل تأكيد. نراجع موقعك الحالي من حيث الأداء وتجربة المستخدم وSEO ثم نقترح خطة تحسين مركزة أو إعادة بناء كاملة بأحدث التقنيات.',
        ],
      ]
    : [
        [
          'What do I need to prepare before we start?',
          'Start with your core goal, target audience, and key capabilities. Share any brand assets or references you like, and we will help shape the full technical scope.',
        ],
        [
          'Do I get 100% ownership of the source code and design?',
          'Yes — 100%. Upon completion and final settlement, full intellectual property, source code, and design files belong exclusively to you.',
        ],
        [
          'Can you modernize or rebuild an existing website?',
          'Absolutely. We audit your current product for speed, UX, and conversion bottlenecks, then deliver either targeted upgrades or a full modern rebuild.',
        ],
      ];

  const items = [
    ...(content.faqs || []).map((item) => ({
      id: item.id,
      q: ar ? item.qAr : item.qEn || item.qAr,
      a: ar ? item.aAr : item.aEn || item.aAr,
    })),
    ...extra.map(([q, a], i) => ({ id: `guide-${i}`, q, a })),
  ];

  return (
    <section id="faq" className="studio-section">
      <div className="studio-container faq-layout">
        <div>
          <span className="eyebrow">{ar ? 'إجابات واضحة قبل البداية' : 'FREQUENTLY ASKED QUESTIONS'}</span>
          <h2>
            {ar ? (
              <>
                عندك أسئلة؟ <span className="gradient-text">إليك كل التفاصيل.</span>
              </>
            ) : (
              <>
                Questions? <span className="gradient-text">Clear answers.</span>
              </>
            )}
          </h2>
          <p>
            {ar
              ? 'أهم الأسئلة التي يطرحها العملاء قبل إطلاق مشاريعهم معنا. ولو عندك سؤال خاص تواصل معنا مباشرة.'
              : 'Everything founders usually ask before kicking off a project. Still curious? Reach out directly.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="studio-btn btn-glass"
            style={{ marginTop: 22 }}
          >
            <span>{ar ? 'اسألنا عن مشروعك' : 'Ask About Your Project'}</span>
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="faq-list">
          {items.map((item, i) => {
            const isOpen = open === item.id;
            return (
              <article key={item.id} className={isOpen ? 'faq-item is-open' : 'faq-item'}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`answer-${item.id}`}
                    id={`question-${item.id}`}
                    onClick={() => setOpen(isOpen ? null : item.id)}
                  >
                    <span className="faq-number">{String(i + 1).padStart(2, '0')}</span>
                    <span>{item.q}</span>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                </h3>
                <div id={`answer-${item.id}`} role="region" aria-labelledby={`question-${item.id}`} hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
