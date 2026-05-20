import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, Menu, X, ArrowRight, ExternalLink } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-brand-600 text-white shadow-md shadow-brand-500/20 overflow-hidden">
              <span className="font-display font-extrabold text-lg tracking-wider group-hover:scale-110 transition-transform duration-300">D</span>
              <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-white/20"></div>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-950">
              Dreelio<span className="text-brand-500 font-extrabold animate-pulse">.</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("features")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors cursor-pointer text-center"
            >
              <span className="block">Features</span>
              <span className="block text-[10px] text-slate-400 font-normal mt-0.5">기능</span>
            </button>
            <button
              onClick={() => scrollToSection("sandbox")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors cursor-pointer text-center"
            >
              <span className="block">Portal Demo</span>
              <span className="block text-[10px] text-slate-400 font-normal mt-0.5">포털 데모</span>
            </button>
            <button
              onClick={() => scrollToSection("calculator")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors cursor-pointer text-center"
            >
              <span className="block">Earnings Planner</span>
              <span className="block text-[10px] text-slate-400 font-normal mt-0.5">수익 플래너</span>
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors cursor-pointer text-center"
            >
              <span className="block">Pricing</span>
              <span className="block text-[10px] text-slate-400 font-normal mt-0.5">가격안내</span>
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors cursor-pointer text-center"
            >
              <span className="block">FAQ</span>
              <span className="block text-[10px] text-slate-400 font-normal mt-0.5">자주 묻는 질문</span>
            </button>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => scrollToSection("pricing")}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-all cursor-pointer text-center"
            >
              <span className="block">Log In</span>
              <span className="block text-[10px] text-slate-400 font-normal mt-0.5">로그인</span>
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-950 text-white font-medium text-sm shadow-lg hover:bg-slate-800 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="text-left">
                <span className="block">Try Dreelio free</span>
                <span className="block text-[10px] text-slate-300 font-normal opacity-80 mt-0.5">무료로 시작하기</span>
              </div>
              <ArrowRight className="w-4 h-4 text-brand-300" />
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, cubicBezier: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 shadow-inner">
              <button
                onClick={() => scrollToSection("features")}
                className="block w-full text-left px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-all"
              >
                Features <span className="text-xs text-slate-400 font-normal ml-2">기능</span>
              </button>
              <button
                onClick={() => scrollToSection("sandbox")}
                className="block w-full text-left px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-all"
              >
                Portal Demo <span className="text-xs text-slate-400 font-normal ml-2">포털 데모</span>
              </button>
              <button
                onClick={() => scrollToSection("calculator")}
                className="block w-full text-left px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-all"
              >
                Earnings Planner <span className="text-xs text-slate-400 font-normal ml-2">수익 플래너</span>
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="block w-full text-left px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-all"
              >
                Pricing <span className="text-xs text-slate-400 font-normal ml-2">가격안내</span>
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="block w-full text-left px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-all"
              >
                FAQ <span className="text-xs text-slate-400 font-normal ml-2">자주 묻는 질문</span>
              </button>
              <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="w-full text-center py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all"
                >
                  Log In <span className="text-xs text-slate-400 font-normal ml-2">로그인</span>
                </button>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="w-full text-center py-3 px-4 rounded-xl bg-slate-950 text-white font-medium text-sm shadow-md hover:bg-slate-800 transition-all"
                >
                  Try Dreelio free <span className="text-xs text-slate-300 font-normal ml-2 opacity-80">무료로 시작하기</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
