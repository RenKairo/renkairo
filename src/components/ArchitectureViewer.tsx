import React, { useState } from 'react';
import { Layers, Server, Cpu, Shield, ArrowDown, Monitor, Radio, Flame } from 'lucide-react';
import { ArchitectureComponent } from '../types';

const ARCHITECTURE_COMPONENTS: ArchitectureComponent[] = [
  {
    id: 'client-ide',
    name: 'Rekairo-ui Desktop IDE (v2.0.0)',
    type: 'client',
    port: 'Vite :5173 / Electron 44',
    description: 'Cross-platform Electron 44 + React 19 IDE hosting Monaco Code Editor, xterm.js PTY terminal multiplexer, Git Source Control, and the RDTP Telemetry Studio.',
    tech: ['Electron 44', 'React 19', 'TypeScript', 'Monaco Editor', 'xterm.js', 'Zustand', 'PeerJS WebRTC'],
    details: 'Exposes secure contextBridge IPC channels (preload.cjs) for native OS folder pickers, screen capture, and instant switching between local shells and remote Shiro Linux sandboxes.',
    files: ['src/App.tsx', 'electron/main.js', 'src/components/terminal/TerminalPanel.tsx', 'src/components/activity/RDTPStudioPanel.tsx'],
    status: 'active',
  },
  {
    id: 'companion-daemon',
    name: 'Node.js Companion Daemon & RDTP Provider',
    type: 'companion',
    port: 'HTTP :8000 • TCP :50051',
    description: 'Local workstation nerve center handling native Git operations, reverse TCP port forwarding, and on-demand RDTP dataset batch streaming over TCP 50051.',
    tech: ['Node.js', 'Express 4', 'ws', 'node-pty', 'RDTP TCP 50051', 'CRC32'],
    details: 'rdtpEngine.js binds 0.0.0.0:50051, accepts PULL_REQUEST (codec 10) from remote Python ML runtimes, slices local image batches on demand, and regulates backpressure using CREDIT_ACK (codec 5) sliding windows.',
    files: ['backend/server.js', 'backend/rdtpEngine.js', 'backend/gitEngine.js', 'backend/portForwarder.js'],
    status: 'active',
  },
  {
    id: 'shiro-backend',
    name: 'Shiro Control Plane (Spring Boot 3.2)',
    type: 'backend',
    port: 'REST & WS :8080',
    description: 'Core Java 21 / Spring Boot 3.2.3 orchestration backend managing JWT auth, remote PTY sessions, workspace provisioning, and cloud compute scheduling.',
    tech: ['Java 21', 'Spring Boot 3.2.3', 'HMAC-SHA256 JWT', 'Spring WebSocket', 'Maven'],
    details: 'RemoteTerminalWebSocketHandler.java auto-detects the developer Tailscale mesh IP, injects RENKAIRO_IDE_HOST into the remote shell, and preserves terminal state via a 16 KB circular replay buffer and 30-minute reaper.',
    files: ['ShiroBackendApplication.java', 'websocket/RemoteTerminalWebSocketHandler.java', 'service/CloudOrchestratorService.java'],
    status: 'active',
  },
  {
    id: 'bwrap-sandbox',
    name: 'Bubblewrap (bwrap) Kernel Sandbox',
    type: 'sandbox',
    port: 'POSIX 0700 / Namespaces',
    description: 'Two-tier Linux kernel isolation engine ensuring every user terminal and training script executes in a locked namespace without VM overhead.',
    tech: ['Bubblewrap (bwrap)', 'Linux Mount Namespaces', '--ro-bind', '--unshare-all --share-net'],
    details: 'WorkspaceSandboxService.java mounts /usr, /bin, /lib, and /etc strictly read-only, isolates /proc and tmpfs /tmp, jails writable storage to /workspace, and auto-provisions the renkairo.py SDK.',
    files: ['service/WorkspaceSandboxService.java', '.renkairo_profile', 'renkairo/client.py'],
    status: 'isolated',
  },
  {
    id: 'rdtp-consumer',
    name: 'RDTP Consumer SDK & PyTorch Bridge',
    type: 'gateway',
    port: 'TCP Pull Client -> :50051',
    description: 'Zero-config Python client SDK allowing remote training scripts (counter.py, train_vit_rdtp.py) to iterate datasets immediately at 0.00s with zero upfront upload wait.',
    tech: ['Python 3.11+', 'renkairo.load_data()', 'RDTPStreamDataset', 'PyTorch IterableDataset'],
    details: 'Resolves RENKAIRO_IDE_HOST automatically, verifies 36-byte big-endian headers and CRC32 frame integrity, yields decoded batches, and prefetches Batch N+1 in parallel with compute.',
    files: ['renkairo/client.py', 'renkairo/decorators.py', 'renkairo/torch.py', 'rdtp/protocol.py'],
    status: 'active',
  },
  {
    id: 'compute-providers',
    name: 'Hybrid Compute & Disposable GPU Mesh',
    type: 'compute',
    port: 'Docker • Colab • AWS EC2',
    description: 'Pluggable CloudProvider abstraction dispatching workloads to local Docker containers, bare-metal Linux servers, AWS EC2, or ephemeral Google Colab GPUs.',
    tech: ['CloudProvider SPI', 'Docker Engine', 'GoogleColabProvider', 'AWSCloudProvider', 'Tailscale'],
    details: 'CloudOrchestratorService routes compute jobs uniformly across heterogeneous backends while Theorem 1 telemetry monitors GPU duty cycle vs WAN throughput.',
    files: ['provider/CloudProvider.java', 'provider/GoogleColabProvider.java', 'provider/LocalDockerProvider.java'],
    status: 'disposable',
  },
];

export const ArchitectureViewer: React.FC = () => {
  const [selectedComp, setSelectedComp] = useState<ArchitectureComponent>(ARCHITECTURE_COMPONENTS[0]);

  const getBtnClasses = (id: string) =>
    selectedComp.id === id
      ? 'bg-red-50 dark:bg-red-950/40 border-red-600 text-slate-900 dark:text-white shadow-sm'
      : 'bg-slate-50 dark:bg-[#0a0b0e] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700';

  return (
    <section className="py-16 lg:py-24 border-t border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 font-mono text-xs font-bold uppercase">
            <Layers className="w-4 h-4" />
            <span>Interactive End-to-End Topology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            RenKairo System <span className="text-red-600">Architecture Blueprint</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base font-medium">
            Inspect every tier of the RenKairo stack—from the Electron 44 Desktop IDE and TCP 50051 RDTP Provider down to Spring Boot 3 Shiro and Bubblewrap kernel sandboxes.
          </p>
        </div>

        {/* Visual Diagram + Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Topology Map (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm theme-card">
            
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span>SYSTEM LAYERS & DATA FLOW</span>
              <span className="text-red-600 font-bold">ELECTRON 44 • NODE :8000/50051 • SHIRO :8080</span>
            </div>

            {/* Tier 1: Client IDE */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase text-slate-600 dark:text-slate-400 font-semibold tracking-wider">
                Tier 1: Workstation Desktop Shell (Rekairo-ui)
              </div>
              <button
                onClick={() => setSelectedComp(ARCHITECTURE_COMPONENTS[0])}
                className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${getBtnClasses('client-ide')}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-lg bg-red-600/10 text-red-600 shrink-0">
                    <Monitor className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold font-mono text-sm text-slate-900 dark:text-white truncate">
                      Rekairo-ui Desktop IDE (Electron 44 + React 19)
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      Monaco Editor • xterm.js PTY • RDTP Telemetry Studio
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-red-600 bg-red-600/10 px-2.5 py-1 rounded border border-red-600/30 font-semibold shrink-0">
                  :5173
                </span>
              </button>
            </div>

            <div className="flex justify-center text-slate-400 dark:text-slate-600">
              <ArrowDown className="w-5 h-5" />
            </div>

            {/* Tier 2: Companion Daemon & RDTP Provider */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase text-slate-600 dark:text-slate-400 font-semibold tracking-wider">
                Tier 2: Companion Daemon & RDTP Streaming Server
              </div>
              <button
                onClick={() => setSelectedComp(ARCHITECTURE_COMPONENTS[1])}
                className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${getBtnClasses('companion-daemon')}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-lg bg-red-600/10 text-red-600 shrink-0">
                    <Radio className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold font-mono text-sm text-slate-900 dark:text-white truncate">
                      Node.js Companion (server.js) + RDTP Engine (rdtpEngine.js)
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      Git Engine • Port Forwarder • TCP 50051 Batch Streamer
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-red-600 bg-red-600/10 px-2.5 py-1 rounded border border-red-600/30 font-semibold shrink-0">
                  :8000 / :50051
                </span>
              </button>
            </div>

            <div className="flex justify-center text-slate-400 dark:text-slate-600">
              <ArrowDown className="w-5 h-5" />
            </div>

            {/* Tier 3: Shiro Control Plane & Bubblewrap */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase text-slate-600 dark:text-slate-400 font-semibold tracking-wider">
                Tier 3: Remote Control Plane & Kernel Sandbox (Tailscale Mesh)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedComp(ARCHITECTURE_COMPONENTS[2])}
                  className={`p-3.5 rounded-xl border text-left transition-all ${getBtnClasses('shiro-backend')}`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-red-600">
                    <Server className="w-4 h-4 shrink-0" />
                    <span>Shiro Backend (:8080)</span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    Spring Boot 3.2 • Persistent PTY WS
                  </div>
                </button>

                <button
                  onClick={() => setSelectedComp(ARCHITECTURE_COMPONENTS[3])}
                  className={`p-3.5 rounded-xl border text-left transition-all ${getBtnClasses('bwrap-sandbox')}`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-red-600">
                    <Shield className="w-4 h-4 shrink-0" />
                    <span>Bubblewrap (bwrap)</span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    Read-Only Host • POSIX 0700 Jails
                  </div>
                </button>
              </div>
            </div>

            <div className="flex justify-center text-slate-400 dark:text-slate-600">
              <ArrowDown className="w-5 h-5" />
            </div>

            {/* Tier 4: Python RDTP SDK & Hybrid Compute */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase text-slate-600 dark:text-slate-400 font-semibold tracking-wider">
                Tier 4: ML Runtime Consumer & Compute Providers
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedComp(ARCHITECTURE_COMPONENTS[4])}
                  className={`p-3.5 rounded-xl border text-left transition-all ${getBtnClasses('rdtp-consumer')}`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-red-600">
                    <Cpu className="w-4 h-4 shrink-0" />
                    <span>RDTP Python SDK</span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    renkairo.load_data() • PyTorch
                  </div>
                </button>

                <button
                  onClick={() => setSelectedComp(ARCHITECTURE_COMPONENTS[5])}
                  className={`p-3.5 rounded-xl border text-left transition-all ${getBtnClasses('compute-providers')}`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-red-600">
                    <Flame className="w-4 h-4 shrink-0" />
                    <span>Hybrid Compute Mesh</span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    Docker • Colab T4/A100 • AWS EC2
                  </div>
                </button>
              </div>
            </div>

          </div>

          {/* Component Deep Inspection Card (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm theme-card">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase font-semibold">
                  Component Inspector {selectedComp.port ? `• ${selectedComp.port}` : ''}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
                  {selectedComp.name}
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-red-600/10 text-red-600 border border-red-600/30 shrink-0">
                {selectedComp.status.toUpperCase()}
              </span>
            </div>

            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase mb-1 font-semibold">
                  Responsibility:
                </h4>
                <p className="leading-relaxed text-slate-700 dark:text-slate-300">{selectedComp.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase mb-2 font-semibold">
                  Technology Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedComp.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#0a0b0e] border border-slate-200 dark:border-slate-800 text-xs font-mono text-red-600 dark:text-red-400 font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase mb-1.5 font-semibold">
                  Runtime Mechanics:
                </h4>
                <p className="text-xs text-slate-800 dark:text-slate-200 font-mono leading-relaxed bg-slate-50 dark:bg-[#0a0b0e] p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
                  {selectedComp.details}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase mb-1.5 font-semibold">
                  Key Source Files:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedComp.files.map((file) => (
                    <code
                      key={file}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0a0b0e] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {file}
                    </code>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
