# RenKairo Company Website, Engineering Blog & Installer Hub ⛩️

> **Official Portal, Technical Blog, Documentation & Verified Release Hub for RenKairo Desktop IDE v2.0.0**

This application serves as RenKairo Intelligence Lab's public website, architectural showcase, SDK documentation portal, and verified download/installer hub for `RenKairo IDE Setup 2.0.0.exe` (NSIS) and `RenKairo IDE 1.0.0.exe` (Portable), plus automated Windows/Linux/macOS bootstrappers.

---

## 🌟 Key Features

- 📖 **Engineering Journal (`BlogReader`)**: 5 deep-dive technical articles covering Rekairo-ui IDE internals, v2.0.0 installation & SHA-256 verification, zero-wait RDTP streaming & Theorem 1, Bubblewrap kernel sandboxing, and the startup vision.
- 💾 **Interactive Installer Wizard (`InstallerSection`)**: Platform selector (Windows NSIS v2.0.0, Windows Portable v1.0.0, Linux/Shiro Node, macOS Source), modular component configurator, dynamically generated bootstrapper CLI commands, and real SHA-256 / MD5 cryptographic verification.
- 📜 **Real Downloadable Bootstrappers (`public/downloads/`)**:
  - `install-renkairo.ps1` — PowerShell installer that downloads the official `.exe`, verifies SHA-256 digest automatically, supports `/S` silent installation, and optionally installs the Python RDTP SDK.
  - `install-renkairo.sh` — Bash installer for Linux/macOS compute nodes, Bubblewrap verification, and RDTP SDK setup.
  - `checksums.sha256` — Official cryptographic digest manifest.
- 🏢 **Complete Company & Technical Pages**: Dedicated interactive views for **About**, **Hosting**, **Startup Story & Roadmap**, **Developer Docs & SDK**, **System Architecture Topology**, and **Orchestration Simulator**.

---

## 🛠️ Tech Stack

- **Framework**: React 18, TypeScript, Vite 6
- **Styling**: Tailwind CSS v3, Dark/Light Theme Persistence, Japanese Torii Aesthetic
- **Icons**: Lucide React
- **Deployment**: Docker, Nginx, Vercel, Netlify

---

## ⚡ Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build production bundle (tsc + vite build)
npm run build

# Preview production build locally
npm run preview
```
