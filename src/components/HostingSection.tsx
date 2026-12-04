import React, { useState } from 'react';
import {
  Server,
  ShieldCheck,
  Network,
  Terminal,
  Copy,
  Check,
  Lock,
  Radio,
  Box,
} from 'lucide-react';

type DeployMode = 'shiro-linux' | 'docker-web' | 'worker-node';

const DEPLOY_PROFILES: Record<
  DeployMode,
  {
    title: string;
    badge: string;
    summary: string;
    ports: string[];
    command: string;
    configSnippet: string;
    configTitle: string;
  }
> = {
  'shiro-linux': {
    title: 'Self-Hosted Shiro Control Plane (Linux + Bubblewrap)',
    badge: 'Spring Boot 3.2.3 • Java 21',
    summary:
      'Run the full multi-tenant execution engine on Arch Linux or Ubuntu 22.04+. Provisions POSIX 0700 workspaces inside Bubblewrap mount namespaces and bridges PTY shells over WebSockets.',
    ports: ['8080/tcp — Shiro REST API & /ws/terminal', '50051/tcp — Outbound/Mesh RDTP Pull Target'],
    command: `cd shiro/shiro-backend\n./mvnw clean test\n./mvnw spring-boot:run`,
    configTitle: 'Bubblewrap Sandbox Mount Policy (WorkspaceSandboxService)',
    configSnippet: `bwrap \\
  --ro-bind /usr /usr \\
  --ro-bind /lib /lib \\
  --ro-bind /bin /bin \\
  --ro-bind /etc /etc \\
  --proc /proc --dev /dev --tmpfs /tmp \\
  --bind ~/.renkairo/workspaces/usr_01 /workspace \\
  --unshare-all --share-net \\
  --setenv RENKAIRO_IDE_HOST 100.80.255.14 \\
  --setenv RENKAIRO_IDE_PORT 50051`,
  },
  'docker-web': {
    title: 'Docker + Nginx Hosting (Blog & Release Hub)',
    badge: 'Multi-Stage Alpine Nginx',
    summary:
      'Deploy this Blog-Installer web application and download hub on any VPS, AWS EC2, or local Docker host with gzip compression and large-binary attachment headers.',
    ports: ['80/tcp — Static React + Vite Production Bundle', '/downloads/ — Verified Installer Scripts & Checksums'],
    command: `docker build -t renkairo-blog-installer:latest .\ndocker run -d -p 80:80 --name renkairo-blog renkairo-blog-installer:latest`,
    configTitle: 'nginx.conf Download & SPA Routing',
    configSnippet: `location / {
    try_files $uri $uri/ /index.html;
}

location /downloads/ {
    types { application/x-msdownload exe; }
    add_header Content-Disposition "attachment";
    add_header Access-Control-Allow-Origin "*";
}`,
  },
  'worker-node': {
    title: 'Bare-Metal / Tailscale Compute Node Join',
    badge: 'WireGuard Mesh + FastAPI / Python SDK',
    summary:
      'Federate idle workstations, lab GPUs, or cloud VMs over Tailscale mesh networking so remote scripts pull datasets directly from your local IDE at 0.00s wait.',
    ports: ['50051/tcp — Reverse RDTP Pull over Tailscale', '8000/tcp — IDE Companion Daemon Proxy'],
    command: `bash install-renkairo.sh --mode node --master-ip "100.100.172.28" --node-name "gpu-node-01"\nexport RENKAIRO_IDE_HOST="100.80.255.14"\npython counter.py`,
    configTitle: 'DuckDNS Dynamic IPv4/IPv6 Updater (StartUP.md)',
    configSnippet: `# Keep home-lab or dynamic VPS domain synchronized:
curl "https://www.duckdns.org/update?domains=renkairo&token=<DUCKDNS_TOKEN>&ip=<IPV4>&ipv6=<IPV6>"`,
  },
};

export const HostingSection: React.FC = () => {
  const [mode, setMode] = useState<DeployMode>('shiro-linux');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const active = DEPLOY_PROFILES[mode];

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-14 lg:py-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 font-mono text-xs font-bold uppercase">
            <Server className="w-4 h-4" />
            <span>Self-Hosting &amp; Cluster Deployment</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Host RenKairo on Your <span className="text-red-600">Own Cloud or Bare Metal</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Run Shiro Control Plane on Linux with Bubblewrap isolation, connect nodes securely over Tailscale WireGuard tunnels, or deploy the web installer portal behind Docker and Nginx.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 'shiro-linux' as DeployMode, icon: ShieldCheck, title: 'Shiro Control Plane', sub: 'Spring Boot 3 + bwrap' },
            { id: 'docker-web' as DeployMode, icon: Box, title: 'Docker Web Hub', sub: 'Nginx Static + Downloads' },
            { id: 'worker-node' as DeployMode, icon: Network, title: 'Mesh Worker Node', sub: 'Tailscale + RDTP Pull' },
          ].map((item) => {
            const Icon = item.icon;
            const selected = mode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setMode(item.id)}
                className={`p-5 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                  selected
                    ? 'bg-red-600/10 dark:bg-red-950/30 border-red-600 shadow-sm'
                    : 'bg-white dark:bg-[#12151e] border-slate-200 dark:border-slate-800 hover:border-red-600/40'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-600 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{item.title}</div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">{item.sub}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Hosting Profile Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
            <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold text-red-600 uppercase">{active.badge}</span>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{active.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{active.summary}</p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 uppercase flex items-center gap-2">
                <Radio className="w-4 h-4 text-red-600" />
                <span>Network Ports &amp; Endpoints</span>
              </div>
              <ul className="space-y-2">
                {active.ports.map((p) => (
                  <li
                    key={p}
                    className="text-xs font-mono px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0a0b0e] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 uppercase flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-red-600" />
                  <span>Launch Commands</span>
                </span>
                <button
                  onClick={() => copyText(active.command, 'cmd')}
                  className="text-xs font-mono text-red-600 hover:underline flex items-center gap-1"
                >
                  {copiedId === 'cmd' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'cmd' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="bg-slate-50 dark:bg-[#0a0b0e] p-4 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-200 overflow-x-auto leading-relaxed">
                <code>{active.command}</code>
              </pre>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-red-600" />
                <span className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase">
                  {active.configTitle}
                </span>
              </div>
              <button
                onClick={() => copyText(active.configSnippet, 'cfg')}
                className="text-xs font-mono text-red-600 hover:underline flex items-center gap-1"
              >
                {copiedId === 'cfg' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 'cfg' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <pre className="bg-slate-50 dark:bg-[#0a0b0e] p-4 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-200 overflow-x-auto leading-relaxed">
              <code>{active.configSnippet}</code>
            </pre>

            {/* Port Reference Matrix */}
            <div className="pt-2 space-y-3">
              <div className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 uppercase">
                RenKairo Standard Port Allocation Matrix
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                {[
                  { port: ':5173', service: 'Rekairo-ui Vite Dev' },
                  { port: ':8000', service: 'Node Companion + Git' },
                  { port: ':50051', service: 'RDTP TCP Provider' },
                  { port: ':8080', service: 'Shiro Spring Boot + WS' },
                ].map((row) => (
                  <div
                    key={row.port}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#0a0b0e] border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <span className="font-bold text-red-600">{row.port}</span>
                    <span className="text-slate-700 dark:text-slate-300 truncate ml-2">{row.service}</span>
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
