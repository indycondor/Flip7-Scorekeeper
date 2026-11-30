/* Shared player roster: every name that has started a game on this phone, used for
   type-ahead suggestions on each game's setup screen and the Manage players sheet on the picker.
   Stored in localStorage under ROSTER_KEY as [{name, last, count}]. */
(function(){
const ROSTER_KEY = "game-tracker-players.v1";
const GAME_KEYS = ["flip7-score-pad.v1", "skyjo-score-pad.v1", "farkle-score-pad.v1", "bet-score-pad.v1", "quickscore-score-pad.v1"];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s => String(s).trim().toLowerCase();

function read(){
  let list = null;
  try { const raw = localStorage.getItem(ROSTER_KEY); list = raw ? JSON.parse(raw) : null; } catch(e){}
  if (Array.isArray(list)) return list;
  // First run: seed from players in any saved games
  const seen = new Map();
  for (const k of GAME_KEYS){
    try {
      const raw = localStorage.getItem(k), st = raw && JSON.parse(raw).state;
      if (st && Array.isArray(st.players)) for (const p of st.players){
        const n = String(p.name || "").trim();
        if (n && !seen.has(norm(n))) seen.set(norm(n), {name: n, last: 0, count: 1});
      }
    } catch(e){}
  }
  list = [...seen.values()];
  write(list);
  return list;
}
function write(list){ try { localStorage.setItem(ROSTER_KEY, JSON.stringify(list)); } catch(e){} }

const PlayerBook = {
  all(){ return read().slice().sort((a, b) => (b.last - a.last) || a.name.localeCompare(b.name)); },
  /* Call when a game starts with these names. */
  remember(names){
    const list = read(), now = Date.now();
    for (const raw of names){
      const n = String(raw).trim(); if (!n) continue;
      const hit = list.find(x => norm(x.name) === norm(n));
      if (hit){ hit.name = n; hit.last = now; hit.count = (hit.count || 0) + 1; }
      else list.push({name: n, last: now, count: 1});
    }
    write(list);
  },
  remove(name){ write(read().filter(x => norm(x.name) !== norm(name))); },
  restore(entry){ const list = read(); if (!list.some(x => norm(x.name) === norm(entry.name))) { list.push(entry); write(list); } },
  /* Names matching the query: starts-with first, then contains; most recent first; skipping excluded names. */
  suggest(query, exclude, limit){
    const q = norm(query); if (!q) return [];
    const ex = new Set((exclude || []).map(norm));
    const pool = this.all().filter(x => !ex.has(norm(x.name)) && norm(x.name) !== q);
    const starts = pool.filter(x => norm(x.name).startsWith(q));
    const inside = pool.filter(x => !norm(x.name).startsWith(q) && norm(x.name).includes(q));
    return starts.concat(inside).slice(0, limit || 5).map(x => x.name);
  },
  /* Attach a suggestion dropdown to a setup name input.
     others(): names in the other rows; pick(name): called when a suggestion is chosen. */
  attach(input, others, pick){
    const row = input.parentElement;
    const box = document.createElement("div");
    box.className = "suggest"; box.hidden = true; box.setAttribute("role", "listbox");
    row.appendChild(box);
    let items = [], on = -1;
    function close(){ box.hidden = true; items = []; on = -1; input.removeAttribute("aria-activedescendant"); }
    function draw(){
      items = PlayerBook.suggest(input.value, others());
      if (!items.length){ close(); return; }
      const q = norm(input.value);
      box.style.left = input.offsetLeft + "px"; box.style.width = input.offsetWidth + "px";
      box.innerHTML = items.map((n, k) => {
        const i = norm(n).indexOf(q);
        const label = i < 0 ? esc(n) : esc(n.slice(0, i)) + "<b>" + esc(n.slice(i, i + q.length)) + "</b>" + esc(n.slice(i + q.length));
        return `<button type="button" role="option" id="${input.id}-opt-${k}" class="${k === on ? "on" : ""}" data-k="${k}">${label}</button>`;
      }).join("");
      box.hidden = false;
    }
    function choose(k){ const n = items[k]; close(); if (n != null) pick(n); }
    input.addEventListener("input", () => { on = -1; draw(); });
    input.addEventListener("focus", () => { if (input.value.trim()) draw(); });
    input.addEventListener("blur", () => setTimeout(close, 120));
    // pointerdown + preventDefault keeps the keyboard up and the input focused while tapping a suggestion
    box.addEventListener("pointerdown", e => { if (e.target.closest("[data-k]")) e.preventDefault(); });
    box.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) choose(+b.dataset.k); });
    input.addEventListener("keydown", e => {
      if (box.hidden) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp"){
        e.preventDefault();
        on = (on + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        draw(); input.setAttribute("aria-activedescendant", `${input.id}-opt-${on}`);
      } else if (e.key === "Enter" && on >= 0){
        e.preventDefault(); e.stopImmediatePropagation(); choose(on);
      } else if (e.key === "Escape"){ close(); }
    });
  }
};
window.PlayerBook = PlayerBook;
})();
