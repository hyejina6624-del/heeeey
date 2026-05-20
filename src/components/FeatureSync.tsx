import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Laptop, Smartphone, Check, Signal, Battery, Wifi, ShieldCheck, Zap, RefreshCw } from "lucide-react";

export default function FeatureSync() {
  const [activeDevice, setActiveDevice] = useState<"web" | "mobile">("web");

  return (
    <section id="features" className="py-20 md:py-28 bg-white border-y border-slate-100 relative overflow-hidden">
      
      {/* Social Trust Partners Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
          Trusted by 7,000+ top startups, freelancers and design studios
          <span className="block mt-1 text-[10px] opacity-70">7,000개 이상의 스타트업, 프리랜서 및 디자인 스튜디오가 신뢰합니다</span>
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
          <div className="flex items-center space-x-1.5 font-display font-extrabold text-lg text-slate-800">
            <span>AMSTERDAM</span>
          </div>
          <div className="flex items-center space-x-1.5 font-display font-extrabold text-lg text-slate-800">
            <span>SAVANNAH</span>
          </div>
          <div className="flex items-center space-x-1.5 font-display font-extrabold text-lg text-slate-800 animate-pulse">
            <span>MILANO</span>
          </div>
          <div className="flex items-center space-x-1.5 font-display font-extrabold text-lg text-slate-800">
            <span>luminous</span>
          </div>
          <div className="flex items-center space-x-1.5 font-display font-extrabold text-lg text-slate-800">
            <span>ECLIPSE</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1.5 rounded-full inline-flex items-center space-x-1.5">
            <span>Seamless Across Devices</span> <span className="opacity-70 text-[10px] ml-1">/ 모든 기기에서 매끄럽게</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-4 mb-5">
            Work from anywhere, <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-brand-500">stay in sync</span>
            <span className="block text-2xl sm:text-3xl mt-2 text-slate-700">어디서나 작업하고 실시간으로 동기화하세요</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            카페에서 노트북으로 작업하든, 이동 중에 스마트폰으로 확인하든 모든 데이터가 실시간으로 안전하게 동기화됩니다. 새로고침이 필요 없습니다.
          </p>

          {/* Toggle Switches */}
          <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 mt-8 shadow-sm">
            <button
              onClick={() => setActiveDevice("web")}
              className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeDevice === "web"
                  ? "bg-white text-slate-950 shadow-md"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Laptop className="w-4 h-4" />
              <span>Web Platform <span className="text-xs opacity-60 ml-1 font-normal">웹 플랫폼</span></span>
            </button>
            <button
              onClick={() => setActiveDevice("mobile")}
              className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeDevice === "mobile"
                  ? "bg-white text-slate-950 shadow-md"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Mobile Companion <span className="text-xs opacity-60 ml-1 font-normal">모바일 앱</span></span>
            </button>
          </div>
        </div>

        {/* Display screen showcase grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Key Checklist benefits side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {activeDevice === "web" ? "The Ultimate Workspace" : "The Micro-SaaS in Your Pocket"}
                <span className="block text-lg mt-1 text-slate-700">
                  {activeDevice === "web" ? "완벽한 작업 공간" : "내 주머니 속 마이크로 SaaS"}
                </span>
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {activeDevice === "web" 
                  ? "데스크탑 인터페이스에서 복잡한 타임라인을 관리하고, 다월 수익 흐름을 파악하며, 인보이스 일정을 구성하고, 사용자 정의 가능 계약 임계값을 설정하여 깊은 작업에 집중하세요."
                  : "디바이스 홈 화면의 원탭 위젯으로 실제 지출 영수증을 촬영하고, 클라이언트 승인 대기 건을 검토하며, 타임시트 추적을 쉽게 시작하거나 일시 중지할 수 있습니다."
                }
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-full bg-brand-50 text-brand-600 mt-1 flex-shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Automated cloud backup <span className="text-[10px] opacity-70 ml-1 font-normal">자동 클라우드 백업</span></h4>
                  <p className="text-xs text-slate-500">200ms 이내에 모든 화면에 즉각적으로 변경 사항이 반영됩니다.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-full bg-brand-50 text-brand-600 mt-1 flex-shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Offline first storage support <span className="text-[10px] opacity-70 ml-1 font-normal">오프라인 저장소 지원</span></h4>
                  <p className="text-xs text-slate-500">인터넷 연결이 없는 곳에서도 작업이 가능하며, 연결되면 자동으로 동기화됩니다.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-full bg-brand-50 text-brand-600 mt-1 flex-shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Encrypted data vaults <span className="text-[10px] opacity-70 ml-1 font-normal">암호화된 데이터 보관소</span></h4>
                  <p className="text-xs text-slate-500">은행 수준의 종단 간 보안이 클라이언트 메타데이터를 안전하게 보호합니다.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Adaptive Layout Mockup Display */}
          <div className="lg:col-span-7 flex justify-center items-center">
            <div className="relative w-full max-w-[550px] aspect-[4/3] bg-slate-50 rounded-3xl border border-slate-200/60 shadow-lg p-3 sm:p-6 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-radial from-brand-100/10 via-transparent to-transparent"></div>

              <AnimatePresence mode="wait">
                {activeDevice === "web" ? (
                  <motion.div
                    key="web-mock"
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full bg-white rounded-2xl border border-slate-200 shadow-xl flex flex-col overflow-hidden relative"
                  >
                    {/* Mock Browser Header */}
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                      </div>
                      <div className="px-4 py-0.5 bg-white border border-slate-200 text-[10px] text-slate-400 font-mono rounded-md w-1/2 text-center truncate">
                        app.dreelio.com/dashboard
                      </div>
                      <RefreshCw className="w-3.5 h-3.5 text-slate-350" />
                    </div>

                    {/* Mock Web Dashboard Content */}
                    <div className="grow p-4 flex gap-4 text-slate-800">
                      {/* Sub Sidebar */}
                      <div className="w-1/4 space-y-2 border-r border-slate-100 pr-2 hidden sm:block">
                        <div className="h-6 bg-brand-50 rounded text-brand-600 font-bold text-[10px] flex items-center px-1.5">Overview</div>
                        <div className="h-6 bg-slate-50 rounded text-slate-500 text-[10px] flex items-center px-1.5 hover:bg-slate-100 transition-colors">Client Space</div>
                        <div className="h-6 bg-slate-50 rounded text-slate-500 text-[10px] flex items-center px-1.5 hover:bg-slate-100 transition-colors">Tax Ledger</div>
                        <div className="h-6 bg-slate-50 rounded text-slate-500 text-[10px] flex items-center px-1.5 hover:bg-slate-100 transition-colors">Invoices</div>
                      </div>

                      {/* Main screen area */}
                      <div className="grow space-y-3.5">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs font-extrabold text-slate-900 tracking-tight">Active Project Hub</h4>
                          <span className="text-[9px] bg-green-50 text-green-600 border border-green-200 px-1.5 py-0.5 rounded font-bold font-mono">EST. TIME LOCK</span>
                        </div>

                        {/* Visual statistics meters */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2 border border-slate-100 rounded bg-slate-50/50">
                            <span className="text-[9px] text-slate-400 block font-medium">Billed to Date</span>
                            <span className="text-sm font-bold text-slate-900 font-mono">$17,450</span>
                          </div>
                          <div className="p-2 border border-slate-100 rounded bg-slate-50/50">
                            <span className="text-[9px] text-slate-400 block font-medium">Outstanding</span>
                            <span className="text-sm font-bold text-brand-600 font-mono">$3,800</span>
                          </div>
                        </div>

                        {/* Progress Tracker bar */}
                        <div className="p-2 border border-slate-150 rounded-lg">
                          <div className="flex justify-between text-[10px] mb-1 font-semibold">
                            <span>Milestone #3: Beta Launch API</span>
                            <span className="text-brand-600">80%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-500 rounded-full w-[80%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="mobile-mock"
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="w-[240px] h-full bg-slate-950 rounded-[40px] border-[5px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative"
                  >
                    {/* iPhone Notch Speaker Design */}
                    <div className="absolute top-0 inset-x-0 h-5 bg-slate-950 flex justify-center items-end pb-1.5 z-30">
                      <div className="w-16 h-3 bg-slate-800 rounded-full flex items-center justify-around px-2">
                        <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                        <div className="w-7 h-1 bg-slate-700 rounded-full"></div>
                      </div>
                    </div>

                    {/* Status Icons */}
                    <div className="px-5 pt-6 pb-2.5 bg-slate-950 flex justify-between items-center text-[9px] text-slate-300 font-semibold z-20">
                      <span>9:41</span>
                      <div className="flex items-center space-x-1">
                        <Signal className="w-3 h-3" />
                        <Wifi className="w-3 h-3" />
                        <Battery className="w-3.5 h-3.5 fill-current" />
                      </div>
                    </div>

                    {/* Mobile Dashboard UI */}
                    <div className="grow p-3 bg-white text-slate-800 rounded-t-[30px] flex flex-col justify-between overflow-hidden">
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                          <div>
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Wallet Balance</span>
                            <h4 className="text-lg font-bold text-slate-950 font-mono">$8,450.25</h4>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
                            DR
                          </div>
                        </div>

                        {/* Interactive Toggle Quick Action Buttons inside Mobile */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                            <span className="text-[10px] text-slate-500 font-semibold block">Clocked today</span>
                            <span className="text-sm font-bold text-slate-800 font-mono">5.4h</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-brand-50/50 border border-brand-100/30 text-center text-brand-700">
                            <span className="text-[10px] block font-semibold text-slate-500">Unbilled logs</span>
                            <span className="text-sm font-bold font-mono">$480</span>
                          </div>
                        </div>

                        {/* Recent Alerts List */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Notifications</span>
                          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between text-[10px]">
                            <span className="font-semibold text-slate-700">Client paid Invoice #024</span>
                            <span className="font-bold text-green-600">+$2,400</span>
                          </div>
                        </div>
                      </div>

                      {/* Sticky Mobile Tracker Bar */}
                      <div className="p-2.5 bg-slate-900 rounded-xl text-white flex items-center justify-between text-[10px]">
                        <div className="flex items-center space-x-1.5">
                          <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                          <span className="font-bold font-mono text-[11px]">02:40:11</span>
                        </div>
                        <span className="text-slate-400 text-[9px] font-semibold truncate max-w-[80px]">Brand Redesign</span>
                        <div className="px-1.5 py-0.5 bg-red-500 rounded text-[8px] font-bold">STOP</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
