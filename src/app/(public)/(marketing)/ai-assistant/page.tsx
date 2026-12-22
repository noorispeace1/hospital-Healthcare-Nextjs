"use client";

import {
  Activity,
  ArrowRight,
  ArrowUp,
  Brain,
  ChevronRight,
  Clock,
  HeartPulse,
  Phone,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ClinicalMark from "@/assets/svg/ClinicalMark";
import { doctorsData } from "@/data/doctors-data";

interface RecommendedDoctor {
  id: string;
  name: string;
  specialty: string;
  fee: number;
  image: string;
  experience: string;
  rating: number;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  triage?: {
    urgency: "Routine" | "Urgent" | "High Priority";
    department: string;
    clinicalNote: string;
    recommendedDoctor: RecommendedDoctor;
  };
}

const samplePrompts = [
  {
    id: "cardio",
    department: "Cardiology",
    label: "Chest tightness & breathlessness",
    detail: "Sudden pressure or shortness of breath",
    query:
      "I have sudden chest tightness and shortness of breath when walking.",
    icon: HeartPulse,
  },
  {
    id: "pediatrics",
    department: "Pediatrics",
    label: "Child fever & persistent cough",
    detail: "102°F temperature lasting 2 days",
    query:
      "My 3-year-old child has 102°F fever with persistent cough for 2 days.",
    icon: Thermometer,
  },
  {
    id: "neurology",
    department: "Neurology",
    label: "Severe one-sided headache",
    detail: "Throbbing pain with light sensitivity",
    query:
      "Severe throbbing migraine on right side of head with sensitivity to light.",
    icon: Brain,
  },
  {
    id: "dermatology",
    department: "Dermatology",
    label: "Acute skin rash or irritation",
    detail: "Itchy red patches after medication",
    query:
      "I have red itchy rash spreading over my arms and neck after medication.",
    icon: Activity,
  },
];

function formatDoctor(doc: (typeof doctorsData)[number]): RecommendedDoctor {
  return {
    id: doc.id,
    name: doc.name,
    specialty: doc.specialty,
    fee: doc.fee,
    image: doc.image,
    experience: doc.totalExperience,
    rating: doc.rating,
  };
}

function getUrgencyStyle(urgency: "Routine" | "Urgent" | "High Priority") {
  if (urgency === "High Priority") {
    return {
      badge: "bg-rose-50 text-rose-700 border-rose-200/80",
      dot: "bg-rose-500",
    };
  }
  if (urgency === "Urgent") {
    return {
      badge: "bg-amber-50 text-amber-800 border-amber-200/80",
      dot: "bg-amber-500",
    };
  }
  return {
    badge: "bg-teal-50 text-teal-800 border-teal-200/80",
    dot: "bg-teal-600",
  };
}

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Scroll only inside the chat panel instead of jumping the entire page
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll chat container when messages update
  useEffect(() => {
    const container = chatScrollRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages.length, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend ?? inputText).trim();
    if (!query || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const lower = query.toLowerCase();
      let triageData: ChatMessage["triage"];
      let replyText = "";

      if (
        lower.includes("chest") ||
        lower.includes("heart") ||
        lower.includes("বুকে") ||
        lower.includes("শ্বাসকষ্ট") ||
        lower.includes("breath")
      ) {
        const doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("cardio"),
          ) || doctorsData[2];
        triageData = {
          urgency: "High Priority",
          department: "Cardiology",
          clinicalNote:
            "Chest tightness accompanied by shortness of breath warrants prompt cardiovascular assessment. Consider an immediate ECG, vitals check, and cardiology review. Seek emergency care if pain radiates or worsens.",
          recommendedDoctor: formatDoctor(doc),
        };
        replyText =
          "These symptoms may indicate cardiovascular strain and should be evaluated promptly. Here is your clinical triage summary and matched specialist.";
      } else if (
        lower.includes("child") ||
        lower.includes("baby") ||
        lower.includes("বাচ্চা") ||
        lower.includes("শিশু") ||
        lower.includes("fever") ||
        lower.includes("জ্বর")
      ) {
        const doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("pediatr"),
          ) || doctorsData[1];
        triageData = {
          urgency: "Urgent",
          department: "Pediatrics",
          clinicalNote:
            "Persistent high fever with cough in young children requires timely pediatric evaluation to manage temperature safely, check hydration, and rule out respiratory infection.",
          recommendedDoctor: formatDoctor(doc),
        };
        replyText =
          "I have reviewed the pediatric symptoms described. Please find the recommended care pathway and available specialist below.";
      } else if (
        lower.includes("headache") ||
        lower.includes("migraine") ||
        lower.includes("মাথা") ||
        lower.includes("dizzy") ||
        lower.includes("neuro")
      ) {
        const doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("neuro"),
          ) || doctorsData[4];
        triageData = {
          urgency: "Routine",
          department: "Neurology",
          clinicalNote:
            "One-sided throbbing pain with light sensitivity commonly aligns with acute migraine. Rest in a quiet, dark room, stay hydrated, and consult a neurologist for targeted relief.",
          recommendedDoctor: formatDoctor(doc),
        };
        replyText =
          "Your description matches common neurological headache patterns. Below is the recommended department and specialist match.";
      } else if (
        lower.includes("skin") ||
        lower.includes("rash") ||
        lower.includes("ত্বক") ||
        lower.includes("চুলকানি") ||
        lower.includes("itch") ||
        lower.includes("allergy")
      ) {
        const doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("dermat"),
          ) || doctorsData[0];
        triageData = {
          urgency: "Routine",
          department: "Dermatology",
          clinicalNote:
            "Sudden itching or spreading rash following medication may indicate allergic dermatitis or a drug reaction. Avoid scratching and consult a dermatologist promptly; seek urgent care if swelling affects breathing.",
          recommendedDoctor: formatDoctor(doc),
        };
        replyText =
          "I have completed an initial dermatological assessment. Here is the recommended specialty and available consultant.";
      } else {
        const doc =
          doctorsData.find((d) =>
            d.specialty.toLowerCase().includes("internal"),
          ) || doctorsData[6];
        triageData = {
          urgency: "Routine",
          department: "Internal Medicine",
          clinicalNote:
            "An initial consultation with an internal medicine physician is recommended for thorough clinical history, vital signs evaluation, and targeted diagnostic guidance.",
          recommendedDoctor: formatDoctor(doc),
        };
        replyText =
          "Thank you for sharing those details. Below is the suggested department and matched physician for your consultation.";
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        triage: triageData,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 750);
  };

  const handleClearChat = () => {
    setMessages([]);
    setInputText("");
    setIsTyping(false);
  };

  const hasConversation = messages.length > 0;

  return (
    <div className="w-full min-h-[calc(100vh-7rem)] bg-[#071a2b] text-white py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Rail: Identity, Clinical Notice & Quick Prompts */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-[#0d263e] rounded-2xl border border-white/10 p-6 shadow-xl space-y-5">
              {/* Brand Emblem & Title */}
              <div className="flex items-start gap-3.5">
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#0284c7] text-white flex items-center justify-center shadow-xs">
                    <ClinicalMark className="w-6 h-6" />
                  </div>
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#14b8a6] ring-2 ring-[#0d263e]"
                    title="Available"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-[17px] font-semibold tracking-tight text-white leading-tight">
                      Sync Care Triage
                    </h1>
                    <span className="px-1.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-[10px] font-semibold text-white/80">
                      v2.4
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#14b8a6] mt-1">
                    Symptom guidance &amp; specialist match
                  </p>
                  <p className="text-xs text-white/65 mt-0.5 leading-relaxed">
                    Structured clinical intake in English or বাংলা.
                  </p>
                </div>
              </div>

              {/* Service Metadata */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl bg-[#091d31] border border-white/10 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/60">
                    <Clock className="w-3.5 h-3.5 text-[#14b8a6]" />
                    <span>Availability</span>
                  </div>
                  <p className="text-xs font-semibold text-white mt-1">
                    24/7 Instant
                  </p>
                </div>
                <div className="rounded-xl bg-[#091d31] border border-white/10 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/60">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#14b8a6]" />
                    <span>Privacy</span>
                  </div>
                  <p className="text-xs font-semibold text-white mt-1">
                    HIPAA Protected
                  </p>
                </div>
              </div>

              {/* Understated Editorial Medical Notice */}
              <div className="border-l-2 border-[#14b8a6] bg-[#091d31] pl-3.5 pr-3 py-3 rounded-r-xl space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#14b8a6]">
                  Clinical Notice
                </p>
                <p className="text-xs leading-relaxed text-white/75">
                  This assistant offers preliminary triage and specialty
                  recommendations only. For emergencies, contact our 24/7 desk
                  immediately.
                </p>
                <a
                  href="tel:+8801700000000"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14b8a6] hover:text-white pt-0.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>+880 1700-000000</span>
                </a>
              </div>
            </div>

            {/* Common Symptom Starters */}
            <div className="bg-[#0d263e] rounded-2xl border border-white/10 p-5 shadow-xl">
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#14b8a6] mb-3 px-1">
                Common Symptoms
              </h2>
              <div className="divide-y divide-white/10">
                {samplePrompts.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSendMessage(item.query)}
                      disabled={isTyping}
                      className="w-full py-3 px-2 -mx-2 rounded-xl hover:bg-white/5 text-left transition-colors group flex items-center justify-between gap-3 cursor-pointer disabled:opacity-50"
                      style={{ width: "calc(100% + 1rem)" }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#091d31] border border-white/10 text-white/75 group-hover:bg-[#14b8a6]/20 group-hover:text-[#14b8a6] group-hover:border-[#14b8a6]/40 flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-white/90 group-hover:text-white truncate">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-white/50">
                            {item.department}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-white/35 group-hover:text-[#14b8a6] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Main Consultation Console */}
          <section className="lg:col-span-8 bg-[#0d263e] rounded-2xl border border-white/10 shadow-xl flex flex-col h-[640px] sm:h-[680px] overflow-hidden">
            {/* Console Header */}
            <header className="px-5 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#091d31] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#14b8a6]/15 border border-[#14b8a6]/35 text-[#14b8a6] flex items-center justify-center shrink-0">
                  <ClinicalMark className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white tracking-tight">
                    Clinical Consultation
                  </h2>
                  <div className="flex items-center gap-1.5 text-[11px] text-white/65 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6]" />
                    <span>Triage desk ready</span>
                    <span className="text-white/30">&bull;</span>
                    <span>EN / বাংলা</span>
                  </div>
                </div>
              </div>

              {hasConversation && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Start a new session"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">New session</span>
                </button>
              )}
            </header>

            {/* Body: Welcome State or Conversation Thread */}
            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 bg-[#0a2036]"
            >
              {!hasConversation ? (
                <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0284c7] text-white flex items-center justify-center shadow-sm mb-5">
                    <ClinicalMark className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    How can we help you today?
                  </h3>
                  <p className="text-xs sm:text-sm text-white/65 mt-2 max-w-md leading-relaxed">
                    Share your symptoms in English or বাংলা to receive a
                    structured urgency note and get matched with a verified
                    specialist.
                  </p>

                  {/* 2x2 Interactive Starter Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-7 text-left">
                    {samplePrompts.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSendMessage(item.query)}
                          className="group p-4 rounded-xl bg-[#0d263e] border border-white/10 hover:border-[#14b8a6]/60 hover:bg-[#11314f] transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="w-8 h-8 rounded-lg bg-[#091d31] border border-white/10 group-hover:bg-[#14b8a6]/20 group-hover:border-[#14b8a6]/40 text-white/75 group-hover:text-[#14b8a6] flex items-center justify-center transition-colors">
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-white/45 group-hover:text-[#14b8a6] transition-colors">
                              {item.department}
                            </span>
                          </div>
                          <p className="text-[13px] font-semibold text-white">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-white/60 mt-0.5 leading-snug">
                            {item.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Subtle 3-step workflow strip */}
                  <div className="mt-7 pt-5 border-t border-white/10 w-full flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-medium text-white/60">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-[#14b8a6]/20 text-[#14b8a6] flex items-center justify-center text-[10px] font-semibold">
                        1
                      </span>
                      Describe symptoms
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-[#14b8a6]/20 text-[#14b8a6] flex items-center justify-center text-[10px] font-semibold">
                        2
                      </span>
                      Urgency assessment
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-[#14b8a6]/20 text-[#14b8a6] flex items-center justify-center text-[10px] font-semibold">
                        3
                      </span>
                      Book specialist
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {messages.map((msg) => {
                    const isUser = msg.sender === "user";
                    const urgencyStyle = msg.triage
                      ? getUrgencyStyle(msg.triage.urgency)
                      : null;

                    return (
                      <div
                        key={msg.id}
                        className={`flex items-start gap-3 ${
                          isUser ? "flex-row-reverse" : "flex-row"
                        }`}
                      >
                        {/* Minimal Avatar */}
                        <div
                          className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mt-0.5 ${
                            isUser
                              ? "bg-[#14b8a6] text-[#071a2b]"
                              : "bg-[#0284c7] text-white"
                          }`}
                        >
                          {isUser ? (
                            <User className="w-4 h-4" />
                          ) : (
                            <ClinicalMark className="w-4 h-4" />
                          )}
                        </div>

                        {/* Message Bubble */}
                        <div
                          className={`max-w-[85%] sm:max-w-[78%] space-y-1.5 ${
                            isUser ? "items-end" : "items-start"
                          }`}
                        >
                          <div
                            className={`rounded-2xl px-4 py-3.5 text-[13px] sm:text-sm leading-relaxed ${
                              isUser
                                ? "bg-[#0284c7] text-white rounded-tr-sm shadow-xs"
                                : "bg-[#0d263e] text-white/90 rounded-tl-sm border border-white/10"
                            }`}
                          >
                            <p className="whitespace-pre-wrap">{msg.text}</p>

                            {/* Structured Clinical Assessment */}
                            {msg.triage && urgencyStyle && (
                              <div className="mt-4 pt-3.5 border-t border-white/10 space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                                    <Stethoscope className="w-3.5 h-3.5 text-[#14b8a6]" />
                                    <span>{msg.triage.department}</span>
                                  </span>

                                  <span
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${urgencyStyle.badge}`}
                                  >
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${urgencyStyle.dot}`}
                                    />
                                    {msg.triage.urgency}
                                  </span>
                                </div>

                                <p className="text-xs leading-relaxed text-white/80 bg-[#091d31] p-3.5 rounded-xl border border-white/10">
                                  {msg.triage.clinicalNote}
                                </p>

                                {/* Matched Doctor Card */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#091d31] border border-[#14b8a6]/30 hover:border-[#14b8a6]/60 transition-colors">
                                  <div className="flex items-center gap-3 min-w-0">
                                    <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-white/15">
                                      <Image
                                        src={msg.triage.recommendedDoctor.image}
                                        alt={msg.triage.recommendedDoctor.name}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                      />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-xs sm:text-[13px] font-semibold text-white truncate">
                                        {msg.triage.recommendedDoctor.name}
                                      </p>
                                      <p className="text-[11px] text-white/65 mt-0.5">
                                        {msg.triage.recommendedDoctor.specialty}{" "}
                                        &bull;{" "}
                                        {
                                          msg.triage.recommendedDoctor
                                            .experience
                                        }{" "}
                                        &bull;{" "}
                                        <span className="font-semibold text-[#14b8a6]">
                                          ৳ {msg.triage.recommendedDoctor.fee}
                                        </span>
                                      </p>
                                    </div>
                                  </div>

                                  <Link
                                    href={`/doctors/${msg.triage.recommendedDoctor.id}`}
                                    className="inline-flex items-center justify-center gap-1 px-3.5 py-2 bg-[#0284c7] hover:bg-[#0d9488] text-white text-xs font-semibold rounded-lg transition-colors shrink-0"
                                  >
                                    <span>Book</span>
                                    <ChevronRight className="w-3.5 h-3.5" />
                                  </Link>
                                </div>
                              </div>
                            )}
                          </div>

                          <p
                            className={`text-[10px] text-white/45 px-1 ${
                              isUser ? "text-right" : "text-left"
                            }`}
                          >
                            {msg.timestamp}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {isTyping && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#0284c7] text-white flex items-center justify-center shrink-0">
                        <ClinicalMark className="w-4 h-4" />
                      </div>
                      <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-[#0d263e] border border-white/10 inline-flex items-center gap-2 text-xs text-white/75">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6] animate-bounce" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6] animate-bounce [animation-delay:0.15s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6] animate-bounce [animation-delay:0.3s]" />
                        </span>
                        <span>Reviewing symptoms...</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Composer */}
            <footer className="px-4 sm:px-6 pt-3.5 pb-4 border-t border-white/10 bg-[#091d31] shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2 p-1.5 pl-4 rounded-xl bg-[#0d263e] border border-white/15 focus-within:border-[#14b8a6] focus-within:ring-2 focus-within:ring-[#14b8a6]/25 transition-all"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Describe symptoms in English or বাংলা..."
                  className="flex-1 bg-transparent py-2 text-xs sm:text-sm text-white placeholder:text-white/45 outline-none min-w-0"
                />

                <button
                  type="submit"
                  disabled={!inputText.trim() || isTyping}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0284c7] hover:bg-[#0d9488] disabled:bg-white/10 disabled:text-white/35 text-white transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </form>
              <p className="text-[10px] text-white/45 text-center mt-2.5">
                Sync Care Triage supports preliminary guidance and does not
                replace emergency medical care.
              </p>
            </footer>
          </section>
        </div>
      </div>
    </div>
  );
}
