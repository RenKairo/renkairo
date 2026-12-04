import React, { useState } from 'react';
import { BookOpen, Copy, Check, Terminal, Cpu, Shield, Radio, Command } from 'lucide-react';

type DocTopicId = 'quickstart' | 'rdtp-sdk' | 'shiro-api' | 'sandbox' | 'shortcuts';

interface DocTopic {
  id: DocTopicId;
  title: string;
  subtitle: string;
  description: string;
  codeTitle: string;
  code: string;
  notes: { label: string; value: string }[];
}

const DOC_TOPICS: DocTopic[] = [
  {
    id: 'quickstart',
    title: '1. Quickstart Guide',
    subtitle: 'Install Rekairo-ui, start the RDTP provider, and run your first remote Python pull.',
    description:
      'Launch the RenKairo Desktop IDE after installing v2.0.0. The Electron shell automatically spawns server.js on port 8000 and starts the RDTP Provider Server on 0.0.0.0:50051. Open the Dataset Streamer panel to pick a local folder, then switch to Remote Shell to execute Python scripts immediately.',
    codeTitle: 'Quickstart Verification Commands',
    code: `# 1. Start Rekairo-ui from source (if developing locally)
cd renkairo/Rekairo-ui
npm install
npm run dev

# 2. Inside the Remote Shell (Shiro Bubblewrap Sandbox)
python counter.py`,
    notes: [
      { label: 'Companion Daemon', value: 'http://127.0.0.1:8000' },
      { label: 'RDTP TCP Listener', value: '0.0.0.0:50051' },
      { label: 'Shiro Control Plane', value: 'Port 8080 (REST + /ws/terminal)' },
    ],
  },
  {
    id: 'rdtp-sdk',
    title: '2. RDTP Python Consumer SDK',
    subtitle: 'Stream batches directly from your workstation into Python & PyTorch at 0.00s wait.',
    description:
      'The embedded renkairo SDK auto-resolves RENKAIRO_IDE_HOST (injected by Shiro), connects over TCP 50051, sends a PULL_REQUEST (codec 10), validates every 36-byte big-endian header and CRC32 digest, and yields batches while sending CREDIT_ACK (codec 5) tokens.',
    codeTitle: 'renkairo SDK API Examples',
    code: `import renkairo
from renkairo.torch import RDTPStreamDataset

# Option A: Stream batches & persist to disk on the fly
for batch in renkairo.load_batches(batch_size=4, save_dir="dataset"):
    process(batch)

# Option B: Stream individual images
for img_bytes in renkairo.load_data(batch_size=4):
    handle_image(img_bytes)

# Option C: PyTorch IterableDataset wrapper
dataset = RDTPStreamDataset(batch_size=32, host="100.80.255.14", port=50051)`,
    notes: [
      { label: 'Header Magic', value: '0x52445450 ("RDTP"), 36-byte >IQQIHHII' },
      { label: 'Auto Host Order', value: 'Explicit param -> RENKAIRO_IDE_HOST -> SSH_CLIENT -> GW -> 127.0.0.1' },
      { label: 'Codecs', value: '0=RAW_FP32, 1=JPEG, 2=WEBP, 5=CREDIT_ACK, 8=EPOCH_END, 10=PULL_REQUEST' },
    ],
  },
  {
    id: 'shiro-api',
    title: '3. Shiro Backend REST & WebSocket API',
    subtitle: 'Endpoints exposed by the Spring Boot 3.2.3 orchestration microservice.',
    description:
      'Shiro Backend coordinates authentication, Bubblewrap workspace lifecycle, persistent PTY WebSockets, container drivers, Google Colab GPU provisioning, and reverse TCP port tunneling.',
    codeTitle: 'Core Shiro Endpoints (:8080)',
    code: `POST /api/auth/login            # Issue HMAC-SHA256 JWT token
GET  /api/workspace             # Resolve or provision ~/.renkairo/workspaces/{userId}
POST /api/execution/run         # Execute command inside scoped workspace
GET  /health                    # Uptime and backend health diagnostics
WS   /ws/terminal               # Interactive PTY terminal + 16 KB replay buffer
WS   /ws/tunnel                 # Reverse TCP port forwarder`,
    notes: [
      { label: 'Framework', value: 'Java 21 + Spring Boot 3.2.3' },
      { label: 'Security', value: 'Stateless JWT AuthConfig + CORS guard' },
      { label: 'Providers', value: 'GoogleColabProvider, AWSCloudProvider, LocalDockerProvider' },
    ],
  },
  {
    id: 'sandbox',
    title: '4. Bubblewrap Kernel Sandbox',
    subtitle: 'Mount-namespace isolation protecting shared Linux compute nodes.',
    description:
      'WorkspaceSandboxService.java isolates every user terminal with Bubblewrap (bwrap). System binaries and libraries are read-only while only /workspace is writable under strict 0700 permissions.',
    codeTitle: 'Sandbox Verification inside Remote Shell',
    code: `# Verify workspace isolation & auto-injected IDE host
pwd                      # -> /workspace
echo $RENKAIRO_IDE_HOST  # -> 100.80.255.14
ls -ld .                 # -> drwx------ (0700)

# Open a sandbox URL in your local Windows/macOS browser
renkairo-open http://localhost:5000`,
    notes: [
      { label: 'Tier 1 Isolation', value: 'bwrap --ro-bind /usr /bin /lib /etc --unshare-all --share-net' },
      { label: 'Tier 2 Confinement', value: '.renkairo_profile + POSIX 0700 directory ownership' },
      { label: 'Browser Hook', value: '[RENKAIRO_ACTION:OPEN_URL] opens URLs on host workstation' },
    ],
  },
  {
    id: 'shortcuts',
    title: '5. IDE Shortcuts & Packaging',
    subtitle: 'Productivity shortcuts and Electron NSIS build commands.',
    description:
      'Navigate the Monaco editor, terminal tabs, and companion build targets rapidly using built-in keyboard bindings and npm scripts.',
    codeTitle: 'IDE Keyboard & Build Reference',
    code: `# IDE Shortcuts
Ctrl + P            Quick-open workspace file
Ctrl + Shift + P    Open Command Palette modal
Ctrl + \`            Toggle xterm.js Terminal Panel

# Package Windows NSIS & Portable executables
cd renkairo/Rekairo-ui
npm run build:exe   # Outputs into dist_electron/`,
    notes: [
      { label: 'Setup Binary', value: 'RenKairo IDE Setup 2.0.0.exe (NSIS)' },
      { label: 'Portable Binary', value: 'RenKairo IDE 1.0.0.exe (Standalone)' },
      { label: 'Alternative Shell', value: 'Tauri Rust wrapper supported via npm run tauri:build' },
    ],
  },
];

export const DocsSection: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<DocTopicId>('quickstart');
  const [copied, setCopied] = useState(false);

  const current = DOC_TOPICS.find((t) => t.id === activeTopic) || DOC_TOPICS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const icons: Record<DocTopicId, React.ElementType> = {
    quickstart: Terminal,
    'rdtp-sdk': Radio,
    'shiro-api': Cpu,
    sandbox: Shield,
    shortcuts: Command,
  };

  return (
    <section className="py-14 lg:py-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 font-mono text-xs font-bold uppercase">
            <BookOpen className="w-4 h-4" />
            <span>RenKairo Technical Documentation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Developer <span className="text-red-600">Reference &amp; SDK Docs</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Complete reference for Rekairo-ui IDE, the RDTP wire protocol, Shiro Spring Boot APIs, and Bubblewrap sandboxing.
          </p>
        </div>

        {/* Docs Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Topic Sidebar (Left 4 Cols) */}
          <div className="lg:col-span-4 space-y-2 bg-white dark:bg-[#12151e] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold px-3 py-1.5">
              Documentation Chapters
            </div>
            {DOC_TOPICS.map((topic) => {
              const Icon = icons[topic.id];
              const isSelected = topic.id === activeTopic;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl border transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'bg-red-600/10 border-red-600/40 text-red-600 font-bold'
                      : 'bg-transparent border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0a0b0e]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-xs sm:text-sm font-mono truncate">{topic.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Topic Content (Right 8 Cols) */}
          <div className="lg:col-span-8 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
            <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-5">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{current.title}</h2>
              <p className="text-sm font-medium text-red-600">{current.subtitle}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">{current.description}</p>
            </div>

            {/* Code Block */}
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-900 px-4 py-2 rounded-t-xl border border-slate-200 dark:border-slate-800 border-b-0 font-mono text-xs text-slate-700 dark:text-slate-300 font-semibold">
                <span>{current.codeTitle}</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 hover:text-red-600 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-red-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="bg-slate-50 dark:bg-[#0a0b0e] p-5 rounded-b-xl border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-200 overflow-x-auto leading-relaxed">
                <code>{current.code}</code>
              </pre>
            </div>

            {/* Technical Reference Notes */}
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Specification Notes
              </div>
              <div className="space-y-2">
                {current.notes.map((n) => (
                  <div
                    key={n.label}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0a0b0e] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
                  >
                    <span className="font-bold text-red-600 shrink-0">{n.label}</span>
                    <span className="text-slate-800 dark:text-slate-200 sm:text-right break-all">{n.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
