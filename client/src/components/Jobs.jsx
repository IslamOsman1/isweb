import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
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
  return <section id="jobs" className="studio-section jobs-section"><div className="studio-container jobs-layout"><div><span className="eyebrow">{ar ? 'مساحة لأفكار جديدة' : 'ROOM FOR FRESH PERSPECTIVES'}</span><h2>{ar ? 'اصنع معنا اللي جاي.' : 'Make what’s next with us.'}</h2><p>{ar ? 'لو بتحب التصميم والتقنية والاهتمام بالتفاصيل، اكتشف الفرص المتاحة وشاركنا خبراتك من نموذج التواصل.' : 'If you care about design, technology, and the details in between, explore the open roles and introduce yourself through the contact form.'}</p></div><div className="jobs-list">{jobs.map((job) => <article key={job.id}><div className="job-title"><BriefcaseBusiness size={21} /><div><h3>{ar ? job.titleAr : job.titleEn}</h3><p>{ar ? job.locationAr : job.locationEn}<span> / </span>{ar ? job.typeAr : job.typeEn}</p></div><a href="/contact" onClick={(e) => { e.preventDefault(); navigate('/contact', { contactDraft: { message: ar ? `تقديم على وظيفة: ${job.titleAr}` : `Job application: ${job.titleEn}` } }); }} aria-label={`${ar ? 'التقديم على' : 'Apply for'} ${ar ? job.titleAr : job.titleEn}`}><ArrowUpRight size={23} /></a></div><p className="job-description">{ar ? job.descAr : job.descEn}</p></article>)}</div></div></section>;
}