import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';

export default function Team() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  if (!content.team?.length) return null;
  return <section id="team" className="studio-section team-section"><div className="studio-container team-layout"><div><span className="eyebrow">{ar ? 'الناس وراء التفاصيل' : 'THE PEOPLE BEHIND THE CRAFT'}</span><h2>{ar ? <>تصميم وتقنية.<br />بروح فريق واحد.</> : <>Different skills.<br />One shared mindset.</>}</h2><p>{ar ? 'نتشارك الأفكار ونراجع التفاصيل، علشان التجربة النهائية تكون متكاملة من أول شاشة لآخر سطر كود.' : 'We share ideas and review the details, bringing the experience together from the first screen to the last line of code.'}</p><a href="/contact" onClick={(e) => { e.preventDefault(); navigate('/contact'); }} className="text-link">{ar ? 'تواصل مع الفريق' : 'Connect with the team'}<ArrowUpRight size={18} /></a></div><div className="team-grid">{content.team.map((member) => <article className="team-card" key={member.id}><div className="team-photo">{member.img ? <img src={member.img} alt={member.name} loading="lazy" /> : <span>{member.name?.charAt(0)}</span>}</div><h3>{member.name}</h3><p>{ar ? member.roleAr : member.roleEn}</p></article>)}</div></div></section>;
}