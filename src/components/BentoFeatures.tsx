import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Palette, 
  Sparkles, 
  FileText, 
  Link2, 
  ArrowRight, 
  Check, 
  ChevronRight, 
  Eye, 
  Sun, 
  Moon, 
  Globe, 
  ShieldCheck, 
  RefreshCw 
} from "lucide-react";
import { ClientBranding } from "../types";

export default function BentoFeatures() {
  // Client branding state sandbox config
  const [branding, setBranding] = useState<ClientBranding>({
    accentColor: "#4a7dff", // brand blue
    lightMode: true,
    logoType: "star",
    logoText: "ACME Corp",
    hideWatermark: false
  });

  // App connections active state switches
  const [integrations, setIntegrations] = useState({
    stripe: true,
    notion: false,
    slack: true,
    gcal: false
  });

  // Selected legal contract template previewer
  const [contractTemplate, setContractTemplate] = useState<"nda" | "retainer" | "hourly">("retainer");

  const contractContents = {
    nda: {
      title: "Mutual Non-Disclosure Agreement",
      intro: "This Confidentiality Agreement is entered into between Freelancer and Client of ACME Corp on effective date of project kickoff.",
      points: [
        "Protects intellectual product ideas, mock code blueprints, and user records.",
        "Prohibits unauthorized third-party inspection for 12 months after termination.",
        "Governed by state laws where the freelancer maintains their primary studio."
      ],
      estimatedBilled: "$2,400 Retainer deposit"
    },
    retainer: {
      title: "Monthly Agency UX/UI Retainer Contract",
      intro: "This agreement outlines continuous creative services on a recurring schedule beginning on the first day of every cycle.",
      points: [
        "Agrees to supply 30 hours of product consultation and product layout monthly.",
        "Unused hours roll over by maximum 10% inside adjacent billing chapters.",
        "Requires written 14-day notice prior to renewing next retainer month."
      ],
      estimatedBilled: "$4,500/Month recurring"
    },
    hourly: {
      title: "Ad-hoc Development Services Master Agreement",
      intro: "Outlines technical infrastructure architecture build specifications and custom API integrations for the client product stack.",
      points: [
        "Billable hours calculated and clocked in 15 minute increments automatically.",
        "Weekly status summaries coupled to invoice timesheets delivered on Fridays.",
        "Source code repository license ownership passes to client upon full invoice compensation."
      ],
      estimatedBilled: "$120/Hour ad-hoc rate"
    }
  };

  const colors = [
    { name: "Brand Blue", hex: "#4a7dff" },
    { name: "Emerald Mint", hex: "#10b981" },
    { name: "Mystic Violet", hex: "#8b5cf6" },
    { name: "Deep Amber", hex: "#f59e0b" },
    { name: "Velvet Crimson", hex: "#ef4444" }
  ];

  return (
    <section id="sandbox" className="py-20 md:py-28 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1.5 rounded-full inline-flex items-center space-x-1.5">
            <span>Client Portal Customizer</span> <span className="opacity-70 text-[10px] ml-1">/ 클라이언트 포털 커스터마이징</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4 mb-5">
            Brand your customer portals live
            <span className="block text-2xl sm:text-3xl mt-2 text-slate-700">실시간으로 고객 포털을 브랜드화하세요</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg">
            Dreelio는 숨겨진 플랫폼으로 작동합니다. 로고, 주요 색상, 전체 반응형 지원을 통해 클라이언트를 위한 맞춤형 페이지를 만드세요. 샌드박스에서 아래 옵션을 수정해 보세요!
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Card 1 (Span 8): Interactive Customizer sandbox */}
          <div className="lg:col-span-8 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col md:grid md:grid-cols-12 gap-6 min-h-[460px]">
            
            {/* Control Panel (columns 5) */}
            <div className="md:col-span-5 space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-950 flex items-center space-x-2">
                  <Palette className="w-4.5 h-4.5 text-brand-500" />
                  <span>Branding Studio <span className="text-[10px] opacity-70 ml-1 font-normal font-sans">브랜딩 스튜디오</span></span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  클라이언트가 에셋에 접근할 때 볼 스타일을 작성합니다.
                </p>
              </div>

              {/* Accent selection */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Accent Brand Color</span>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setBranding({ ...branding, accentColor: c.hex })}
                      className="w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer relative"
                      style={{ 
                        backgroundColor: c.hex, 
                        borderColor: branding.accentColor === c.hex ? "#0f172a" : "rgba(255,255,255,0.2)"
                      }}
                      title={c.name}
                    >
                      {branding.accentColor === c.hex && (
                        <Check className="w-3.5 h-3.5 text-white stroke-[3.5]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logo icon customization */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Logo Icon Type</span>
                <div className="grid grid-cols-4 gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200/50">
                  {["star", "bolt", "diamond", "feather"].map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setBranding({ ...branding, logoType: icon as any })}
                      className={`py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                        branding.logoType === icon 
                          ? "bg-slate-900 text-white" 
                          : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input for company Name */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Company Name Badge</label>
                <input
                  type="text"
                  maxLength={16}
                  value={branding.logoText}
                  onChange={(e) => setBranding({ ...branding, logoText: e.target.value || "My Brand" })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 text-slate-800 border border-slate-200 focus:outline-hidden focus:border-slate-900 focus:bg-white font-medium"
                />
              </div>

              {/* Theme switch - Dark / Light */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700">Client Space Mode <span className="text-[9px] font-normal text-slate-500 ml-1">클라이언트 공간 모드</span></span>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setBranding({ ...branding, lightMode: true })}
                    className={`p-1.5 rounded-lg cursor-pointer ${branding.lightMode ? "bg-white text-slate-900 shadow-xs" : "text-slate-400"}`}
                  >
                    <Sun className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setBranding({ ...branding, lightMode: false })}
                    className={`p-1.5 rounded-lg cursor-pointer ${!branding.lightMode ? "bg-slate-900 text-white shadow-xs" : "text-slate-500"}`}
                  >
                    <Moon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Watermark toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-700 block">Hide Dreelio Branding <span className="text-[9px] font-normal text-slate-500 ml-1">브랜딩 숨기기</span></span>
                  <span className="text-[10px] text-slate-400">Removes helper credits from footer</span>
                </div>
                <button
                  onClick={() => setBranding({ ...branding, hideWatermark: !branding.hideWatermark })}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                    branding.hideWatermark ? "bg-slate-950" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                      branding.hideWatermark ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

            </div>

            {/* Simulated Live Branding View (columns 7) */}
            <div className="md:col-span-7 bg-[#f1f5f9] rounded-2xl p-4 flex flex-col justify-center items-center relative overflow-hidden group">
              <div className="absolute top-2 left-3 text-[9px] font-mono text-slate-400">Live Client Viewport Demo</div>
              
              {/* Dynamic Invoice Canvas block */}
              <div 
                className={`w-full max-w-[340px] rounded-xl border transition-all duration-300 p-5 ${
                  branding.lightMode 
                    ? "bg-white border-slate-200 text-slate-800 shadow-xl" 
                    : "bg-slate-950 border-slate-900 text-slate-200 shadow-2xl"
                }`}
              >
                {/* Custom Client Header based on State selection */}
                <div className="flex items-center justify-between mb-6 border-b pb-4 border-slate-100/10">
                  <div className="flex items-center space-x-1.5">
                    {/* Selected symbol type */}
                    <div 
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: branding.accentColor }}
                    >
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold font-display tracking-tight">{branding.logoText}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Inv #051</span>
                </div>

                {/* Invoice Core content */}
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Project Services</span>
                    <span className="text-xs font-bold">Creative Digital Strategy & Code blueprints</span>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Due Date</span>
                      <span className="text-xs font-semibold font-mono">June 14, 2026</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Balance Due</span>
                      <span className="text-lg font-extrabold font-mono text-slate-950 block" style={{ color: branding.accentColor }}>
                        $4,500
                      </span>
                    </div>
                  </div>

                  {/* Payment Button style synced to Accent brand color */}
                  <button 
                    className="w-full py-2.5 rounded-lg text-white font-semibold text-xs transition-transform duration-300 active:scale-95 cursor-pointer flex items-center justify-center space-x-1.5"
                    style={{ backgroundColor: branding.accentColor }}
                  >
                    <span>Proceed to Secure Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>

                {/* Watermark brand detail toggling */}
                {!branding.hideWatermark && (
                  <div className="text-center mt-4 border-t border-slate-100 pt-3 flex items-center justify-center space-x-1">
                    <span className="text-[9px] text-slate-400">Secured & processed by</span>
                    <span className="text-[9px] font-bold text-slate-900">Dreelio</span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Card 2 (Span 4): Smart Integrations controller */}
          <div className="lg:col-span-4 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-brand-600 block uppercase tracking-wider bg-brand-50 px-2 py-1 rounded inline-flex items-center space-x-1.5">
                  <span>Connected Core</span> <span className="opacity-70 text-[10px] ml-1">/ 핵심 연결</span>
                </span>
                <Link2 className="w-4.5 h-4.5 text-slate-400" />
              </div>
              <h3 className="text-base font-bold text-slate-900">20+ Instant integrations <span className="text-sm opacity-70 block mt-1 font-normal text-slate-700">20개 이상의 즉각적인 통합</span></h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                비즈니스 도구를 연결하세요. 장부 워크플로우, 채팅 템플릿, 계약 작업을 매끄럽게 동기화합니다.
              </p>

              {/* List of integration nodes with active animations */}
              <div className="space-y-3.5 mt-6">
                {[
                  { key: "stripe", title: "Stripe Finances", desc: "For secure ACH/Credit card wiring", color: "text-indigo-600" },
                  { key: "slack", title: "Slack workspace", desc: "Automate portal notification pings", color: "text-pink-500" },
                  { key: "notion", title: "Notion Documents", desc: "Keep task scopes organized", color: "text-slate-800" },
                  { key: "gcal", title: "Google Calendar", desc: "Sync client scheduling slots", color: "text-blue-500" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-150 relative overflow-hidden">
                    {/* Pulse line to indicate live activation */}
                    {integrations[item.key as keyof typeof integrations] && (
                      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-brand-500 animate-pulse" />
                    )}
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                      <p className="text-[10px] text-slate-400">{item.desc}</p>
                    </div>

                    {/* Simple toggle slider button style */}
                    <button
                      onClick={() => setIntegrations({ ...integrations, [item.key]: !integrations[item.key as keyof typeof integrations] })}
                      className={`relative inline-flex h-4.5 w-8 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ${
                        integrations[item.key as keyof typeof integrations] ? "bg-brand-500" : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition duration-200 ${
                          integrations[item.key as keyof typeof integrations] ? "translate-x-3" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-slate-100 flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-450 uppercase font-mono">
                {Object.values(integrations).filter(Boolean).length} / 4 connected active
              </span>
              <span className="text-[10px] font-bold text-brand-600 flex items-center hover:underline cursor-pointer">
                Unlock all integrations <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Card 3 (Span 5): Contract selector layout */}
          <div className="lg:col-span-5 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[380px]">
            <div>
              <div className="flex items-center space-x-2 text-brand-600 mb-4">
                <FileText className="w-4.5 h-4.5" />
                <span className="text-xs font-bold uppercase tracking-wider font-mono">Dynamic Contract templates</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">Legal guardrails at checkout</h3>
              <p className="text-xs text-slate-500 mt-1">
                프리랜스 정책 초안을 작성하세요. 라이브 계약 콘텐츠를 미리 보려면 아래 프레임워크 체크리스트를 선택하세요:
              </p>

              {/* Selection cards */}
              <div className="grid grid-cols-3 gap-2 mt-5">
                {[
                  { id: "retainer", label: "UX Retainer" },
                  { id: "nda", label: "Mutual NDA" },
                  { id: "hourly", label: "Dev Hourly" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setContractTemplate(item.id as any)}
                    className={`py-2 px-1 text-center rounded-xl text-[10px] font-bold cursor-pointer transition-all border ${
                      contractTemplate === item.id 
                        ? "bg-slate-900 border-slate-950 text-white" 
                        : "bg-slate-50 border-slate-200 hover:border-slate-350"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Display Canvas of contract */}
              <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 min-h-[140px] text-[11px] space-y-2">
                <h4 className="font-extrabold text-slate-900 text-xs flex items-center justify-between">
                  <span>{contractContents[contractTemplate].title}</span>
                  <span className="text-[9px] font-mono text-brand-600 font-bold bg-brand-50 px-1.5 py-0.5 rounded border border-brand-100/50">
                    {contractContents[contractTemplate].estimatedBilled}
                  </span>
                </h4>
                <p className="text-slate-500 text-[10px] italic leading-relaxed">
                  "{contractContents[contractTemplate].intro}"
                </p>
                
                <ul className="space-y-1.5 mt-2">
                  {contractContents[contractTemplate].points.map((pt, index) => (
                    <li key={index} className="flex items-start space-x-1.5 text-[10px] text-slate-600 font-medium">
                      <span className="text-brand-500 mt-0.5 font-bold">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span className="text-[10px] font-medium">Auto-eSign compliant</span>
              </div>
              <span className="text-[10px] text-slate-500">Includes secure backup vault</span>
            </div>
          </div>

          {/* Card 4 (Span 7): Financial schedule detail */}
          <div className="lg:col-span-7 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[380px] relative overflow-hidden">
            {/* Visual background decor gradient */}
            <div className="absolute right-0 bottom-0 w-48 h-48 bg-radial from-orange-100/20 to-transparent blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-orange-600 block uppercase tracking-wider bg-orange-50 px-2 py-1 rounded">
                  FINANCIAL AUTOMATION
                </span>
                <Globe className="w-4.5 h-4.5 text-slate-350" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Description texts */}
                <div className="md:col-span-7 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 leading-tight">Track income, get paid, stress less
                  <span className="block mt-1 text-sm text-slate-700 font-normal">수입을 추적하고 빠르고 스트레스 없이 결제받으세요</span>
                </h3>
                <p className="text-xs text-slate-550 leading-relaxed">
                  UX 작업을 위한 반복 인보이스를 설정하고, 단가 조정을 시간 기록표로 결제하고 표준 지표로 모니터링하세요.
                </p>
                  
                  <div className="space-y-2 pt-2">
                    {[
                      "Automated stripe overdraft follow-ups",
                      "Multi-currency conversion logic built-in",
                      "Tax expense bucket matching for fast logs",
                    ].map((item, index) => (
                      <div key={index} className="flex items-center space-x-2 text-[11px] font-semibold text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Revenue chart and ledger parameters */}
                <div className="md:col-span-5 bg-slate-950 p-4 rounded-xl text-white font-mono space-y-3.5 flex flex-col justify-between border border-slate-900">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <span className="text-[9px] text-slate-400">LEDGER LOG STATS</span>
                    <span className="text-[10px] text-green-400 font-bold">+$48,200 YTD</span>
                  </div>

                  {/* List of custom micro invoice entries */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-slate-400">Milano UI Design</span>
                      <span className="text-yellow-400">Pending</span>
                    </div>

                    <div className="flex justify-between text-[10px]">
                      <span className="text-slate-400">Savannah Dev Retainer</span>
                      <span className="text-green-400">Paid Wire</span>
                    </div>

                    <div className="flex justify-between text-[10px]">
                      <span className="text-slate-400">Luminous Ads Creative</span>
                      <span className="text-red-400">Overdue (2d)</span>
                    </div>
                  </div>

                  {/* Visual alert message bubble */}
                  <div className="p-2.5 bg-brand-500/10 border border-brand-500/20 rounded-lg text-slate-300 text-[10px]">
                    <span className="font-extrabold text-brand-400 block mb-0.5">Automated Action:</span>
                    Overdue reminder scheduled to trigger tomorrow at 09:00 AM UTC.
                  </div>
                </div>

              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-900">Ready to try Dreelio?</span>
              <a href="#pricing" className="text-xs font-bold text-brand-600 flex items-center hover:underline">
                Create free freelancer account <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
