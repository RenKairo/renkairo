import { BlogPost, InstallerInfo } from '../types';

export const COMPANY_INFO = {
  name: 'RenKairo',
  legalName: 'RenKairo Intelligence Lab',
  tagline: 'Intent-Driven Cloud Orchestration & Zero-Wait AI Engineering Canvas',
  founded: '2025',
  email: 'contact@renkairo.io',
  githubOrg: 'https://github.com/RenKairo',
  repos: {
    ide: 'https://github.com/RenKairo/Renkairo-ui',
    blogInstaller: 'https://github.com/RenKairo/Blog-Installer',
  },
  releaseTag: 'v2.0.0',
  releaseDate: 'September 29, 2026',
  founder: {
    name: 'Mahammad Azhar',
    role: 'Founder, Lead Architect & Core Systems Engineer',
    initials: 'MA',
    bio: 'Systems engineer focused on distributed ML data transport (RDTP), Linux kernel sandboxing (Bubblewrap), and developer environments that eliminate infrastructure friction.',
  },
};

export const OFFICIAL_INSTALLER: InstallerInfo = {
  version: '2.0.0 (NSIS Setup) / 1.0.0 (Portable)',
  buildDate: 'September 29, 2026',
  fileSize: '122.88 MB (117.18 MiB)',
  fileSizeBytes: 122876715,
  fileName: 'RenKairo IDE Setup 2.0.0.exe',
  downloadUrl: 'https://github.com/RenKairo/Renkairo-ui/releases/download/v1.0.0/RenKairo.IDE.Setup.2.0.0.exe',
  sha256: '1B61758515CE36883B348805B4EB247E95327A6A4F010AE5D241493402F4C083',
  md5: '212FDFFDFEAF80B1BF5DB440A827BD59',
  sha512: 'vREgEVQlDzwKvA6EKzDCNTgGIEbjMoUfDerWON3rT2hWpTqbj8MuKKBHGrDJNST8pOfHNhs60PO9lwXYC7He4A==',
  minRequirements: {
    os: 'Windows 10 / 11 (64-bit), Ubuntu 22.04+ / Arch Linux, or macOS 12+',
    cpu: 'Intel Core i5 (8th Gen+) or AMD Ryzen 5 (4+ logical cores)',
    ram: '4 GB RAM (8 GB+ recommended for Monaco + concurrent RDTP streaming)',
    disk: '500 MB free space for Desktop IDE core + 2 GB for Docker/Node caches',
    optional: [
      'Tailscale / WireGuard mesh (for zero-config remote RDTP host discovery)',
      'Python 3.11+ (for renkairo & rdtp consumer streaming SDKs)',
      'Java 21 JDK + Bubblewrap (bwrap) on Linux host for Shiro Control Plane',
      'Docker Desktop 4.25+ (for local containerized workloads)',
    ],
  },
  recommendedRequirements: {
    os: 'Windows 11 Pro (x64) Client + Arch/Ubuntu Linux Remote Compute Node',
    cpu: '8-Core x86_64 CPU with hardware virtualization',
    ram: '16 GB RAM for simultaneous IDE, Companion Daemon & multi-batch prefetching',
    disk: 'NVMe SSD with 10 GB+ workspace & dataset buffer headroom',
    network: 'Tailscale P2P WireGuard tunnel or 100+ Mbps LAN/WAN uplink',
  },
  features: [
    'Electron 44 + React 19 Desktop IDE with Monaco multi-tab Code Editor & Diff Viewer',
    'Local Node.js Companion Daemon (port 8000) with node-pty interactive shells & Git Engine',
    'Built-in RDTP Provider Server (TCP port 50051) for zero-wait dataset batch streaming',
    'Theorem 1 Telemetry Studio tracking T_prep, T_net, T_dma, T_gpu & GPU duty cycle',
    'Remote Shiro Control Plane bridge (port 8080) with Bubblewrap (bwrap) kernel sandboxing',
    'PeerJS WebRTC zero-latency screen sharing & reverse TCP Port Forwarder',
    'NSIS Windows installer with custom install path, Desktop & Start Menu shortcuts',
  ],
  changelog: [
    {
      version: 'v2.0.0 Setup Build',
      date: 'September 29, 2026',
      highlights: [
        'Added integrated RDTP TCP 50051 Provider Daemon inside Desktop IDE companion server',
        'Auto-injected Tailscale RENKAIRO_IDE_HOST resolution for zero-config remote pulls',
        'Upgraded xterm.js remote bridge with 16 KB circular replay buffer & CRLF normalization',
        'Shipped Windows NSIS installer (RenKairo IDE Setup 2.0.0.exe, 122.88 MB) with verified SHA-256',
      ],
    },
    {
      version: 'v1.0.0 Core & Portable',
      date: 'August 30, 2026',
      highlights: [
        'Initial Electron 44 + React 19 + Monaco + xterm.js workspace release',
        'Spring Boot 3.2.3 Shiro orchestrator with Google Colab, AWS, and Docker providers',
        'Standalone Portable executable (RenKairo IDE 1.0.0.exe, 122.65 MB)',
      ],
    },
  ],
  editions: [
    {
      id: 'windows-setup',
      label: 'Windows NSIS Installer (Recommended)',
      shortLabel: 'Windows Setup .exe',
      platform: 'Windows 10 / 11 (x64)',
      arch: 'x86_64',
      version: '2.0.0',
      channel: 'Stable Release',
      buildDate: 'September 29, 2026',
      fileName: 'RenKairo IDE Setup 2.0.0.exe',
      displayFileSize: '122.88 MB',
      fileSizeBytes: 122876715,
      downloadUrl: 'https://github.com/RenKairo/Renkairo-ui/releases/download/v1.0.0/RenKairo.IDE.Setup.2.0.0.exe',
      bootstrapperUrl: '/downloads/install-renkairo.ps1',
      bootstrapperName: 'install-renkairo.ps1',
      checksumUrl: '/downloads/checksums.sha256',
      sha256: '1B61758515CE36883B348805B4EB247E95327A6A4F010AE5D241493402F4C083',
      md5: '212FDFFDFEAF80B1BF5DB440A827BD59',
      sha512: 'vREgEVQlDzwKvA6EKzDCNTgGIEbjMoUfDerWON3rT2hWpTqbj8MuKKBHGrDJNST8pOfHNhs60PO9lwXYC7He4A==',
      cliVerifyCmd: 'Get-FileHash ".\\RenKairo IDE Setup 2.0.0.exe" -Algorithm SHA256',
      cliInstallCmd: '.\\RenKairo.IDE.Setup.2.0.0.exe /S',
      silentSupported: true,
      notes: 'Full NSIS wizard supporting custom install directory, Start Menu & Desktop shortcuts, and clean uninstallation.',
    },
    {
      id: 'windows-portable',
      label: 'Windows Portable Binary',
      shortLabel: 'Windows Portable',
      platform: 'Windows 10 / 11 (x64)',
      arch: 'x86_64',
      version: '1.0.0',
      channel: 'Portable',
      buildDate: 'September 29, 2026',
      fileName: 'RenKairo IDE 1.0.0.exe',
      displayFileSize: '122.65 MB',
      fileSizeBytes: 122653878,
      downloadUrl: 'https://github.com/RenKairo/Renkairo-ui/releases/download/v1.0.0/RenKairo.IDE.1.0.0.exe',
      bootstrapperUrl: '/downloads/install-renkairo.ps1',
      bootstrapperName: 'install-renkairo.ps1',
      checksumUrl: '/downloads/checksums.sha256',
      sha256: '7781840A1BFB7F7E65A51F4CA98413202DDB805FC189FC092B668CCFD8B2F7A4',
      md5: '2114E6D834664E845BFE99695ACAD89D',
      cliVerifyCmd: 'Get-FileHash ".\\RenKairo IDE 1.0.0.exe" -Algorithm SHA256',
      cliInstallCmd: '.\\install-renkairo.ps1 -Edition portable',
      silentSupported: false,
      notes: 'Single self-contained executable. Runs directly without admin rights or registry modifications.',
    },
    {
      id: 'linux-node',
      label: 'Linux Compute Node + RDTP SDK',
      shortLabel: 'Linux / Shiro Node',
      platform: 'Ubuntu 22.04+ / Arch Linux',
      arch: 'x86_64 / arm64',
      version: '2.0.0',
      channel: 'Bash Installer',
      buildDate: 'September 29, 2026',
      fileName: 'install-renkairo.sh',
      displayFileSize: '3.6 KB (Script)',
      fileSizeBytes: 3680,
      downloadUrl: '/downloads/install-renkairo.sh',
      bootstrapperUrl: '/downloads/install-renkairo.sh',
      bootstrapperName: 'install-renkairo.sh',
      checksumUrl: '/downloads/checksums.sha256',
      sha256: 'Verified via script + Bubblewrap bwrap preflight',
      md5: 'Served directly from /downloads/install-renkairo.sh',
      cliVerifyCmd: 'bwrap --version && java -version && python3 --version',
      cliInstallCmd: 'bash install-renkairo.sh --mode node',
      silentSupported: true,
      notes: 'Configures the Python RDTP consumer SDK, verifies Bubblewrap (bwrap) kernel namespaces, and prepares Shiro compute node manifests.',
    },
    {
      id: 'macos-source',
      label: 'macOS / Developer Source Build',
      shortLabel: 'macOS / Source',
      platform: 'macOS 12+ / Cross-Platform',
      arch: 'Apple Silicon / x64',
      version: '2.0.0',
      channel: 'Git + Node 20',
      buildDate: 'September 29, 2026',
      fileName: 'install-renkairo.sh',
      displayFileSize: 'Git Source + Vite/Electron',
      fileSizeBytes: 3680,
      downloadUrl: '/downloads/install-renkairo.sh',
      bootstrapperUrl: '/downloads/install-renkairo.sh',
      bootstrapperName: 'install-renkairo.sh',
      checksumUrl: '/downloads/checksums.sha256',
      sha256: 'Verified from github.com/RenKairo/Renkairo-ui',
      md5: 'Source-verified npm build',
      cliVerifyCmd: 'node -v && git --version',
      cliInstallCmd: 'git clone https://github.com/RenKairo/Renkairo-ui.git && cd Renkairo-ui && npm install && npm run dev',
      silentSupported: true,
      notes: 'Builds Rekairo-ui directly from source with React 19, Electron 44, and the local Node companion daemon.',
    },
  ],
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Introducing RenKairo IDE & The Hybrid Control Plane',
    subtitle: 'A next-gen cloud IDE combining Electron 44, Monaco, xterm.js, and Spring Boot 3 remote sandboxes.',
    slug: 'introducing-renkairo-ide',
    author: {
      name: 'Mahammad Azhar',
      role: 'Founder & Lead Systems Architect',
      initials: 'MA',
    },
    date: 'September 29, 2026',
    readTime: '6 min read',
    category: 'RENKAIRO',
    tags: ['Electron 44', 'Spring Boot 3', 'Monaco Editor', 'xterm.js', 'Cloud Mesh'],
    summary: 'How RenKairo unifies a local desktop IDE, a Node.js companion daemon on port 8000, and a Linux Spring Boot 3 sandbox engine into one cohesive workspace.',
    codeSnippet: {
      language: 'java',
      filename: 'WorkspaceSandboxService.java',
      code: `public List<String> buildTerminalCommand(Path workspaceDir, String userId, String clientIp, int idePort) {
    List<String> cmd = new ArrayList<>(List.of(
        "bwrap",
        "--ro-bind", "/usr", "/usr",
        "--ro-bind", "/bin", "/bin",
        "--ro-bind", "/etc", "/etc",
        "--bind", workspaceDir.toAbsolutePath().toString(), "/workspace",
        "--unshare-all", "--share-net",
        "--setenv", "RENKAIRO_IDE_HOST", clientIp,
        "--setenv", "RENKAIRO_IDE_PORT", String.valueOf(idePort),
        "/bin/bash", "--rcfile", "/workspace/.renkairo_profile"
    ));
    return cmd;
}`,
    },
    content: `
### The Cloud Orchestration Paradox

Modern software and AI engineering infrastructure has become deeply fragmented. Developers constantly context-switch between local editors, SSH terminals, Docker Desktop containers, Google Colab notebooks, and cloud VPC consoles before writing a single meaningful line of code.

**RenKairo** eliminates this fragmentation through a two-pillar hybrid architecture:

- **Rekairo-ui (Desktop & Web IDE)**: Built on **Electron 44**, **React 19**, **Monaco Editor**, and **xterm.js**, backed by a local Node.js companion daemon listening on \`http://127.0.0.1:8000\` and an RDTP streaming server on TCP port \`50051\`.
- **Shiro Control Plane (Remote Execution Engine)**: A **Java 21 / Spring Boot 3.2.3** server running on Linux compute hosts (\`port 8080\`). It isolates every developer session in kernel namespaces via **Bubblewrap (\`bwrap\`)** and bridges interactive PTY sessions back to the IDE over WebSockets.

### Seamless Local-to-Remote Continuity

When a developer opens a **Remote Shell** tab inside RenKairo IDE, \`TerminalPanel.tsx\` queries the local companion daemon (\`/api/rdtp/host-info\`) to discover the workstation's active **Tailscale** mesh IP and forwards it automatically as \`ide_host\` to Shiro.

Inside Shiro, \`RemoteTerminalWebSocketHandler.java\` persists the PTY session with a **16 KB circular replay buffer** and a **30-minute inactivity reaper**. Even if Wi-Fi drops mid-command, reconnecting restores your exact terminal history and running processes without losing state.
`,
  },
  {
    id: 'post-2',
    title: 'Install RenKairo IDE v2.0.0 & RDTP SDK in Minutes',
    subtitle: 'Verified Windows NSIS setup, Portable executable, SHA-256 verification, and Linux node onboarding.',
    slug: 'install-renkairo-in-minutes',
    author: {
      name: 'Mahammad Azhar',
      role: 'Founder & Lead Systems Architect',
      initials: 'MA',
    },
    date: 'September 29, 2026',
    readTime: '4 min read',
    category: 'INSTALL',
    tags: ['Setup', 'NSIS Installer', 'Windows x64', 'SHA-256', 'RDTP SDK'],
    summary: 'Complete installation walkthrough for RenKairo Desktop IDE v2.0.0 Setup (122.88 MB), Portable v1.0.0, cryptographic hash verification, and Python SDK setup.',
    codeSnippet: {
      language: 'powershell',
      filename: 'verify-and-install.ps1',
      code: `# 1. Verify official SHA-256 signature of RenKairo IDE Setup 2.0.0.exe
Get-FileHash ".\\RenKairo IDE Setup 2.0.0.exe" -Algorithm SHA256
# Expected: 1B61758515CE36883B348805B4EB247E95327A6A4F010AE5D241493402F4C083

# 2. Or run our automated verified bootstrapper:
.\\install-renkairo.ps1 -Edition setup -InstallRdtpSdk`,
    },
    content: `
### Choosing the Right Installation Package

RenKairo distributes signed, reproducible builds directly from the \`Rekairo-ui\` Electron builder pipeline:

- **Windows 64-bit NSIS Installer (\`RenKairo IDE Setup 2.0.0.exe\`, 122.88 MB)**: Recommended for daily engineering. Supports custom install paths, Start Menu & Desktop shortcuts, and silent enterprise rollout via \`/S\`.
- **Windows Portable Edition (\`RenKairo IDE 1.0.0.exe\`, 122.65 MB)**: Zero-install binary ideal for USB drives or restricted workstations without registry writes.
- **Linux Compute Node & RDTP SDK (\`install-renkairo.sh\`)**: Automated Bash installer that sets up the \`renkairo\` Python streaming client and checks **Bubblewrap (\`bwrap\`)** and **Java 21** readiness.

### Always Verify Cryptographic Integrity

Every release binary includes verified **SHA-256** and **MD5** hashes published in \`/downloads/checksums.sha256\`. Our PowerShell bootstrapper (\`install-renkairo.ps1\`) automatically validates the downloaded executable before launching the NSIS wizard.

### Post-Install First Launch

Once installed, launch **RenKairo IDE**. The Electron main process automatically starts the Node.js companion daemon on port \`8000\` and opens the **RDTP Provider Daemon** on TCP \`0.0.0.0:50051\` so your datasets are immediately streamable.
`,
  },
  {
    id: 'post-3',
    title: 'Zero-Wait ML Streaming with RDTP & Theorem 1',
    subtitle: 'Why waiting hours to upload 50 GB datasets to Google Colab or S3 is obsolete.',
    slug: 'zero-wait-ml-streaming-rdtp',
    author: {
      name: 'Mahammad Azhar',
      role: 'Founder & Lead Systems Architect',
      initials: 'MA',
    },
    date: 'October 14, 2026',
    readTime: '7 min read',
    category: 'RDTP',
    tags: ['RDTP', 'Theorem 1', 'PyTorch', 'Tailscale', 'TCP 50051'],
    summary: 'Deep dive into the 36-byte RDTP binary wire protocol, sliding-window credit backpressure, and overlapping network ingestion with GPU compute cycles.',
    codeSnippet: {
      language: 'python',
      filename: 'counter.py',
      code: `import time
import renkairo

# Execution starts at 0.00s — ZERO upfront zip/upload wait!
for batch_idx, batch in enumerate(renkairo.load_batches(batch_size=4, save_dir="dataset"), start=1):
    # While Batch N is processed here, RDTP prefetches Batch N+1 in the background
    print(f"[Batch #{batch_idx:02d}] Received {len(batch)} images on-the-fly")
    time.sleep(0.5)  # Simulated model step overlapped with network I/O`,
    },
    content: `
### Breaking the Upfront Upload Bottleneck

In traditional cloud workflows (Google Colab, Kaggle, AWS SageMaker), training cannot begin until your entire dataset is compressed, uploaded, and extracted to remote disk. Even on a fast connection, 50 GB means 20 to 60 minutes of dead GPU wait time.

**RDTP (Real-Time Data Transport Protocol)** reverses the data flow. Your remote Python script starts executing at **0.00 seconds** and pulls batches directly from your workstation's IDE daemon (\`rdtpEngine.js\`) over TCP port \`50051\`.

### Wire Frame Format & Credit Pacing

Every packet transmitted over the RDTP socket uses a deterministic **36-byte big-endian header** (\`>IQQIHHII\`):

- **Magic Header**: \`0x52445450\` (\`"RDTP"\`)
- **Metadata**: \`epoch_id\` (8B), \`batch_id\` (8B), \`sample_count\` (4B), \`codec_type\` (2B), \`flags\` (2B), \`payload_len\` (4B)
- **Integrity**: Unsigned **CRC32** checksum (\`checksum >>> 0\`) verified on every incoming batch

When the remote Python consumer finishes processing a batch, \`renkairo/client.py\` emits a \`CREDIT_ACK\` (codec \`5\`) frame to replenish the sliding window—keeping network prefetching locked in step with compute speed.

### Theorem 1: Hiding 100% of Transfer Latency

Theorem 1 establishes that whenever per-batch GPU compute time ($T_{gpu}$) meets or exceeds network ingestion time ($T_{net}$), pipeline throughput operates in a **compute-bound regime** with near-zero GPU starvation and zero upfront disk staging delay.
`,
  },
  {
    id: 'post-4',
    title: 'Hosting Shiro Backend & Bubblewrap Kernel Sandboxes',
    subtitle: 'Self-hosting multi-tenant Linux execution nodes with bwrap namespaces, Tailscale, and Docker.',
    slug: 'hosting-renkairo-on-the-cloud',
    author: {
      name: 'Mahammad Azhar',
      role: 'Founder & Lead Systems Architect',
      initials: 'MA',
    },
    date: 'November 2, 2026',
    readTime: '7 min read',
    category: 'HOSTING',
    tags: ['Bubblewrap', 'Spring Boot 3', 'Tailscale', 'Docker', 'Nginx'],
    summary: 'Production patterns for deploying Shiro Backend on Arch/Ubuntu Linux, isolating workspaces with Bubblewrap mount namespaces, and serving Blog-Installer via Docker.',
    codeSnippet: {
      language: 'bash',
      filename: 'shiro-launch.sh',
      code: `# Start Shiro Control Plane (Java 21 + Spring Boot 3.2.3 on :8080)
cd shiro/shiro-backend
./mvnw spring-boot:run

# Verify kernel sandbox binary & mesh IP
which bwrap && tailscale ip -4`,
    },
    content: `
### Multi-Tenant Isolation Without VM Bloat

When developers execute arbitrary Python scripts or compile code on a shared Linux compute server, standard \`/bin/bash\` subprocesses are unsafe. **Shiro Backend** enforces two security tiers inside \`WorkspaceSandboxService.java\`:

- **Tier 1 (Kernel Mount Namespaces via Bubblewrap)**: System paths (\`/usr\`, \`/bin\`, \`/lib\`, \`/etc\`) are mounted strictly **read-only (\`--ro-bind\`)**. Each tenant gets an isolated \`/proc\`, \`/dev\`, ephemeral \`tmpfs /tmp\`, and writable \`/workspace\` backed by POSIX \`0700\` permissions.
- **Tier 2 (Network-Aware Reverse Auto-Discovery)**: Using \`--unshare-all --share-net\`, PID and IPC namespaces remain strictly sandboxed while outbound TCP remains open for Tailscale RDTP dataset streaming back to the developer's IDE.

### Dynamic DNS & Reverse Port Tunneling

Shiro pairs with \`PortTunnelWebSocketHandler.java\` so any web service started inside a remote sandbox can be previewed locally without exposing host firewall ports, while DuckDNS scripts keep dynamic home-lab IPs synchronized.
`,
  },
  {
    id: 'post-5',
    title: 'The RenKairo Startup Story: Eliminating Cloud Friction',
    subtitle: 'Why we built an intent-driven developer canvas unifying local hardware, SSH nodes, and GPUs.',
    slug: 'the-renkairo-startup-story',
    author: {
      name: 'Mahammad Azhar',
      role: 'Founder & Lead Systems Architect',
      initials: 'MA',
    },
    date: 'November 19, 2026',
    readTime: '5 min read',
    category: 'STARTUP',
    tags: ['Vision', 'Origin Story', 'AI Engineering', 'Infrastructure'],
    summary: 'From struggling with fragmented cloud dashboards and Colab upload timeouts to engineering RenKairo Intelligence Lab and the RDTP ecosystem.',
    codeSnippet: {
      language: 'typescript',
      filename: 'renkairo-manifesto.ts',
      code: `export const RENKAIRO_THESIS = {
  principle: "Execution begins at 0.00s — intent drives infrastructure",
  pillars: ["Rekairo-ui IDE", "Shiro Control Plane", "RDTP Wire Protocol"],
  goal: "Turn every laptop, workstation, and ephemeral GPU into one coherent mesh"
};`,
    },
    content: `
### Why RenKairo Exists

**RenKairo Intelligence Lab** was born out of two daily frustrations shared by ML researchers, students, and systems developers:

1. **Infrastructure Sprawl**: Writing an application takes minutes, yet wiring Dockerfiles, SSH keys, reverse proxies, and GPU drivers takes days.
2. **Dataset Gravity**: Moving gigabytes of images or tensors from a laptop to a remote GPU wastes compute budget and breaks creative momentum before training even starts.

### Our Architectural Bet

Rather than building yet another closed browser notebook, we engineered a **local-first Desktop IDE (\`Rekairo-ui\`)** that communicates seamlessly with **federated compute planes (\`Shiro\`)** and streams raw datasets on demand via **RDTP**.

Our mission is straightforward: **developers describe what they want to build and train; RenKairo orchestrates the sandbox, streams the data, and keeps the GPU saturated.**
`,
  },
];
