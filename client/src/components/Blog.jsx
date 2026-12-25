import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import StudioModal from './StudioModal';

const LOCAL_BLOG_FALLBACKS = ['/images/blog-web-future.jpg', '/images/blog-mobile-app.jpg'];

function resolveBlogImage(img, index) {
  if (!img || /images\.unsplash\.com/i.test(img)) {
    return LOCAL_BLOG_FALLBACKS[index % LOCAL_BLOG_FALLBACKS.length];
  }
  return img;
}

export default function Blog() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const ar = lang === 'ar';
  const [selected, setSelected] = useState(null);

  if (!content.posts?.length) return null;

  return (
    <section id="blog" className="studio-section">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">05 / {ar ? 'مقالات ورؤى هندسية' : 'ENGINEERING INSIGHTS'}</span>
            <h2>
              {ar ? (
                <>
                  أفكار تقنية تستحق <span className="gradient-text">المشاركة.</span>
                </>
              ) : (
                <>
                  Engineering notes <span className="gradient-text">worth reading.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'مقالات مركّزة حول هندسة الويب وتجربة المستخدم وبناء منتجات رقمية تحقق نموًا مستدامًا.'
              : 'Focused perspectives on modern web architecture, product UX, and shipping software that scales.'}
          </p>
        </div>

        <div className="insight-grid">
          {content.posts.map((post, i) => {
            const imgSrc = resolveBlogImage(post.img, i);
            return (
              <article key={post.id} className="insight-card">
                <button
                  type="button"
                  className="insight-image"
                  onClick={() => setSelected({ ...post, resolvedImg: imgSrc })}
                  aria-label={ar ? post.titleAr : post.titleEn}
                >
                  <img src={imgSrc} alt={ar ? post.titleAr : post.titleEn} loading="lazy" />
                </button>
                <div className="insight-body">
                  <p className="insight-date">{post.date}</p>
                  <h3>
                    <button type="button" onClick={() => setSelected({ ...post, resolvedImg: imgSrc })}>
                      {ar ? post.titleAr : post.titleEn}
                    </button>
                  </h3>
                  <p>{ar ? post.descAr : post.descEn}</p>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setSelected({ ...post, resolvedImg: imgSrc })}
                  >
                    <span>{ar ? 'اقرأ المقال كاملًا' : 'Read full article'}</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selected && (
        <StudioModal title={ar ? selected.titleAr : selected.titleEn} onClose={() => setSelected(null)}>
          {selected.resolvedImg && <img src={selected.resolvedImg} alt="" className="modal-image" />}
          <p className="modal-meta">{selected.date}</p>
          <p className="modal-description">{ar ? selected.descAr : selected.descEn}</p>
        </StudioModal>
      )}
    </section>
  );
}
