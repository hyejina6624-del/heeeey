import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MessageSquare, Quote, Star, Info } from "lucide-react";
import { Testimonial, FAQItem } from "../types";

export default function TestimonialsFAQ() {
  const [activeCategory, setActiveCategory] = useState<"All" | "Developer" | "Designer" | "Agency">("All");
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);

  const testimonials: Testimonial[] = [
    {
      quote: "We used to duct-tape together Typeform, Google Drive, and separate invoicing logs. Dreelio completely unified our pipeline. The client portal customization alone secured two premium agency retainers last month.",
      author: "Hana Takahashi",
      role: "Lead Creative Partner",
      company: "Tokyo Design Loop",
      category: "Agency",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
    },
    {
      quote: "Before Dreelio, my billable time tracking was mostly guesses in notes apps. The live tracker counts hours perfectly and hooks directly to recurring stripe invoices. I got paid in under 24 hours on my latest milestone draft.",
      author: "Marc Verhoeven",
      role: "Freelance React Architect",
      company: "SaaS Blueprint",
      category: "Developer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    {
      quote: "As a boutique freelancer, matching my client folders and invoicing interfaces to their specific colors makes me look so professional. Clients love getting direct checkout options instantly in their inbox.",
      author: "Sofia Rostova",
      role: "UX/UI Brand Consultant",
      company: "Studio Rostova",
      category: "Designer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
      quote: "We manage over 15 active developers and designers through unified boards. The contract templates and automated overdue reminders saves our studio more than 15 admin hours every month. A complete game changer.",
      author: "Jonathan Miller",
      role: "Studio Director",
      company: "Carbon & Clay",
      category: "Agency",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
    }
  ];

  const faqs: FAQItem[] = [
    {
      question: "How exactly do Client Portals work? Do they need to create a Dreelio account?",
      answer: "No! Your clients never need to register or maintain an account. When you generate a space, they receive a secure, tokenized URL directly via email. Clicking it loads their branded portal instantly to wire payments, download timesheets, and review creative files."
    },
    {
      question: "Are payment setups secured? Do you charge commissions on invoices?",
      answer: "Dreelio charges 0% commissions on any paid invoices or retainers. We link directly to your personal Stripe or bank router, meaning all funds flow straight to your business with only Stripe's standard raw card processing fee applying."
    },
    {
      question: "Can I use custom domain naming for client portals?",
      answer: "Yes! Pro Agency plan administrators can map custom CNAMES directly in the portal setting panel (e.g. portals.yourdomain.com) for unified, white-label client operations."
    },
    {
      question: "What is your refund policy or setup commitment?",
      answer: "All premium configurations start on a 14-day fully-featured trial. You can downgrade, upgrade, or cancel your account with one click directly in your settings tab. There are absolutely no locked contracts."
    }
  ];

  const filteredTestimonials = activeCategory === "All"
    ? testimonials
    : testimonials.filter(t => t.category === activeCategory);

  return (
    <section id="faq" className="py-20 md:py-28 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonials Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1.5 rounded-full inline-block">
            Proven by top performers <span className="text-[10px] opacity-70 ml-1 font-normal font-sans">/ 최고 성과자들에 의해 검증됨</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4 mb-4">
            Hear from our community
            <span className="block text-2xl sm:text-3xl mt-2 text-slate-700">커뮤니티의 이야기를 들어보세요</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            프리랜서와 부티크 디자인 스튜디오가 Dreelio를 통해 어떻게 일상 업무를 처리하고 표준 전환율을 높이는지 확인하세요.
          </p>

          {/* Testimonial Filter Toggles */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {(["All", "Developer", "Designer", "Agency"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4.5 py-1.5 text-xs font-bold rounded-full transition-all border cursor-pointer ${
                  activeCategory === cat
                    ? "bg-slate-950 border-slate-950 text-white"
                    : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900"
                }`}
              >
                {cat === "All" ? "Show All" : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonial Cards Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-24">
          <AnimatePresence mode="popLayout">
            {filteredTestimonials.map((t) => (
              <motion.div
                key={t.author}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-150 relative flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-slate-700 italic font-medium leading-relaxed relative">
                    <Quote className="w-10 h-10 text-brand-500/10 absolute -top-4 -left-3 pointer-events-none" />
                    "{t.quote}"
                  </blockquote>
                </div>

                <div className="flex items-center space-x-3.5 mt-6 pt-4 border-t border-slate-200/60">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900 block">{t.author}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {t.role} at <span className="text-brand-650 font-semibold">{t.company}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ================= Accordion FAQ Section ================= */}
        <div className="max-w-3xl mx-auto border-t border-slate-100 pt-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-brand-600 block uppercase tracking-wider font-mono">
              Got Questions? <span className="font-sans font-normal ml-1 opacity-70 text-[9px]">질문이 있으신가요?</span>
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 flex flex-col items-center">
              <span>Frequently Asked Questions</span>
              <span className="text-xl sm:text-2xl mt-1 text-slate-700">자주 묻는 질문</span>
            </h3>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between text-slate-800 focus:outline-hidden cursor-pointer"
                  >
                    <span className="font-bold text-sm sm:text-base text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform duration-350 ${
                        isOpen ? "transform rotate-180 text-brand-600" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, cubicBezier: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-150 bg-white/50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Assistant Info Banner */}
          <div className="mt-8 p-4 bg-brand-50 border border-brand-100 rounded-2xl flex items-start space-x-3 text-brand-850">
            <Info className="w-5 h-5 text-brand-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs leading-relaxed font-semibold">
              원하는 답변을 찾지 못하셨나요? 디지털 프리랜스 코치 어시스턴트가 설정 질문에 답해 드립니다. 직접 <span className="underline cursor-pointer hover:text-brand-900">support@dreelio.com</span>으로 이메일을 보내주세요.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
