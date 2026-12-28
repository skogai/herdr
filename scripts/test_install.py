"""The installer upgrades its own older files and keeps files and keys that someone changed."""

import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
MENU = "mods/skogix-prefix/bindings.js"
FIRST_VERSION = "176d936"  # the commit that added MENU


class Install(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.home = Path(folder.name)
        self.menu = self.home / MENU
        self.menu.parent.mkdir(parents=True)

    def install(self):
        return subprocess.run(
            [sys.executable, "-B", REPO / "scripts/install.py"],
            env={**os.environ, "HERDR_APP_HOME": str(self.home)},
            capture_output=True,
            text=True,
        )

    def test_older_version_is_replaced(self):
        old = subprocess.check_output(["git", "show", f"{FIRST_VERSION}:{MENU}"], cwd=REPO)
        self.menu.write_bytes(old)
        result = self.install()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertNotEqual(old, self.menu.read_bytes())
        self.assertEqual((REPO / MENU).read_bytes(), self.menu.read_bytes())
        self.assertEqual(self.install().returncode, 0)

    def test_edited_file_is_kept(self):
        self.menu.write_text("// mine\n")
        self.assertEqual(self.install().returncode, 1)
        self.assertEqual(self.menu.read_text(), "// mine\n")
        self.assertFalse((self.home / "keys.json").exists())

    def test_other_keys_are_kept(self):
        keys = self.home / "keys.json"
        keys.write_text(json.dumps({"global": {"ctrl-shift-s": "mod.open:scrollback"}}))
        self.assertEqual(self.install().returncode, 0)
        merged = json.loads(keys.read_text())
        self.assertEqual(merged["global"], {"ctrl-shift-s": "mod.open:scrollback"})
        self.assertEqual(merged["layout:steer"]["ctrl-shift-s"], "steer-tabs.toggle_mode")


if __name__ == "__main__":
    unittest.main()
