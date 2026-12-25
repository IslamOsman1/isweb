import { useState } from 'react';
import { Terminal } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useRouter } from '../RouterContext';

const COMMANDS = ['help', 'stack', 'deploy', 'estimate', 'hire', 'clear'];

export default function InteractiveTerminal() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const ar = lang === 'ar';
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState([
    { type: 'info', text: 'IsWeb Studio Shell v2.6 — ready. Type "help" or click a command below.' },
  ]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setLogs([{ type: 'info', text: 'Terminal cleared. Ready for next command.' }]);
      setInput('');
      return;
    }

    const next = [{ type: 'cmd', text: `visitor@isweb-studio ~ $ ${cmd}` }];
    if (cmd === 'help') {
      next.push({
        type: 'ok',
        text: 'Available commands: help | stack | deploy | estimate | hire | clear',
      });
    } else if (cmd === 'stack') {
      next.push({
        type: 'ok',
        text: '[STACK] React 19 · Next.js · Node.js · MongoDB · Cloud Edge · Flutter · Gemini AI',
      });
    } else if (cmd === 'deploy') {
      next.push({ type: 'info', text: '▸ Building production bundle (Vite + Edge)...' });
      next.push({ type: 'ok', text: '✓ Lighthouse 99/100 · 20 Languages Active · Deployed in 1.4s' });
    } else if (cmd === 'estimate') {
      next.push({ type: 'ok', text: '→ Opening Interactive Project Estimator (/estimator)...' });
      setTimeout(() => navigate('/estimator'), 350);
    } else if (cmd === 'hire' || cmd === 'contact') {
      next.push({ type: 'ok', text: '→ Launching Project Brief & Discovery Scheduler (/contact)...' });
      setTimeout(() => navigate('/contact'), 350);
    } else {
      next.push({
        type: 'warn',
        text: `Command not found: "${cmd}". Try "help", "stack", "deploy", "estimate", or "hire".`,
      });
    }

    setLogs((prev) => [...prev.slice(-8), ...next]);
    setInput('');
  };

  return (
    <section className="studio-section terminal-section">
      <div className="studio-container">
        <div className="terminal-card" dir="ltr">
          <div className="terminal-bar">
            <div className="terminal-dots">
              <i />
              <i />
              <i />
            </div>
            <span className="terminal-title">
              <Terminal size={13} />
              <span>isweb-studio — interactive shell</span>
            </span>
            <span className="terminal-badge">{ar ? 'جرّب الأوامر' : 'LIVE SHELL'}</span>
          </div>

          <div className="terminal-body">
            {logs.map((line, idx) => (
              <p key={idx} className={`term-line is-${line.type}`}>
                {line.text}
              </p>
            ))}

            <form
              className="terminal-form"
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
            >
              <span className="term-prompt">visitor@isweb ~ $</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type help, deploy, stack, estimate, hire..."
                aria-label="Interactive studio terminal command"
              />
            </form>
          </div>

          <div className="terminal-chips">
            {COMMANDS.map((cmd) => (
              <button key={cmd} type="button" onClick={() => runCommand(cmd)}>
                $ {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
