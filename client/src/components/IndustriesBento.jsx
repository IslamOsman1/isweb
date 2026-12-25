import { ArrowUpRight, Building2, Cpu, CreditCard, HeartPulse, ShoppingBag, Truck } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

const SECTORS = [
  { icon: CreditCard, ar: 'التقنية المالية (FinTech)', en: 'FinTech & Payments', tag: 'Stripe · Security' },
  { icon: ShoppingBag, ar: 'التجارة الإلكترونية', en: 'E-Commerce & Retail', tag: 'High Conversion' },
  { icon: Cpu, ar: 'منصات الذكاء الاصطناعي SaaS', en: 'AI & Cloud SaaS', tag: 'Realtime · APIs' },
  { icon: Building2, ar: 'العقارات والمنصات المؤسسية', en: 'PropTech & Enterprise', tag: 'Portals · CRM' },
  { icon: HeartPulse, ar: 'الصحة والعيادات الذكية', en: 'HealthTech & Booking', tag: 'Appointments · Apps' },
  { icon: Truck, ar: 'اللوجستيات والتوصيل', en: 'Logistics & Mobility', tag: 'Live Tracking' },
];

export default function IndustriesBento() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  return (
    <section className="studio-section section-alt">
      <div className="studio-container">
        <div className="section-heading compact-gap">
          <div>
            <span className="eyebrow">{ar ? 'القطاعات التي نخدمها' : 'INDUSTRIES WE ENGINEER FOR'}</span>
            <h2>
              {ar ? (
                <>
                  حلول مصممة <span className="gradient-text">لطبيعة مجالك.</span>
                </>
              ) : (
                <>
                  Built for <span className="gradient-text">your industry.</span>
                </>
              )}
            </h2>
          </div>
        </div>

        <div className="industries-grid">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            const label = ar ? sector.ar : sector.en;
            return (
              <button
                key={sector.en}
                type="button"
                className="industry-tile"
                onClick={() =>
                  navigate('/contact', {
                    contactDraft: {
                      message: ar ? `أرغب في بناء حل رقمي في قطاع: ${sector.ar}` : `Looking to build a solution in: ${sector.en}`,
                    },
                  })
                }
              >
                <span className="service-icon-box" style={{ width: 44, height: 44, borderRadius: 12 }}>
                  <Icon size={20} />
                </span>
                <div className="industry-tile-copy">
                  <strong>{label}</strong>
                  <small dir="ltr">{sector.tag}</small>
                </div>
                <ArrowUpRight size={17} className="industry-arrow" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
