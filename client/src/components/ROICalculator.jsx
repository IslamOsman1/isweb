import { useState } from 'react';
import { ArrowUpRight, DollarSign, TrendingUp } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

export default function ROICalculator() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';

  const [visitors, setVisitors] = useState(12000);
  const [dealValue, setDealValue] = useState(180);
  const [manualHours, setManualHours] = useState(20);

  // Conservative conversion lift from 1.2% -> 2.8% (+1.6% net lift)
  const extraMonthlyDeals = Math.round(visitors * 0.016);
  const extraMonthlyRev = extraMonthlyDeals * dealValue;
  const annualHoursSaved = manualHours * 52;
  const paybackWeeks = Math.max(2, Math.min(24, Math.round((4500 / Math.max(extraMonthlyRev, 500)) * 4)));

  const handleLockROI = () => {
    const msg = ar
      ? `حساب العائد المتوقع (ROI):\n- الزوار شهريًا: ${visitors.toLocaleString()}\n- متوسط قيمة الطلب: $${dealValue}\n- العائد الإضافي المتوقع شهريًا: +$${extraMonthlyRev.toLocaleString()}\n- ساعات موفّرة سنويًا بالأتمتة: ${annualHoursSaved.toLocaleString()} ساعة`
      : `Projected ROI Summary:\n- Monthly Visitors: ${visitors.toLocaleString()}\n- Avg Order Value: $${dealValue}\n- Projected Extra Monthly Revenue: +$${extraMonthlyRev.toLocaleString()}\n- Annual Hours Saved via Automation: ${annualHoursSaved.toLocaleString()} hrs`;

    navigate('/contact', {
      contactDraft: {
        message: msg,
      },
    });
  };

  return (
    <section className="studio-section">
      <div className="studio-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <TrendingUp size={14} />
              {ar ? 'حاسبة العائد على الاستثمار (ROI)' : 'INTERACTIVE ROI CALCULATOR'}
            </span>
            <h2>
              {ar ? (
                <>
                  كم يكلّفك الانتظار؟ <span className="gradient-text">احسب عائد التطوير.</span>
                </>
              ) : (
                <>
                  Quantify the upside. <span className="gradient-text">Calculate your ROI.</span>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? 'الموقع السريع وتجربة المستخدم الاحترافية والأتمتة ليست تكلفة — بل استثمار يسترد قيمته خلال أسابيع.'
              : 'High-velocity UX and workflow automation pay for themselves quickly. Adjust the sliders to model your upside.'}
          </p>
        </div>

        <div className="roi-grid">
          <div className="roi-controls">
            <label className="roi-slider-row">
              <div>
                <span>{ar ? 'عدد الزوار الشهري المستهدف' : 'Monthly Website Visitors'}</span>
                <strong dir="ltr">{visitors.toLocaleString()}</strong>
              </div>
              <input
                type="range"
                min={1000}
                max={100000}
                step={1000}
                value={visitors}
                onChange={(e) => setVisitors(Number(e.target.value))}
              />
            </label>

            <label className="roi-slider-row">
              <div>
                <span>{ar ? 'متوسط قيمة الطلب / الصفقة ($)' : 'Average Order / Deal Value ($)'}</span>
                <strong dir="ltr">${dealValue.toLocaleString()}</strong>
              </div>
              <input
                type="range"
                min={50}
                max={2500}
                step={25}
                value={dealValue}
                onChange={(e) => setDealValue(Number(e.target.value))}
              />
            </label>

            <label className="roi-slider-row">
              <div>
                <span>{ar ? 'ساعات العمل اليدوي الأسبوعية التي يمكن أتمتتها' : 'Weekly Manual Hours Automatable'}</span>
                <strong dir="ltr">{manualHours}h / wk</strong>
              </div>
              <input
                type="range"
                min={4}
                max={60}
                step={2}
                value={manualHours}
                onChange={(e) => setManualHours(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="roi-results">
            <div className="roi-result-card is-primary">
              <small>
                <DollarSign size={13} style={{ display: 'inline' }} />
                {ar ? 'إيراد شهري إضافي متوقع (+1.6% تحسن تحويل)' : 'Projected Extra Monthly Revenue (+1.6% Conv. Lift)'}
              </small>
              <strong dir="ltr">+${extraMonthlyRev.toLocaleString()} / mo</strong>
            </div>

            <div className="roi-sub-grid">
              <div className="roi-result-card">
                <small>{ar ? 'ساعات موفّرة سنويًا' : 'Annual Hours Saved'}</small>
                <strong dir="ltr">{annualHoursSaved.toLocaleString()}h</strong>
              </div>
              <div className="roi-result-card">
                <small>{ar ? 'فترة استرداد الاستثمار' : 'Est. Payback Period'}</small>
                <strong>
                  ~{paybackWeeks} {ar ? 'أسابيع' : 'weeks'}
                </strong>
              </div>
            </div>

            <button type="button" className="studio-btn btn-brand" style={{ width: '100%' }} onClick={handleLockROI}>
              <span>{ar ? 'احصل على خطة تحقيق هذا العائد' : 'Get Your Custom ROI Roadmap'}</span>
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
