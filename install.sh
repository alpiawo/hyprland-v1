#!/usr/bin/env bash

# Hyprland V1 Dotfiles Installer (Modern AGS Version)
PROJECT_DIR=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" &> /dev/null && pwd)
CONFIG_DIR="$HOME/.config"

echo "🚀 Installing Hyprland V1 Dotfiles..."

# Backup existing configs
backup_config() {
    local target="$1"
    if [ -d "$target" ] && [ ! -L "$target" ]; then
        echo "📦 Backing up existing $target to ${target}.bak"
        mv "$target" "${target}.bak"
    fi
}

# 1. Linked AGS Folder
backup_config "$CONFIG_DIR/ags"
ln -sfn "$PROJECT_DIR/ags" "$CONFIG_DIR/ags"
echo "✅ Linked AGS configuration folder."

# 2. Restart AGS
if command -v ags &> /dev/null; then
    echo "🔄 Restarting AGS..."
    pkill ags
    # In AGS 3.x, we run the folder containing package.json/app.ts
    nohup ags run "$CONFIG_DIR/ags" > /tmp/ags.log 2>&1 &
    echo "✨ Transitioning to Dynamic Island..."
else
    echo "⚠️ AGS is not installed."
fi

# 3. Reload Hyprland for Screenshot Binds
if command -v hyprctl &> /dev/null; then
    echo "🔄 Reloading Hyprland config..."
    hyprctl reload
fi

echo "✨ Installation complete! Check your top center screen."
