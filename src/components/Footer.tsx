import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Send, Globe, CheckCircle2, CloudRain } from "lucide-react";

export default function Footer() {
  const [emailSub, setEmailSub] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCtaSubscribed, setIsCtaSubscribed] = useState(false);
  const [ctaEmail, setCtaEmail] = useState("");

  const handleCtaSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ctaEmail) return;
    setIsCtaSubscribed(true);
    setCtaEmail("");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub) return;
    setIsSubmitted(true);
    setEmailSub("");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 relative z-15 overflow-hidden border-t border-slate-900">
      
      {/* Decorative cloud shapes in footer for visual brand alignment */}
      <div className="absolute top-0 left-[-10%] w-[50%] h-[300px] bg-brand-500/10 blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-[-1s0%] w-[40%] h-[250px] bg-orange-400/5 blur-3xl pointer-events-none" />

      {/* ================= STUNNING CALL TO ACTION CONVERSION CARD ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-20">
        
        <div className="relative rounded-[32px] bg-linear-to-b from-brand-600/90 to-brand-700/95 border border-brand-500/30 p-8 sm:p-12 md:p-16 text-center shadow-2xl overflow-hidden mb-20">
          
          {/* Cloud elements inside card */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute -top-10 -left-10 w-44 h-24 opacity-15 animate-float pointer-events-none">
            <svg viewBox="0 0 100 60" fill="currentColor" className="text-white">
              <path d="M10,40 Q10,20 30,20 Q40,15 55,25 Q70,10 85,25 Q95,25 95,45 Q95,55 85,55 L20,55 Q10,55 10,40 Z" />
            </svg>
          </div>

          <div className="absolute -bottom-10 -right-10 w-52 h-28 opacity-15 animate-float-slow pointer-events-none">
            <svg viewBox="0 0 100 60" fill="currentColor" className="text-white">
              <path d="M10,40 Q10,20 30,20 Q40,15 55,25 Q70,10 85,25 Q95,25 95,45 Q95,55 85,55 L20,55 Q10,55 10,40 Z" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold text-white tracking-wide border border-white/10 uppercase">
              <Sparkles className="w-3.5 h-3.5 fill-current pr-0.5" /> 14-day free premium trial <span className="text-[10px] opacity-70 ml-1 lowercase">/ 14일 무료 프리미엄 체험</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Ready to run your freelance business on gears?
              <span className="block text-2xl sm:text-3xl mt-2 text-white/90">프리랜스 비즈니스를 완벽하게 운영할 준비가 되셨나요?</span>
            </h2>
            <p className="text-slate-100 text-sm sm:text-base opacity-90 max-w-lg mx-auto leading-relaxed">
              신용카드가 필요 없습니다. 로그, 포트폴리오, 결제 장부를 즉시 동기화하세요. 2분 안에 설정할 수 있습니다.
            </p>

            {/* Newsletter input inside call to action */}
            {!isCtaSubscribed ? (
              <form onSubmit={handleCtaSubscribe} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto pt-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your professional email..."
                  value={ctaEmail}
                  onChange={(e) => setCtaEmail(e.target.value)}
                  className="w-full px-4.5 py-3.5 text-xs font-medium rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 focus:outline-hidden focus:border-white/50 focus:bg-white/15 placeholder-white/60 font-medium"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white text-brand-700 font-bold text-xs hover:bg-slate-50 transition-all select-none cursor-pointer flex items-center justify-center space-x-1.5 shadow-lg"
                >
                  <div className="flex flex-col items-start pr-1">
                    <span>Start Free Trial</span>
                    <span className="text-[9px] font-normal opacity-80 mt-0.5">무료 체험 시작</span>
                  </div>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-white/15 border border-white/20 rounded-2xl max-w-md mx-auto flex items-center justify-center space-x-2.5 text-white"
              >
                <CheckCircle2 className="w-5 h-5 text-white fill-current/15" />
                <span className="text-xs font-bold font-mono uppercase tracking-wider">Welcome! Sending verification invitation email.</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* ================= Structured corporate linkages ================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-900 pb-16">
          
          {/* Logo column (Span 4) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-650 text-white font-display font-extrabold text-sm shadow">
                D
              </div>
              <span className="font-display font-bold text-lg text-white">Dreelio.</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              고수익 비즈니스 모델을 목표로 하는 개발자, 디자이너, 및 스튜디오 운영자를 위해 제작된 올인원 프리랜스 관리 제품군입니다.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <span className="text-xs text-slate-550 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" /> Language: English (Global)
              </span>
            </div>
          </div>

          {/* Product linkage links (Span 2) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Product</h4>
            <ul className="space-y-2 text-xs text-slate-450">
              <li><a href="#features" className="hover:text-white transition-colors">Client spaces</a></li>
              <li><a href="#sandbox" className="hover:text-white transition-colors">Timesheet logger</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Earnings planner</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Premium plans</a></li>
            </ul>
          </div>

          {/* Company links (Span 2) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Company</h4>
            <ul className="space-y-2 text-xs text-slate-450">
              <li><a href="#faq" className="hover:text-white transition-colors">Freelancer blogs</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Customer stories</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">We are hiring</a></li>
              <li><span className="text-slate-650 cursor-pointer">Brand assets</span></li>
            </ul>
          </div>

          {/* Newsletter sidebar widget (Span 4) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Stay in the loop</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              5,000명 이상의 최고 성과자들과 함께하세요. 주말 뉴스레터를 구독하고 비즈니스 최적화 전술을 받아보세요.
            </p>

            {!isSubmitted ? (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-hidden focus:border-brand-500"
                />
                <button
                  type="submit"
                  className="px-3 rounded-xl bg-brand-600 text-white hover:bg-brand-500 transition-colors cursor-pointer flex items-center justify-center shadow"
                  title="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/20 p-2.5 rounded-xl flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Subscribed! Check your inbox for updates.</span>
              </div>
            )}
          </div>

        </div>

        {/* ================= Copyright details ================= */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-550 font-medium">
          <p>© {currentYear} Dreelio Corp. All rights reserved. Built for independent craftspeople.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0 font-mono">
            <span className="hover:text-white cursor-pointer hover:underline">Privacy policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer hover:underline">Terms of service</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer hover:underline">Security protocols</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
