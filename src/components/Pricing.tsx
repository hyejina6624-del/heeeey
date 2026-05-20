import { useState } from "react";
import { motion } from "motion/react";
import { Check, ShieldCheck, Zap, ArrowRight, HelpCircle, Flame } from "lucide-react";

interface Plan {
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  popular: boolean;
  cta: string;
  benefits: string[];
}

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  const plans: Plan[] = [
    {
      name: "Dreelio Basic",
      description: "Ideal for fresh freelance beginners launching their first service scopes.",
      monthlyPrice: 0,
      annualPrice: 0,
      popular: false,
      cta: "Get started for free",
      benefits: [
        "1 active client space",
        "Unlimited professional invoice creation",
        "Standard local timesheet tracker clock",
        "Basic manual eSignature templates",
        "Direct self-checkout payment wiring"
      ]
    },
    {
      name: "Premium Freelancer",
      description: "Perfect for busy modern design developers aiming to scale like agencies.",
      monthlyPrice: 39,
      annualPrice: 29, // 29/mo billed as 348 Y
      popular: true,
      cta: "Try Freelancer free",
      benefits: [
        "Unlimited client spaces",
        "Full Client Portal customization",
        "Removing standard Dreelio watermarks",
        "Auto overdue invoicing reminders",
        "Connecting Slack & Stripe ecosystems",
        "Tax ledger tracking with export support",
        "Premium SLA secure hosting vaults"
      ]
    },
    {
      name: "Pro Agency",
      description: "Perfect for agencies, multi-person studios, and boutique software squads.",
      monthlyPrice: 99,
      annualPrice: 79, // 79/mo billed as 948 Y
      popular: false,
      cta: "Join Pro Agency",
      benefits: [
        "Everything inside Premium",
        "Up to 5 team member accounts included",
        "Unified agency earnings dashboards",
        "Advanced custom API schema endpoints",
        "Dedicated account optimization coach",
        "Custom billing domains (e.g., portals.yourname.com)"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#f8fafc] overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1.5 rounded-full inline-flex items-center space-x-1.5 mb-2">
            <span>Simple plans for serious work</span> <span className="opacity-70 text-[10px] ml-1">/ 진지한 작업을 위한 심플한 요금제</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4 mb-5">
            Pricing built to scale with you
            <span className="block text-2xl sm:text-3xl mt-2 text-slate-700">당신의 성장에 맞춰 확장되는 가격</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg">
            신용카드가 필요 없습니다. 무료 기본 요금제로 시작하거나 모든 기능이 활성화된 프리미엄 요금제를 14일 동안 사용해 보세요.
          </p>

          {/* Billing cycle slider button style */}
          <div className="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200 mt-8 shadow-sm">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex flex-col items-center ${
                billingCycle === "monthly" 
                  ? "bg-white text-slate-950 shadow-xs" 
                  : "text-slate-550 hover:text-slate-800"
              }`}
            >
              <span>Billed Monthly</span>
              <span className="text-[9px] font-normal opacity-80">매월 결제</span>
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`relative px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
                billingCycle === "annual" 
                  ? "bg-white text-slate-950 shadow-xs" 
                  : "text-slate-550 hover:text-slate-800"
              }`}
            >
              <div className="flex flex-col items-start pr-1">
                <span>Billed Annually</span>
                <span className="text-[9px] font-normal opacity-80">연간 결제</span>
              </div>
              <span className="bg-brand-500 text-white text-[9px] font-mono px-1.5 py-0.5 rounded-md font-extrabold animate-pulse whitespace-nowrap">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing columns grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((p) => {
            const price = billingCycle === "annual" ? p.annualPrice : p.monthlyPrice;
            const savings = (p.monthlyPrice - p.annualPrice) * 12;

            return (
              <div
                key={p.name}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  p.popular 
                    ? "bg-white border-2 border-brand-500 shadow-xl md:-translate-y-3 z-10" 
                    : "bg-white border border-slate-200/60 shadow-xs hover:border-slate-350"
                }`}
              >
                {/* Popular Badge indicator */}
                {p.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-linear-to-r from-brand-600 to-brand-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                    <Flame className="w-3.5 h-3.5 fill-current" />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase tracking-widest font-mono mb-2">
                    {p.name}
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed min-h-[40px] mb-6">
                    {p.description}
                  </p>

                  {/* Pricing displays */}
                  <div className="flex items-baseline mb-6">
                    <span className="text-4xl sm:text-5xl font-extrabold text-slate-950 font-display">
                      ${price}
                    </span>
                    <span className="text-slate-400 text-sm font-semibold ml-2">
                      / month
                    </span>
                  </div>

                  {/* Annual savings notifier */}
                  {billingCycle === "annual" && price > 0 && (
                    <div className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold px-3 py-1.5 rounded-xl mb-6 inline-block">
                      Billed annually (Saves ${savings} every cycle)
                    </div>
                  )}

                  {/* Divider line */}
                  <div className="border-t border-slate-100 my-4" />

                  {/* Benefits stack checklist */}
                  <ul className="space-y-3 pt-2">
                    {p.benefits.map((b) => (
                      <li key={b} className="flex items-start space-x-2.5 text-xs text-slate-600 font-medium">
                        <Check className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  {/* Action button styled according to importance */}
                  <button
                    className={`w-full py-3.5 rounded-2xl font-bold text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                      p.popular
                        ? "bg-slate-950 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900"
                    }`}
                  >
                    <span>{p.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fine-print guarantee indicator below table */}
        <div className="text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-450 font-medium">
          <div className="flex items-center space-x-1">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span>Risk-Free 14-Day Free Trial</span>
          </div>
          <span className="hidden sm:inline-block">•</span>
          <div>Secure payments routed through bank-grade Stripe integrations</div>
          <span className="hidden sm:inline-block">•</span>
          <div>No setup costs or contractual lockouts - cancel freely anytime</div>
        </div>

      </div>
    </section>
  );
}
