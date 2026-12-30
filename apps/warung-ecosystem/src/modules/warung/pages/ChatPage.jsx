import React, { useState, useRef, useEffect } from 'react';
import Header from '../components/Header';

const BACKEND = 'http://localhost:3001';

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('general');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${BACKEND}/api/warung/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, mode }),
      });

      const data = await res.json();
      
      if (data.success) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: `Error: ${data.error || 'Terjadi kesalahan'}` 
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Backend belum aktif. Jalankan: cd backend && npm start' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const modes = [
    { value: 'general', label: '💬 Chat Umum' },
    { value: 'recipe-costing', label: '💰 Kalkulasi HPP' },
    { value: 'business-advice', label: '📊 Konsultasi Bisnis' },
    { value: 'sop-generation', label: '📋 Generate SOP' },
    { value: 'smart-strategy', label: '🎯 Smart Strategy' },
  ];

  return (
    <>
      <Header title="AI Chat Assistant" subtitle="Chat dengan AI untuk bantuan operasional" />
      <div className="page" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
        {/* Mode Selector */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="card-body" style={{ padding: 16 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'block' }}>
              Mode Chat:
            </label>
            <select 
              value={mode} 
              onChange={(e) => setMode(e.target.value)}
              className="filter-select"
              style={{ width: '100%', maxWidth: 400 }}
            >
              {modes.map(m => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div className="card-body" style={{ flex: 1, overflow: 'auto', padding: 20 }}>
            {messages.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                  Halo! Saya AI Assistant Warung OS
                </h3>
                <p style={{ fontSize: 14, maxWidth: 400, margin: '0 auto' }}>
                  Tanyakan apapun tentang operasional warung, analisis HPP, strategi bisnis, atau minta saya generate SOP.
                </p>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} style={{ 
                display: 'flex', 
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                marginBottom: 16
              }}>
                <div style={{
                  maxWidth: '80%',
                  padding: '12px 16px',
                  borderRadius: 16,
                  fontSize: 14,
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                  ...(msg.role === 'user' ? {
                    background: 'linear-gradient(135deg, var(--accent), var(--purple))',
                    color: '#fff',
                    borderBottomRightRadius: 4
                  } : {
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    borderBottomLeftRadius: 4
                  })
                }}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 16 }}>
                <div style={{
                  padding: '12px 16px',
                  borderRadius: 16,
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  gap: 6,
                  alignItems: 'center'
                }}>
                  <span className="ai-typing-dot" style={{ 
                    width: 6, height: 6, background: 'var(--text-muted)', 
                    borderRadius: '50%', animation: 'bounce 0.8s infinite' 
                  }} />
                  <span className="ai-typing-dot" style={{ 
                    width: 6, height: 6, background: 'var(--text-muted)', 
                    borderRadius: '50%', animation: 'bounce 0.8s infinite 0.15s' 
                  }} />
                  <span className="ai-typing-dot" style={{ 
                    width: 6, height: 6, background: 'var(--text-muted)', 
                    borderRadius: '50%', animation: 'bounce 0.8s infinite 0.3s' 
                  }} />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Area */}
          <div style={{ 
            padding: 16, 
            borderTop: '1px solid var(--border)',
            display: 'flex',
            gap: 12
          }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ketik pesan Anda..."
              disabled={loading}
              style={{
                flex: 1,
                background: 'var(--bg-glass)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: 12,
                color: 'var(--text-primary)',
                fontSize: 14,
                fontFamily: 'Inter, sans-serif',
                outline: 'none',
                resize: 'none',
                minHeight: 44,
                maxHeight: 120
              }}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="btn-primary"
              style={{
                width: 44,
                height: 44,
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                opacity: (loading || !input.trim()) ? 0.4 : 1
              }}
            >
              {loading ? '⏳' : '➤'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// Made with Bob
