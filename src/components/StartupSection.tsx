import React from 'react';
import { Rocket, CheckCircle2, CircleDot, ArrowRight, Flame, Download, BookOpen } from 'lucide-react';
import { ActiveTab } from '../types';

interface StartupSectionProps {
  onOpenInstaller: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

const ROADMAP = [
  {
    phase: 'Phase 1 — Completed',
    status: 'done' as const,
    title: 'Core Desktop IDE & Companion Daemon',
    items: [
      'Electron 44 + React 19 IDE with Monaco Editor & xterm.js PTY',
      'Local Node.js Companion Server (:8000) with Git Engine & Port Forwarder',
      'Signed Windows NSIS Installer (v2.0.0) & Portable Build (v1.0.0)',
    ],
  },
  {
    phase: 'Phase 2 — Completed',
    status: 'done' as const,
    title: 'RDTP Streaming & Bubblewrap Security',
    items: [
      'TCP 50051 binary frame protocol with CRC32 & CREDIT_ACK backpressure',
      'Theorem 1 Telemetry Studio for real-time T_gpu vs T_net auditing',
      'Shiro Spring Boot 3.2.3 Bubblewrap (bwrap) sandboxes & 16 KB PTY replay buffer',
    ],
  },
  {
    phase: 'Phase 3 — Active Development',
    status: 'active' as const,
    title: 'Multi-Cloud & Visual DAG Canvas',
    items: [
      'Kubernetes & Multi-Cloud provider drivers (AWS, GCP, Azure)',
      'Visual drag-and-drop pipeline & intent DAG designer inside Rekairo-ui',
      'Enterprise RBAC, team shared workspaces & autonomous self-healing nodes',
    ],
  },
];

const BENCHMARK_ROWS = [
  {
    metric: 'Execution Start Time',
    traditional: '15–90 mins (zip, upload & unpack 50 GB dataset)',
    renkairo: '0.00 seconds (on-demand batch pull starts immediately)',
  },
  {
    metric: 'Remote Disk Footprint',
    traditional: 'Requires 100% dataset copy on cloud SSD',
    renkairo: 'Zero mandatory remote disk staging (optional persist)',
  },
  {
    metric: 'GPU Starvation Protection',
    traditional: 'Sequential download then train',
    renkairo: 'Overlapped prefetching governed by Theorem 1 (T_gpu >= T_net)',
  },
  {
    metric: 'Tenant Shell Isolation',
    traditional: 'Shared host container or manual SSH accounts',
    renkairo: 'Bubblewrap (bwrap) mount namespaces + POSIX 0700 jails',
  },
];

export const StartupSection: React.FC<StartupSectionProps> = ({ onOpenInstaller, setActiveTab }) => {
  return (
    <section className="py-14 lg:py-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero */}
        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 font-mono text-xs font-bold uppercase">
            <Rocket className="w-4 h-4" />
            <span>The RenKairo Startup Story</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            From <span className="text-red-600">Colab Upload Fatigue</span> to an Intent-Driven Cloud Mesh
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            RenKairo started with a simple observation: developers spend far too much time moving files, wrestling with SSH tunnels, and configuring Docker YAML—and far too little time training models and shipping software. We built RenKairo to make distributed compute feel as immediate as running a local Python file.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white dark:bg-[#12151e] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Why RenKairo Wins Against Legacy Workflows</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Architectural comparison against Google Colab, Kaggle, and standard SSH setups
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-red-600 bg-red-600/10 border border-red-600/30 px-3 py-1 rounded-full">
              <Flame className="w-3.5 h-3.5" />
              RDTP + Shiro Advantage
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-[#0a0b0e] border-b border-slate-200 dark:border-slate-800 font-mono text-xs uppercase text-slate-600 dark:text-slate-400">
                  <th className="py-3.5 px-6">Capability</th>
                  <th className="py-3.5 px-6">Traditional Colab / AWS S3</th>
                  <th className="py-3.5 px-6 text-red-600">RenKairo Platform (RDTP + Shiro)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {BENCHMARK_ROWS.map((row) => (
                  <tr key={row.metric} className="hover:bg-slate-50/70 dark:hover:bg-[#161a26]/60 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{row.metric}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">{row.traditional}</td>
                    <td className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">{row.renkairo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Roadmap */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Product Roadmap &amp; Milestones
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Tracking delivered engineering foundations and upcoming platform capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP.map((stage) => (
              <div
                key={stage.phase}
                className="bg-white dark:bg-[#12151e] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm theme-card"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border ${
                      stage.status === 'done'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
                        : 'bg-red-600/10 text-red-600 border-red-600/30'
                    }`}
                  >
                    {stage.phase}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{stage.title}</h3>
                <ul className="space-y-2.5">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {stage.status === 'done' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <CircleDot className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      )}
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Ready to try zero-wait AI infrastructure?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Install RenKairo Desktop IDE v2.0.0 or dive straight into the RDTP SDK and Shiro technical documentation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenInstaller}
              className="inline-flex items-center gap-2 px-5 py-3 bg-red-700 hover:bg-red-600 text-white font-semibold rounded-xl text-sm transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Install IDE</span>
            </button>
            <button
              onClick={() => setActiveTab('docs')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 dark:bg-[#0a0b0e] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-semibold rounded-xl text-sm transition-colors"
            >
              <BookOpen className="w-4 h-4 text-red-600" />
              <span>Read Docs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
