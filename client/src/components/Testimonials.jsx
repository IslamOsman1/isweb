import { Star } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';

export default function Testimonials() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const ar = lang === 'ar';
  if (!content.testimonials?.length) return null;

  return (
    <section id="testimonials" className="studio-section section-alt">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{ar ? 'آراء شركاء النجاح' : 'CLIENT TESTIMONIALS'}</span>
            <h2>
              {ar ? (
                <>
                  ثقة عملائنا هي <span className="gradient-text">أقوى شهادة.</span>
                </>
              ) : (
                <>
                  Trusted by founders <span className="gradient-text">&amp; tech leaders.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'تجارب حقيقية لرواد أعمال ومديري تقنية بنوا منتجاتهم الرقمية بالشراكة معنا.'
              : 'Real outcomes from founders and engineering leaders who partnered with us to launch and scale.'}
          </p>
        </div>

        <div className="quote-grid">
          {content.testimonials.map((item) => (
            <figure className="quote-card" key={item.id}>
              <div className="quote-stars" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={15} fill="currentColor" />
                ))}
              </div>
              <blockquote>“{ar ? item.quoteAr : item.quoteEn}”</blockquote>
              <figcaption>
                {item.img ? (
                  <img src={item.img} alt="" loading="lazy" />
                ) : (
                  <span className="quote-avatar">{(ar ? item.nameAr : item.nameEn)?.charAt(0)}</span>
                )}
                <div>
                  <strong>{ar ? item.nameAr : item.nameEn}</strong>
                  <span>{ar ? item.roleAr : item.roleEn}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
