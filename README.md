# Herdr setups

Two personal layouts for Herdr App 0.1.21, each with a Ctrl+Space prefix menu:

- **Skogix** (`skogix`): the herdr TUI's shape. Spaces and agents sidebar,
  tab bar, framed panes, Files/Changes panel, Omarchy's theme. Built only
  from Herdr's shipped mods plus `skogix-prefix`. Keys (`layout:skogix`):
  `ctrl-space` prefix, `alt-hjkl` focus, `alt-shift-hjkl` resize.
- **Skogix Terminals** (`skogix-terminals`): Terminals with rounded pane
  frames and a compact tab bar.

Where [Steer](https://github.com/dmthepm/steer) is installed too, the prefix menu
also has `s` (its deck in a floating window), `d` (Quick Dump) and `Shift+S` (the
Steer layout and back), and the menu opens in Steer's layout. Steer installs its own
mods, layout and themes with `steer init --herdr-mods`; this package adds only the
menu entries and the `layout:steer` and `mod:steer` keys from Steer's `keys.json`.
Steer's `global` keys are left out: `ctrl-shift-s` and `ctrl-shift-y` are in use.

Herdr App itself is not installed here: it comes from Herdr's own installer
(on Omarchy, `omarchy-install-ai-herdr`) and updates itself.

## Install

Install Herdr App and mise on the new machine, then run these commands
from the repository:

```sh
mise trust
mise install python
mise run install
```

Mise provisions the Python runtime for the installer. The install task uses
`HERDR_APP_HOME` when set and otherwise uses `~/.config/herdr-app`. It
copies the package files and merges the layout's Ctrl+Space shortcut.
It can be run again and replaces files from an older version of this
repository. It stops if a package file was edited by hand or a shortcut
conflicts.

To try the install in a separate directory, run
`HERDR_APP_HOME="$(mktemp -d)" mise run install`.

With Herdr App open, select **Skogix Terminals** in Settings → Look, or run:

```sh
herdr-app do layout.switch --name skogix
```

Omarchy Mod Manager discovers GitHub repositories with the `herdr-mod`
topic. If you publish this repo with that topic, users can search for it
in Mod Manager's Community tab and review the package before installing.

## Maintain

Edit and commit the files in this repository. For a manual install, copy
the updated package files again after reviewing your local changes.
For an install managed by Mod Manager, use its update flow.
Keep global settings,
keybindings, app state and machine-specific assets in your Herdr home.
For multiple packages in one repository, Mod Manager supports a
subdirectory per package, each with its own `mods/`, `layouts/` and
optional `keys.json`.

```sh
mise run check
mise run test
```
