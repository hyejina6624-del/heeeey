import { useState } from "react";
import { motion } from "motion/react";
import { 
  Calculator, 
  DollarSign, 
  PiggyBank, 
  TrendingUp, 
  HelpCircle, 
  Percent, 
  Briefcase, 
  ShieldAlert, 
  TrendingDown,
  Info 
} from "lucide-react";

interface Niche {
  label: string;
  defaultRate: number;
  description: string;
}

export default function FinanceCalculator() {
  const niches: Niche[] = [
    { label: "Software Engineer", defaultRate: 110, description: "Technical architecture & API builds" },
    { label: "Product Designer", defaultRate: 85, description: "Prototyping, mock UI & UX retainers" },
    { label: "Content Consultant", defaultRate: 70, description: "Marketing copywriting & brand blogs" },
    { label: "Growth Marketer", defaultRate: 95, description: "Ad campaigns & conversion funnel design" },
    { label: "Video Editor", defaultRate: 60, description: "Commercial assets & creative motion" }
  ];

  const [selectedNiche, setSelectedNiche] = useState<number>(0);
  const [hourlyRate, setHourlyRate] = useState<number>(niches[0].defaultRate);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(30);
  const [taxRate, setTaxRate] = useState<number>(25); // percentage
  const [monthlyOverhead, setMonthlyOverhead] = useState<number>(450); // software, hardware, subscriptions

  const handleNicheChange = (nicheIndex: number) => {
    setSelectedNiche(nicheIndex);
    setHourlyRate(niches[nicheIndex].defaultRate);
  };

  // Calculations
  const weeklyGross = hourlyRate * hoursPerWeek;
  const monthlyGross = Math.round(weeklyGross * 4.33);
  const annualGross = weeklyGross * 52;
  
  const annualTaxAmount = Math.round(annualGross * (taxRate / 100));
  const annualOverhead = monthlyOverhead * 12;
  const annualNetProfit = Math.max(0, annualGross - annualTaxAmount - annualOverhead);
  const monthlyNet = Math.round(annualNetProfit / 12);
  
  const takeHomePercentage = annualGross > 0 ? Math.round((annualNetProfit / annualGross) * 100) : 0;
  const expensePercentage = annualGross > 0 ? Math.round((annualOverhead / annualGross) * 100) : 0;
  
  // Custom smart suggestions based on values
  const getOptimizerTips = () => {
    const tips = [];
    if (annualGross < 50000) {
      tips.push({
        title: "Productize Your Offerings",
        text: "At this revenue tier, switching from hourly billing to package-based or fixed value pricing can immediately boost your effective rate by 30-45%.",
        type: "warning"
      });
    } else if (annualGross >= 85000 && taxRate >= 22) {
      tips.push({
        title: "Evaluate S-Corp Election",
        text: "With gross earnings above $85,000, configuring an LLC with an S-Corp tax status allows you to save substantial self-employment taxes on dividend payouts.",
        type: "success"
      });
    }
    
    if (monthlyOverhead > 600) {
      tips.push({
        title: "Consolidate Subscription Overhead",
        text: "Your overhead is relatively high. Core operating hubs like Dreelio eliminate separate task tracking, retainer contract tools, and invoice templates, saving up to $150/mo.",
        type: "info"
      });
    }

    if (hoursPerWeek > 40) {
      tips.push({
        title: "Stabilize with Retainers",
        text: "Clocking over 40 hours increases fatigue. Convert your highest-value clients to multi-month UX/Dev retainers to cut hours while securing recurring baselines.",
        type: "retainer"
      });
    } else {
      tips.push({
        title: "Secure Retainer baselines",
        text: "With a balanced 20-35h work week, try shifting 1 client to a flat $3,000/mo retainer. This guarantees your minimum living costs are covered before you log a single hour.",
        type: "success"
      });
    }

    return tips;
  };

  return (
    <section id="calculator" className="py-20 md:py-28 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1.5 rounded-full inline-flex items-center space-x-1.5 mb-2">
              <span>Freelance Operating Simulator</span> <span className="opacity-70 text-[10px] ml-1">/ 프리랜스 운영 시뮬레이터</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4 mb-2">
              Optimize your business model
              <span className="block text-2xl sm:text-3xl mt-2 text-slate-700">비즈니스 모델을 최적화하세요</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              요금 인상을 계획하고, 세금 예산을 짜고, 마진을 시각화하세요. 산업 벤치마크를 토글하여 잠재적인 프리랜싱 수익을 즉시 확인해 보세요.
            </p>
          </div>
          
          <div className="lg:col-span-5 flex lg:justify-end">
            {/* Quick Badge */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center space-x-3 text-slate-700 w-full max-w-[340px]">
              <Calculator className="w-10 h-10 text-brand-600 flex-shrink-0" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Project Estimator <span className="font-normal font-sans ml-1 text-[9px] opacity-80 text-slate-400">프로젝트 예상기</span></span>
                <span className="text-xs font-semibold leading-relaxed block">안전하게 청구 가능한 목표를 계획할 수 있도록 설계되었습니다.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Simulator Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Panel: Sliders & Industry Presets (Grid span 5) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200/60 rounded-3xl p-6 space-y-6">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2.5">Industry Benchmark Presets <span className="font-normal font-sans ml-1 opacity-70 text-[10px]">산업 벤치마크 프리셋</span></span>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-2 gap-1.5">
                {niches.map((n, idx) => (
                  <button
                    key={n.label}
                    onClick={() => handleNicheChange(idx)}
                    className={`p-2 rounded-xl text-left transition-all border cursor-pointer ${
                      selectedNiche === idx 
                        ? "bg-white border-brand-500 shadow-sm" 
                        : "bg-slate-100/50 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-[11px] font-bold text-slate-900 block">{n.label}</span>
                    <span className="text-[9px] text-slate-450 font-mono block">${n.defaultRate}/hr baseline</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Divider lines */}
            <div className="border-t border-slate-200 my-4" />

            <div className="space-y-5">
              
              {/* Hourly Rate Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <span>Target Hourly Rate <span className="font-normal font-sans ml-1 text-[9px] opacity-70">목표 시간당 단가</span></span>
                  <span className="text-brand-600 text-sm font-extrabold font-mono">${hourlyRate} / hour</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="250"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full accent-brand-500 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-mono font-bold">
                  <span>$20/hr</span>
                  <span>$135/hr</span>
                  <span>$250/hr</span>
                </div>
              </div>

              {/* Weekly Hours Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <span>Billable Hours / Week <span className="font-normal font-sans ml-1 text-[9px] opacity-70">주당 청구 가능 시간</span></span>
                  <span className="text-brand-600 text-sm font-extrabold font-mono">{hoursPerWeek} hours</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="1"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-brand-500 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-mono font-bold">
                  <span>5h (Side project)</span>
                  <span>30h (Target)</span>
                  <span>60h (Overload)</span>
                </div>
              </div>

              {/* Tax estimation rate setter */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <span>Estimated Tax Rate Bracket <span className="font-normal font-sans ml-1 text-[9px] opacity-70">예상 세율 구간</span></span>
                  <span className="text-slate-900 text-xs font-extrabold font-mono">{taxRate}% average</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="1"
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value))}
                  className="w-full accent-brand-500 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-mono font-bold">
                  <span>10% (Low tier)</span>
                  <span>30% (Standard Self-Emp.)</span>
                  <span>50% (High tier EU/IRS)</span>
                </div>
              </div>

              {/* Operating Cost overhead slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <span>Monthly Business Overhead <span className="font-normal font-sans ml-1 text-[9px] opacity-70">월별 비즈니스 간접비</span></span>
                  <span className="text-slate-900 text-xs font-extrabold font-mono">${monthlyOverhead} / month</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  step="50"
                  value={monthlyOverhead}
                  onChange={(e) => setMonthlyOverhead(Number(e.target.value))}
                  className="w-full accent-brand-500 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[9px] text-slate-400 font-mono font-bold">
                  <span>$0 (Bootstrap)</span>
                  <span>$1,000 (Office)</span>
                  <span>$2,000 (Teams & Ads)</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Panel: Output breakdown and advice ledger (Grid span 7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Highlight boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="p-5 tracking-tight rounded-2xl bg-slate-950 text-white shadow-lg space-y-1 border border-slate-900">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Gross Annual Revenue</span>
                <span className="text-2xl font-extrabold font-mono text-white block">
                  ${annualGross.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-400 block font-semibold">
                  Gross: ${monthlyGross.toLocaleString()} / mo
                </span>
              </div>

              <div className="p-5 tracking-tight rounded-2xl bg-brand-50 text-brand-900 space-y-1 border border-brand-100">
                <span className="text-[9px] text-brand-600 font-bold uppercase tracking-wider block">Net Take-home Profit</span>
                <span className="text-2xl font-extrabold font-mono text-brand-600 block">
                  ${annualNetProfit.toLocaleString()}
                </span>
                <span className="text-[10px] text-brand-700 block font-semibold">
                  Net: ${monthlyNet.toLocaleString()} / mo
                </span>
              </div>

              <div className="p-5 tracking-tight rounded-2xl bg-emerald-50 text-emerald-900 space-y-1 border border-emerald-100">
                <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">Take-home Ratio</span>
                <span className="text-2xl font-extrabold font-mono text-emerald-600 block">
                  {takeHomePercentage}%
                </span>
                <span className="text-[10px] text-emerald-700 block font-semibold flex items-center gap-0.5">
                  <PiggyBank className="w-3.5 h-3.5" /> High margins
                </span>
              </div>

            </div>

            {/* Margin stacked bar visual diagram */}
            <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-3xl space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Business Cashflow Allocation <span className="font-normal font-sans ml-1 opacity-70 text-[10px]">비즈니스 현금 흐름 할당</span></h3>

              {annualGross > 0 ? (
                <div>
                  {/* Allocation Visual Bar Stack */}
                  <div className="h-6 w-full rounded-full overflow-hidden flex font-mono text-[9px] text-white font-extrabold">
                    <div 
                      className="bg-brand-500 h-full flex items-center justify-center transition-all duration-300 min-w-[20px]" 
                      style={{ width: `${takeHomePercentage}%` }}
                      title="Net Take-home"
                    >
                      {takeHomePercentage > 15 && `${takeHomePercentage}% Net`}
                    </div>
                    <div 
                      className="bg-red-400 h-full flex items-center justify-center transition-all duration-300 min-w-[20px]" 
                      style={{ width: `${taxRate}%` }}
                      title="Estimated Income Tax"
                    >
                      {taxRate > 15 && `${taxRate}% Taxes`}
                    </div>
                    <div 
                      className="bg-slate-400 h-full flex items-center justify-center transition-all duration-300 min-w-[20px]" 
                      style={{ width: `${expensePercentage}%` }}
                      title="Business overhead"
                    >
                      {expensePercentage > 15 && `${expensePercentage}% Cost`}
                    </div>
                    {/* Remaining/unallocated safeguard */}
                    {100 - takeHomePercentage - taxRate - expensePercentage > 0 && (
                      <div 
                        className="bg-slate-300 h-full flex items-center justify-center transition-all duration-300 grow" 
                        title="Unallocated buffer"
                      >
                      </div>
                    )}
                  </div>
                  
                  {/* Legend below bar */}
                  <div className="grid grid-cols-3 gap-2 text-[10px] pt-3 text-slate-500 font-medium">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                      <span>Net Profit: ${annualNetProfit.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span>U.S. / Int. IRS Tax: ${annualTaxAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 justify-end">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                      <span>Hardware & software: ${annualOverhead.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-slate-400 text-xs">Set hourly and target week rates to view cash distribution.</p>
              )}
            </div>

            {/* Smart Optimization Guidelines */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Dreelio AI Optimization Suggestions <span className="font-normal font-sans ml-1 opacity-70 text-[10px]">Dreelio AI 최적화 제안</span></span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {getOptimizerTips().map((tip, idx) => (
                  <div 
                    key={idx} 
                    className={`p-4 border rounded-2xl text-[11px] leading-relaxed transition-all space-y-1.5 ${
                      tip.type === "success" 
                        ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
                        : tip.type === "warning"
                        ? "bg-amber-50 border-amber-100 text-amber-800"
                        : "bg-brand-50 border-brand-100 text-brand-800"
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold text-xs uppercase">
                      {tip.type === "success" ? (
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Info className="w-4 h-4 text-brand-500" />
                      )}
                      <span>{tip.title}</span>
                    </div>
                    <p className="text-slate-600 font-medium">{tip.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
