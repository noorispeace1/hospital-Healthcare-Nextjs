"use client";

import { ArrowUp, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ClinicalMark from "@/assets/svg/ClinicalMark";
import { doctorsData } from "@/data/doctors-data";

interface MiniMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  doctorRecommendation?: {
    id: string;
    name: string;
    specialty: string;
    fee: number;
    image: string;
  };
}

const quickPrompts = ["Fever & cough", "Chest tightness", "Skin rash"];

export default function FloatingChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<MiniMessage[]>([
    {
      id: "init",
      sender: "bot",
      text: "Welcome to Sync Care Triage. Describe your symptoms in English or বাংলা to get matched with the right specialist.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll inside chat pane on message update
  useEffect(() => {
    if (!isOpen || !chatScrollRef.current) return;
    chatScrollRef.current.scrollTo({
      top: chatScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length, isOpen, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isTyping) return;

    const userMsg: MiniMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const lower = query.toLowerCase();
      let doc =
        doctorsData.find((d) =>
          d.specialty.toLowerCase().includes("internal"),
        ) || doctorsData[0];
      let reply =
        "Based on what you shared, we recommend starting with this specialist:";

      if (
        lower.includes("chest") ||
        lower.includes("heart") ||
        lower.includes("breath") ||
        lower.includes("বুকে")
      ) {
        doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("cardio"),
          ) || doctorsData[2];
        reply =
          "Chest symptoms require prompt evaluation. Recommended Cardiologist:";
      } else if (
        lower.includes("child") ||
        lower.includes("baby") ||
        lower.includes("fever") ||
        lower.includes("জ্বর")
      ) {
        doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("pediatr"),
          ) || doctorsData[1];
        reply =
          "For fever or pediatric symptoms, we recommend this specialist:";
      } else if (
        lower.includes("skin") ||
        lower.includes("rash") ||
        lower.includes("itch") ||
        lower.includes("allergy")
      ) {
        doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("dermat"),
          ) || doctorsData[0];
        reply =
          "A dermatological review is advised. Recommended Dermatologist:";
      }

      const botMsg: MiniMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: reply,
        doctorRecommendation: {
          id: doc.id,
          name: doc.name,
          specialty: doc.specialty,
          fee: doc.fee,
          image: doc.image,
        },
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
      {/* Floating Consultation Drawer */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[376px] h-[510px] bg-white rounded-2xl border border-slate-200 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.28)] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#0F172A] text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
                <ClinicalMark className="w-4 h-4 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#0F172A]" />
              </div>
              <div>
                <h3 className="text-[13px] font-semibold leading-tight">
                  Sync Care Triage
                </h3>
                <p className="text-[10px] text-slate-300 mt-0.5">
                  24/7 clinical intake &bull; EN / বাংলা
                </p>
              </div>
            </div>

            <div className="flex items-center gap-0.5 text-slate-300">
              <Link
                href="/ai-assistant"
                title="Open full consultation view"
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200/80 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {quickPrompts.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSend(label)}
                disabled={isTyping}
                className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-medium text-slate-700 whitespace-nowrap hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer disabled:opacity-50"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div
            ref={chatScrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-[#FAFBFD]"
          >
            {messages.map((m) => {
              const isUser = m.sender === "user";

              return (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 ${
                    isUser ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {!isUser && (
                    <div className="w-6 h-6 rounded-md bg-[#0F172A] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <ClinicalMark className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                      isUser
                        ? "bg-[#0F172A] text-white rounded-tr-sm"
                        : "bg-white text-slate-800 rounded-tl-sm border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                    }`}
                  >
                    <p>{m.text}</p>

                    {m.doctorRecommendation && (
                      <div className="mt-2.5 pt-2.5 border-t border-slate-100 space-y-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0 border border-slate-200">
                            <Image
                              src={m.doctorRecommendation.image}
                              alt={m.doctorRecommendation.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[11px] truncate text-slate-900">
                              {m.doctorRecommendation.name}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5">
                              {m.doctorRecommendation.specialty} &bull; ৳{" "}
                              {m.doctorRecommendation.fee}
                            </div>
                          </div>
                        </div>

                        <Link
                          href={`/doctors/${m.doctorRecommendation.id}`}
                          onClick={() => setIsOpen(false)}
                          className="w-full py-1.5 px-2.5 bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-[11px] rounded-lg text-center flex items-center justify-center gap-1 transition-colors"
                        >
                          <span>View profile</span>
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                  <ClinicalMark className="w-3.5 h-3.5" />
                </div>
                <div className="px-3 py-2 rounded-xl bg-white border border-slate-200/90 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]/70 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]/70 animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]/70 animate-bounce [animation-delay:0.3s]" />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-200/80 bg-white shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-1.5 p-1 pl-3 rounded-xl bg-slate-50 border border-slate-200 focus-within:bg-white focus-within:border-[#0F766E] transition-colors"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe symptoms..."
                className="flex-1 text-xs bg-transparent py-1.5 outline-none text-slate-900 placeholder:text-slate-400 min-w-0"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="w-7 h-7 bg-[#0F172A] hover:bg-[#0F766E] disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-lg flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Minimal Launcher Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle Sync Care Triage Assistant"
        className="flex items-center gap-2.5 px-3.5 sm:px-4 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs sm:text-[13px] font-semibold shadow-[0_12px_28px_-10px_rgba(15,23,42,0.5)] border border-white/15 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
      >
        <span className="relative flex items-center justify-center">
          <ClinicalMark className="w-4.5 h-4.5 text-teal-400" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#0F172A]" />
        </span>
        <span className="hidden sm:inline tracking-tight">
          {isOpen ? "Close" : "Care Assistant"}
        </span>
      </button>
    </div>
  );
}
