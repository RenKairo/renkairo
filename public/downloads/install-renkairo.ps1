<#
.SYNOPSIS
    RenKairo Desktop IDE & RDTP SDK Official Windows Installer Bootstrapper
.DESCRIPTION
    Downloads the official RenKairo IDE installer (v2.0.0 NSIS Setup or v1.0.0 Portable),
    verifies cryptographic SHA-256 integrity, executes installation, and optionally
    configures the RenKairo RDTP Python SDK.
#>

param(
    [ValidateSet("setup", "portable")]
    [string]$Edition = "setup",
    [switch]$Silent,
    [switch]$InstallRdtpSdk,
    [string]$DownloadDir = "$env:TEMP\RenKairoInstaller"
)

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "  ================================================================" -ForegroundColor Red
Write-Host "    RENKAIRO DESKTOP IDE - OFFICIAL WINDOWS INSTALLER (v2.0.0)" -ForegroundColor White
Write-Host "    AI-Powered Cloud Orchestration & RDTP Streaming Workspace" -ForegroundColor Gray
Write-Host "  ================================================================" -ForegroundColor Red
Write-Host ""

if (-not [Environment]::Is64BitOperatingSystem) {
    Write-Error "RenKairo Desktop IDE requires a 64-bit (x64) Windows 10 or Windows 11 environment."
    exit 1
}

$Artifacts = @{
    "setup" = @{
        FileName = "RenKairo.IDE.Setup.2.0.0.exe"
        Url      = "https://github.com/RenKairo/Renkairo-ui/releases/download/v1.0.0/RenKairo.IDE.Setup.2.0.0.exe"
        Sha256   = "1B61758515CE36883B348805B4EB247E95327A6A4F010AE5D241493402F4C083"
        Label    = "RenKairo IDE Setup 2.0.0 (NSIS Installer)"
    }
    "portable" = @{
        FileName = "RenKairo.IDE.1.0.0.exe"
        Url      = "https://github.com/RenKairo/Renkairo-ui/releases/download/v1.0.0/RenKairo.IDE.1.0.0.exe"
        Sha256   = "7781840A1BFB7F7E65A51F4CA98413202DDB805FC189FC092B668CCFD8B2F7A4"
        Label    = "RenKairo IDE 1.0.0 (Portable Edition)"
    }
}

$Target = $Artifacts[$Edition]
New-Item -ItemType Directory -Force -Path $DownloadDir | Out-Null
$OutputPath = Join-Path $DownloadDir $Target.FileName

Write-Host "[1/4] Pre-flight environment check..." -ForegroundColor Cyan
Write-Host "      OS: $([System.Environment]::OSVersion.VersionString) (x64)"
Write-Host "      Edition: $($Target.Label)"

Write-Host "[2/4] Downloading binary from official release CDN..." -ForegroundColor Cyan
Write-Host "      Source: $($Target.Url)"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Invoke-WebRequest -Uri $Target.Url -OutFile $OutputPath -UseBasicParsing

Write-Host "[3/4] Verifying SHA-256 cryptographic signature..." -ForegroundColor Cyan
$ActualHash = (Get-FileHash -Path $OutputPath -Algorithm SHA256).Hash.ToUpper()
if ($ActualHash -ne $Target.Sha256) {
    Remove-Item -Path $OutputPath -Force -ErrorAction SilentlyContinue
    Write-Error "SHA-256 verification FAILED!`nExpected: $($Target.Sha256)`nActual:   $ActualHash"
    exit 1
}
Write-Host "      SHA-256 Verified: $ActualHash" -ForegroundColor Green

Write-Host "[4/4] Launching RenKairo installer..." -ForegroundColor Cyan
if ($Edition -eq "setup") {
    if ($Silent) {
        Write-Host "      Running silent NSIS installation (/S)..."
        Start-Process -FilePath $OutputPath -ArgumentList "/S" -Wait
        Write-Host "      Installation complete! Shortcuts created on Desktop & Start Menu." -ForegroundColor Green
    } else {
        Write-Host "      Opening interactive NSIS Setup Wizard..."
        Start-Process -FilePath $OutputPath -Wait
    }
} else {
    $PortableDest = Join-Path $env:LOCALAPPDATA "RenKairo\Portable"
    New-Item -ItemType Directory -Force -Path $PortableDest | Out-Null
    $FinalExe = Join-Path $PortableDest $Target.FileName
    Copy-Item -Path $OutputPath -Destination $FinalExe -Force
    Write-Host "      Portable binary placed at: $FinalExe" -ForegroundColor Green
}

if ($InstallRdtpSdk) {
    Write-Host ""
    Write-Host "[+] Installing RenKairo RDTP Python SDK..." -ForegroundColor Cyan
    if (Get-Command python -ErrorAction SilentlyContinue) {
        python -m pip install --upgrade pip
        python -m pip install git+https://github.com/RenKairo/Renkairo-ui.git#subdirectory=backend/rdtp/sdk
        Write-Host "      RDTP Python SDK installed successfully." -ForegroundColor Green
    } else {
        Write-Warning "Python 3.11+ not found in PATH. Skipping RDTP SDK installation."
    }
}

Write-Host ""
Write-Host "  RenKairo setup workflow finished. Happy building!" -ForegroundColor White
Write-Host ""
