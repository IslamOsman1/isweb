import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';
import StudioModal from './StudioModal';

const LOCAL_PROJECT_FALLBACKS = [
  '/images/project-analytics.jpg',
  '/images/project-ecommerce.jpg',
  '/images/project-corporate.jpg',
];

function resolveProjectImage(img, index) {
  if (!img || /images\.unsplash\.com/i.test(img)) {
    return LOCAL_PROJECT_FALLBACKS[index % LOCAL_PROJECT_FALLBACKS.length];
  }
  return img;
}

export default function Portfolio() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const projects = content.projects || [];
  const category = (project) => String(project.tags || '').split(',')[0].trim();
  const categories = [...new Set(projects.map(category).filter(Boolean))];
  const visible = filter === 'all' ? projects : projects.filter((project) => category(project) === filter);
  const title = (project) => (ar ? project.titleAr : project.titleEn);
  const description = (project) => (ar ? project.descAr : project.descEn);
  const url = selected?.projectUrl || selected?.url || selected?.websiteUrl || '';
  const canVisit = /^https?:\/\//i.test(url) && !/^https?:\/\/(www\.)?example\.com(?:\/|$)/i.test(url);

  if (!projects.length) return null;

  return (
    <section id="portfolio" className="studio-section">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">02 / {ar ? 'أعمال مختارة ودراسات حالة' : 'SELECTED CASE STUDIES'}</span>
            <h2>
              {ar ? (
                <>
                  مشاريع حقيقية بُنيت <span className="gradient-text">لتصنع نتيجة.</span>
                </>
              ) : (
                <>
                  Real software engineered <span className="gradient-text">to deliver results.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'استعرض نماذج من الأنظمة والمتاجر والمواقع التي صممناها وطوّرناها، واضغط على أي مشروع لاستعراض التفاصيل.'
              : 'Explore platforms, stores, and applications we have designed and built. Click any card to inspect the full case study.'}
          </p>
        </div>

        <div className="work-filters" aria-label={ar ? 'تصفية المشاريع' : 'Filter projects'}>
          {['all', ...categories].map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              className={filter === key ? 'active' : ''}
              onClick={() => setFilter(key)}
            >
              {key === 'all' ? (ar ? 'كل المشاريع' : 'All Projects') : key}
              {key === 'all' && <span>{projects.length}</span>}
            </button>
          ))}
        </div>

        <div className="work-grid">
          {visible.map((project, i) => {
            const imgSrc = resolveProjectImage(project.img, i);
            return (
              <article key={project.id} className="work-card">
                <button
                  type="button"
                  className="work-image"
                  onClick={() => setSelected({ ...project, resolvedImg: imgSrc })}
                  aria-label={`${ar ? 'تفاصيل' : 'View'} ${title(project)}`}
                >
                  <img src={imgSrc} alt={title(project)} loading="lazy" />
                  {(project.statusAr || project.statusEn) && (
                    <span className="work-status-pill">
                      {ar ? project.statusAr : project.statusEn}
                    </span>
                  )}
                  <span className="work-open">
                    <Plus size={20} />
                  </span>
                </button>

                <div className="work-body">
                  <div className="work-tags">
                    {String(project.tags || '')
                      .split(',')
                      .filter(Boolean)
                      .map((tag) => (
                        <span key={tag}>{tag.trim()}</span>
                      ))}
                  </div>
                  <h3>
                    <button type="button" onClick={() => setSelected({ ...project, resolvedImg: imgSrc })}>
                      {title(project)}
                    </button>
                  </h3>
                  <p>{description(project)}</p>
                  <button
                    type="button"
                    className="work-card-footer"
                    style={{ background: 'transparent', borderLeft: 0, borderRight: 0, borderBottom: 0, paddingInline: 0 }}
                    onClick={() => setSelected({ ...project, resolvedImg: imgSrc })}
                  >
                    <span>{ar ? 'استعرض تفاصيل المشروع' : 'Inspect Case Study'}</span>
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="work-endnote">
          <span>
            {ar ? 'لديك فكرة مشروع وتريد رؤية نموذج مبدئي؟' : 'Have an ambitious product idea ready for architecture?'}
          </span>
          <button type="button" onClick={() => navigate('/contact')} className="studio-btn btn-brand">
            <span>{ar ? 'لنناقش مشروعك' : 'Let’s Discuss It'}</span>
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>

      {selected && (
        <StudioModal title={title(selected)} onClose={() => setSelected(null)}>
          {selected.resolvedImg && (
            <img className="modal-image" src={selected.resolvedImg} alt={title(selected)} />
          )}
          <p className="modal-description">{description(selected)}</p>
          {(selected.statusAr || selected.statusEn) && (
            <p className="modal-meta">
              {ar ? 'حالة المشروع: ' : 'Status: '}
              {ar ? selected.statusAr : selected.statusEn}
            </p>
          )}
          <div className="modal-actions">
            {canVisit && (
              <a href={url} target="_blank" rel="noreferrer" className="studio-btn btn-glass">
                <span>{ar ? 'زيارة المشروع' : 'Visit Live Project'}</span>
                <ArrowUpRight size={17} />
              </a>
            )}
            <button
              type="button"
              className="studio-btn btn-brand"
              onClick={() => {
                const projectTitle = title(selected);
                setSelected(null);
                navigate('/contact', {
                  contactDraft: {
                    message: ar ? `أرغب في بناء مشروع مشابه لـ "${projectTitle}".` : `I would like to build a project similar to "${projectTitle}".`,
                  },
                });
              }}
            >
              <span>{ar ? 'اطلب مشروعًا مشابهًا' : 'Build Something Similar'}</span>
              <ArrowUpRight size={17} />
            </button>
          </div>
        </StudioModal>
      )}
    </section>
  );
}
