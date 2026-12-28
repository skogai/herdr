import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { run, theme, props, closeOverlay, openOverlay, shared, layouts } from "herdr";
import { bindings, bindingFor } from "./bindings.js";

const isSteer = ([, , command, args]) => command.startsWith("steer:") || args?.name === "steer";
const hasSteer = () => layouts().includes("steer");

// Commands that Herdr itself does not have.
const own = {
  // The dialog Steer's own Dump button opens (DUMP_DIALOG in its steer-tabs mod).
  "steer:dump": () => openOverlay({ mod: "steer", kind: "dialog", width: 560, height: 360, props: { role: "dump" } }),
  // To the Steer layout, and from there back to the one before it.
  "steer:layout": () => {
    const shown = shared("layout");
    if (shown !== "steer") localStorage.setItem("before-steer", String(shown));
    const before = localStorage.getItem("before-steer");
    run("layout.switch", { name: shown !== "steer" ? "steer" : layouts().includes(before) ? before : "main" });
  },
};

export default class Prefix extends View {
  init(_props, cx) {
    this.handle = cx.focus_handle();
    this.handle.focus();
  }

  dismiss() {
    closeOverlay(props().overlay);
  }

  activate(binding) {
    this.dismiss();
    if (!binding || (isSteer(binding) && !hasSteer())) return;
    if (own[binding[2]]) own[binding[2]]();
    else run(binding[2], binding[3] ?? {});
  }

  render() {
    const t = theme();
    const steer = hasSteer();
    const visible = bindings.filter((binding) => !/^[1-9]$/.test(binding[0]) && (steer || !isSteer(binding)));
    return v_flex().id("skogix-terminals-prefix").size_full().justify_end().items_end().p(12).text_size(13)
      .track_focus(this.handle)
      .on_key_down((event, cx) => {
        cx.stop_propagation();
        this.activate(bindingFor(event));
      })
      .on_mouse_down("left", () => this.dismiss())
      .child(v_flex().w(320).max_h(720).overflow_y_scrollbar().p(12).gap(4)
        .bg(t.popover).border_1().border_color(t.border).rounded(8)
        .on_mouse_down("left", (_event, cx) => cx.stop_propagation())
        .child(div().text_color(t.accent).text_size(14).font_semibold().child("Ctrl+Space"))
        .children(visible.map((binding) => h_flex().id(`prefix-${binding[0]}`).gap(12).px(6).py(2)
          .items_center().cursor_pointer().hover((s) => s.bg(t.hover))
          .on_click(() => this.activate(binding))
          .child(div().w(24).text_color(t.accent).child(binding[0]))
          .child(div().text_color(t.foreground).child(binding[1]))))
        .child(div().mt(4).text_color(t.muted).text_size(11).child("1–9: select tab · Esc: cancel")));
  }
}
