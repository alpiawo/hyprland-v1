# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

Hyprland dotfiles with an AGS (Astal/GTK Shell) v3 status bar — a full-width top bar showing time, date, battery, WiFi, Bluetooth, RAM, storage, and volume. Uses Tokyo Night color theme.

## Commands

```bash
# Install (symlinks ags/ -> ~/.config/ags, starts ags, reloads hyprland)
./install.sh

# Run AGS manually
ags run ~/.config/ags

# Restart after config changes
ags run ~/.config/ags   # or: hyprctl reload
```

No test suite, no build step beyond SCSS compilation (handled by AGS at runtime via `*.scss` imports).

## Architecture

**Entry point:** `ags/app.ts` — imports `style.scss`, spawns `StatusBar` widget on each monitor.

**Widgets** (`ags/widget/`): Functional React-style TSX components using `ags/gtk3` JSX. No classes. Polling via `createPoll`, GObject bindings via `createBinding`.

**Layout:** `<centerbox>` with left (time + date), center (WiFi, Bluetooth, RAM, Storage), right (Volume, Battery).

**Styling pipeline:** `style.scss` → compiled by AGS bundler → consumed via `import style from "./style.scss"`. Color palette in `colors.css` (`@define-color` directives, Tokyo Night theme).

**Type system:** `tsconfig.json` sets `jsx: react-jsx` with `jsxImportSource: ags/gtk3`. `@girs/` contains GObject Introspection `.d.ts` stubs (auto-generated, do not edit). `env.d.ts` declares ambient module types for `*.scss`, `*.css`, `*.blp`, `inline:*` imports.

## Hyprland Integration

`hypr/hyprland.conf` adds blur layer rules for the `status-bar` layer name and sources the user's main Hyprland config. It is not the full Hyprland config — only additions specific to AGS.
