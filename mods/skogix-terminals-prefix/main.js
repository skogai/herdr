import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { run, theme, props, closeOverlay } from "herdr";
import { bindings, bindingFor } from "./bindings.js";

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
    if (binding) run(binding[2], binding[3] ?? {});
  }

  render() {
    const t = theme();
    const visible = bindings.filter(([key]) => !/^[1-9]$/.test(key));
    return v_flex().id("skogix-terminals-prefix").size_full().justify_end().items_end().p(12).text_size(13)
      .track_focus(this.handle)
      .on_key_down((event, cx) => {
        cx.stop_propagation();
        this.activate(bindingFor(event));
      })
      .on_mouse_down("left", () => this.dismiss())
      .child(v_flex().w(320).max_h(620).overflow_y_scrollbar().p(12).gap(4)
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
