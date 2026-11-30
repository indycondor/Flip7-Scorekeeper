/* Original game icons (not the publishers' logos), shared by the picker and every game page.
   Colors come from the .gi-* classes in shared.css, so they follow light/dark mode.
   Any element with data-game-icon="key" gets that icon; a .game-mark element gets the icon plus its data-name. */
(function(){
const ICONS = {
  flip7: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect class="gi-accent" x="17" y="7" width="20" height="30" rx="4" transform="rotate(12 27 22)"/><rect class="gi-card" x="10" y="10" width="20" height="30" rx="4" transform="rotate(-8 20 25)"/><text class="gi-num" x="20" y="33" transform="rotate(-8 20 25)" text-anchor="middle" font-size="21">7</text></svg>`,
  skyjo: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect class="gi-ok" x="7" y="5" width="15" height="18" rx="3"/><rect class="gi-gold" x="26" y="5" width="15" height="18" rx="3"/><rect class="gi-accent" x="7" y="26" width="15" height="18" rx="3"/><rect class="gi-bust" x="26" y="26" width="15" height="18" rx="3"/><text class="gi-light" x="14.5" y="18" text-anchor="middle" font-size="9">0</text><text class="gi-dark" x="33.5" y="18" text-anchor="middle" font-size="9">5</text><text class="gi-light" x="14.5" y="39" text-anchor="middle" font-size="9">−2</text><text class="gi-light" x="33.5" y="39" text-anchor="middle" font-size="9">12</text></svg>`,
  farkle: `<svg viewBox="0 0 48 48" aria-hidden="true"><g transform="rotate(-12 17 20)"><rect class="gi-card" x="5" y="8" width="23" height="23" rx="5"/><circle class="gi-pip" cx="11" cy="14" r="2.3"/><circle class="gi-pip" cx="16.5" cy="19.5" r="2.3"/><circle class="gi-pip" cx="22" cy="25" r="2.3"/></g><g transform="rotate(10 32 31)"><rect class="gi-card" x="21" y="20" width="23" height="23" rx="5"/><circle class="gi-pip" cx="27" cy="26" r="2.3"/><circle class="gi-pip" cx="38" cy="26" r="2.3"/><circle class="gi-pip" cx="27" cy="37" r="2.3"/><circle class="gi-pip" cx="38" cy="37" r="2.3"/><circle class="gi-pip" cx="32.5" cy="31.5" r="2.3"/></g></svg>`,
  bet: `<svg viewBox="0 0 48 48" aria-hidden="true"><path class="gi-gold" d="M18 15 C10 22 8 30 10 36 C12 42 18 44 24 44 C30 44 36 42 38 36 C40 30 38 22 30 15 Z"/><path class="gi-gold" d="M17 6 L31 6 L28 14 L20 14 Z"/><rect class="gi-ink" x="17" y="13" width="14" height="3.4" rx="1.7"/><text class="gi-dark" x="24" y="37" text-anchor="middle" font-size="17">$</text></svg>`,
  quick: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect class="gi-card" x="9" y="6" width="25" height="35" rx="4"/><rect class="gi-ink" x="14" y="13" width="15" height="2.6" rx="1.3"/><rect class="gi-muted" x="14" y="20" width="15" height="2.4" rx="1.2"/><rect class="gi-muted" x="14" y="26" width="11" height="2.4" rx="1.2"/><rect class="gi-muted" x="14" y="32" width="13" height="2.4" rx="1.2"/><g transform="rotate(35 34 30)"><rect class="gi-accent" x="31" y="14" width="7" height="22" rx="1.5"/><path class="gi-gold" d="M31 36 L38 36 L34.5 43 Z"/><rect class="gi-ink" x="31" y="12" width="7" height="3.5" rx="1"/></g></svg>`
};
window.GAME_ICONS = ICONS;
function fill(){
  document.querySelectorAll(".game-mark[data-icon]").forEach(el => {
    const k = el.dataset.icon;
    el.innerHTML = `<span class="g-icon g-icon-${k}">${ICONS[k] || ""}</span><span class="gm-name"></span>`;
    el.querySelector(".gm-name").textContent = el.dataset.name || "";
  });
}
fill();
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { if (document.querySelector(".game-mark[data-icon]:empty")) fill(); });
})();
