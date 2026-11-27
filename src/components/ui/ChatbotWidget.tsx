'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, MessageSquare, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
};

const INITIAL_MESSAGE: Message = {
  id: '1',
  sender: 'bot',
  text: "Hi! I'm Fluxi. Ask about our web, app, AI, CRM, or Google Ads services—or jump straight to WhatsApp.",
};

const FAQ_OPTIONS = [
  {
    text: 'What services do you offer?',
    reply: 'We build custom Next.js websites, iOS/Android apps, AI workflows, HubSpot/custom CRMs, Google Ads, and founder social content.',
  },
  {
    text: 'What are your website prices?',
    reply: 'Fixed-price website packages start at $99 USD (5-day delivery). Full details are on our /websites page.',
  },
  {
    text: 'Do you work with US timezones?',
    reply: 'Yes! We maintain daily EST and PST overlap for discovery calls, Slack/WhatsApp updates, and sprint demos.',
  },
];

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    setTimeout(() => {
      const faqMatch = FAQ_OPTIONS.find((opt) => opt.text.toLowerCase() === text.toLowerCase());
      const botReplyText = faqMatch
        ? faqMatch.reply
        : 'Thanks for reaching out! Message us on WhatsApp below for a quick scope and USD quote within 4 hours.';

      const botMsg: Message = { id: (Date.now() + 1).toString(), sender: 'bot', text: botReplyText };
      setMessages((prev) => [...prev, botMsg]);
    }, 450);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
        className="fixed bottom-6 right-6 z-50 p-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white border border-border shadow-lg transition-transform hover:scale-105"
        aria-label="Open Chat"
      >
        <MessageCircle className="w-5 h-5" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-6 right-6 z-50 w-[340px] max-h-[500px] flex flex-col bg-surface border border-border shadow-2xl overflow-hidden"
          >
            <div className="bg-[var(--accent)] p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white inline-block" />
                <h3 className="font-display font-semibold text-sm">Fluxilin Studio</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-base min-h-[240px] max-h-[290px]">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-surface text-main border border-border'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="flex flex-col gap-1.5 mt-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-subtle mb-1">Quick Questions</p>
                  {FAQ_OPTIONS.map((faq, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(faq.text)}
                      className="text-left text-xs text-main hover:text-[var(--accent)] bg-surface hover:bg-card px-3 py-2 border border-border transition-colors"
                    >
                      {faq.text}
                    </button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-surface border-t border-border space-y-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputValue);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-3 py-2 bg-base border border-border text-xs text-main placeholder:text-subtle focus:outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors"
                  aria-label="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <a
                href="https://wa.me/919214645846?text=Hi%20Fluxilin!%20I%20want%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-3 py-2 bg-base hover:bg-card border border-border text-xs font-semibold text-main transition-colors"
              >
                <span className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#15803D]" />
                  Chat on WhatsApp
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
