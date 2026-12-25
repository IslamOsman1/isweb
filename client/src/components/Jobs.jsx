import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';

export default function Jobs() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const jobs = content.jobs || [];

  if (!jobs.length) return null;

  return (
    <section id="jobs" className="studio-section section-alt">
      <div className="studio-container jobs-layout">
        <div>
          <span className="eyebrow">{ar ? 'انضم لفريقنا' : 'CAREERS AT ISWEB STUDIO'}</span>
          <h2>
            {ar ? (
              <>
                اصنع معنا الجيل القادم <span className="gradient-text">من المنتجات الرقمية.</span>
              </>
            ) : (
              <>
                Build the next wave of <span className="gradient-text">digital products with us.</span>
              </>
            )}
          </h2>
          <p>
            {ar
              ? 'نبحث دائمًا عن مطورين ومصممين شغوفين بالأداء والتفاصيل. قدّم على أي فرصة وسيتواصل معك فريقنا مباشرة.'
              : 'We are always excited to meet sharp engineers and product designers who obsess over craft and velocity.'}
          </p>
        </div>

        <div className="jobs-list">
          {jobs.map((job) => {
            const jobTitle = ar ? job.titleAr : job.titleEn || job.titleAr;
            const jobLocation = ar ? job.locationAr : job.locationEn || job.locationAr;
            const jobType = ar ? job.typeAr : job.typeEn || job.typeAr;
            return (
              <article key={job.id}>
                <div className="job-title">
                  <span className="service-icon-box" style={{ width: 42, height: 42, borderRadius: 12 }}>
                    <BriefcaseBusiness size={19} />
                  </span>
                  <div>
                    <h3>{jobTitle}</h3>
                    <p style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={12} />
                      <span>{jobLocation}</span>
                      <span>·</span>
                      <span>{jobType}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/contact', {
                        contactDraft: {
                          message: ar ? `تقديم على وظيفة: ${jobTitle}` : `Job application for: ${jobTitle}`,
                        },
                      })
                    }
                    className="studio-btn btn-glass"
                    style={{ marginInlineStart: 'auto', minHeight: 38, padding: '6px 14px', fontSize: 12.5 }}
                  >
                    <span>{ar ? 'قدّم الآن' : 'Apply'}</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
                <p className="job-description">{ar ? job.descAr : job.descEn || job.descAr}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
