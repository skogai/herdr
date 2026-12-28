"""Install the Skogix Terminals package into a Herdr App home."""

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
PACKAGE_FILES = (
    "layouts/skogix.json",
    "mods/skogix-prefix/bindings.js",
    "mods/skogix-prefix/main.js",
    "mods/skogix-prefix/mod.json",
    "mods/skogix-prefix/README.md",
    "layouts/skogix-terminals.json",
    "layouts/skogix-terminals.svg",
    "mods/skogix-terminals-prefix/bindings.js",
    "mods/skogix-terminals-prefix/main.js",
    "mods/skogix-terminals-prefix/mod.json",
)


def is_older_version(relative, contents):
    """Whether contents is a version of the package file that this repository once had."""
    blob = subprocess.run(["git", "hash-object", "--no-filters", "--stdin"], cwd=REPO, input=contents, capture_output=True)
    log = subprocess.run(
        ["git", "log", "--format=", "--raw", "--no-abbrev", "--", relative], cwd=REPO, capture_output=True
    )
    return blob.returncode == 0 and log.returncode == 0 and blob.stdout.strip() in log.stdout.split()


def merge_keys(destination):
    try:
        existing = json.loads(destination.read_text(encoding="utf-8"))
    except FileNotFoundError:
        existing = {}

    if not isinstance(existing, dict):
        raise ValueError(f"{destination} must contain a JSON object")

    package_keys = json.loads((REPO / "keys.json").read_text(encoding="utf-8"))
    changed = False
    for section, bindings in package_keys.items():
        current = existing.setdefault(section, {})
        if not isinstance(current, dict):
            raise ValueError(f"{destination}: {section} must contain a JSON object")
        for key, action in bindings.items():
            if key in current:
                if current[key] != action:
                    raise ValueError(f"{destination}: {section} already binds {key}")
                continue
            current[key] = action
            changed = True

    if changed:
        return (json.dumps(existing, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    return None


def write_file(path, contents):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as handle:
        temporary = Path(handle.name)
        try:
            handle.write(contents)
            handle.close()
            if path.exists():
                temporary.chmod(path.stat().st_mode & 0o777)
            temporary.replace(path)
        finally:
            temporary.unlink(missing_ok=True)


def main():
    home = Path(os.environ.get("HERDR_APP_HOME") or "~/.config/herdr-app").expanduser()
    destinations = {}
    for relative in PACKAGE_FILES:
        source = (REPO / relative).read_bytes()
        destination = home / relative
        try:
            current = destination.read_bytes()
        except FileNotFoundError:
            destinations[destination] = source
        else:
            if current == source:
                continue
            if not is_older_version(relative, current):
                raise ValueError(f"{destination} already exists with different contents")
            destinations[destination] = source

    key_file = home / "keys.json"
    merged = merge_keys(key_file)
    if merged is not None:
        destinations[key_file] = merged

    for path, contents in destinations.items():
        write_file(path, contents)

    print(f"Skogix layouts are installed in {home}")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError) as error:
        sys.exit(f"Install failed: {error}")
