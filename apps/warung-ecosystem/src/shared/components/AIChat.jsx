import React, { useState, useRef, useEffect } from 'react';
import { saveMessage, getConversationHistory } from '../services/db';

const BACKEND = 'http://localhost:3001';

export default function AIChat({ module = 'general' }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // Load history from IDB on open
  useEffect(() => {
    if (!open) return;
    getConversationHistory(module).then(history => {
      setMessages(history.map(m => ({ role: m.role, content: m.content })));
    });
  }, [open, module]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');

    const userMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    await saveMessage(module, 'user', text);
    setLoading(true);

    try {
      const res = await fetch(`${BACKEND}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg], module }),
        signal: AbortSignal.timeout(30000),
      });
      const data = await res.json();
      const reply = data.reply || 'Maaf, terjadi kesalahan.';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      await saveMessage(module, 'assistant', reply);
    } catch {
      const errMsg = 'Backend belum aktif. Jalankan: cd backend && npm start';
      setMessages(prev => [...prev, { role: 'assistant', content: errMsg }]);
    } finally {
      setLoading(false);
    }
  };

  const moduleLabels = { market: '📊 Market AI', logistik: '🚛 Logistik AI', general: '🤖 Warung AI' };

  return (
    <>
      {/* Floating button */}
      <button className="ai-chat-fab" onClick={() => setOpen(o => !o)} title="AI Assistant">
        {open ? '✕' : '🤖'}
        {!open && <span className="ai-fab-pulse" />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <div>
              <div className="ai-chat-title">{moduleLabels[module] || 'AI Assistant'}</div>
              <div className="ai-chat-subtitle">Powered by DeepSeek</div>
            </div>
            <button className="ai-chat-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="ai-chat-body">
            {messages.length === 0 && (
              <div className="ai-chat-empty">
                <div style={{ fontSize: 32, marginBottom: 12 }}>🤖</div>
                <p>Halo! Saya AI assistant untuk modul <strong>{module}</strong>.</p>
                <p>Tanyakan apapun tentang data bisnis Anda.</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.role}`}>
                <div className="ai-msg-bubble">{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className="ai-msg assistant">
                <div className="ai-msg-bubble ai-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="ai-chat-input">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
              placeholder="Tanya AI..."
              disabled={loading}
              className="ai-input-field"
            />
            <button onClick={send} disabled={loading || !input.trim()} className="ai-send-btn">
              {loading ? '⏳' : '➤'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
