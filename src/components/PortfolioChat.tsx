import { type FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => {
    const log = transcript.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, open, pending, error]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim();
    if (!text || pending) return;
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages.slice(-6), { role: 'user', text }] }),
        signal: AbortSignal.timeout(16000),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Chat is unavailable. Try again later.');
        return;
      }
      if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Empty answer');
      setMessages(previous => [...previous, { role: 'user', text }, { role: 'model', text: data.answer }]);
      setQuestion('');
    } catch {
      setError('Chat is unavailable right now. You can use the contact form instead.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="portfolio-chat" onKeyDown={event => { if (event.key === 'Escape' && open) close(); }}>
      {open && (
        <section className="chat-panel" id="portfolio-chat-panel" aria-labelledby="chat-title">
          <div className="chat-header">
            <h2 id="chat-title">Portfolio AI</h2>
            <button type="button" onClick={close} aria-label="Close chat"><X size={20} aria-hidden="true" /></button>
          </div>
          <div className="chat-log" ref={transcript} role="log" aria-label="Conversation" tabIndex={0}>
            <p>Ask about my projects, skills, or experience. Please keep personal details out of this chat.</p>
            {messages.map((message, index) => (
              <p key={index} className={`chat-message chat-${message.role}`}>
                <span className="sr-only">{message.role === 'user' ? 'You: ' : 'Portfolio AI: '}</span>{message.text}
              </p>
            ))}
          </div>
          <div className="chat-status" role="status">{pending ? 'Preparing an answer…' : error}</div>
          <form onSubmit={ask}>
            <label className="sr-only" htmlFor="portfolio-question">Your question</label>
            <input id="portfolio-question" ref={input} value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about BookMyTicket…" maxLength={600} readOnly={pending} required />
            <button className="button button-primary" type="submit" disabled={pending || !question.trim()}>Ask</button>
          </form>
        </section>
      )}
      <button ref={launcher} type="button" className="button button-primary chat-launcher" onClick={open ? close : () => setOpen(true)} aria-expanded={open} aria-controls={open ? 'portfolio-chat-panel' : undefined}>
        <MessageCircle size={20} aria-hidden="true" /> Ask AI
      </button>
    </div>
  );
}
