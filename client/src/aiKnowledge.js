/* Supercharged Bilingual NLU, Arabic Light Stemmer, 35+ Intents & Live Site Knowledge Engine */

function normalizeText(raw = '') {
  return String(raw)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function lightStem(word) {
  let w = word;
  if (w.length > 4) {
    w = w.replace(/^(وال|بال|كال|فال|لل|ال|بت|هت)/, '');
  }
  if (w.length > 4) {
    w = w.replace(/(ون|ين|ات|هم|كم|نا|ها)$/, '');
  }
  return w;
}

function tokenize(text) {
  return normalizeText(text)
    .split(' ')
    .filter((w) => w.length >= 2)
    .map(lightStem);
}

function overlapScore(queryTokens, targetText) {
  if (!queryTokens.length || !targetText) return 0;
  const hay = normalizeText(targetText);
  const hayTokens = tokenize(targetText);
  let hits = 0;
  for (const token of queryTokens) {
    if (hay.includes(token) || hayTokens.includes(token)) hits += 1;
  }
  return hits;
}

export function buildSiteContextSummary(content) {
  const s = content?.settings || {};
  const services = (content?.services || []).map((x) => `${x.titleAr} (${x.titleEn}): ${x.descAr}`).join(' | ');
  const projects = (content?.projects || []).map((x) => `${x.titleAr} [${x.tags}]: ${x.descAr}`).join(' | ');
  const jobs = (content?.jobs || []).map((x) => `${x.titleAr} (${x.locationAr}, ${x.typeAr})`).join(' | ');
  const team = (content?.team || []).map((x) => `${x.name} - ${x.roleAr}`).join(' | ');
  const faqs = (content?.faqs || []).map((x) => `Q: ${x.qAr} A: ${x.aAr}`).join(' | ');

  return `Brand: ${s.brandName || 'IsWeb Studio'} | Email: ${s.email || ''} | Phone: ${s.phone || ''} | Location: ${s.addressAr || ''}
Packages: Launch Starter from $1,500 (2-3 wks), Growth Product & Store from $3,800 (4-8 wks), Dedicated Tech Partner (Custom/Retainer). 100% source code ownership, 20 auto-translated languages, NDA included.
Pages: Home (/), Services (/services), Work & Live Sandbox (/work), Cost & ROI Estimator (/estimator), Pricing (/pricing), About/Team/Careers (/about), Insights (/insights), Contact & Call Scheduler (/contact), Privacy (/privacy), Terms (/terms), Security (/security).
Services: ${services}
Projects: ${projects}
Team: ${team}
Jobs: ${jobs}
FAQs: ${faqs}`;
}

export function generateStudioReply(rawInput, { ar, content, path, wizardState, lastTopic }) {
  const normalized = normalizeText(rawInput);
  const tokens = tokenize(rawInput);
  const settings = content?.settings || {};
  const brand = settings.brandName || 'IsWeb Studio';

  // 0. Multi-Turn Guided Project Builder Wizard
  if (wizardState?.step === 'type') {
    const typeLabel = rawInput.trim();
    return {
      text: ar
        ? `اختيار ممتاز (**${typeLabel}**)! 🚀\nما هو الموعد المستهدف تقريبًا لإطلاق المشروع؟`
        : `Awesome choice (**${typeLabel}**)! 🚀\nWhat is your target launch timeline?`,
      nextWizard: { step: 'timeline', projectType: typeLabel },
      topic: 'wizard',
      suggestions: ar
        ? ['خلال شهر (سريع)', 'من شهر إلى 3 أشهر', 'أكثر من 3 أشهر / مرن']
        : ['Within 1 month (Fast-Track)', '1–3 months', '3+ months / Flexible'],
    };
  }

  if (wizardState?.step === 'timeline') {
    const timelineLabel = rawInput.trim();
    const projectType = wizardState.projectType || (ar ? 'مشروع رقمي' : 'Digital Project');
    const isBig = /تطبيق|saas|نظام|لوحه|متجر|app|store|platform/.test(normalizeText(projectType));
    const estBudget = isBig ? '$3,800 – $7,500' : '$1,500 – $3,200';
    const summary = ar
      ? `ملخص مشروع من مساعد IsWeb AI:\n- نوع المشروع: ${projectType}\n- الموعد المستهدف: ${timelineLabel}\n- الميزانية التقديرية المقترحة: ${estBudget}`
      : `Project Brief via IsWeb AI:\n- Project Type: ${projectType}\n- Target Timeline: ${timelineLabel}\n- Indicative Investment: ${estBudget}`;

    return {
      text: ar
        ? `جهّزت لك التصور المبدئي فورًا ✨\n• **النوع:** ${projectType}\n• **الموعد:** ${timelineLabel}\n• **الميزانية التقديرية:** ${estBudget}\n\nاضغط الزر بالأسفل لإرسال هذا الملخص جاهزًا لفريقنا وحجز مكالمة الاستكشاف المجانية!`
        : `Here is your instant tailored brief ✨\n• **Type:** ${projectType}\n• **Timeline:** ${timelineLabel}\n• **Indicative Budget:** ${estBudget}\n\nClick below to send this pre-filled brief directly to our team!`,
      nextWizard: null,
      topic: 'pricing',
      prefillAction: {
        label: ar ? 'إرسال الملخص وحجز مكالمة' : 'Send Brief & Book Call',
        draft: { budget: estBudget, message: summary },
      },
      secondaryAction: { label: ar ? 'تخصيص أكثر في الحاسبة' : 'Fine-tune in Estimator', to: '/estimator' },
      suggestions: ar ? ['هل فيه تقسيط أو دفعات؟', 'هل الكود بيكون ملكي؟'] : ['Do you accept milestones?', 'Do I own the code?'],
    };
  }

  // 1. Everyday Natural Greetings, Small Talk & Conversational Replies
  if (/السلام عليكم|سلام عليكم|سلاام/.test(normalized)) {
    return {
      text: ar
        ? `وعليكم السلام ورحمة الله وبركاته! أهلاً بك في **${brand}** 👋 يسعدني جدًا مساعدتك اليوم. تحب تسأل عن إيه؟`
        : `Wa Alaikum Assalam! Welcome to **${brand}** 👋 Happy to help you today. What can I assist you with?`,
      suggestions: ar
        ? ['إيه خدماتكم؟', 'بكام بناء موقع أو متجر؟', 'عايز أبدأ مشروع', 'ورّيني أعمالكم']
        : ['What services do you offer?', 'How much does a build cost?', 'Start a project', 'Show me your work'],
    };
  }

  if (/صباح الخير|صباح النور|صباح الفل|good morning/.test(normalized)) {
    return {
      text: ar
        ? `صباح النور والسرور! ☀️ أهلاً بك في **${brand}**. أتمنى لك يومًا جميلًا ومثمرًا — كيف أقدر أساعدك النهارده؟`
        : `Good morning! ☀️ Welcome to **${brand}**. Wishing you a productive day — how can I help you today?`,
      suggestions: ar ? ['إيه خدماتكم؟', 'احسب تكلفة مشروعي', 'ورّيني أعمالكم'] : ['Our services', 'Estimate my project', 'View portfolio'],
    };
  }

  if (/مساء الخير|مساء النور|مساء الفل|good evening|good afternoon/.test(normalized)) {
    return {
      text: ar
        ? `مساء النور وأهلاً بك! 🌙 نورت **${brand}**. جاهز أجاوب على أي سؤال عندك عن الموقع أو مشروعك القادم.`
        : `Good evening! 🌙 Welcome to **${brand}**. I’m ready to answer anything about our studio or your next project.`,
      suggestions: ar ? ['إيه خدماتكم؟', 'الباقات والأسعار', 'احجز مكالمة استكشاف'] : ['Our services', 'Pricing plans', 'Book a discovery call'],
    };
  }

  if (/^(اهلا|اهلين|مرحبا|مرحبتين|هلا|هلو|هاي|يا هلا|اهلا بيك|اهلا بك|hi|hello|hey|yo|sup)(\s|$)/.test(normalized)) {
    return {
      text: ar
        ? `أهلاً وسهلاً بك! 👋 نورت **${brand}**. اسألني عن أي حاجة في دماغك — خدمات، أسعار، تقنيات، أو حتى فكرة مشروعك!`
        : `Hello and welcome! 👋 Great to have you at **${brand}**. Ask me anything on your mind!`,
      suggestions: ar
        ? ['عايز أبدأ مشروع', 'إيه خدماتكم؟', 'بكام بناء موقع؟', 'إزاي أتواصل معكم؟']
        : ['Start a project', 'What services do you offer?', 'Pricing & packages', 'Contact details'],
    };
  }

  if (/ازيك|ازي حضرتك|عامل ايه|اخبارك|كيف حالك|كيفك|شلونك|عاملين ايه|how are you|whats up|what s up/.test(normalized)) {
    return {
      text: ar
        ? `الحمد لله بأفضل حال، شكرًا لسؤالك! 😊 وأنت عامل إيه؟ جاهز أساعدك في أي حاجة عن **${brand}** أو مشروعك القادم.`
        : `Doing great, thanks for asking! 😊 How are you doing? Ready to help with anything about **${brand}** or your next project.`,
      suggestions: ar ? ['الحمد لله، عايز أبدأ مشروع', 'إيه خدماتكم؟', 'بكام الأسعار؟'] : ['Doing well, let’s start a project', 'Explore services', 'View pricing'],
    };
  }

  if (/الحمد لله|بخير|كويس|تمام الحمد لله|im good|i am good|doing well|fine/.test(normalized) && tokens.length <= 5) {
    return {
      text: ar
        ? `يا رب دايمًا بخير! ✨ تحب أساعدك في إيه النهارده؟ تقدر تسألني عن أي خدمة أو تحسب تكلفة مشروعك في ثوانٍ.`
        : `Glad to hear you’re doing well! ✨ How can I help you today?`,
      suggestions: ar ? ['عايز أبدأ مشروع', 'بكام الأسعار؟', 'ورّيني أعمالكم'] : ['Start a project', 'Pricing', 'Show work'],
    };
  }

  if (/شكرا|متشكر|تسلم|يعطيك العافيه|مشكور|جزاك الله|ربنا يبارك|thanks|thank you|thx|appreciate/.test(normalized)) {
    return {
      text: ar
        ? `العفو، تحت أمرك في أي وقت! 🙌 لو احتجت أي مساعدة تانية أو حبيت تبدأ مشروعك مع فريقنا، أنا هنا دايمًا.`
        : `You’re very welcome! 🙌 Anytime you need help or want to kick off your project, I’m right here.`,
      action: { label: ar ? 'تواصل مع الفريق' : 'Contact Our Team', to: '/contact' },
    };
  }

  if (/^(باي|مع السلامه|سلام|اشوفك بعدين|تصبح علي خير|bye|goodbye|see you|good night)$/.test(normalized)) {
    return {
      text: ar
        ? `مع السلامة! 👋 نتمنى لك كل التوفيق، وباب **${brand}** مفتوح لك في أي وقت.`
        : `Goodbye! 👋 Wishing you all the best — feel free to visit **${brand}** anytime.`,
    };
  }

  if (/^(تمام|اوكي|اوك|ok|okay|ماشي|حاضر|حلو|جميل|رائع|ممتاز|عظيم|جامد|برافو|شاطر|كفو|nice|cool|awesome|great|amazing|wow|perfect)$/.test(normalized)) {
    return {
      text: ar
        ? `يسعدني جدًا إن ده عجبك! ✨ تحب نكمل ونبدأ مشروعك أو تجرب حاسبة التكلفة؟`
        : `Glad you like it! ✨ Ready to start your project or try our Cost Estimator?`,
      suggestions: ar ? ['عايز أبدأ مشروع', 'افتح حاسبة المشروع', 'ورّيني الباقات'] : ['Start a project', 'Open Estimator', 'View Pricing'],
    };
  }

  // Context-aware Yes / No / More details
  if (/^(ايوه|ايوة|نعم|اه|يب|yes|yeah|yep|sure)$/.test(normalized)) {
    if (lastTopic === 'pricing' || lastTopic === 'services') {
      return {
        text: ar
          ? `ممتاز! 🚀 تحب نفتح حاسبة المشروع عشان نحدد التكلفة والمدة بدقة، ولا نبعت طلب مباشر لفريقنا؟`
          : `Awesome! 🚀 Would you like to open the Cost Estimator or send a direct brief to our team?`,
        action: { label: ar ? 'افتح حاسبة المشروع' : 'Open Estimator', to: '/estimator' },
        secondaryAction: { label: ar ? 'تواصل مع الفريق' : 'Contact Team', to: '/contact' },
      };
    }
    return {
      text: ar ? `رائع! قولي تفاصيل أكتر عن اللي محتاجه وأنا أجهّز لك الإجابة أو الخطة فورًا.` : `Great! Tell me a bit more about what you need and I’ll guide you right away.`,
      suggestions: ar ? ['عايز أبدأ مشروع', 'إيه خدماتكم؟', 'تواصل معنا'] : ['Start a project', 'Our services', 'Contact us'],
    };
  }

  if (/^(لا|لأ|مش عارف|لسه|no|nope|not sure)$/.test(normalized)) {
    return {
      text: ar
        ? `ولا يهمك خالص! 😊 تقدر تتصفح أعمالنا أو تجرب المختبر التفاعلي الحي عشان تاخد أفكار، وأنا موجود هنا لأي سؤال.`
        : `No problem at all! 😊 Feel free to explore our Work & Live Sandbox for inspiration — I’m here whenever you have a question.`,
      action: { label: ar ? 'استعرض أعمالنا والمختبر' : 'Explore Work & Sandbox', to: '/work' },
    };
  }

  if (/تفاصيل اكتر|اشرح اكتر|وضح اكتر|ممكن تشرح|tell me more|more details|explain more/.test(normalized)) {
    return {
      text: ar
        ? `أكيد! في **${brand}** بنبدأ بجلسة استكشاف مجانية (15 دقيقة) نفهم فيها فكرتك، بعدها بنقدم عرض فني ومالي واضح يحدد الصفحات، التقنيات، المدة بالأسبوع، والدفعات. وبتستلم الكود كاملًا 100% + دعم بعد الإطلاق.`
        : `Of course! At **${brand}** we start with a free 15-min discovery call, share a transparent technical proposal with weekly milestones, and hand over 100% of the source code + post-launch support.`,
      action: { label: ar ? 'احجز جلسة الاستكشاف المجانية' : 'Book Free Discovery Call', to: '/contact' },
    };
  }

  // Time / Date / Fun / Jokes
  if (/الساعه كام|الوقت|النهارده ايه|التاريخ|what time|what date|today/.test(normalized)) {
    const now = new Date();
    const formatted = now.toLocaleString(ar ? 'ar-EG' : 'en-US', { dateStyle: 'full', timeStyle: 'short' });
    return {
      text: ar
        ? `الوقت والتاريخ الآن: **${formatted}** ⏰\nوبالمناسبة، أي وقت هو وقت ممتاز تبدأ فيه مشروعك الرقمي!`
        : `Current date & time: **${formatted}** ⏰\nAnd it’s always a great time to start building something awesome!`,
    };
  }

  if (/نكته|ضحكني|هزر|joke|funny/.test(normalized)) {
    return {
      text: ar
        ? `ليه المبرمج بيحب الوضع الداكن (Dark Mode)؟\nعشان النور بيجيب Bugs! 😄🐛\nوعشان كده بنينا موقعنا بـ Dark Mode احترافي وألوان اللوجو المضيئة!`
        : `Why do programmers prefer Dark Mode?\nBecause light attracts bugs! 😄🐛`,
      suggestions: ar ? ['إيه خدماتكم؟', 'عايز أبدأ مشروع'] : ['Our services', 'Start a project'],
    };
  }

  // Identity & Help
  if (/اسمك ايه|مين عملك|مين برمجك|انت مين|انت بوت|انت ذكاء اصطناعي|who made you|your name|are you ai|are you a bot/.test(normalized)) {
    return {
      text: ar
        ? `أنا **IsWeb AI** 🤖، المساعد الذكي المطور والمدرّب خصيصًا لموقع **${brand}**! أقدر أجاوبك على كل تفاصيل الموقع، التقنيات، الأسعار، المشاريع، وحتى أساعدك تخطط لمشروعك بالكتابة أو الصوت.`
        : `I’m **IsWeb AI** 🤖, the custom-trained digital concierge for **${brand}**! I can answer questions on services, live projects, pricing, tech stack, and help scope your project via text or voice.`,
      suggestions: ar ? ['عايز أبدأ مشروع', 'إيه خدماتكم؟', 'بكام الأسعار؟'] : ['Start a project', 'What services do you offer?', 'View pricing'],
    };
  }

  if (/^(مساعده|ساعدني|محتاج مساعده|عندي سوال|اسالك سوال|help|can you help|i have a question)$/.test(normalized)) {
    return {
      text: ar
        ? `أكيد، اتفضل اسأل! 😊 أقدر أساعدك في:\n• شرح خدماتنا وتقنياتنا\n• حساب تكلفة ومدة مشروعك + العائد ROI\n• استعراض أعمالنا والمختبر التفاعلي\n• الدفع والتقسيط والاستضافة والدومين\n• حجز مكالمة استكشاف مجانية أو إرسال طلبك للفريق.`
        : `Sure, go ahead! 😊 I can help with services, pricing, cost & ROI estimation, tech stack, hosting/domains, case studies, or booking a free discovery call.`,
      suggestions: ar ? ['عايز أبدأ مشروع', 'بكام الأسعار؟', 'هل فيه تقسيط؟', 'حجز مكالمة'] : ['Start a project', 'Pricing', 'Payment milestones', 'Book a call'],
    };
  }

  // Start a Project Wizard Trigger
  if (/ابدا مشروع|عايز اعمل|اريد انشاء|ابنيلي|تصميم موقع ليا|مشروع جديد|محتاج موقع|محتاج تطبيق|محتاج متجر|start a project|build my|want to build|new project|need a website|need an app/.test(normalized)) {
    return {
      text: ar
        ? `ممتاز! يسعدني أساعدك تجهّز خطة مشروعك في خطوتين سريعتين 🎯\nأولًا: ما نوع المشروع الذي تريد بناءه؟`
        : `Awesome! Let’s scope your project in 2 quick steps 🎯\nFirst: what type of product are you building?`,
      nextWizard: { step: 'type' },
      topic: 'wizard',
      suggestions: ar
        ? ['موقع شركة احترافي', 'متجر إلكتروني متكامل', 'منصة SaaS / لوحة تحكم', 'تطبيق جوال iOS & Android']
        : ['Corporate Website', 'E-Commerce Store', 'SaaS / Custom Dashboard', 'Mobile App (iOS & Android)'],
    };
  }

  // 2. Specialized Business, Tech & Pre-Sales Intents
  // Payment Methods & Installments / Milestones
  if (/تقسيط|دفعات|قسط|طريقه الدفع|بتقبلوا دفع|فيزا|تحويل|فودافون|انستا باي|installment|milestone|payment method|how to pay/.test(normalized)) {
    return {
      text: ar
        ? `نعم! بنشتغل بنظام **دفعات مريحة ومرتبطة بالإنجاز (Milestones)** — عادةً دفعة بدء، دفعة عند اعتماد التصميم والنسخة التجريبية، والدفعة الأخيرة عند التسليم النهائي. وبنوفر طرق دفع مرنة (تحويل بنكي، بطاقات، وطرق دفع محلية ودولية).`
        : `Yes! We work with transparent **milestone-based payments** (kickoff, design/beta approval, and final launch handover) supporting bank transfers and international/regional payment gateways.`,
      topic: 'pricing',
      action: { label: ar ? 'عرض الباقات' : 'View Pricing Plans', to: '/pricing' },
    };
  }

  // Hosting, Domain & SSL
  if (/دومين|نطاق|استضافه|سيرفر|رفع الموقع|ssl|domain|hosting|server|deploy/.test(normalized)) {
    return {
      text: ar
        ? `نعم! نساعدك بالكامل في اختيار وحجز **الدومين (النطاق)** وربط **الاستضافة السحابية السريعة (Vercel / AWS / Cloudflare)** وتفعيل شهادة الأمان **SSL (HTTPS)**، وكل الحسابات بتكون مسجلة باسمك وبملكيتك الكاملة.`
        : `Yes! We handle full **domain setup, high-speed cloud hosting (Vercel / AWS / Cloudflare), and SSL/HTTPS security** — all registered under your own ownership.`,
      topic: 'services',
      action: { label: ar ? 'استعرض صفحة الخدمات' : 'Explore Services', to: '/services' },
    };
  }

  // WordPress / Shopify / Salla vs Custom Code
  if (/ووردبريس|شوبيفاي|سله|زد|قالب|wordpress|shopify|salla|zid|wix|custom code/.test(normalized)) {
    return {
      text: ar
        ? `إحنا متخصصون في **البرمجة المخصصة (Custom React / Next.js / Node.js)** لأنها أسرع بأضعاف، أكثر أمانًا، بدون قيود قوالب أو اشتراكات إضافات مكلفة، وتديك ملكية 100% للكود وقابلية توسع غير محدودة!`
        : `We specialize in **bespoke custom engineering (React / Next.js / Node.js)** because it delivers dramatically faster load times, stronger security, zero template limits, and 100% code ownership.`,
      topic: 'tech',
      action: { label: ar ? 'شاهد مقارنة قبل وبعد' : 'See Before vs After', to: '/services' },
    };
  }

  // Website vs Mobile App Advice
  if (/موقع ولا تطبيق|تطبيق ولا موقع|ايه الافضل|website or app|web or mobile/.test(normalized)) {
    return {
      text: ar
        ? `سؤال ذكي جدًا! 💡\n• لو هدفك جذب عملاء جدد من جوجل والإعلانات بأسرع وقت وتكلفة أقل ← ابدأ بـ **موقع ويب فائق السرعة متجاوب مع الموبايل (Web App / PWA)**.\n• لو عملاؤك يستخدمون خدمتك يوميًا ويحتاجون إشعارات فورية (Push) أو GPS ← **تطبيق جوال (Flutter / React Native)** مع لوحة تحكم ويب هو الأنسب.\nونقدر نبنيلك الاثنين بنفس قاعدة البيانات!`
        : `Great question! 💡\n• For rapid acquisition from Google/ads at lower cost → start with a **high-speed responsive Web App**.\n• For daily repeat usage, push notifications, or GPS → a **Mobile App (Flutter / React Native)** paired with a web dashboard wins.\nWe build both on one unified backend!`,
      action: { label: ar ? 'احسب تكلفة الخيارين' : 'Compare in Estimator', to: '/estimator' },
    };
  }

  // Fix / Redesign Existing Site / Maintenance / Support
  if (/تطوير موقع|اعاده تصميم|موقع قديم|موقعي بطيء|اصلاح|صيانه|دعم فني|بعد التسليم|redesign|existing site|maintenance|support|fix/.test(normalized)) {
    return {
      text: ar
        ? `بكل تأكيد! نراجع موقعك الحالي من حيث السرعة وتجربة المستخدم وSEO والأمان، ونطوّره أو نعيد تصميمه بالكامل بأحدث التقنيات، مع توفير **خطط دعم فني وصيانة مستمرة بعد الإطلاق**.`
        : `Absolutely! We audit existing websites for speed, UX, SEO, and security, deliver targeted upgrades or full modern rebuilds, and offer **ongoing post-launch support & maintenance**.`,
      action: { label: ar ? 'اطلب مراجعة لموقعك' : 'Request a Site Audit', to: '/contact' },
    };
  }

  // Location & Countries Served
  if (/فين مكانكم|عنوانكم|مقر|مصر|السعوديه|الامارات|الكويت|قطر|دبي|الرياض|القاهره|where are you|location|egypt|saudi|uae|dubai|remote/.test(normalized)) {
    return {
      text: ar
        ? `نعمل بنظام **Remote-First** ونخدم العملاء في **مصر، السعودية، الإمارات، الخليج، وجميع أنحاء العالم** 🌍 مع اجتماعات أونلاين مرنة وتواصل سريع على مدار المشروع.`
        : `We operate **Remote-First** and serve clients across **Egypt, Saudi Arabia, UAE, MENA, Europe, and worldwide** 🌍 with seamless online sprint calls.`,
      action: { label: ar ? 'تواصل معنا الآن' : 'Connect With Us', to: '/contact' },
    };
  }

  // Branding, Logo, UI/UX, Marketing & SEO
  if (/لوجو|شعار|هويه بصريه|براند|تصميم واجهات|تسويق|جوجل|ظهور|logo|branding|identity|ui ux|seo|marketing/.test(normalized)) {
    return {
      text: ar
        ? `نصمم **هويات بصرية وتجارب مستخدم (UI/UX)** عصرية تعكس قيمة مشروعك، ونبني كل موقع بتهيئة **Technical SEO** متقدمة وبيانات مهيكلة (JSON-LD) وسرعة تحميل أقل من ثانية لتصدر نتائج البحث!`
        : `We craft **bespoke UI/UX & brand systems** and engineer every site with **Technical SEO**, rich JSON-LD structured data, and sub-second speed to rank higher on search engines.`,
      action: { label: ar ? 'تصفح خدمات التصميم والويب' : 'Explore Services', to: '/services' },
    };
  }

  // Why Choose IsWeb Studio / Differentiators
  if (/ليه اختاركم|ايه الفرق|ميزتكم|افضل|ضمان|why you|why isweb|what makes you different|guarantee/.test(normalized)) {
    return {
      text: ar
        ? `اللي بيميز **${brand}**:\n• **تصميم مستقبلي مخصص 100%** (مش قوالب جاهزة).\n• **أداء فائق (< 1s و 98+ Lighthouse)** + دعم 20 لغة تلقائيًا.\n• **شفافية كاملة** بحاسبة تكلفة، تسليمات أسبوعية، وملكية 100% للكود.\n• **شراكة حقيقية** ودعم فني بعد الإطلاق.`
        : `What sets **${brand}** apart:\n• **100% bespoke flagship design** (zero generic templates).\n• **Sub-second performance (98+ Lighthouse)** + 20-language support.\n• **Total transparency** with weekly demos & 100% source-code ownership.`,
      action: { label: ar ? 'شاهد مقارنة قبل وبعد' : 'See The Difference', to: '/services' },
    };
  }

  // Tech Definitions (What is SaaS / API / SEO / UI-UX)
  if (/يعني ايه|معني|what is (saas|api|seo|ui|ux|mvp)/.test(normalized)) {
    if (/saas/.test(normalized)) {
      return { text: ar ? `**SaaS** (البرمجيات كخدمة) هو تطبيق أو منصة سحابية يعمل عبر المتصفح بنظام اشتراكات (مثل لوحات التحليلات وأنظمة إدارة الشركات) — وهو من أقوى تخصصاتنا في ${brand}!` : `**SaaS** (Software as a Service) is a cloud-hosted subscription platform accessible from any browser — one of our core specialties at ${brand}!`, action: { label: ar ? 'شاهد مخطط SaaS' : 'View SaaS Blueprint', to: '/estimator' } };
    }
    if (/seo/.test(normalized)) {
      return { text: ar ? `**SEO** هو تحسين موقعك ليتصدر النتائج الأولى في جوجل ويجلب لك عملاء مجانيين باستمرار — ونطبّقه تقنيًا في كل موقع نبنيه!` : `**SEO** optimizes your website’s speed, structure, and metadata to rank higher on Google and bring organic customers consistently.` };
    }
    if (/api/.test(normalized)) {
      return { text: ar ? `**API** هي الواجهة البرمجية التي تربط موقعك أو تطبيقك بقواعد البيانات وبوابات الدفع والشحن والذكاء الاصطناعي بأمان وسرعة.` : `An **API** connects your web/mobile app securely to databases, payment gateways, shipping providers, and AI services.` };
    }
  }

  // 3. About Studio / Brand
  if (/من انتم|عن الشركه|عن الاستوديو|ايه هو|ما هو|about|who are you|what is isweb/.test(normalized)) {
    return {
      text: ar
        ? `**${brand}** هو استوديو هندسة برمجيات وتصميم منتجات رقمية (${settings.addressAr || 'نعمل عن بُعد ونخدم العملاء عالميًا'}). نبني مواقع فائقة السرعة، متاجر إلكترونية، منصات SaaS، وتطبيقات جوال بتصميم مستقبلي وملكية 100% للكود.`
        : `**${brand}** is a flagship software engineering & digital product studio (${settings.addressEn || 'Remote-first, serving clients globally'}). We craft high-velocity websites, e-commerce stores, SaaS platforms, and mobile apps.`,
      action: { label: ar ? 'تعرّف أكثر على الاستوديو' : 'Explore About Studio', to: '/about' },
      suggestions: ar ? ['مين الفريق؟', 'إيه التقنيات اللي بتستخدموها؟', 'إزاي بتشتغلوا؟'] : ['Who is on the team?', 'What tech stack do you use?', 'How is your process?'],
    };
  }

  // 4. Direct Contact / Email / Phone / Socials / Book call
  if (/تواصل|اتصال|رقم|واتس|واتساب|ايميل|بريد|فيسبوك|انستغرام|جيت هاب|حجز|مكالمه|اجتماع|contact|email|phone|whatsapp|call|book|meeting|social/.test(normalized)) {
    const channels = [
      settings.email ? `📧 ${settings.email}` : '',
      settings.phone ? `📞 ${settings.phone}` : '',
      settings.addressAr || settings.addressEn ? `🌍 ${ar ? settings.addressAr : settings.addressEn}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return {
      text: ar
        ? `يسعدنا التواصل معك! يمكنك إرسال تفاصيل مشروعك أو حجز موعد جلسة استكشاف مجانية (15 دقيقة) مباشرة من صفحة التواصل:\n${channels}`
        : `We’d love to connect! Send your brief or pick a free 15-minute discovery call slot directly on our Contact page:\n${channels}`,
      action: { label: ar ? 'افتح صفحة التواصل وحجز الموعد' : 'Open Contact & Call Scheduler', to: '/contact' },
      suggestions: ar ? ['احسب تكلفة مشروعي الأول', 'الباقات والأسعار'] : ['Estimate my project first', 'View pricing plans'],
    };
  }

  // 5. Pricing, Packages, Cost, Budget
  if (/سعر|اسعار|بكام|تكلفه|تكلف|ميزانيه|باقه|باقات|فلوس|كم يكلف|price|pricing|cost|budget|package|plan|how much/.test(normalized)) {
    return {
      text: ar
        ? `نماذج الاستثمار عندنا واضحة وبدون مفاجآت:\n• **باقة الانطلاق (مواقع شركات):** ابتداءً من $1,500 (2–3 أسابيع)\n• **منتج رقمي / متجر متكامل:** ابتداءً من $3,800 (4–8 أسابيع)\n• **شريك تقني مخصص (تطبيقات وأنظمة كبرى):** حسب النطاق / شهري\n\nتقدر تحسب تكلفة مشروعك بالضبط في ثوانٍ من حاسبة المشروع التفاعلية!`
        : `Our transparent engagement tiers:\n• **Launch Starter (Websites):** From $1,500 (2–3 weeks)\n• **Growth Product & Store (E-Commerce / SaaS):** From $3,800 (4–8 weeks)\n• **Dedicated Tech Partner (Apps & Custom AI):** Custom / Retainer`,
      topic: 'pricing',
      action: { label: ar ? 'افتح حاسبة المشروع' : 'Open Cost Estimator', to: '/estimator' },
      secondaryAction: { label: ar ? 'عرض الباقات' : 'View Pricing Plans', to: '/pricing' },
      suggestions: ar ? ['هل فيه تقسيط أو دفعات؟', 'احسب العائد ROI', 'هل الكود بيكون ملكي؟'] : ['Payment milestones?', 'Calculate ROI', 'Do I own the code?'],
    };
  }

  // 6. ROI & Business Return
  if (/عائد|ارباح|ربح|مبيعات|تحويل|roi|return|revenue|conversion/.test(normalized)) {
    return {
      text: ar
        ? `بنينا لك **حاسبة ROI تفاعلية** تحسب لك بالأرقام الإيراد الشهري الإضافي المتوقع من تحسين سرعة وتجربة موقعك، بالإضافة للساعات الموفّرة سنويًا بالأتمتة وفترة استرداد الاستثمار بالأسابيع.`
        : `Our interactive **ROI Calculator** models your projected extra monthly revenue from conversion lift, annual hours saved through automation, and payback period in weeks.`,
      action: { label: ar ? 'جرّب حاسبة ROI الآن' : 'Try ROI Calculator', to: '/estimator' },
    };
  }

  // 7. Languages & Auto-Translation
  if (/لغه|لغات|ترجمه|عربي|انجليزي|فرنسي|الماني|language|languages|translate|translation|rtl/.test(normalized)) {
    return {
      text: ar
        ? `الموقع يدعم **أشهر 20 لغة عالمية** بترجمة تلقائية فورية من المتصفح مع ضبط تلقائي لاتجاه RTL/LTR! يمكنك تبديل اللغة من أيقونة الكرة الأرضية في أعلى الشاشة أو عبر Ctrl + K.`
        : `Our platform supports the **top 20 global languages** with instant automatic browser translation and automatic RTL/LTR switching! Switch via the Globe icon or press Ctrl + K.`,
    };
  }

  // 8. Live Sandbox / AI Blueprint / Terminal / Ctrl+K
  if (/مختبر|تجربه حيه|ديمو|معماري|مخطط|طرفيه|تيرمينال|اختصار|sandbox|demo|blueprint|terminal|ctrl|command/.test(normalized)) {
    return {
      text: ar
        ? `الموقع مليء بأدوات تفاعلية حقيقية يمكنك تجربتها الآن:\n• **مختبر التجربة الحية (Live Sandbox)** لتجربة SaaS ومتجر وأتمتة AI\n• **معماري الذكاء الاصطناعي (AI Blueprint)**\n• **لوحة الأوامر السريعة (Ctrl + K)**\n• **الطرفية التفاعلية (Interactive Shell)**.`
        : `Test-drive our engineering directly on the site:\n• **Live Product Sandbox** (SaaS, Checkout & AI Pipeline)\n• **4-Layer AI Blueprint**\n• **Command Palette (Ctrl + K)** & **Interactive Shell**.`,
      action: { label: ar ? 'جرّب المختبر في صفحة الأعمال' : 'Try Live Sandbox', to: '/work' },
    };
  }

  // 9. Process / Timeline
  if (/خطوات|منهجيه|طريقه الشغل|ازاي بتشتغلوا|مده|وقت|كم اسبوع|كم شهر|تسليم|process|workflow|timeline|how long|weeks|delivery/.test(normalized)) {
    return {
      text: ar
        ? `نعمل وفق **4 مراحل هندسية واضحة**:\n1️⃣ الاستكشاف وهندسة النطاق\n2️⃣ التصميم التفاعلي UI/UX للمراجعة والاعتماد\n3️⃣ التطوير والاختبار بسباقات أسبوعية\n4️⃣ الإطلاق السحابي وتسليم 100% من الكود.\n\nالمدة: المواقع 2–3 أسابيع، والمتاجر والأنظمة المخصصة 4–8 أسابيع.`
        : `We follow **4 transparent stages**: Discovery → UI/UX Design → Agile Weekly Sprints → Cloud Launch & 100% Handover.\nTimelines: Websites 2–3 weeks; Stores & SaaS 4–8 weeks.`,
      action: { label: ar ? 'استعرض صفحة الخدمات والمنهجية' : 'View Process & Services', to: '/services' },
    };
  }

  // 10. Tech Stack
  if (/تقنيات|تكنولوجيا|برمجه|رياكت|نود|مونجو|فلاتر|بايثون|ذكاء اصطناعي|سحابه|tech|stack|react|next|node|mongo|python|flutter|aws|vercel|stripe|ai/.test(normalized)) {
    return {
      text: ar
        ? `نستخدم أحدث التقنيات العالمية القابلة للتوسع:\n• **الواجهات:** React 19، Next.js، TypeScript، Tailwind CSS، Framer Motion\n• **الخلفيات والبيانات:** Node.js، Python، MongoDB، PostgreSQL، Redis\n• **السحابة:** Vercel Edge، AWS، Docker، Cloudflare\n• **الجوال وAI:** Flutter، React Native، Gemini/OpenAI APIs، وStripe/Moyasar.`
        : `Our production stack:\n• **Frontend:** React 19, Next.js, TypeScript, Tailwind, Framer Motion\n• **Backend:** Node.js, Python, MongoDB, PostgreSQL, Redis\n• **Cloud:** Vercel Edge, AWS, Docker, Cloudflare\n• **Mobile & AI:** Flutter, React Native, Gemini/OpenAI, Stripe/Moyasar.`,
      topic: 'tech',
      action: { label: ar ? 'افحص مصفوفة التقنيات التفاعلية' : 'Inspect Tech Matrix', to: '/services' },
    };
  }

  // 11. Security, Privacy, Terms, NDA, Admin Dashboard
  if (/امان|حمايه|خصوصيه|شروط|سريه|ملكيه|الكود|لوحه تحكم|ادمن|داشبورد|security|privacy|terms|sla|nda|ownership|source code|admin|dashboard/.test(normalized)) {
    if (/لوحه تحكم|ادمن|داشبورد|admin|dashboard/.test(normalized)) {
      return {
        text: ar
          ? `نعم! نوفر **لوحة تحكم حديثة (Command Center)** لإدارة الخدمات، المشاريع، المقالات، الوظائف، وطلبات العملاء مع تصدير CSV، وبالإدخال بلغة واحدة فقط مع ترجمة تلقائية لـ 20 لغة.`
          : `Yes! We build modern **Admin Command Centers** with lead management, CSV export, and single-language input auto-translated to 20 languages.`,
        action: { label: ar ? 'اطلب موقع مع لوحة تحكم' : 'Request a Site + Admin Panel', to: '/contact' },
      };
    }
    return {
      text: ar
        ? `نلتزم بأعلى معايير الأمان والخصوصية:\n• **ملكية 100% للكود المصدري** والتصميم تنتقل لك بالكامل.\n• **سرية تامة (NDA)** لكل أفكارك وبياناتك.\n• تشفير HTTPS/TLS وحماية APIs ومعايير SLA.`
        : `Trust & security built in:\n• **100% source code & IP ownership** transfers to you.\n• **Strict NDA** confidentiality on all briefs.\n• HTTPS/TLS encryption, hardened APIs & SLA.`,
      action: { label: ar ? 'اطّلع على صفحة الأمان و SLA' : 'Read Security & SLA', to: '/security' },
      secondaryAction: { label: ar ? 'سياسة الخصوصية' : 'Privacy Policy', to: '/privacy' },
    };
  }

  // 12. Live Search Across Dynamic MongoDB Content
  const bestFaq = (content?.faqs || [])
    .map((f) => ({ item: f, score: overlapScore(tokens, `${f.qAr} ${f.qEn} ${f.aAr} ${f.aEn}`) }))
    .sort((a, b) => b.score - a.score)[0];

  if (bestFaq && bestFaq.score >= 2) {
    return {
      text: `💡 **${ar ? bestFaq.item.qAr : bestFaq.item.qEn || bestFaq.item.qAr}**\n\n${ar ? bestFaq.item.aAr : bestFaq.item.aEn || bestFaq.item.aAr}`,
      action: { label: ar ? 'اسألنا عن مشروعك' : 'Ask About Your Project', to: '/contact' },
    };
  }

  if (/وظيفه|وظائف|توظيف|عمل معكم|انضمام|مطور|مصمم|career|careers|job|jobs|hiring|join/.test(normalized)) {
    const jobs = content?.jobs || [];
    const list = jobs.map((j) => `• ${ar ? j.titleAr : j.titleEn || j.titleAr} (${ar ? j.locationAr : j.locationEn || j.locationAr})`).join('\n');
    return {
      text: jobs.length
        ? ar
          ? `الفرص المتاحة حاليًا للانضمام لفريق **${brand}**:\n${list}\n\nتقدر تقدّم مباشرة من صفحة الاستوديو!`
          : `Open roles at **${brand}**:\n${list}`
        : ar
        ? `نرحب دائمًا بالمواهب المميزة! أرسل لنا نبذة عن خبراتك من صفحة التواصل.`
        : `We always love meeting sharp talent! Introduce yourself via our Contact page.`,
      action: { label: ar ? 'عرض الوظائف والتقديم' : 'View Open Roles', to: '/about' },
    };
  }

  if (/فريق|اعضاء|المطورين|المصممين|team|founder|people|engineers/.test(normalized)) {
    const team = content?.team || [];
    const list = team.map((m) => `• **${m.name}** — ${ar ? m.roleAr : m.roleEn || m.roleAr}`).join('\n');
    return {
      text: ar
        ? `فريق **${brand}** يضم نخبة من المهندسين والمصممين:\n${list || 'مهندسو Full-Stack ومصممو UI/UX متخصصون.'}`
        : `Meet the **${brand}** squad:\n${list || 'Senior Full-Stack Engineers & Product Designers.'}`,
      action: { label: ar ? 'تعرّف على الفريق' : 'Meet the Team', to: '/about' },
    };
  }

  if (/مقال|مقالات|مدونه|افكار|blog|article|articles|insights|posts/.test(normalized)) {
    const posts = content?.posts || [];
    const list = posts.map((p) => `• ${ar ? p.titleAr : p.titleEn || p.titleAr}`).join('\n');
    return {
      text: ar
        ? `أحدث المقالات الهندسية في مدونتنا:\n${list}`
        : `Latest engineering insights:\n${list}`,
      action: { label: ar ? 'اقرأ المقالات' : 'Read Insights', to: '/insights' },
    };
  }

  const bestProject = (content?.projects || [])
    .map((p) => ({ item: p, score: overlapScore(tokens, `${p.titleAr} ${p.titleEn} ${p.descAr} ${p.descEn} ${p.tags}`) }))
    .sort((a, b) => b.score - a.score)[0];

  if (/اعمال|مشاريع|نماذج|سابقه|بورتفوليو|work|portfolio|projects|case stud/.test(normalized) || (bestProject && bestProject.score >= 2)) {
    if (bestProject && bestProject.score >= 2) {
      const p = bestProject.item;
      return {
        text: ar
          ? `🚀 مشروع **"${p.titleAr}"**:\n${p.descAr}\nالتصنيفات: ${p.tags || 'Web'} · الحالة: ${p.statusAr || 'مكتمل'}`
          : `🚀 Project **"${p.titleEn || p.titleAr}"**:\n${p.descEn || p.descAr}\nTags: ${p.tags || 'Web'} · Status: ${p.statusEn || 'Launched'}`,
        action: { label: ar ? 'استعرض صفحة الأعمال' : 'Inspect All Work', to: '/work' },
        prefillAction: {
          label: ar ? 'اطلب مشروعًا مشابهًا' : 'Build Something Similar',
          draft: { message: ar ? `أرغب في بناء مشروع مشابه لـ: ${p.titleAr}` : `I want to build something similar to: ${p.titleEn || p.titleAr}` },
        },
      };
    }
    const list = (content?.projects || [])
      .map((p) => `• **${ar ? p.titleAr : p.titleEn || p.titleAr}** (${p.tags})`)
      .join('\n');
    return {
      text: ar
        ? `بعض أحدث المشاريع التي نفذناها:\n${list}\n\nاضغط لاستعراض التفاصيل الكاملة والمختبر التفاعلي الحي!`
        : `Selected shipped projects:\n${list}`,
      action: { label: ar ? 'تصفح صفحة الأعمال' : 'Explore Work', to: '/work' },
    };
  }

  const bestService = (content?.services || [])
    .map((s) => ({ item: s, score: overlapScore(tokens, `${s.titleAr} ${s.titleEn} ${s.descAr} ${s.descEn}`) }))
    .sort((a, b) => b.score - a.score)[0];

  if (/خدمه|خدمات|بتعملوا ايه|متجر|تطبيق|موقع|تصميم|صيانه|سيو|service|services|website|ecommerce|store|mobile|app|design|seo|maintenance/.test(normalized) || (bestService && bestService.score >= 1)) {
    if (bestService && bestService.score >= 1) {
      const s = bestService.item;
      return {
        text: ar
          ? `✨ خدمة **"${s.titleAr}"**:\n${s.descAr}\n\nهل ترغب في حساب التكلفة التقديرية لهذا المشروع أو إرسال فكرتك لفريقنا مباشرة؟`
          : `✨ **"${s.titleEn || s.titleAr}"**:\n${s.descEn || s.descAr}\n\nWould you like to estimate the cost or send your brief straight to our team?`,
        topic: 'services',
        action: { label: ar ? 'احسب التكلفة الآن' : 'Estimate Cost', to: '/estimator' },
        prefillAction: {
          label: ar ? 'اطلب هذه الخدمة' : 'Request This Service',
          draft: { message: ar ? `أرغب في طلب خدمة: ${s.titleAr}\nتفاصيل سؤالي: ${rawInput}` : `I’m interested in: ${s.titleEn || s.titleAr}\nDetails: ${rawInput}` },
        },
      };
    }
    const list = (content?.services || [])
      .map((s) => `• **${ar ? s.titleAr : s.titleEn || s.titleAr}**`)
      .join('\n');
    return {
      text: ar
        ? `نقدم منظومة خدمات رقمية متكاملة:\n${list}`
        : `Our full-cycle digital capabilities:\n${list}`,
      topic: 'services',
      action: { label: ar ? 'افتح صفحة الخدمات' : 'Explore Services', to: '/services' },
    };
  }

  // 13. Intelligent Conversational Fallback
  const contextHint =
    path === '/pricing'
      ? ar ? 'أنت الآن في صفحة الباقات.' : 'You’re currently on Pricing.'
      : path === '/work'
      ? ar ? 'أنت الآن في صفحة الأعمال.' : 'You’re currently on Work.'
      : '';

  return {
    text: ar
      ? `سؤال ممتاز بخصوص "${rawInput.slice(0, 70)}"! ${contextHint}\nفريق **${brand}** يقدر يناقش معك التفاصيل دي ويقدملك أنسب حل تقني وتجاري. تحب نبعت سؤالك ده مباشرة لفريقنا، ولا نبدأ معًا تخطيط مشروعك في خطوتين؟`
      : `Great question regarding "${rawInput.slice(0, 70)}"! ${contextHint}\nOur engineering team at **${brand}** can walk you through the best technical approach. Want to send this directly to our team or scope your project in 2 steps?`,
    prefillAction: {
      label: ar ? 'أرسل هذا السؤال للفريق' : 'Send Directly to Team',
      draft: { message: rawInput },
    },
    secondaryAction: { label: ar ? 'افتح حاسبة المشروع' : 'Open Estimator', to: '/estimator' },
    suggestions: ar
      ? ['عايز أبدأ مشروع', 'بكام الأسعار؟', 'إيه خدماتكم؟', 'إزاي أتواصل معكم؟']
      : ['Start a project', 'Pricing', 'Services', 'Contact details'],
  };
}
