import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';
import DiscoveryScheduler from './DiscoveryScheduler';

export default function Contact() {
  const { lang } = useLanguage();
  const { content, addRequest } = useSiteData();
  const { contactDraft, clearContactDraft } = useRouter();
  const ar = lang === 'ar';
  const form = useRef(null);
  const [sending, setSending] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!form.current || !contactDraft) return;
    if (contactDraft.budget && form.current.elements.budget) {
      form.current.elements.budget.value = contactDraft.budget;
    }
    if (contactDraft.message && form.current.elements.message) {
      form.current.elements.message.value = contactDraft.message;
    }
    clearContactDraft();
  }, [contactDraft, clearContactDraft]);

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setError('');
    setReceipt('');
    const fields = new FormData(form.current);
    const payload = Object.fromEntries(
      ['name', 'email', 'service', 'phone', 'company', 'budget', 'timeline', 'message', 'website'].map((key) => [
        key,
        fields.get(key) || '',
      ])
    );
    try {
      const result = await addRequest(payload);
      setReceipt(result.id);
      form.current.reset();
    } catch {
      setError(
        ar
          ? 'تعذر حفظ طلبك الآن. بياناتك ما زالت موجودة؛ حاول مرة أخرى.'
          : 'We couldn’t save your request. Your details are still here; please try again.'
      );
    } finally {
      setSending(false);
    }
  };

  const services = [
    ...(content.services || []).map((service) => (ar ? service.titleAr : service.titleEn)),
    ar ? 'استشارة تقنية / لم أحدد بعد' : 'Technical Consultation / Not sure yet',
  ];
  const timeline = ar
    ? ['خلال شهر', 'من شهر إلى 3 أشهر', 'أكثر من 3 أشهر', 'لم أحدد بعد']
    : ['Within a month', '1–3 months', 'More than 3 months', 'Not decided yet'];

  return (
    <section id="contact" className="studio-section section-alt">
      <div className="studio-container contact-layout">
        <div className="contact-intro">
          <span className="eyebrow">06 / {ar ? 'ابدأ مشروعك الآن' : 'START YOUR PROJECT'}</span>
          <h2>
            {ar ? (
              <>
                مشروعك القادم <span className="gradient-text">يبدأ برسالة واحدة.</span>
              </>
            ) : (
              <>
                Your next product <span className="gradient-text">starts here.</span>
              </>
            )}
          </h2>
          <p>
            {ar
              ? 'شاركنا فكرتك أو التحدي الذي تواجهه. يراجع فريقنا الهندسي تفاصيلك ويتواصل معك بخطة واضحة للمدة والتكلفة.'
              : 'Share your goals or product challenge. Our engineering leads review every inquiry and respond with a clear scope and roadmap.'}
          </p>

          <div className="contact-next">
            <h3>{ar ? 'ماذا يحدث بعد الإرسال؟' : 'What happens next?'}</h3>
            {(ar
              ? [
                  'نراجع أهدافك ومتطلبات المشروع بدقة.',
                  'نتواصل معك خلال 24 ساعة لجلسة استكشاف سريعة.',
                  'نقدم عرضًا واضحًا يحدد النطاق والمدة والتكلفة.',
                ]
              : [
                  'Our leads review your goals and technical brief.',
                  'We reach out within 24 hours for a quick discovery call.',
                  'You receive a transparent scope, timeline, and investment proposal.',
                ]
            ).map((step) => (
              <p key={step}>
                <Check size={16} />
                <span>{step}</span>
              </p>
            ))}
          </div>

          <div className="contact-location">
            <span className="live-dot" />
            <span>{ar ? content.settings.addressAr : content.settings.addressEn}</span>
          </div>

          <DiscoveryScheduler
            onSelectSlot={(slotText) => {
              if (!form.current?.elements?.message) return;
              const current = form.current.elements.message.value.trim();
              const prefix = ar ? `موعد جلسة الاستكشاف المفضل: ${slotText}` : `Preferred Discovery Call Slot: ${slotText}`;
              form.current.elements.message.value = current ? `${prefix}\n\n${current}` : prefix;
            }}
          />
        </div>

        <div className="contact-form-card">
          <div className="form-heading">
            <h3>{ar ? 'احكِ لنا عن مشروعك' : 'Tell us about your project'}</h3>
            <ArrowUpRight size={24} />
          </div>
          <p className="form-required-note">
            {ar ? 'الحقول بعلامة * مطلوبة.' : 'Fields marked * are required.'}
          </p>

          {receipt && (
            <div className="form-notice form-success" role="status">
              <CheckCircle2 size={22} />
              <div>
                <strong>{ar ? 'وصلنا طلبك بنجاح!' : 'Your request has been received!'}</strong>
                <p style={{ marginBlock: '4px' }}>
                  {ar ? 'احتفظ برقم الطلب، وسنتواصل معك قريبًا.' : 'Keep your reference number. We will be in touch shortly.'}
                </p>
                <span dir="ltr">#{receipt}</span>
              </div>
            </div>
          )}

          {error && (
            <div className="form-notice form-error" role="alert">
              {error}
            </div>
          )}

          <form ref={form} onSubmit={submit}>
            <div className="form-trap" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input name="website" id="contact-website" tabIndex={-1} autoComplete="off" />
            </div>

            <fieldset disabled={sending}>
              <div className="form-grid">
                <label>
                  {ar ? 'الاسم *' : 'Your name *'}
                  <input name="name" autoComplete="name" maxLength={120} placeholder={ar ? 'اسمك الكريم' : 'Full name'} required />
                </label>
                <label>
                  {ar ? 'البريد الإلكتروني *' : 'Email address *'}
                  <input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" required dir="ltr" />
                </label>
                <label>
                  {ar ? 'الهاتف / واتساب (اختياري)' : 'Phone / WhatsApp (optional)'}
                  <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+20 …" dir="ltr" />
                </label>
                <label>
                  {ar ? 'الشركة (اختياري)' : 'Company (optional)'}
                  <input name="company" autoComplete="organization" maxLength={160} placeholder={ar ? 'اسم نشاطك التجاري' : 'Your company'} />
                </label>
                <label className="field-full">
                  {ar ? 'الخدمة المطلوبة *' : 'What can we help with? *'}
                  <select name="service" required defaultValue="">
                    <option value="" disabled>
                      {ar ? 'اختر الخدمة المناسبة' : 'Select a service'}
                    </option>
                    {services.map((service) => (
                      <option key={service}>{service}</option>
                    ))}
                  </select>
                </label>
                <label>
                  {ar ? 'الميزانية التقديرية (اختياري)' : 'Estimated budget (optional)'}
                  <input name="budget" maxLength={120} placeholder={ar ? 'مثال: $2,000 – $5,000' : 'e.g. $2,000 – $5,000'} />
                </label>
                <label>
                  {ar ? 'الموعد المستهدف (اختياري)' : 'Target timeline (optional)'}
                  <select name="timeline" defaultValue="">
                    <option value="">{ar ? 'لم أحدد بعد' : 'Not decided yet'}</option>
                    {timeline.map((value) => (
                      <option key={value}>{value}</option>
                    ))}
                  </select>
                </label>
                <label className="field-full">
                  {ar ? 'تفاصيل مشروعك *' : 'Project brief *'}
                  <textarea
                    name="message"
                    rows={4}
                    required
                    maxLength={5000}
                    placeholder={
                      ar
                        ? 'اكتب فكرة المشروع، الجمهور المستهدف، وأهم المميزات المطلوبة…'
                        : 'Share your goals, target audience, and key features…'
                    }
                  />
                </label>
              </div>

              <button className="studio-btn btn-brand form-submit" disabled={sending}>
                <span>
                  {sending
                    ? ar
                      ? 'جاري إرسال طلبك…'
                      : 'Sending your request…'
                    : ar
                    ? 'إرسال طلب المشروع'
                    : 'Send Project Request'}
                </span>
                <ArrowUpRight size={18} />
              </button>
            </fieldset>

            <p className="form-privacy">
              <ShieldCheck size={15} />
              <span>
                {ar
                  ? 'بياناتك محمية ومخصصة للتواصل بشأن طلبك فقط. الإرسال لا يلزمك بأي تعاقد.'
                  : 'Your details are confidential and used solely to discuss your project. Submitting does not commit you to a contract.'}
              </span>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
