import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

export default function FinalCTA() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  return (
    <section className="idea-banner">
      <div className="studio-container">
        <div className="idea-banner-box">
          <div>
            <h2>
              {ar
                ? 'جاهز تطلق منتج رقمي يسبق المنافسين؟'
                : 'Ready to ship a product that outpaces the market?'}
            </h2>
            <p>
              {ar
                ? 'احصل على مراجعة تقنية مجانية وخطة تنفيذ واضحة خلال 24 ساعة.'
                : 'Get a free architecture review and clear delivery roadmap within 24 hours.'}
            </p>
          </div>
          <button type="button" onClick={() => navigate('/contact')} className="studio-btn idea-banner-cta">
            <span>{ar ? 'ابدأ محادثة الآن' : 'Book a Discovery Call'}</span>
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
