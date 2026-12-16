# Herdr setups

Skogix Terminals packages a personal Terminals layout with rounded pane
frames, a compact tab bar and a Ctrl+Space prefix menu. It was prepared
against Herdr App 0.1.21.

## Install

For this local repository, copy `layouts/skogix-terminals.{json,svg}` and
`mods/skogix-terminals-prefix/` into the corresponding folders under
your Herdr home (`HERDR_APP_HOME`, or `~/.config/herdr-app` by default).
Merge the single `layout:skogix-terminals` section from this repo's
`keys.json` into your existing keys file. If you have no keys file, copy
this one. Then select **Skogix Terminals** in Settings → Look, or run:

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
herdr-app check mods/skogix-terminals-prefix
```
