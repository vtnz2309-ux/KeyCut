// KeyCut : logique de l'application (aucune dépendance)

const state = {
  app: "premiere",
  os: "win",
  tab: "raccourcis",
  favs: load("kc_favs", []),
  guideDone: load("kc_guides", {}),
  quiz: { score: 0, total: 0, answered: false },
};

// ---------- Sauvegarde locale (favoris, progression) ----------
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stockage indisponible */ }
}

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const appName = () => (state.app === "premiere" ? "Premiere Pro" : "Final Cut Pro");
const keyOf = (s) => (state.os === "mac" ? s.mac : s.win ?? s.mac);
const favId = (s) => `${state.app}:${s.action}`;

// ---------- Sélecteurs logiciel / système ----------
$("#appSwitch").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  state.app = b.dataset.app;
  if (state.app === "finalcut") state.os = "mac"; // Final Cut = Mac uniquement
  renderAll();
});
$("#osSwitch").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return;
  state.os = b.dataset.os;
  renderAll();
});
$("#tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  state.tab = b.dataset.tab;
  document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("active", x === b));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === state.tab));
});

function renderSwitches() {
  document.body.classList.toggle("fcp", state.app === "finalcut");
  document.querySelectorAll("#appSwitch button").forEach((b) => b.classList.toggle("active", b.dataset.app === state.app));
  document.querySelectorAll("#osSwitch button").forEach((b) => {
    b.classList.toggle("active", b.dataset.os === state.os);
    b.disabled = state.app === "finalcut" && b.dataset.os === "win";
  });
  $("#osNote").textContent = state.app === "finalcut"
    ? "Final Cut Pro n'existe que sur Mac. Raccourcis par défaut (version française)."
    : `Raccourcis par défaut pour ${state.os === "mac" ? "Mac" : "Windows"}. Si tu as personnalisé ton clavier, ils peuvent être différents.`;
}

// ---------- Raccourcis ----------
function renderCategories() {
  const sel = $("#catFilter");
  const current = sel.value;
  const cats = [...new Set(SHORTCUTS[state.app].map((s) => s.cat))];
  sel.innerHTML = `<option value="">Toutes les catégories</option>` + cats.map((c) => `<option>${esc(c)}</option>`).join("");
  sel.value = cats.includes(current) ? current : "";
}

function normalize(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function renderShortcuts() {
  const q = normalize($("#search").value.trim());
  const cat = $("#catFilter").value;
  const favOnly = $("#favOnly").checked;
  const list = SHORTCUTS[state.app].filter((s) =>
    (!cat || s.cat === cat) &&
    (!favOnly || state.favs.includes(favId(s))) &&
    (!q || normalize(`${s.action} ${s.cat} ${keyOf(s)}`).includes(q))
  );
  $("#shortcutList").innerHTML = list.length
    ? list.map((s) => {
        const on = state.favs.includes(favId(s));
        return `<div class="sc">
          <div><div class="cat">${esc(s.cat)}</div><div class="act">${esc(s.action)}</div></div>
          <div class="right"><kbd>${esc(keyOf(s))}</kbd>
          <button class="fav ${on ? "on" : ""}" data-id="${esc(favId(s))}" title="Ajouter aux favoris">${on ? "★" : "☆"}</button></div>
        </div>`;
      }).join("")
    : `<div class="empty">Aucun raccourci trouvé 🤔</div>`;
}

$("#shortcutList").addEventListener("click", (e) => {
  const b = e.target.closest(".fav"); if (!b) return;
  const id = b.dataset.id;
  state.favs = state.favs.includes(id) ? state.favs.filter((x) => x !== id) : [...state.favs, id];
  save("kc_favs", state.favs);
  renderShortcuts();
});
["#search", "#catFilter", "#favOnly"].forEach((s) => $(s).addEventListener("input", renderShortcuts));

function renderTip() {
  const list = SHORTCUTS[state.app];
  const day = Math.floor(Date.now() / 86400000);
  const s = list[day % list.length];
  $("#tipOfDay").innerHTML = `💡 <strong>Raccourci du jour (${appName()})</strong> : ${esc(s.action)} → <kbd>${esc(keyOf(s))}</kbd>`;
}

// ---------- Guides ----------
function renderGuides() {
  $("#guideList").innerHTML = GUIDES.map((g) => {
    const steps = g[state.app];
    const doneKey = `${state.app}:${g.id}`;
    const done = state.guideDone[doneKey] || [];
    const pct = Math.round((done.length / steps.length) * 100);
    return `<article class="card">
      <span class="badge">${esc(g.niveau)}</span>
      <h3>${esc(g.titre)}</h3>
      <ol>${steps.map((st, i) => `<li><label><input type="checkbox" data-guide="${doneKey}" data-step="${i}" ${done.includes(i) ? "checked" : ""}/><span>${esc(st)}</span></label></li>`).join("")}</ol>
      <div class="progress"><div style="width:${pct}%"></div></div>
    </article>`;
  }).join("");
}
$("#guideList").addEventListener("change", (e) => {
  const c = e.target; if (!c.dataset.guide) return;
  const k = c.dataset.guide, i = Number(c.dataset.step);
  const cur = new Set(state.guideDone[k] || []);
  c.checked ? cur.add(i) : cur.delete(i);
  state.guideDone[k] = [...cur];
  save("kc_guides", state.guideDone);
  renderGuides();
});

// ---------- Export ----------
let currentPreset = EXPORT_PRESETS[0].id;
function renderExport() {
  $("#exportChips").innerHTML = EXPORT_PRESETS.map((p) =>
    `<button data-id="${p.id}" class="${p.id === currentPreset ? "active" : ""}">${esc(p.nom)}</button>`).join("");
  const p = EXPORT_PRESETS.find((x) => x.id === currentPreset);
  const how = state.app === "premiere"
    ? "Dans Premiere : Ctrl+M (Cmd+M), choisis le format, puis ouvre la section Vidéo pour régler la résolution et le débit (Encodage VBR, 1 passe ou 2 passes)."
    : "Dans Final Cut : Cmd+E, onglet Réglages. Pour un débit précis ou un format vertical, crée d'abord un projet au bon format, ou utilise Compressor.";
  $("#exportResult").innerHTML = `
    <div class="spec">
      <div><small>Format</small>${esc(p.format)}</div>
      <div><small>Résolution</small>${esc(p.resolution)}</div>
      <div><small>Images / seconde</small>${esc(p.fps)}</div>
      <div><small>Codec</small>${esc(p.codec)}</div>
      <div><small>Débit vidéo</small>${esc(p.debit)}</div>
      <div><small>Audio</small>${esc(p.audio)}</div>
    </div>
    <div class="howto">🎬 ${esc(how)}</div>
    <p class="note">Valeurs indicatives : les plateformes changent parfois leurs recommandations.</p>`;
}
$("#exportChips").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  currentPreset = b.dataset.id; renderExport();
});

// ---------- Dépannage ----------
function renderProblems() {
  const q = normalize($("#probSearch").value.trim());
  const list = PROBLEMES.filter((p) => !q || normalize(`${p.titre} ${p.tags} ${p.solution}`).includes(q));
  $("#probList").innerHTML = list.length
    ? list.map((p) => `<details><summary>${esc(p.titre)}</summary><p>${esc(p.solution)}</p></details>`).join("")
    : `<div class="empty">Pas encore de solution pour ça. Propose-la sur GitHub !</div>`;
}
$("#probSearch").addEventListener("input", renderProblems);

// ---------- Quiz ----------
function shuffle(a) { return a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]); }
function newQuestion() {
  const list = SHORTCUTS[state.app];
  const answer = list[Math.floor(Math.random() * list.length)];
  const good = keyOf(answer);
  const wrong = shuffle([...new Set(list.map(keyOf).filter((k) => k !== good))]).slice(0, 3);
  const opts = shuffle([good, ...wrong]);
  state.quiz.answered = false;
  $("#quizQ").textContent = `${appName()} : ${answer.action}`;
  $("#quizOpts").innerHTML = opts.map((o) => `<button data-k="${esc(o)}">${esc(o)}</button>`).join("");
  $("#quizOpts").dataset.good = good;
}
$("#quizOpts").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || state.quiz.answered) return;
  state.quiz.answered = true;
  const good = $("#quizOpts").dataset.good;
  state.quiz.total++;
  if (b.dataset.k === good) state.quiz.score++;
  [...$("#quizOpts").children].forEach((x) => {
    if (x.dataset.k === good) x.classList.add("good");
    else if (x === b) x.classList.add("bad");
  });
  $("#quizScore").textContent = `Score : ${state.quiz.score} / ${state.quiz.total}`;
});
$("#quizNext").addEventListener("click", newQuestion);

// ---------- Rendu global ----------
function renderAll() {
  renderSwitches();
  renderCategories();
  renderShortcuts();
  renderTip();
  renderGuides();
  renderExport();
  renderProblems();
  newQuestion();
}
renderAll();
