# Omarchy prefix

Press Ctrl+Space, release it, then press the next key. Escape, Ctrl+Space again or an unknown key cancels. The menu also supports clicking an action.

| Key after prefix | Action |
|---|---|
| c / r / k | New / rename / close tab |
| p or h / n or l | Previous / next tab |
| 1–9 | Select tab |
| - / \| | Split below / right |
| x / z | Close / zoom pane |
| Shift+C / R / K | New / rename / close workspace |
| Shift+P / N | Previous / next workspace |
| ? | App keyboard help |
| s / d | Steer deck in a floating window / Steer Quick Dump |
| Shift+S | Steer layout, and back to the layout before it |
| v | LazyVim which-key |

The Steer entries show only where Steer's layout is installed (`steer init --herdr-mods`).

In the LazyVim layout, Ctrl+Shift+Space also opens the original which-key menu. Existing non-prefix shortcuts are preserved. TUI-only reload, detach, copy-mode, last-pane and resize-mode commands are not mapped.

This is a native Herdr App mod. It only invokes built-in app commands and opens Steer's own mod; it makes no network requests and reads no external files. `bindings.js` owns the key-to-command mapping. Validate with `herdr-app check ~/.config/herdr-app/mods/skogix-prefix`.
