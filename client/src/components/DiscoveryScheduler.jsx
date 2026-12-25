import { useState } from 'react';
import { Calendar, Check, Clock, Sparkles } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const DAYS_AR = ['غدًا', 'بعد غد', 'الأربعاء', 'الخميس', 'الأحد القادم'];
const DAYS_EN = ['Tomorrow', 'In 2 Days', 'Wednesday', 'Thursday', 'Next Monday'];
const SLOTS = ['10:00 AM', '01:00 PM', '04:00 PM', '07:30 PM'];

export default function DiscoveryScheduler({ onSelectSlot }) {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  const days = ar ? DAYS_AR : DAYS_EN;
  const [day, setDay] = useState(days[0]);
  const [slot, setSlot] = useState(SLOTS[1]);
  const [locked, setLocked] = useState(false);

  const confirmSlot = () => {
    setLocked(true);
    if (onSelectSlot) {
      onSelectSlot(`${day} · ${slot} (GMT+3)`);
    }
  };

  return (
    <div className="scheduler-card">
      <div className="scheduler-head">
        <span className="eyebrow">
          <Calendar size={13} />
          {ar ? 'حجز جلسة استكشاف تقنية (15 دقيقة مجانًا)' : 'BOOK A 15-MIN DISCOVERY CALL'}
        </span>
        <h3>{ar ? 'اختر الموعد الأنسب لك لإرفاقه مع طلبك' : 'Pick a preferred slot to attach to your brief'}</h3>
      </div>

      <div className="scheduler-row">
        <small>{ar ? 'اليوم المقترح' : 'Preferred Day'}</small>
        <div className="scheduler-chips">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              className={day === d ? 'sb-mini-btn is-active' : 'sb-mini-btn'}
              onClick={() => {
                setDay(d);
                setLocked(false);
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="scheduler-row">
        <small>
          <Clock size={12} style={{ display: 'inline', marginInlineEnd: 5 }} />
          {ar ? 'التوقيت (توقيت السعودية / مصر)' : 'Time Slot (GMT+3)'}
        </small>
        <div className="scheduler-chips" dir="ltr">
          {SLOTS.map((s) => (
            <button
              key={s}
              type="button"
              className={slot === s ? 'sb-mini-btn is-active' : 'sb-mini-btn'}
              onClick={() => {
                setSlot(s);
                setLocked(false);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="studio-btn btn-glass" style={{ width: '100%', marginTop: 14 }} onClick={confirmSlot}>
        {locked ? <Check size={16} className="text-[#7ce832]" /> : <Sparkles size={16} />}
        <span>
          {locked
            ? ar
              ? `تم إرفاق الموعد (${day} · ${slot}) بنموذج الطلب ✓`
              : `Slot attached (${day} · ${slot}) to form ✓`
            : ar
            ? `تأكيد إرفاق الموعد: ${day} · ${slot}`
            : `Attach Slot: ${day} · ${slot}`}
        </span>
      </button>
    </div>
  );
}
