import React from 'react';
import { ArrowRight, BookOpen, Download, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onStartBuilding: () => void;
  onViewDocs: () => void;
  theme?: 'dark' | 'light';
}

export const Hero: React.FC<HeroProps> = ({ onStartBuilding, onViewDocs, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-transparent select-none">
      
      {/* Main Content Container (Aligned identically with Navbar, Articles, Architecture & Footer) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-6">
          
          {/* Category Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 font-mono text-xs font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>RENKAIRO IDE v2.0.0 • RDTP &amp; SHIRO PLATFORM</span>
          </div>

          {/* Main Headline */}
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] ${
              isDark ? 'text-white drop-shadow-lg' : 'text-slate-950 drop-shadow-sm'
            }`}
          >
            Engineering the Future <br />
            with <span className="text-red-600">Cloud &amp; AI</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-base sm:text-lg leading-relaxed max-w-xl font-medium ${
              isDark ? 'text-slate-200 drop-shadow-md' : 'text-slate-800'
            }`}
          >
            Unify an Electron 44 Desktop IDE, Bubblewrap-isolated Linux workspaces, and zero-wait RDTP dataset streaming—built by RenKairo Intelligence Lab.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onStartBuilding}
              className="flex items-center gap-2.5 px-6 py-3.5 bg-red-700 hover:bg-red-600 text-white font-semibold rounded-xl text-sm transition-colors shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Install IDE v2.0.0</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onViewDocs}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-colors backdrop-blur-sm shadow-md border ${
                isDark
                  ? 'bg-[#0a0b0e]/85 hover:bg-[#141720] text-white border-slate-700/80'
                  : 'bg-white/95 hover:bg-slate-100 text-slate-900 border-slate-300'
              }`}
            >
              <BookOpen className={`w-4 h-4 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
              <span>Explore Docs &amp; SDK</span>
            </button>
          </div>

          {/* Architecture Specs Pill Row */}
          <div className="flex flex-wrap items-center gap-2 pt-3 font-mono text-[11px]">
            {[
              'Electron 44 + Monaco',
              'RDTP TCP :50051',
              'Spring Boot 3 Shiro',
              'bwrap Kernel Sandbox',
            ].map((pill) => (
              <span
                key={pill}
                className={`px-2.5 py-1 rounded-md border backdrop-blur-sm ${
                  isDark
                    ? 'bg-[#12151e]/80 border-slate-800 text-slate-300'
                    : 'bg-white/85 border-slate-200 text-slate-700'
                }`}
              >
                {pill}
              </span>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};
