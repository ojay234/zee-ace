"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
// import { gemini } from '@/lib/geminiService'; // Ensure this path matches your Next.js setup

interface Message {
  role: "user" | "model";
  text: string;
}

const PropertyChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Welcome to Zee Ace Global Limited! How can I help you find your dream property in Abuja today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Mocking the service call - replace with your actual gemini service
      // const response = await gemini.chat([...messages, userMsg]);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            text: "I'd be happy to show you our exclusive listings in Maitama and Asokoro. Would you like to see 4-bedroom or 5-bedroom options?",
          },
        ]);
      }, 1500);
    } catch (error) {
      console.error("Chat error:", error);
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100] font-sans">
      {isOpen ? (
        <div className="bg-white w-[calc(100vw-2rem)] sm:w-96 h-[500px] md:h-[600px] shadow-2xl rounded-3xl flex flex-col overflow-hidden border border-slate-200 animate-fade-in">
          {/* Header */}
          <div className="bg-brand-indigo p-5 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-brand-amber rounded-full flex items-center justify-center font-bold text-brand-indigo">
                  ZA
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-brand-indigo rounded-full" />
              </div>
              <div>
                <span className="font-bold block text-sm">Zee Ace Advisor</span>
                <span className="text-[10px] text-brand-amber font-bold uppercase tracking-widest">
                  Always Online
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:text-brand-amber transition-colors p-2 rounded-full hover:bg-white/10"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-grow p-5 overflow-y-auto space-y-4 bg-slate-50/50 scrollbar-thin"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-[1.5rem] text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-brand-indigo text-white rounded-tr-none shadow-md"
                      : "bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-full text-slate-400 text-xs shadow-sm border border-slate-100 flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce" />
                    <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                  <span className="italic">Expert is typing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-4 bg-white border-t border-slate-100 flex items-center space-x-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Maitama properties..."
              className="flex-grow px-5 py-3 bg-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-brand-amber transition-all border border-transparent focus:bg-white"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="bg-brand-indigo text-white p-3 rounded-2xl hover:bg-brand-amber transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:hover:bg-brand-indigo"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      ) : (
        /* Floating Toggle Button */
        <button
          onClick={() => setIsOpen(true)}
          className="bg-brand-indigo text-white p-4 md:p-5 rounded-3xl shadow-2xl hover:bg-brand-amber hover:scale-110 transition-all flex items-center space-x-3 group active:scale-90"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <MessageSquare className="w-8 h-8 md:w-9 md:h-9" />
            <div className="absolute top-0 right-0 w-3 h-3 bg-brand-amber rounded-full border-2 border-brand-indigo animate-ping" />
          </div>
          <div className="hidden sm:block text-left">
            <span className="block text-xs font-black uppercase tracking-widest text-brand-amber">
              Property AI
            </span>
            <span className="block text-[10px] font-bold opacity-70">
              Always Online
            </span>
          </div>
        </button>
      )}
    </div>
  );
};

export default PropertyChat;
