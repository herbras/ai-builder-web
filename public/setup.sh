#!/usr/bin/env bash
set -e

# ============================================================
#  AI Builder — Setup Script
#  Installs: Node.js, Bun, Claude Code, Kimi Code CLI, Obsidian
#  macOS & Linux only. For Windows, see: /setup
# ============================================================

BOLD='\033[1m'
DIM='\033[2m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m'

print_step() { echo -e "\n${BOLD}${CYAN}[$1/6]${NC} ${BOLD}$2${NC}"; }
print_ok()   { echo -e "  ${GREEN}✓${NC} $1"; }
print_skip() { echo -e "  ${DIM}— $1 (sudah terinstall)${NC}"; }
print_warn() { echo -e "  ${YELLOW}!${NC} $1"; }
print_err()  { echo -e "  ${RED}✗${NC} $1"; }

echo -e "${BOLD}"
echo "  ╔══════════════════════════════════════╗"
echo "  ║     AI Builder — Setup Tools         ║"
echo "  ╚══════════════════════════════════════╝"
echo -e "${NC}"
echo -e "${DIM}  Script ini akan install:${NC}"
echo -e "${DIM}  Node.js · Bun · Claude Code · Kimi CLI · Obsidian${NC}"
echo ""

OS="$(uname -s)"
ARCH="$(uname -m)"

# ----------------------------------------------------------
# 1. Package manager (Homebrew on macOS)
# ----------------------------------------------------------
print_step 1 "Package manager"

if [ "$OS" = "Darwin" ]; then
  if command -v brew &>/dev/null; then
    print_skip "Homebrew"
  else
    echo -e "  Installing Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    # Add brew to PATH for Apple Silicon
    if [ "$ARCH" = "arm64" ]; then
      eval "$(/opt/homebrew/bin/brew shellenv)"
    fi
    print_ok "Homebrew installed"
  fi
elif [ "$OS" = "Linux" ]; then
  if command -v apt-get &>/dev/null; then
    print_ok "apt detected (Debian/Ubuntu)"
  elif command -v dnf &>/dev/null; then
    print_ok "dnf detected (Fedora/RHEL)"
  elif command -v pacman &>/dev/null; then
    print_ok "pacman detected (Arch)"
  else
    print_warn "Package manager tidak dikenali — install manual mungkin diperlukan"
  fi
fi

# ----------------------------------------------------------
# 2. Node.js (via nvm)
# ----------------------------------------------------------
print_step 2 "Node.js"

if command -v node &>/dev/null; then
  NODE_VER=$(node -v)
  print_skip "Node.js $NODE_VER"
else
  echo -e "  Installing nvm + Node.js LTS..."
  curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

  export NVM_DIR="$HOME/.nvm"
  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

  nvm install --lts
  nvm use --lts
  print_ok "Node.js $(node -v) installed via nvm"
fi

# ----------------------------------------------------------
# 3. Bun
# ----------------------------------------------------------
print_step 3 "Bun"

if command -v bun &>/dev/null; then
  BUN_VER=$(bun --version)
  print_skip "Bun $BUN_VER"
else
  echo -e "  Installing Bun..."
  curl -fsSL https://bun.sh/install | bash

  # Source bun into current shell
  export BUN_INSTALL="$HOME/.bun"
  export PATH="$BUN_INSTALL/bin:$PATH"

  print_ok "Bun $(bun --version) installed"
fi

# ----------------------------------------------------------
# 4. Claude Code
# ----------------------------------------------------------
print_step 4 "Claude Code"

if command -v claude &>/dev/null; then
  print_skip "Claude Code"
else
  echo -e "  Installing Claude Code via npm..."
  npm install -g @anthropic-ai/claude-code
  print_ok "Claude Code installed"
fi

# ----------------------------------------------------------
# 5. Kimi Code CLI
# ----------------------------------------------------------
print_step 5 "Kimi Code CLI"

if command -v kimi &>/dev/null; then
  print_skip "Kimi Code CLI"
else
  echo -e "  Installing Kimi Code CLI..."

  # Install uv first if not present
  if ! command -v uv &>/dev/null; then
    curl -LsSf https://astral.sh/uv/install.sh | sh
    export PATH="$HOME/.local/bin:$PATH"
  fi

  uv tool install kimi-cli
  print_ok "Kimi Code CLI installed"
fi

# ----------------------------------------------------------
# 6. Obsidian
# ----------------------------------------------------------
print_step 6 "Obsidian"

if [ "$OS" = "Darwin" ]; then
  if [ -d "/Applications/Obsidian.app" ]; then
    print_skip "Obsidian"
  else
    echo -e "  Installing Obsidian via Homebrew..."
    brew install --cask obsidian
    print_ok "Obsidian installed"
  fi
elif [ "$OS" = "Linux" ]; then
  if command -v obsidian &>/dev/null || flatpak list 2>/dev/null | grep -q obsidian; then
    print_skip "Obsidian"
  else
    print_warn "Download Obsidian manual: https://obsidian.md/download"
    echo -e "  ${DIM}  Atau: flatpak install flathub md.obsidian.Obsidian${NC}"
  fi
fi

# ----------------------------------------------------------
# Done
# ----------------------------------------------------------
echo ""
echo -e "${BOLD}${GREEN}  ✓ Setup selesai!${NC}"
echo ""
echo -e "${DIM}  Langkah selanjutnya:${NC}"
echo -e "  1. Buka terminal baru (agar PATH ter-update)"
echo -e "  2. Jalankan ${BOLD}claude${NC} untuk setup Claude Code"
echo -e "  3. Jalankan ${BOLD}kimi${NC} untuk setup Kimi Code CLI"
echo -e "  4. Buka Obsidian → Settings → Community plugins"
echo -e "     → Install ${BOLD}Excalidraw${NC} untuk coret-coret"
echo ""
echo -e "${DIM}  Verifikasi:${NC}"
echo -e "  node -v && bun -v && claude --version && kimi --version"
echo ""
