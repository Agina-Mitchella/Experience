import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bot, Send, Sparkles, Copy, Check, RefreshCw, User, HelpCircle } from 'lucide-react';
import { SUGGESTED_AI_PROMPTS } from '../data/portfolioData';
import { ChatMessage } from '../types';
import { soundFx } from '../utils/soundEffects';

interface AiConciergeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledPrompt?: string;
}

export const AiConciergeDrawer: React.FC<AiConciergeDrawerProps> = ({
  isOpen,
  onClose,
  prefilledPrompt
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hello! I am Mitchella Agina's AI Portfolio Concierge. I can answer questions about her hybrid UX/Product Design skills, React engineering architecture, case study results, availability, or draft a tailored project proposal for you.",
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefilledPrompt) {
      setInput(prefilledPrompt);
    }
  }, [prefilledPrompt]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || isLoading) return;

    soundFx.playPop(700);

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          conversationHistory: messages.map((m) => ({ role: m.role, text: m.text }))
        })
      });

      const data = await response.json();
      soundFx.playChime();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: data.reply || "I'd be happy to share more about Mitchella's portfolio and project timeline.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: "I'm having a brief connection pause. Mitchella is directly reachable at mitchella.agina@example.com for immediate inquiries!",
        timestamp: 'Now'
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (msgId: string, text: string) => {
    soundFx.playChime();
    navigator.clipboard.writeText(text);
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-[#121814]/80 backdrop-blur-md">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="relative w-full max-w-lg h-full bg-[#1A2C20] border-l border-white/10 shadow-2xl flex flex-col justify-between"
        >
          {/* Top Header */}
          <div className="p-4 sm:p-5 bg-[#121814] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#E06D91]/20 border border-[#E06D91]/40 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#E06D91] animate-pulse" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#F4F0EA] flex items-center gap-1.5 font-syne">
                  <span>Mitchella AI Concierge</span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#E06D91]/20 text-[#E06D91] border border-[#E06D91]/30">
                    Gemini 2.5
                  </span>
                </div>
                <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>Online • Grounded on Mitchella's Portfolio</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                soundFx.playPop(400);
                onClose();
              }}
              className="p-2 rounded-xl bg-[#1A2C20] border border-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Stream Body */}
          <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1 text-xs sm:text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-xl bg-[#E06D91]/20 border border-[#E06D91]/40 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-[#E06D91]" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-4 rounded-2xl space-y-2 relative group ${
                    m.role === 'user'
                      ? 'bg-[#E06D91] text-white rounded-br-none shadow-md'
                      : 'bg-[#121814] border border-white/10 text-slate-200 rounded-bl-none shadow-xl'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                  <div className="flex items-center justify-between text-[10px] opacity-70 pt-1 font-mono">
                    <span>{m.timestamp}</span>
                    {m.role === 'assistant' && (
                      <button
                        onClick={() => handleCopy(m.id, m.text)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-[#E06D91] flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === m.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === m.id ? "Copied" : "Copy"}</span>
                      </button>
                    )}
                  </div>
                </div>

                {m.role === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-[#121814] border border-white/10 flex items-center justify-center shrink-0 mt-1 text-slate-300">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-[#E06D91] text-xs font-mono p-3 rounded-2xl bg-[#121814] border border-white/10 max-w-[200px]">
                <RefreshCw className="w-4 h-4 animate-spin text-[#E06D91]" />
                <span>Thinking with Gemini...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Chips */}
          <div className="px-4 py-2 bg-[#121814]/80 border-t border-white/10 space-y-1.5">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#E06D91]" />
              <span>Suggested Recruiters & Client Questions:</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {SUGGESTED_AI_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="px-3 py-1.5 rounded-xl bg-[#1A2C20] border border-white/10 text-[11px] font-mono text-slate-300 hover:border-[#E06D91] hover:text-white shrink-0 cursor-pointer transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="p-4 bg-[#121814] border-t border-white/10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Mitchella's process, skills, or rates..."
                className="flex-1 px-4 py-3 rounded-xl bg-[#1A2C20] border border-white/10 text-[#F4F0EA] text-xs focus:outline-none focus:border-[#E06D91] placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-3 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] disabled:opacity-50 text-white cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
