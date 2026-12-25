import { useState } from 'react';
import { ArrowUpRight, Bot, Send, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

function buildReply(input, ar) {
  const q = input.toLowerCase();
  if (/سعر|تكلف|باقة|ميزاني|price|cost|budget|pricing|package/.test(q)) {
    return {
      text: ar
        ? 'باقاتنا تبدأ من $1,500 لمواقع الشركات الاحترافية، ومن $3,800 للمتاجر والأنظمة المتكاملة. يمكنك حساب تكلفة مشروعك بدقة في ثوانٍ عبر حاسبة المشروع!'
        : 'Our engagements start at $1,500 for flagship websites and $3,800 for full e-commerce or SaaS builds. Try our interactive Estimator for an instant breakdown!',
      action: { label: ar ? 'افتح حاسبة المشروع' : 'Open Estimator', to: '/estimator' },
    };
  }
  if (/وقت|مدة|كم|time|long|week|fast|timeline/.test(q)) {
    return {
      text: ar
        ? 'المواقع التعريفية تستغرق عادةً 2–3 أسابيع، والمتاجر والمنصات المخصصة 4–8 أسابيع، مع تسليمات أسبوعية واضحة يمكنك متابعتها.'
        : 'Corporate websites typically ship in 2–3 weeks, while custom stores and SaaS MVPs launch in 4–8 weeks with weekly sprint demos.',
      action: { label: ar ? 'عرض الباقات والمدد' : 'View Pricing & Timelines', to: '/pricing' },
    };
  }
  if (/عمل|مشروع|سابق|نماذج|work|portfolio|case|project/.test(q)) {
    return {
      text: ar
        ? 'بنينا منصات SaaS للتحليلات، متاجر إلكترونية وتطبيقات جوال، ومواقع شركات عالية الأداء. تفضل باستعراض صفحة أعمالنا الكاملة!'
        : 'We have engineered SaaS analytics dashboards, mobile commerce apps, and enterprise web platforms. Explore our full Work showcase!',
      action: { label: ar ? 'تصفح صفحة الأعمال' : 'Explore Our Work', to: '/work' },
    };
  }
  if (/تقن|لغ|react|node|ai|tech|stack|mobile|app/.test(q)) {
    return {
      text: ar
        ? 'نستخدم أحدث التقنيات العالمية: React، Next.js، Node.js، MongoDB، React Native/Flutter، ودمج الذكاء الاصطناعي والسحابة بأعلى معايير الأمان.'
        : 'We engineer with React, Next.js, Node.js, MongoDB/PostgreSQL, React Native/Flutter, Cloud Edge, and custom AI integrations.',
      action: { label: ar ? 'استعرض صفحة الخدمات' : 'View Services & Stack', to: '/services' },
    };
  }
  return {
    text: ar
      ? 'فكرة رائعة! فريق IsWeb Studio جاهز لتحويلها لمنتج رقمي احترافي. أرسل لنا تفاصيل مشروعك وسنتواصل معك خلال 24 ساعة بخطة وتكلفة واضحة.'
      : 'Sounds exciting! Our engineering leads would love to scope this with you. Send a quick brief and we will reply within 24 hours.',
    action: { label: ar ? 'ابدأ مشروعك الآن' : 'Start Your Project', to: '/contact' },
  };
}

export default function StudioAssistant() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([]);

  const greeting = ar
    ? 'مرحبًا! أنا مساعد IsWeb AI الذكي. اسألني عن الأسعار، المدة، التقنيات، أو كيف نبدأ مشروعك.'
    : 'Hi! I’m the IsWeb AI Concierge. Ask me about pricing, timelines, tech stack, or starting your project.';

  const quickPrompts = ar
    ? ['كم تكلفة بناء موقع أو متجر؟', 'كم يستغرق التنفيذ؟', 'ما التقنيات التي تستخدمونها؟', 'أريد رؤية أعمالكم']
    : ['How much does a project cost?', 'How long does delivery take?', 'What tech stack do you use?', 'Show me your work'];

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = buildReply(clean, ar);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'bot', text: reply.text, action: reply.action },
    ]);
    setDraft('');
  };

  return (
    <div className="ai-concierge">
      {open && (
        <div className="ai-drawer" role="dialog" aria-label={ar ? 'مساعد IsWeb الذكي' : 'IsWeb AI Concierge'}>
          <div className="ai-drawer-head">
            <div className="ai-drawer-title">
              <span className="ai-avatar">
                <Sparkles size={16} />
              </span>
              <div>
                <strong>IsWeb AI Concierge</strong>
                <small>
                  <span className="live-dot" />
                  {ar ? 'متصل الآن · رد فوري' : 'Online · Instant guidance'}
                </small>
              </div>
            </div>
            <button type="button" className="ai-close" onClick={() => setOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
          </div>

          <div className="ai-messages">
            <div className="ai-msg is-bot">
              <p>{greeting}</p>
            </div>

            {messages.length === 0 && (
              <div className="ai-quick-list">
                {quickPrompts.map((prompt) => (
                  <button key={prompt} type="button" className="ai-quick-chip" onClick={() => sendMessage(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={msg.role === 'user' ? 'ai-msg is-user' : 'ai-msg is-bot'}>
                <p>{msg.text}</p>
                {msg.action && (
                  <button
                    type="button"
                    className="ai-msg-action"
                    onClick={() => {
                      navigate(msg.action.to);
                      setOpen(false);
                    }}
                  >
                    <span>{msg.action.label}</span>
                    <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <form
            className="ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(draft);
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={ar ? 'اكتب سؤالك هنا…' : 'Ask anything about your project…'}
            />
            <button type="submit" aria-label={ar ? 'إرسال' : 'Send'}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="ai-fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={ar ? 'افتح مساعد IsWeb الذكي' : 'Open IsWeb AI Concierge'}
      >
        {open ? <X size={20} /> : <Bot size={21} />}
        <span>{ar ? 'مساعد AI' : 'AI Concierge'}</span>
      </button>
    </div>
  );
}
