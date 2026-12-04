# Production Deployment Guide: RenKairo Blog-Installer

This web application combines the RenKairo company website, engineering blog, developer docs, and verified installer hub (`RenKairo IDE Setup 2.0.0.exe`, Portable `1.0.0`, and automated bootstrappers).

## 🚀 Deployment Options

### Option 1: Vercel / Netlify (Recommended for Instant Global CDN)
1. Push this repository to GitHub or GitLab.
2. Import the project into Vercel or Netlify.
3. Configuration:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. All installer bootstrapper scripts (`public/downloads/install-renkairo.ps1`, `install-renkairo.sh`, `checksums.sha256`) are automatically bundled into `dist/downloads/`.

---

### Option 2: Docker Container (Nginx Static Host)
Build and run the multi-stage Docker container locally or on any cloud VPS:

```bash
# Build the production Docker image
docker build -t renkairo-blog-installer:latest .

# Run container on port 80
docker run -d -p 80:80 --name renkairo-blog renkairo-blog-installer:latest
```

---

### Option 3: Local Node / Preview Server
```bash
npm install
npm run build
npm run preview
```

---

## 🔒 Verified Installer Binary & Checksum Details

### Windows 64-bit NSIS Installer (`v2.0.0`)
- **File Name**: `RenKairo IDE Setup 2.0.0.exe`
- **Binary Size**: `122,876,715 bytes` (122.88 MB)
- **SHA-256**: `1B61758515CE36883B348805B4EB247E95327A6A4F010AE5D241493402F4C083`
- **MD5**: `212FDFFDFEAF80B1BF5DB440A827BD59`

### Windows 64-bit Portable Binary (`v1.0.0`)
- **File Name**: `RenKairo IDE 1.0.0.exe`
- **Binary Size**: `122,653,878 bytes` (122.65 MB)
- **SHA-256**: `7781840A1BFB7F7E65A51F4CA98413202DDB805FC189FC092B668CCFD8B2F7A4`
- **MD5**: `2114E6D834664E845BFE99695ACAD89D`

### Hosted Bootstrappers (`public/downloads/`)
- `/downloads/install-renkairo.ps1`
- `/downloads/install-renkairo.sh`
- `/downloads/checksums.sha256`
