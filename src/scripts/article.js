import { mountReader } from "md-reader";
import { getSettings, subscribeSettings } from "../lib/reader-settings.js";

// 1100px, where global.css stops giving the rail a column of its own — the width md-reader's
// default grid uses for the same decision.
const NARROW = "(max-width: 1100px)";

// The article page once it is in the browser: md-reader's reading layer on the rendered
// markdown, and the contents rail with the switch that opens and closes it.
//
// The rail belongs to the reader, the switch sits in the bar, and the column they argue over is
// the layout's. This is the one place that sees all three, and `render` is the one place that
// writes their state onto the page.
export function mountArticle() {
  const layout = document.querySelector(".mdr-layout");
  const header = document.querySelector(".site-header");
  const content = layout.querySelector(".markdown-body");
  const rail = layout.querySelector(".mdr-toc");

  const state = {
    hasToc: false,
    open: true,
    animated: false,
    // Below the rail breakpoint there is no column to give the rail, so the same switch opens
    // it as a panel over the article instead. False until the window is measured, which is
    // what keeps a narrow screen from flashing the panel before that.
    narrow: false,
  };

  let toggle = null;
  let scrim = null;

  const set = (patch) => {
    Object.assign(state, patch);
    render();
  };

  const toggleOpen = () => set({ open: !state.open });

  function render() {
    const { hasToc, open, animated, narrow } = state;

    rail.hidden = !hasToc;
    layout.dataset.toc = open ? "on" : "off";
    layout.classList.toggle("toc-animated", animated);
    layout.classList.toggle("toc-panel", narrow);
    header.dataset.toc = hasToc && open ? "on" : "off";
    header.classList.toggle("toc-animated", animated);

    // The switch exists only once there is something to list. It floats just under the bar at
    // the edge the contents hang from, and hangs off the end of the bar's row because that row
    // already ends on the edge the switch has to line up with — see .toc-toggle in global.css.
    if (hasToc && !toggle) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "mdr-icon-btn toc-toggle";
      toggle.setAttribute("aria-label", "Toggle table of contents");
      toggle.setAttribute("aria-controls", "toc");
      toggle.title = "Toggle table of contents";
      toggle.textContent = "≡";
      toggle.addEventListener("click", toggleOpen);
      header.querySelector(".site-header-inner").append(toggle);
    }
    toggle?.setAttribute("aria-expanded", String(hasToc && open));

    // On a narrow screen tapping the article closes the panel, which is what an overlay is
    // expected to do. The scrim is only a hit area.
    const wantScrim = narrow && open;
    if (wantScrim && !scrim) {
      scrim = document.createElement("button");
      scrim.type = "button";
      scrim.className = "toc-scrim";
      scrim.tabIndex = -1;
      scrim.setAttribute("aria-hidden", "true");
      scrim.addEventListener("click", toggleOpen);
      layout.prepend(scrim);
    } else if (!wantScrim && scrim) {
      scrim.remove();
      scrim = null;
    }
  }

  const reader = mountReader({
    content,
    tocList: rail.querySelector(".mdr-toc-list"),
    tocDepth: getSettings().tocDepth,
    // md-reader animates its way to a picked heading; here the heading is simply there.
    // The offset the scroll spy measures against is its default: --header-h plus breathing room.
    scrollTo: (el) => el.scrollIntoView(),
    onNavigate: (id) => window.history.replaceState(null, "", `#${encodeURIComponent(id)}`),
  });

  // The rail is worth its column only once a post has something to navigate.
  state.hasToc = reader.toc.count() > 1;

  // Crossing the breakpoint either way resets the switch to what that width wants: open beside
  // the text, closed over it.
  const query = window.matchMedia(NARROW);
  const applyWidth = () => set({ narrow: query.matches, open: !query.matches });
  applyWidth();
  query.addEventListener("change", applyWidth);

  // Escape closes the panel, the other way out an overlay is expected to offer.
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.narrow && state.open) set({ open: false });
  });

  // Diagrams are drawn with the palette that was in effect, so a theme change has to redraw them.
  subscribeSettings((settings, patch) => {
    if ("theme" in patch) void reader.redrawDiagrams();
  });

  const hash = decodeURIComponent(window.location.hash.slice(1));
  if (hash) document.getElementById(hash)?.scrollIntoView();

  // The rail only knows whether it has anything to list once it has read the headings, so it
  // arrives a moment after the page does. That arrival is not a change anyone asked for, and
  // animating it would make every article open with the rail sliding in. The transition is
  // armed two frames later, by which time the page is settled and the only thing left that can
  // move the rail — or the bar that lines up with it — is the switch.
  requestAnimationFrame(() => requestAnimationFrame(() => set({ animated: true })));
}
