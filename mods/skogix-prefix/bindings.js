// Herdr TUI's Ctrl+Space prefix, mapped to Herdr App's tabs and spaces.
export const bindings = [
  ["c", "New tab", "tab.new"],
  ["r", "Rename tab", "tab.rename"],
  ["k", "Close tab", "tab.close"],
  ["p", "Previous tab", "tab.prev"],
  ["h", "Previous tab", "tab.prev"],
  ["n", "Next tab", "tab.next"],
  ["l", "Next tab", "tab.next"],
  ["-", "Split below", "pane.split", { direction: "down" }],
  ["|", "Split right", "pane.split", { direction: "right" }],
  ["x", "Close pane", "pane.close"],
  ["z", "Zoom pane", "pane.zoom"],
  ["C", "New workspace", "space.new"],
  ["R", "Rename workspace", "space.rename"],
  ["K", "Close workspace", "space.close"],
  ["P", "Previous workspace", "space.prev"],
  ["N", "Next workspace", "space.next"],
  ["?", "Keyboard help", "app.help"],
  // Steer: main.js runs the "steer:" ones, and hides all three where Steer is not installed.
  ["s", "Steer deck", "mod.open", { name: "steer" }],
  ["d", "Steer: Quick Dump", "steer:dump"],
  ["S", "Steer layout / back", "steer:layout"],
  ["v", "LazyVim which-key", "mod.open", { name: "lazyvim-whichkey" }],
  ["m", "agenttrail Map panel", "layout.toggle", { id: "agenttrail" }],
  ...Array.from({ length: 9 }, (_, i) => [String(i + 1), `Tab ${i + 1}`, "tab.select", { index: i + 1 }]),
];

export function bindingFor(event) {
  const m = event.modifiers ?? {};
  // Modified keys, Escape and unknown keys cancel without reaching the terminal.
  if (m.control || m.alt || m.platform || event.key === "escape") return null;
  let key = event.key_char;
  if (!key || key.length !== 1) {
    key = event.key;
    if (m.shift && key.length === 1) key = key.toUpperCase();
    if (m.shift && event.key === "\\") key = "|";
    if (m.shift && event.key === "/") key = "?";
  }
  return bindings.find(([k]) => k === key) ?? null;
}
