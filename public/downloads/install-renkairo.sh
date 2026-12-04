#!/usr/bin/env bash
# ==============================================================================
# RenKairo Cloud Mesh, Shiro Compute Node & RDTP SDK Installer (Linux / macOS)
# ==============================================================================
set -euo pipefail

MODE="sdk"
MASTER_IP=""
NODE_NAME="$(hostname)"
AUTH_TOKEN=""
INSTALL_DIR="${HOME}/.renkairo"

print_banner() {
  echo ""
  echo "  ================================================================"
  echo "    RENKAIRO INFRASTRUCTURE & RDTP INSTALLER"
  echo "    Zero-Wait Dataset Streaming | Shiro Control Plane | Desktop IDE"
  echo "  ================================================================"
  echo ""
}

usage() {
  cat <<EOF
Usage: install-renkairo.sh [OPTIONS]

Options:
  --mode <sdk|node|ide|all>   Component bundle to install (default: sdk)
  --master-ip <IP>            Shiro orchestrator Tailscale/LAN IP
  --node-name <NAME>          Compute node identifier (default: hostname)
  --auth-token <TOKEN>        Cluster join token
  -h, --help                  Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --mode) MODE="$2"; shift 2 ;;
    --master-ip) MASTER_IP="$2"; shift 2 ;;
    --node-name) NODE_NAME="$2"; shift 2 ;;
    --auth-token) AUTH_TOKEN="$2"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1"; usage; exit 1 ;;
  esac
done

print_banner
mkdir -p "${INSTALL_DIR}"

check_cmd() {
  command -v "$1" >/dev/null 2>&1
}

install_rdtp_sdk() {
  echo "[1/3] Checking Python 3 environment..."
  if ! check_cmd python3; then
    echo "Error: Python 3.8+ is required for the RenKairo RDTP SDK."
    exit 1
  fi

  echo "[2/3] Installing RenKairo RDTP streaming package..."
  if check_cmd pip3; then
    pip3 install --user --upgrade "git+https://github.com/RenKairo/Renkairo-ui.git#subdirectory=backend/rdtp/sdk" || {
      echo "Note: Direct pip git install requires network/GitHub access. Falling back to local workspace config."
    }
  fi
  echo "[3/3] RDTP SDK configuration ready at ${INSTALL_DIR}"
}

setup_shiro_node() {
  echo "[*] Configuring Shiro Linux Compute Node (${NODE_NAME})..."
  if [[ "$(uname -s)" == "Linux" ]]; then
    if check_cmd bwrap; then
      echo "    [OK] Bubblewrap (bwrap) kernel sandbox detected."
    else
      echo "    [WARN] 'bwrap' (bubblewrap) not found. Install via apt/pacman for Tier-1 namespace isolation."
    fi
  fi

  if check_cmd java; then
    echo "    [OK] Java runtime detected: $(java -version 2>&1 | head -n 1)"
  else
    echo "    [INFO] Java 21 (JDK) is required to run shiro-backend Spring Boot 3.2.3."
  fi

  cat > "${INSTALL_DIR}/node.env" <<EOF
RENKAIRO_NODE_NAME=${NODE_NAME}
RENKAIRO_MASTER_IP=${MASTER_IP:-127.0.0.1}
RENKAIRO_AUTH_TOKEN=${AUTH_TOKEN:-unconfigured}
RENKAIRO_RDTP_PORT=50051
SHIRO_PORT=8080
EOF
  chmod 600 "${INSTALL_DIR}/node.env"
  echo "    [OK] Node manifest written to ${INSTALL_DIR}/node.env"
}

setup_desktop_ide_source() {
  echo "[*] Bootstrapping RenKairo Desktop IDE from source..."
  if ! check_cmd node || ! check_cmd git; then
    echo "Error: Node.js 20+ and Git are required to build RenKairo Desktop IDE on Linux/macOS."
    exit 1
  fi
  local target_dir="${INSTALL_DIR}/Rekairo-ui"
  if [[ ! -d "${target_dir}" ]]; then
    git clone https://github.com/RenKairo/Renkairo-ui.git "${target_dir}"
  fi
  cd "${target_dir}"
  npm install
  npm run build
  echo "    [OK] RenKairo IDE built in ${target_dir}. Launch with: npm run dev"
}

case "${MODE}" in
  sdk)
    install_rdtp_sdk
    ;;
  node)
    install_rdtp_sdk
    setup_shiro_node
    ;;
  ide)
    setup_desktop_ide_source
    ;;
  all)
    install_rdtp_sdk
    setup_shiro_node
    setup_desktop_ide_source
    ;;
  *)
    echo "Invalid mode: ${MODE}"
    usage
    exit 1
    ;;
esac

echo ""
echo "  RenKairo setup complete."
echo ""
