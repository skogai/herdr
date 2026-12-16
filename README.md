# Herdr setups

Skogix Terminals packages a personal Terminals layout with rounded pane
frames, a compact tab bar and a Ctrl+Space prefix menu. It was prepared
against Herdr App 0.1.21.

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
It can be run again with the same package version and stops if it finds
a different file at a package path or a conflicting shortcut.

To try the install in a separate directory, run
`HERDR_APP_HOME="$(mktemp -d)" mise run install`.

With Herdr App open, select **Skogix Terminals** in Settings → Look, or run:

```sh
herdr-app do layout.switch '{"name":"skogix-terminals"}'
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
```
