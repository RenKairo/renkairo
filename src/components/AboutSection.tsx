import React from 'react';
import {
  Building2,
  Shield,
  Cpu,
  Zap,
  Globe,
  Github,
  Mail,
  ArrowRight,
  CheckCircle2,
  Layers,
  Terminal,
  Download,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/blogData';
import { ActiveTab } from '../types';

interface AboutSectionProps {
  onOpenInstaller: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenInstaller, setActiveTab }) => {
  return (
    <section className="py-14 lg:py-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Header */}
        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 font-mono text-xs font-bold uppercase">
            <Building2 className="w-4 h-4" />
            <span>About {COMPANY_INFO.legalName}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Unifying Local Workstations, <span className="text-red-600">Linux Sandboxes</span> &amp; Real-Time AI Compute
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {COMPANY_INFO.legalName} builds developer infrastructure that eliminates the friction between writing code locally and executing data-heavy AI workloads remotely. By pairing our Electron 44 Desktop IDE with the Spring Boot 3 Shiro Control Plane and TCP 50051 RDTP streaming engine, developers ship faster without fighting fragmented cloud consoles.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onOpenInstaller}
              className="inline-flex items-center gap-2 px-5 py-3 bg-red-700 hover:bg-red-600 text-white font-semibold rounded-xl text-sm transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download IDE v2.0.0</span>
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-white dark:bg-[#12151e] hover:bg-slate-100 dark:hover:bg-[#191d29] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-semibold rounded-xl text-sm transition-colors"
            >
              <Layers className="w-4 h-4 text-red-600" />
              <span>Inspect Architecture</span>
            </button>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: '0.00s', label: 'Upfront Dataset Wait', sub: 'Simultaneous RDTP batch pull' },
            { value: '4 Tiers', label: 'Unified Architecture', sub: 'IDE • Companion • Shiro • Compute' },
            { value: '0700', label: 'Kernel Isolation', sub: 'Bubblewrap bwrap + POSIX perms' },
            { value: '16 KB', label: 'PTY Replay Buffer', sub: 'Resilient WebSocket shells' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-[#12151e] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm theme-card"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-red-600">{stat.value}</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">{stat.label}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Three Core Engineering Pillars */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Core Engineering Pillars
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
              Every subsystem in RenKairo is engineered to solve real infrastructure bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#12151e] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm theme-card">
              <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-600">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Theorem 1 RDTP Transport</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Rather than zipping 50 GB datasets to cloud object storage, RDTP streams length-prefixed, CRC32-verified image batches directly from your laptop into GPU memory while training executes.
              </p>
            </div>

            <div className="bg-white dark:bg-[#12151e] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm theme-card">
              <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-600">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Kernel-First Multi-Tenancy</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Shiro Backend sandboxes every remote terminal inside Bubblewrap (<code>bwrap</code>) mount namespaces with read-only OS roots, isolated <code>/proc</code>, and zero host leakage.
              </p>
            </div>

            <div className="bg-white dark:bg-[#12151e] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm theme-card">
              <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-600">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Unified Developer Canvas</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Monaco multi-tab code editing, xterm.js remote PTY shells, Git source control, WebRTC screen sharing, and reverse port tunneling live inside one cohesive desktop binary.
              </p>
            </div>
          </div>
        </div>

        {/* Product Ecosystem & Leadership Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Product Suite (7 Cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-red-600" />
              <span>RenKairo Product Ecosystem</span>
            </h3>
            <div className="space-y-4">
              {[
                {
                  name: 'Rekairo-ui (Desktop IDE v2.0.0)',
                  desc: 'Electron 44 + React 19 IDE with embedded Node.js Companion Daemon (:8000) and RDTP Provider (:50051).',
                },
                {
                  name: 'Shiro Control Plane (Spring Boot 3.2.3)',
                  desc: 'Java 21 remote orchestrator managing Bubblewrap workspaces, persistent PTY WebSockets, Docker, and Colab/AWS GPUs.',
                },
                {
                  name: 'RenKairo Python SDK (renkairo & rdtp)',
                  desc: 'Zero-config consumer generators (renkairo.load_data, load_batches, @stream_dataset, PyTorch IterableDataset).',
                },
              ].map((prod) => (
                <div
                  key={prod.name}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#0a0b0e] border border-slate-200 dark:border-slate-800 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-1" />
                  <div>
                    <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">{prod.name}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{prod.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Founder & Contact Card (5 Cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-red-600 font-bold">
                Engineering Leadership
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-600 font-mono font-extrabold text-lg">
                  {COMPANY_INFO.founder.initials}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{COMPANY_INFO.founder.name}</h3>
                  <p className="text-xs font-mono text-slate-600 dark:text-slate-400">{COMPANY_INFO.founder.role}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {COMPANY_INFO.founder.bio}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold">
                Connect with RenKairo
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={COMPANY_INFO.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#0a0b0e] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-red-600" />
                  <span>GitHub Org</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#0a0b0e] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-red-600" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
              <button
                onClick={() => setActiveTab('startup')}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600/10 hover:bg-red-600/20 border border-red-600/30 text-xs font-mono font-bold text-red-600 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Read Our Startup Story &amp; Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
