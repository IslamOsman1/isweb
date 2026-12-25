import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';

export default function Team() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  if (!content.team?.length) return null;

  return (
    <section id="team" className="studio-section">
      <div className="studio-container team-layout">
        <div>
          <span className="eyebrow">
            <Sparkles size={13} />
            {ar ? 'العقول خلف الكود والتصميم' : 'THE PEOPLE BEHIND THE CRAFT'}
          </span>
          <h2 style={{ marginTop: 16 }}>
            {ar ? (
              <>
                مهندسون ومصممون <span className="gradient-text">بعقلية منتج واحد.</span>
              </>
            ) : (
              <>
                Senior engineers &amp; designers <span className="gradient-text">built as one squad.</span>
              </>
            )}
          </h2>
          <p>
            {ar
              ? 'نعمل عن قرب مع كل عميل كفريق واحد متكامل — من أول جلسة استكشاف وتصميم تجربة المستخدم وحتى النشر السحابي.'
              : 'You work directly with the engineers and designers building your product — no layers, no handoff gaps.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="studio-btn btn-glass"
            style={{ marginTop: 24 }}
          >
            <span>{ar ? 'تواصل مباشرة مع الفريق' : 'Meet & Talk With the Team'}</span>
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="team-grid">
          {content.team.map((member) => (
            <article className="team-card" key={member.id}>
              <div className="team-photo">
                {member.img ? (
                  <img src={member.img} alt={member.name} loading="lazy" />
                ) : (
                  <span style={{ display: 'grid', placeItems: 'center', height: '100%', fontSize: 52, color: '#7dd3fc' }}>
                    {member.name?.charAt(0)}
                  </span>
                )}
              </div>
              <h3>{member.name}</h3>
              <p>{ar ? member.roleAr : member.roleEn || member.roleAr}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
