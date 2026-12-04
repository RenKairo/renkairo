import React, { useState, useMemo } from 'react';
import {
  Download,
  Check,
  Copy,
  ShieldCheck,
  Monitor,
  Cpu,
  HardDrive,
  FileCode,
  CheckCircle2,
  Terminal,
  PackageCheck,
  History,
  Sparkles,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { OFFICIAL_INSTALLER } from '../data/blogData';
import { PlatformId } from '../types';

const INSTALL_COMPONENTS = [
  {
    id: 'core-ide',
    label: 'RenKairo Desktop IDE Core',
    detail: 'Electron 44, React 19, Monaco Editor, xterm.js & Git Engine',
    required: true,
    size: '108 MB',
  },
  {
    id: 'rdtp-daemon',
    label: 'RDTP Streaming Engine (TCP :50051)',
    detail: 'Zero-wait batch server, CRC32 framing & Theorem 1 Telemetry Studio',
    required: true,
    size: '8 MB',
  },
  {
    id: 'rdtp-sdk',
    label: 'Python RDTP Consumer SDK (renkairo)',
    detail: 'renkairo.load_data(), load_batches() & PyTorch IterableDataset',
    required: false,
    size: '1.2 MB',
  },
  {
    id: 'shiro-bridge',
    label: 'Shiro Remote Mesh & Tailscale Profile',
    detail: 'Auto-discovers Tailscale IP for Bubblewrap sandbox terminal sessions',
    required: false,
    size: '4.8 MB',
  },
];

export const InstallerSection: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('windows-setup');
  const [selectedComponents, setSelectedComponents] = useState<string[]>([
    'core-ide',
    'rdtp-daemon',
    'rdtp-sdk',
    'shiro-bridge',
  ]);
  const [silentInstall, setSilentInstall] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'features' | 'requirements' | 'installation' | 'changelog'>('features');
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);

  const activeArtifact = useMemo(
    () => OFFICIAL_INSTALLER.editions.find((e) => e.id === selectedPlatform) || OFFICIAL_INSTALLER.editions[0],
    [selectedPlatform]
  );

  const toggleComponent = (id: string, required: boolean) => {
    if (required) return;
    setSelectedComponents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const generatedInstallCommand = useMemo(() => {
    const includeSdk = selectedComponents.includes('rdtp-sdk');
    if (selectedPlatform === 'windows-setup') {
      const flags = [
        '-Edition setup',
        silentInstall ? '-Silent' : '',
        includeSdk ? '-InstallRdtpSdk' : '',
      ]
        .filter(Boolean)
        .join(' ');
      return `.\\install-renkairo.ps1 ${flags}`;
    }
    if (selectedPlatform === 'windows-portable') {
      const flags = ['-Edition portable', includeSdk ? '-InstallRdtpSdk' : '']
        .filter(Boolean)
        .join(' ');
      return `.\\install-renkairo.ps1 ${flags}`;
    }
    if (selectedPlatform === 'linux-node') {
      return selectedComponents.includes('shiro-bridge')
        ? 'bash install-renkairo.sh --mode node'
        : 'bash install-renkairo.sh --mode sdk';
    }
    return 'bash install-renkairo.sh --mode ide';
  }, [selectedPlatform, selectedComponents, silentInstall]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const triggerNotice = (label: string) => {
    setInstallFeedback(label);
    setTimeout(() => setInstallFeedback(null), 4000);
  };

  return (
    <section id="download-hub" className="py-16 lg:py-24 border-t border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 text-xs font-mono font-bold uppercase">
            <ShieldCheck className="w-4 h-4 text-red-600" />
            <span>Official Verified Release & Setup Wizard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Install RenKairo Desktop IDE <span className="text-red-600">v2.0.0</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
            Download the signed Windows NSIS setup executable, Portable binary, or automated Linux/macOS bootstrapper—complete with real SHA-256 verification and modular component selection.
          </p>
        </div>

        {/* Platform Selector Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {OFFICIAL_INSTALLER.editions.map((edition) => {
            const isSelected = edition.id === selectedPlatform;
            return (
              <button
                key={edition.id}
                onClick={() => setSelectedPlatform(edition.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'bg-red-600/10 dark:bg-red-950/30 border-red-600 shadow-sm'
                    : 'bg-white dark:bg-[#12151e] border-slate-200 dark:border-slate-800 hover:border-red-600/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`text-xs font-mono font-bold uppercase ${isSelected ? 'text-red-600' : 'text-slate-500 dark:text-slate-400'}`}>
                    {edition.channel}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0a0b0e] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    v{edition.version}
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">{edition.shortLabel}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 truncate">{edition.platform}</div>
              </button>
            );
          })}
        </div>

        {/* Main Installer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Installer Wizard Card (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
            
            {/* Release Artifact Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center shrink-0">
                  <FileCode className="w-7 h-7 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-mono break-all">
                    {activeArtifact.fileName}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono mt-1">
                    <span>Size: <strong className="text-slate-900 dark:text-slate-200">{activeArtifact.displayFileSize}</strong></span>
                    <span>•</span>
                    <span>Arch: <strong className="text-slate-900 dark:text-slate-200">{activeArtifact.arch}</strong></span>
                    <span>•</span>
                    <span>Released: <strong className="text-red-600">{activeArtifact.buildDate}</strong></span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {activeArtifact.notes}
            </p>

            {/* Step 1: Customize Installer Components */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-red-600" />
                  <span>Step 1 — Configure Setup Modules</span>
                </h4>
                {activeArtifact.silentSupported && (selectedPlatform === 'windows-setup') && (
                  <label className="flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={silentInstall}
                      onChange={(e) => setSilentInstall(e.target.checked)}
                      className="rounded border-slate-300 text-red-600 focus:ring-red-600"
                    />
                    <span>Silent NSIS Mode (/S)</span>
                  </label>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {INSTALL_COMPONENTS.map((comp) => {
                  const checked = selectedComponents.includes(comp.id);
                  return (
                    <button
                      type="button"
                      key={comp.id}
                      onClick={() => toggleComponent(comp.id, comp.required)}
                      className={`p-3 rounded-xl border text-left transition-all flex items-start gap-2.5 ${
                        checked
                          ? 'bg-slate-50 dark:bg-[#0a0b0e] border-red-600/40'
                          : 'bg-slate-50/50 dark:bg-[#0a0b0e]/50 border-slate-200 dark:border-slate-800 opacity-70'
                      } ${comp.required ? 'cursor-default' : 'cursor-pointer hover:border-red-600/60'}`}
                    >
                      <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                        checked
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}>
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{comp.label}</span>
                          <span className="text-[10px] font-mono text-slate-500 shrink-0">{comp.size}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">{comp.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Primary Download Actions */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold flex items-center gap-2">
                <Download className="w-4 h-4 text-red-600" />
                <span>Step 2 — Download Verified Installer</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={activeArtifact.downloadUrl}
                  target={activeArtifact.downloadUrl.startsWith('http') ? '_blank' : undefined}
                  rel={activeArtifact.downloadUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  download={!activeArtifact.downloadUrl.startsWith('http') ? activeArtifact.fileName : undefined}
                  onClick={() => triggerNotice(`Started download for ${activeArtifact.fileName}`)}
                  className="flex items-center justify-center gap-2.5 px-5 py-3.5 bg-red-700 hover:bg-red-600 text-white font-bold rounded-xl text-sm transition-colors shadow-md"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>Download {activeArtifact.shortLabel}</span>
                  {activeArtifact.downloadUrl.startsWith('http') && <ExternalLink className="w-3.5 h-3.5 opacity-80" />}
                </a>

                <a
                  href={activeArtifact.bootstrapperUrl}
                  download={activeArtifact.bootstrapperName}
                  onClick={() => triggerNotice(`Downloaded verified bootstrapper ${activeArtifact.bootstrapperName}`)}
                  className="flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-[#0a0b0e] dark:hover:bg-slate-900 text-white font-semibold rounded-xl text-sm border border-slate-700 transition-colors"
                >
                  <Terminal className="w-4 h-4 text-red-500" />
                  <span>Get {activeArtifact.bootstrapperName}</span>
                </a>
              </div>

              {installFeedback && (
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{installFeedback}</span>
                </div>
              )}

              {/* Generated Bootstrapper Command */}
              <div className="bg-slate-50 dark:bg-[#0a0b0e] p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Generated Automated Install Command:
                  </div>
                  <code className="block text-xs font-mono text-red-600 dark:text-red-400 font-bold truncate mt-0.5">
                    {generatedInstallCommand}
                  </code>
                </div>
                <button
                  onClick={() => copyToClipboard(generatedInstallCommand, 'cmd')}
                  className="px-3 py-1.5 bg-white dark:bg-[#141720] hover:bg-slate-100 dark:hover:bg-[#1a1e2b] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors shrink-0"
                >
                  {copiedKey === 'cmd' ? <Check className="w-3.5 h-3.5 text-red-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'cmd' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Cryptographic Verification Hashes */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 font-semibold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-600" />
                  <span>Step 3 — Cryptographic Verification</span>
                </h4>
                <a
                  href={activeArtifact.checksumUrl}
                  download="checksums.sha256"
                  className="text-xs font-mono text-red-600 hover:underline flex items-center gap-1 font-semibold"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>checksums.sha256</span>
                </a>
              </div>

              <div className="bg-slate-50 dark:bg-[#0a0b0e] p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">SHA-256 Digest:</div>
                  <div className="text-xs font-mono text-slate-900 dark:text-slate-200 font-medium truncate">{activeArtifact.sha256}</div>
                </div>
                <button
                  onClick={() => copyToClipboard(activeArtifact.sha256, 'sha256')}
                  className="px-3 py-1.5 bg-white dark:bg-[#141720] hover:bg-slate-100 dark:hover:bg-[#1a1e2b] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors shrink-0"
                >
                  {copiedKey === 'sha256' ? <Check className="w-3.5 h-3.5 text-red-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'sha256' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="bg-slate-50 dark:bg-[#0a0b0e] p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">MD5 Digest:</div>
                  <div className="text-xs font-mono text-slate-900 dark:text-slate-200 font-medium truncate">{activeArtifact.md5}</div>
                </div>
                <button
                  onClick={() => copyToClipboard(activeArtifact.md5, 'md5')}
                  className="px-3 py-1.5 bg-white dark:bg-[#141720] hover:bg-slate-100 dark:hover:bg-[#1a1e2b] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors shrink-0"
                >
                  {copiedKey === 'md5' ? <Check className="w-3.5 h-3.5 text-red-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'md5' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Tabbed Specifications Panel (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#12151e] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm">
            
            {/* Tab Navigation */}
            <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-800 pb-3 gap-1.5">
              {[
                { id: 'features', label: 'Included' },
                { id: 'requirements', label: 'Sys Specs' },
                { id: 'installation', label: 'CLI Verify' },
                { id: 'changelog', label: 'Changelog' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                    activeTab === t.id
                      ? 'bg-red-600/10 text-red-600 border border-red-600/30'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab 1: Features */}
            {activeTab === 'features' && (
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-red-600" />
                  <span>Bundled Inside RenKairo IDE v2.0.0:</span>
                </h4>
                <ul className="space-y-2.5">
                  {OFFICIAL_INSTALLER.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-300 leading-relaxed font-medium">
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tab 2: System Specs */}
            {activeTab === 'requirements' && (
              <div className="space-y-4 text-xs font-mono">
                <div className="space-y-1">
                  <div className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-semibold">
                    <Monitor className="w-3.5 h-3.5 text-red-600" />
                    <span>Operating Systems:</span>
                  </div>
                  <div className="text-slate-900 dark:text-slate-200 pl-5 font-medium">{OFFICIAL_INSTALLER.minRequirements.os}</div>
                </div>

                <div className="space-y-1">
                  <div className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-semibold">
                    <Cpu className="w-3.5 h-3.5 text-red-600" />
                    <span>Processor & Memory:</span>
                  </div>
                  <div className="text-slate-900 dark:text-slate-200 pl-5 font-medium">
                    {OFFICIAL_INSTALLER.minRequirements.cpu} • {OFFICIAL_INSTALLER.minRequirements.ram}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-semibold">
                    <HardDrive className="w-3.5 h-3.5 text-red-600" />
                    <span>Disk Footprint:</span>
                  </div>
                  <div className="text-slate-900 dark:text-slate-200 pl-5 font-medium">{OFFICIAL_INSTALLER.minRequirements.disk}</div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-slate-600 dark:text-slate-400 font-semibold uppercase text-[11px]">Optional Ecosystem Runtimes:</div>
                  <ul className="space-y-1.5 pl-1">
                    {OFFICIAL_INSTALLER.minRequirements.optional.map((opt, idx) => (
                      <li key={idx} className="text-[11px] text-slate-700 dark:text-slate-300 flex items-start gap-2">
                        <span className="text-red-600 font-bold">•</span>
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 3: CLI Verification */}
            {activeTab === 'installation' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase font-semibold">
                      Verify Hash ({activeArtifact.shortLabel}):
                    </h4>
                    <button
                      onClick={() => copyToClipboard(activeArtifact.cliVerifyCmd, 'cliVerify')}
                      className="text-xs font-mono text-red-600 hover:underline flex items-center gap-1"
                    >
                      {copiedKey === 'cliVerify' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'cliVerify' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="bg-slate-50 dark:bg-[#0a0b0e] p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200 overflow-x-auto">
                    {activeArtifact.cliVerifyCmd}
                  </pre>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase font-semibold">
                      Run Automated Installer:
                    </h4>
                    <button
                      onClick={() => copyToClipboard(activeArtifact.cliInstallCmd, 'cliInstall')}
                      className="text-xs font-mono text-red-600 hover:underline flex items-center gap-1"
                    >
                      {copiedKey === 'cliInstall' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'cliInstall' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="bg-slate-50 dark:bg-[#0a0b0e] p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs text-red-600 dark:text-red-400 font-bold overflow-x-auto">
                    {activeArtifact.cliInstallCmd}
                  </pre>
                </div>

                <div className="bg-slate-50 dark:bg-[#0a0b0e] p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-800 dark:text-slate-200"># Install Python RDTP Consumer SDK</div>
                  <div>pip install git+https://github.com/RenKairo/Renkairo-ui.git#subdirectory=backend/rdtp/sdk</div>
                </div>
              </div>
            )}

            {/* Tab 4: Changelog */}
            {activeTab === 'changelog' && (
              <div className="space-y-4">
                {OFFICIAL_INSTALLER.changelog.map((rel) => (
                  <div key={rel.version} className="space-y-2 pb-3 border-b last:border-b-0 border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-red-600 flex items-center gap-1.5">
                        <History className="w-3.5 h-3.5" />
                        {rel.version}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{rel.date}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {rel.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                          <span className="text-red-600 font-bold">›</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
