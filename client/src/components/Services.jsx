import { ArrowUpRight, Code2, LayoutTemplate, Palette, ShoppingBag, Smartphone, Wrench } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';

const icons = {
  layout: LayoutTemplate,
  smartphone: Smartphone,
  code: Code2,
  cart: ShoppingBag,
  palette: Palette,
  wrench: Wrench,
};

export default function Services() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  return (
    <section id="services" className="studio-section section-alt">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / {ar ? 'خبراتنا وخدماتنا' : 'OUR CAPABILITIES'}</span>
            <h2>
              {ar ? (
                <>
                  كل ما يحتاجه منتجك الرقمي <span className="gradient-text">تحت سقف واحد.</span>
                </>
              ) : (
                <>
                  Everything your digital product needs <span className="gradient-text">under one roof.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'نجمع بين التفكير الاستراتيجي وتصميم التجربة والهندسة البرمجية الحديثة لإطلاق حلول متكاملة ترفع مبيعاتك وتبسّط عملياتك.'
              : 'Strategy, product design, and full-stack engineering working together to ship fast, reliable software that drives measurable growth.'}
          </p>
        </div>

        <div className="service-grid">
          {(content.services || []).map((service, i) => {
            const Icon = icons[service.icon] || Code2;
            return (
              <article className="service-card" key={service.id}>
                <div className="service-top">
                  <span className="service-icon-box">
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <span className="index-number">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{ar ? service.titleAr : service.titleEn}</h3>
                <p>{ar ? service.descAr : service.descEn}</p>
                <button
                  type="button"
                  onClick={() => navigate('/contact', { contactDraft: { message: ar ? `أرغب في الاستفسار عن خدمة: ${service.titleAr}` : `I would like to discuss: ${service.titleEn}` } })}
                  className="service-link"
                  style={{ background: 'transparent', borderLeft: 0, borderRight: 0, borderBottom: 0, width: '100%', paddingInline: 0 }}
                >
                  <span>{ar ? 'ناقش هذا الحل معنا' : 'Discuss this solution'}</span>
                  <ArrowUpRight size={18} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
