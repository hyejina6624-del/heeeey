import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  Clock, 
  Coins, 
  TrendingUp, 
  Play, 
  Pause, 
  Plus, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  DollarSign, 
  CircleDot, 
  Bell, 
  Layout, 
  FolderLock, 
  Star 
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  client: string;
  budget: number;
  timeSpent: number; // in hours
  status: "active" | "completed" | "prospect";
  category: string;
}

export default function Hero() {
  const [projects, setProjects] = useState<Project[]>([
    { id: "1", name: "Brand Identity Refresh", client: "SAVANNAH Studio", budget: 4800, timeSpent: 28, status: "active", category: "Design" },
    { id: "2", name: "SaaS Application Redesign", client: "Milano Tech", budget: 12500, timeSpent: 72, status: "active", category: "Development" },
    { id: "3", name: "Marketing Campaign Creative", client: "Luminous Corp", budget: 3200, timeSpent: 14, status: "completed", category: "Marketing" },
  ]);

  const [timePeriod, setTimePeriod] = useState<"30" | "90" | "365">("30");
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerProject, setTimerProject] = useState("2"); // defaults to Milano Tech UI
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectClient, setNewProjectClient] = useState("");
  const [newProjectBudget, setNewProjectBudget] = useState("");

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Statistics Derived dynamically
  const totalEarnings = projects.reduce((acc, curr) => acc + (curr.status === "completed" ? curr.budget : curr.budget * 0.4), 0);
  const activeProjectsCount = projects.filter(p => p.status === "active").length;
  const totalHoursTracking = projects.reduce((acc, curr) => acc + curr.timeSpent, 0) + (timerSeconds / 3600);

  useEffect(() => {
    if (isTimerRunning) {
      intervalRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          const next = prev + 1;
          // Increment project hour spent incrementally for realism every 10 seconds of mock clock
          if (next % 10 === 0) {
            setProjects(prevProjs => 
              prevProjs.map(p => 
                p.id === timerProject 
                  ? { ...p, timeSpent: Number((p.timeSpent + 0.1).toFixed(1)) } 
                  : p
              )
            );
          }
          return next;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isTimerRunning, timerProject]);

  const formatTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName || !newProjectClient || !newProjectBudget) return;

    const newProj: Project = {
      id: Date.now().toString(),
      name: newProjectName,
      client: newProjectClient,
      budget: Number(newProjectBudget) || 1200,
      timeSpent: 0,
      status: "active",
      category: "Creative",
    };

    setProjects([newProj, ...projects]);
    setNewProjectName("");
    setNewProjectClient("");
    setNewProjectBudget("");
  };

  const handleToggleStatus = (id: string) => {
    setProjects(projects.map(p => {
      if (p.id === id) {
        return {
          ...p,
          status: p.status === "active" ? "completed" : "active"
        };
      }
      return p;
    }));
  };

  const graphDataPoints = {
    "30": [1400, 2900, 2100, 4800, 5200, 7800, 8900],
    "90": [4200, 9800, 11200, 13800, 16900, 22400, 24800],
    "365": [12000, 28000, 44000, 51000, 72000, 93000, 114500]
  };

  const maxVal = Math.max(...graphDataPoints[timePeriod]);
  const minVal = Math.min(...graphDataPoints[timePeriod]);

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 bg-linear-to-b from-[#f3f7ff] via-white to-slate-50 overflow-hidden">
      
      {/* Visual background cloud graphics matching image spec */}
      <div className="absolute top-10 left-[-10%] w-[40%] h-[500px] bg-radial from-brand-100/40 to-transparent blur-3xl pointer-events-none"></div>
      <div className="absolute top-24 right-[-5%] w-[35%] h-[400px] bg-orange-50/50 to-transparent blur-3xl pointer-events-none"></div>

      {/* Cloud SVGs for high aesthetic fidelity */}
      <div className="absolute top-36 left-12 w-32 h-20 opacity-25 hidden lg:block animate-float">
        <svg viewBox="0 0 100 60" fill="currentColor" className="text-slate-200">
          <path d="M10,40 Q10,20 30,20 Q40,15 55,25 Q70,10 85,25 Q95,25 95,45 Q95,55 85,55 L20,55 Q10,55 10,40 Z" />
        </svg>
      </div>

      <div className="absolute top-48 right-16 w-40 h-24 opacity-30 hidden lg:block animate-float-slow">
        <svg viewBox="0 0 100 60" fill="currentColor" className="text-slate-200">
          <path d="M10,40 Q10,20 30,20 Q40,15 55,25 Q70,10 85,25 Q95,25 95,45 Q95,55 85,55 L20,55 Q10,55 10,40 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Floating Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100/70 mb-6 cursor-pointer hover:bg-brand-100/50 transition-colors"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          <span className="text-xs font-semibold tracking-wider text-brand-700 uppercase flex items-center gap-1.5 pt-0.5">
            <Sparkles className="w-3.5 h-3.5" /> Introducing Dreelio Pro 3.0 <span className="opacity-60 hidden sm:inline-block">| 드리엘리오 프로 3.0 소개</span>
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-slate-950 max-w-4xl mx-auto leading-[1.1] mb-6"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Run your freelance business <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-600 via-brand-500 to-indigo-600">like a pro</span>
          <span className="block text-2xl sm:text-3xl md:text-5xl mt-3 text-slate-700">프로처럼 프리랜스 비즈니스를 운영하세요</span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          클라이언트, 프로젝트, 결제를 혼란 없이 관리하는 올인원 플랫폼입니다. 첫 제안서부터 최종 결제 인보이스까지 강력하게 지원합니다.
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-2xl bg-slate-950 text-white font-semibold shadow-xl shadow-slate-900/15 hover:bg-slate-800 transition-all transform hover:-translate-y-1"
          >
            <div className="text-left">
              <span className="block">Try Dreelio free</span>
              <span className="block text-[10px] text-slate-300 opacity-80 mt-0.5">무료로 시작하기</span>
            </div>
            <ArrowRight className="w-5 h-5 text-brand-300" />
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-semibold shadow-sm hover:border-slate-300 hover:bg-slate-50 transition-all transform hover:-translate-y-1"
          >
            <div className="text-left">
              <span className="block text-center text-slate-800">See features</span>
              <span className="block text-[10px] text-slate-500 opacity-80 mt-0.5 text-center">기능 살펴보기</span>
            </div>
          </a>
        </motion.div>

        {/* ================= INTERACTIVE DASHBOARD CONTAINER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, cubicBezier: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="relative max-w-5xl mx-auto rounded-3xl border border-slate-200/80 bg-slate-900 text-slate-100 shadow-2xl p-2 sm:p-4 overflow-hidden group/board"
        >
          {/* Decorative browser dots */}
          <div className="absolute top-4 left-6 flex items-center space-x-1.5 z-20">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
            <span className="ml-4 text-xs font-mono text-slate-500 hidden sm:inline-block">dreelio-app-client (active)</span>
          </div>

          <div className="absolute top-4 right-6 flex items-center space-x-3 text-xs font-medium text-slate-400 pointer-events-none">
            <div className="flex items-center space-x-1">
              <CircleDot className="w-3 h-3 text-green-400 animate-pulse" />
              <span className="font-mono">Live Demo Sync</span>
            </div>
            <Bell className="w-4 h-4 text-slate-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-12 bg-slate-950 p-4 sm:p-6 rounded-2xl text-left">
            
            {/* Left Column: Stats & Projects (Grid span 7) */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Stat card list */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-medium">Est. Revenue</span>
                    <Coins className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div className="text-lg font-bold text-white font-display">
                    ${totalEarnings.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-green-400 flex items-center gap-0.5 mt-0.5">
                    <TrendingUp className="w-3 h-3" /> Inc. +18.4%
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-medium">Active Work</span>
                    <Briefcase className="w-4 h-4 text-brand-400" />
                  </div>
                  <div className="text-lg font-bold text-white font-display">
                    {activeProjectsCount} Projects
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    1 invoice pending
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-1 p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-medium">Hours Clocked</span>
                    <Clock className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-lg font-bold text-white font-display font-mono">
                    {totalHoursTracking.toFixed(1)} hrs
                  </div>
                  <div className="text-[10px] text-brand-400 mt-0.5 animate-pulse">
                    {isTimerRunning ? "⏱️ Tracking in progress" : "Paused tracker"}
                  </div>
                </div>
              </div>

              {/* Dynamic Projects tracker widget */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Project Worklist</h3>
                    <p className="text-[11px] text-slate-400">Manage statuses, billing templates, & tracking logs</p>
                  </div>
                  {/* Category Pill filter info */}
                  <span className="self-start sm:self-center px-2 py-1 text-[10px] font-mono rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                    Auto-synchronized
                  </span>
                </div>

                {/* Project items stack */}
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {projects.map((proj) => (
                      <motion.div
                        key={proj.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className={`flex items-center justify-between p-3.5 rounded-lg border transition-all ${
                          proj.status === "completed" 
                            ? "bg-slate-950/40 border-slate-850 opacity-65"
                            : "bg-slate-950 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-center space-x-3 min-w-0">
                          <button 
                            onClick={() => handleToggleStatus(proj.id)}
                            className="flex-shrink-0 cursor-pointer text-slate-500 hover:text-green-400 transition-colors"
                            title="Toggle completed"
                          >
                            <CheckCircle2 className={`w-5 h-5 ${proj.status === "completed" ? "text-green-400 fill-green-400/10" : "text-slate-600"}`} />
                          </button>
                          <div className="min-w-0">
                            <span className="text-xs font-mono text-slate-500 block">{proj.client}</span>
                            <h4 className={`text-xs sm:text-sm font-semibold text-white truncate ${proj.status === "completed" ? "line-through text-slate-400" : ""}`}>
                              {proj.name}
                            </h4>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <span className="text-xs font-bold text-white block font-mono">${proj.budget.toLocaleString()}</span>
                            <span className="text-[10px] font-mono text-slate-400 block">{proj.timeSpent} hrs tracked</span>
                          </div>
                          
                          {/* Circle state representation */}
                          <div className={`w-2 h-2 rounded-full ${
                            proj.status === "completed" ? "bg-green-400" : "bg-brand-400 animate-pulse"
                          }`}></div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Quick Add Form inside Hero Mockup! */}
                <form onSubmit={handleCreateProject} className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Project Name..."
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    className="sm:col-span-2 px-3 py-1.5 text-xs rounded bg-slate-950 text-slate-200 border border-slate-800 focus:outline-hidden focus:border-brand-500 font-medium"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Client Name..."
                    value={newProjectClient}
                    onChange={(e) => setNewProjectClient(e.target.value)}
                    className="px-3 py-1.5 text-xs rounded bg-slate-950 text-slate-200 border border-slate-800 focus:outline-hidden focus:border-brand-500 font-medium"
                  />
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      required
                      placeholder="Budget ($)..."
                      value={newProjectBudget}
                      onChange={(e) => setNewProjectBudget(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded bg-slate-950 text-slate-200 border border-slate-800 focus:outline-hidden focus:border-brand-500 font-mono"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded bg-brand-600 text-white hover:bg-brand-500 transition-colors cursor-pointer"
                      title="Add project"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Column: Mini Interactive Widgets & SVG Graph (Grid span 5) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              
              {/* Live Tracker Widget */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 flex flex-col justify-between h-[160px]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse" />
                    <span className="text-xs font-semibold text-white uppercase tracking-wider">Timesheet Clock</span>
                  </div>
                  <select
                    value={timerProject}
                    onChange={(e) => setTimerProject(e.target.value)}
                    className="bg-slate-950 border border-slate-800 text-slate-300 rounded text-[10px] px-2 py-1 focus:outline-hidden font-medium"
                  >
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.client}</option>
                    ))}
                  </select>
                </div>

                <div className="my-2 text-center">
                  <span className="text-3xl font-mono font-bold tracking-tight text-white block">
                    {formatTime(timerSeconds)}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Time spending on {projects.find(p => p.id === timerProject)?.client || "Dreelio App"}
                  </span>
                </div>

                <div className="flex items-center space-x-2 mt-1">
                  {isTimerRunning ? (
                    <button
                      onClick={() => setIsTimerRunning(false)}
                      className="w-full py-2 bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 rounded-lg hover:bg-yellow-500/30 transition-all font-medium text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Tracker</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsTimerRunning(true)}
                      className="w-full py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-500 transition-all font-semibold text-xs flex items-center justify-center space-x-1.5 cursor-pointer shadow-lg shadow-brand-600/10"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Clock In / Play</span>
                    </button>
                  )}
                  {timerSeconds > 0 && (
                    <button
                      onClick={() => {
                        setIsTimerRunning(false);
                        setTimerSeconds(0);
                      }}
                      className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 text-xs rounded-lg transition-colors cursor-pointer border border-slate-800 font-medium"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Chart Earning metric widget */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 grow flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-xs text-slate-400 font-medium">Freelancer Revenue Trends</span>
                    <h3 className="text-sm font-bold text-white">Earning Progress</h3>
                  </div>
                  
                  {/* Tabs */}
                  <div className="flex space-x-1 bg-slate-950 p-1 rounded-md border border-slate-800">
                    {(["30", "90", "365"] as const).map((period) => (
                      <button
                        key={period}
                        onClick={() => setTimePeriod(period)}
                        className={`px-2 py-0.5 text-[9px] font-mono rounded-xs font-semibold cursor-pointer transition-colors ${
                          timePeriod === period 
                            ? "bg-slate-850 text-white" 
                            : "text-slate-500 hover:text-slate-200"
                        }`}
                      >
                        {period === "30" ? "Last M" : period === "90" ? "Last Q" : "Annual"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SVG Line Graph */}
                <div className="w-full h-32 relative py-2">
                  <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    <line x1="0" y1="20" x2="300" y2="20" stroke="#1e293b" strokeDasharray="3,3" />
                    <line x1="0" y1="50" x2="300" y2="50" stroke="#1e293b" strokeDasharray="3,3" />
                    <line x1="0" y1="80" x2="300" y2="80" stroke="#1e293b" strokeDasharray="3,3" />

                    {/* Gradient under line */}
                    <defs>
                      <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4a7dff" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#4a7dff" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Gradient Path representing statistics */}
                    <path
                      d={graphDataPoints[timePeriod].reduce((pathStr, val, idx, arr) => {
                        const x = (idx / (arr.length - 1)) * 300;
                        const y = 90 - ((val - minVal) / (maxVal - minVal || 1)) * 75;
                        return idx === 0 ? `M${x},${y}` : `${pathStr} L${x},${y}`;
                      }, "") + ` L300,100 L0,100 Z`}
                      fill="url(#chart-grad)"
                    />

                    {/* Line Path */}
                    <path
                      d={graphDataPoints[timePeriod].reduce((pathStr, val, idx, arr) => {
                        const x = (idx / (arr.length - 1)) * 300;
                        const y = 90 - ((val - minVal) / (maxVal - minVal || 1)) * 75;
                        return idx === 0 ? `M${x},${y}` : `${pathStr} L${x},${y}`;
                      }, "")}
                      fill="none"
                      stroke="#4a7dff"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Dots at graph coordinates */}
                    {graphDataPoints[timePeriod].map((val, idx, arr) => {
                      const x = (idx / (arr.length - 1)) * 300;
                      const y = 90 - ((val - minVal) / (maxVal - minVal || 1)) * 75;
                      return (
                        <circle
                          key={idx}
                          cx={x}
                          cy={y}
                          r="3"
                          fill="#ffffff"
                          stroke="#4a7dff"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </svg>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-850 pt-2 font-mono">
                  <span>Start: ${graphDataPoints[timePeriod][0].toLocaleString()}</span>
                  <span className="text-white font-bold">Peak: ${maxVal.toLocaleString()}</span>
                  <span>End: ${graphDataPoints[timePeriod][6].toLocaleString()}</span>
                </div>
              </div>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
