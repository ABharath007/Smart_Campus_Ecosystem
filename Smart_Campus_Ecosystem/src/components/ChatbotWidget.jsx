import React, { useState, useRef } from 'react';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';
import chatbotService from '../api/chatbotService';

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I\'m the Smart Campus assistant. Ask me about events, clubs, lost & found, or feedback.' },
  ]);
  const historyRef = useRef([]); // {user, assistant}

  const send = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const newMessages = [...messages, { role: 'user', text: trimmed }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const { reply } = await chatbotService.ask({
        message: trimmed,
        history: historyRef.current,
      });
      const assistantText = reply || 'Sorry, I could not generate a response.';
      const updated = [...newMessages, { role: 'assistant', text: assistantText }];
      setMessages(updated);
      historyRef.current = [
        ...historyRef.current,
        { user: trimmed, assistant: assistantText },
      ].slice(-6);
    } catch (e) {
      const updated = [...newMessages, { role: 'assistant', text: 'There was an error contacting the assistant. Please try again later.' }];
      setMessages(updated);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div>
      {/* Toggle Button */}
      <button
        aria-label="Open chatbot"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-40 rounded-full p-4 shadow-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transition"
      >
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-96 max-w-[92vw] bg-gray-800 text-white rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-700 bg-gray-900/60 backdrop-blur">
            <div className="font-semibold">Smart Campus Assistant</div>
            <div className="text-xs text-gray-400">Ask about events, clubs, lost & found, feedback…</div>
          </div>

          <div className="h-80 overflow-y-auto p-3 space-y-3">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`${m.role === 'user' ? 'bg-blue-600' : 'bg-gray-700'} px-3 py-2 rounded-xl max-w-[85%] whitespace-pre-wrap`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-gray-700 bg-gray-900/40 backdrop-blur">
            <div className="flex items-center gap-2">
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type your message..."
                className="flex-1 resize-none rounded-lg bg-gray-700 text-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-800"
              />
              <button
                onClick={send}
                disabled={loading}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600"
              >
                <FiSend size={16} />
                <span className="text-sm font-semibold">Send</span>
              </button>
            </div>
            {loading && <div className="mt-1 text-xs text-gray-400">Thinking…</div>}
          </div>
        </div>
      )}
    </div>
  );
}
