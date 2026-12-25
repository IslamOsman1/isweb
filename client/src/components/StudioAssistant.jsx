import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bot, Mic, MicOff, RotateCcw, Send, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';
import { useRouter } from '../RouterContext';
import { buildSiteContextSummary, generateStudioReply } from '../aiKnowledge';

const STORAGE_KEY = 'isweb_ai_chat_v2';

function renderFormattedText(text) {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} className="ai-bold">{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function StudioAssistant() {
  const { lang } = useLanguage();
  const { content } = useSiteData();
  const { path, navigate } = useRouter();
  const ar = lang === 'ar';

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [wizardState, setWizardState] = useState(null);
  const [lastTopic, setLastTopic] = useState(null);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const endRef = useRef(null);
  const recognitionRef = useRef(null);

  const hasSpeechRec =
    typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking, streamingText, open]);

  const speakText = (rawText) => {
    if (!voiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const clean = rawText.replace(/\*\*/g, '').replace(/\p{Extended_Pictographic}/gu, '').replace(/[•]/g, '');
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = ar ? 'ar-SA' : 'en-US';
      utter.rate = 1.04;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis errors
    }
  };

  const greeting = ar
    ? 'مرحبًا! أنا **IsWeb AI** — مدرّب على كل تفاصيل الموقع. تقدر تكتب لي أو تتكلم بالمايكروفون عن أي سؤال أو فكرة مشروع!'
    : 'Hi! I’m **IsWeb AI** — trained on everything across the studio. Type or use voice to ask anything or scope your project!';

  const defaultSuggestions = ar
    ? ['السلام عليكم', 'عايز أبدأ مشروع', 'إيه خدماتكم؟', 'بكام بناء موقع أو متجر؟', 'ورّيني أعمالكم']
    : ['Hello!', 'Start a project', 'What services do you offer?', 'How much does a build cost?', 'Show me your projects'];

  const lastBotSuggestions =
    [...messages].reverse().find((m) => m.role === 'bot' && m.suggestions?.length)?.suggestions ||
    (messages.length === 0 ? defaultSuggestions : []);

  const sendMessage = async (text) => {
    const clean = text.trim();
    if (!clean || thinking || streamingText) return;

    const nextHistory = [...messages, { role: 'user', text: clean }];
    setMessages(nextHistory);
    setDraft('');
    setThinking(true);

    let reply = null;

    // Try live Gemini backend (/api/chat) first when not inside guided wizard
    if (!wizardState) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6500);
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: clean,
            lang,
            history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
            siteSummary: buildSiteContextSummary(content),
          }),
          signal: controller.signal,
        });
        clearTimeout(timeout);
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) {
            reply = {
              text: data.reply,
              suggestions: ar
                ? ['عايز أبدأ مشروع', 'احسب تكلفة مشروعي', 'تواصل مع الفريق']
                : ['Start a project', 'Estimate cost', 'Contact team'],
            };
          }
        }
      } catch {
        // Fallback seamlessly to local NLU brain
      }
    }

    if (!reply) {
      await new Promise((r) => setTimeout(r, 220));
      reply = generateStudioReply(clean, { ar, content, path, wizardState, lastTopic });
      setWizardState(reply.nextWizard !== undefined ? reply.nextWizard : null);
      if (reply.topic) setLastTopic(reply.topic);
    }

    setThinking(false);

    const fullText = reply.text;
    let cursor = 0;
    const step = Math.max(3, Math.ceil(fullText.length / 26));
    const timer = setInterval(() => {
      cursor = Math.min(fullText.length, cursor + step);
      setStreamingText(fullText.slice(0, cursor));
      if (cursor >= fullText.length) {
        clearInterval(timer);
        setStreamingText('');
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            text: fullText,
            action: reply.action,
            secondaryAction: reply.secondaryAction,
            prefillAction: reply.prefillAction,
            suggestions: reply.suggestions,
          },
        ]);
        speakText(fullText);
      }
    }, 22);
  };

  const toggleMic = () => {
    if (!hasSpeechRec) return;
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    rec.lang = ar ? 'ar-EG' : 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      setListening(false);
      if (transcript) sendMessage(transcript);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const resetChat = () => {
    setMessages([]);
    setWizardState(null);
    setStreamingText('');
    sessionStorage.removeItem(STORAGE_KEY);
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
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
                <strong>IsWeb AI Expert</strong>
                <small>
                  <span className="live-dot" />
                  {ar ? 'صوت + محادثة ذكية · رد فوري' : 'Voice + Smart Chat · Instant'}
                </small>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button
                type="button"
                className={voiceEnabled ? 'ai-close is-voice-on' : 'ai-close'}
                onClick={() => setVoiceEnabled((v) => !v)}
                aria-label={ar ? 'تفعيل أو إيقاف الرد الصوتي' : 'Toggle voice replies'}
                title={ar ? 'الرد الصوتي' : 'Voice reply'}
              >
                {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
              {messages.length > 0 && (
                <button
                  type="button"
                  className="ai-close"
                  onClick={resetChat}
                  aria-label={ar ? 'محادثة جديدة' : 'Reset chat'}
                  title={ar ? 'محادثة جديدة' : 'New chat'}
                >
                  <RotateCcw size={15} />
                </button>
              )}
              <button type="button" className="ai-close" onClick={() => setOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="ai-messages">
            <div className="ai-msg is-bot">
              <p>{renderFormattedText(greeting)}</p>
            </div>

            {messages.map((msg, i) => (
              <div key={i} className={msg.role === 'user' ? 'ai-msg is-user' : 'ai-msg is-bot'}>
                <p style={{ whiteSpace: 'pre-line' }}>{renderFormattedText(msg.text)}</p>
                {(msg.action || msg.prefillAction || msg.secondaryAction) && (
                  <div className="ai-msg-actions-row">
                    {msg.prefillAction && (
                      <button
                        type="button"
                        className="ai-msg-action"
                        onClick={() => {
                          navigate('/contact', { contactDraft: msg.prefillAction.draft });
                          setOpen(false);
                        }}
                      >
                        <span>{msg.prefillAction.label}</span>
                        <ArrowUpRight size={14} />
                      </button>
                    )}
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
                    {msg.secondaryAction && (
                      <button
                        type="button"
                        className="ai-msg-action is-secondary"
                        onClick={() => {
                          navigate(msg.secondaryAction.to);
                          setOpen(false);
                        }}
                      >
                        <span>{msg.secondaryAction.label}</span>
                        <ArrowUpRight size={14} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}

            {thinking && (
              <div className="ai-msg is-bot ai-typing" aria-label="Thinking">
                <span />
                <span />
                <span />
              </div>
            )}

            {streamingText && (
              <div className="ai-msg is-bot">
                <p style={{ whiteSpace: 'pre-line' }}>
                  {renderFormattedText(streamingText)}
                  <span className="ai-stream-cursor" />
                </p>
              </div>
            )}

            {!thinking && !streamingText && lastBotSuggestions.length > 0 && (
              <div className="ai-quick-list">
                {lastBotSuggestions.map((prompt) => (
                  <button key={prompt} type="button" className="ai-quick-chip" onClick={() => sendMessage(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(draft);
            }}
          >
            {hasSpeechRec && (
              <button
                type="button"
                className={listening ? 'ai-mic-btn is-listening' : 'ai-mic-btn'}
                onClick={toggleMic}
                aria-label={ar ? 'تحدث بالمايكروفون' : 'Voice input'}
                title={ar ? 'تحدث بصوتك' : 'Speak'}
              >
                {listening ? <MicOff size={15} /> : <Mic size={15} />}
              </button>
            )}
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                listening
                  ? ar
                    ? 'جاري الاستماع لصوتك…'
                    : 'Listening…'
                  : ar
                  ? 'اكتب أو تحدث عن أي شيء…'
                  : 'Type or speak anything…'
              }
            />
            <button type="submit" disabled={thinking || Boolean(streamingText)} aria-label={ar ? 'إرسال' : 'Send'}>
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
        <span>{ar ? 'مساعد AI' : 'AI Expert'}</span>
      </button>
    </div>
  );
}
