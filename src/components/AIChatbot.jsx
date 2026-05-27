import { useEffect, useMemo, useRef, useState } from 'react';
import './AIChatbot.css';

const welcomeMessage =
  "Hi 👋 I'm your AI Interior Design Consultant. Tell me, are you planning interiors for your home, office, modular kitchen, or renovation?";

const getSessionId = () => {
  const key = 'interior_ai_session_id';
  const saved = localStorage.getItem(key);
  if (saved) return saved;
  const created = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  localStorage.setItem(key, created);
  return created;
};

export default function AIChatbot({ open: controlledOpen, onOpenChange }) {
  const [localOpen, setLocalOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', text: welcomeMessage }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef(null);
  const sessionId = useMemo(() => getSessionId(), []);
  console.log('API URL:', import.meta.env.VITE_API_URL);
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000';
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919546734413';
  const open = controlledOpen ?? localOpen;
  const setOpen = (value) => {
    const nextValue = typeof value === 'function' ? value(open) : value;
    if (controlledOpen === undefined) setLocalOpen(nextValue);
    onOpenChange?.(nextValue);
  };

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendMessage = async (text = input) => {
    const cleanText = text.trim();
    if (!cleanText || loading) return;

    setInput('');
    setError('');
    setMessages((current) => [...current, { role: 'user', text: cleanText }]);
    setLoading(true);

    try {
      if (!import.meta.env.VITE_API_URL) {
        throw new Error('VITE_API_URL is missing in frontend/.env');
      }

      const userMessage = cleanText;
      const response = await fetch(`${apiUrl}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          sessionId: sessionId || 'default-session'
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      const reply = data?.reply || 'Please share a little more about your space so I can guide you better.';

      setMessages((current) => [...current, { role: 'assistant', text: reply }]);
    } catch (err) {
      console.error('AI chatbot fetch error:', err);
      setError(
        err.message === 'VITE_API_URL is missing in frontend/.env'
          ? err.message
          : 'Connection issue. Please try again or use WhatsApp for a quick consultation.'
      );
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          text: 'Sorry, I am having trouble connecting right now. You can still share your phone number or message us on WhatsApp for a quick consultation.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <div className={`ai-chatbot ${open ? 'is-open' : ''}`}>
      <button className="ai-chatbot-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label="Open AI chat">
        {open ? '×' : 'AI'}
      </button>

      <div className="ai-chatbot-panel" aria-hidden={!open}>
        <div className="ai-chatbot-header">
          <div>
            <span>Designco AI</span>
            <strong>Interior Consultant</strong>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
            ×
          </button>
        </div>

        <div className="ai-chatbot-messages" ref={listRef}>
          {messages.map((message, index) => (
            <div className={`ai-message ${message.role}`} key={`${message.role}-${index}`}>
              {message.text}
            </div>
          ))}
          {loading && (
            <div className="ai-message assistant typing">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        <div className="ai-chatbot-ctas">
          <a href="#contact" onClick={() => setOpen(false)}>
            Book Consultation
          </a>
          <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </a>
          <a href="#services" onClick={() => setOpen(false)}>
            View Services
          </a>
        </div>

        {error && <div className="ai-chatbot-error">{error}</div>}

        <form className="ai-chatbot-form" onSubmit={handleSubmit}>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about your interiors..."
            aria-label="Message"
          />
          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
