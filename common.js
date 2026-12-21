/* Pi mal Lorenz – gemeinsame Funktionen für alle Seiten.
   Seite: window.PAGE = {de:{...}, en:{...}} vor diesem Script setzen; eigene Logik über ME.onLang(fn). */
window.ME = (() => {
  const COMMON = {
    de: { home: "Pi mal Lorenz", next: "Nächster Schritt", reset: "Von vorn", all: "Alle zeigen", check: "Prüfen",
      kkOpen: "Kontrollkarte", kkTitle: "Kontrollkarte", kkAll: "Kontrollkarten", kkHint: "Vergleiche Schritt für Schritt mit deinem Weg.",
      l1: "Einstieg", l2: "Vertiefung", l3: "Prüfungsniveau", print: "Arbeitsblatt drucken",
      before: "Das brauchst du vorher", after: "So geht es weiter", soon: "bald",
      empty: "Bitte alle Felder ausfüllen.", ok: "Richtig!", gdc: "Mit dem GDC kontrollieren" },
    en: { home: "Pi mal Lorenz", next: "Next step", reset: "Start over", all: "Show all", check: "Check",
      kkOpen: "Control card", kkTitle: "Control card", kkAll: "Control cards", kkHint: "Compare step by step with your own working.",
      l1: "Starter", l2: "Practice", l3: "Exam level", print: "Print worksheet",
      before: "What you need first", after: "Where this leads", soon: "soon",
      empty: "Please fill in every box.", ok: "Correct!", gdc: "Check with your GDC" }
  };
  let lang = "de";
  try { const s = localStorage.getItem("me-lang"); if (s === "de" || s === "en") lang = s; } catch (e) {}
  const subs = [];
  const P = () => (window.PAGE || {});
  const t = k => (P()[lang] && P()[lang][k] !== undefined) ? P()[lang][k] : (COMMON[lang][k] ?? k);
  const nf = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; const s = Math.abs(r).toString(); return (r < 0 ? "−" : "") + (lang === "de" ? s.replace(".", ",") : s); };
  const num = s => { s = String(s).trim().replace(/[−–]/g, "-").replace(/\s/g, ""); if (/^-?\d+\/\d+$/.test(s)) { const [a, b] = s.split("/"); return +a / +b; } return s === "" ? NaN : +s.replace(",", "."); };

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
    document.querySelectorAll("[data-th]").forEach(el => el.innerHTML = t(el.dataset.th));
    /* Listen aus PAGE: data-steps = [[Begründung, Formel], …], data-list = [Text, …], data-bridges = [[Name, Link oder "", Bereich], …] */
    document.querySelectorAll("[data-steps]").forEach(el => { const r = t(el.dataset.steps); if (Array.isArray(r)) el.innerHTML = r.map(x => `<li><span class="why">${x[0]}</span><span class="m">${x[1]}</span></li>`).join(""); });
    document.querySelectorAll("[data-list]").forEach(el => { const r = t(el.dataset.list); if (Array.isArray(r)) el.innerHTML = r.map(x => `<li>${x}</li>`).join(""); });
    document.querySelectorAll("[data-bridges]").forEach(el => { const r = t(el.dataset.bridges); if (Array.isArray(r)) el.innerHTML = r.map(([n, u, a]) => `<li>${u ? `<a href="${u}"><span class="dot" data-area="${a}"></span>${n}</a>` : `<span><span class="dot" data-area="${a}" style="opacity:.5"></span>${n} · ${t("soon")}</span>`}</li>`).join(""); });
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    if (P()[lang] && P()[lang].title) document.title = P()[lang].title;
    document.querySelectorAll("[data-reveal]").forEach(r => r._sync && r._sync());
    document.querySelectorAll(".fb").forEach(f => { f.textContent = ""; f.className = "fb"; });
    subs.forEach(f => f(lang));
  }
  function setLang(l) { lang = l; try { localStorage.setItem("me-lang", l); } catch (e) {} apply(); }

  /* Schritt-für-Schritt aufdecken: <div data-reveal><ol class="steps"><li>…</li></ol><button data-next>…<button data-reset>…</div> */
  function reveal(box) {
    let n = 0;
    const items = () => [...box.querySelectorAll(":scope > ol > li, :scope > .steps > li")];
    box._sync = () => {
      const it = items(); it.forEach((li, i) => li.hidden = i > n);
      const nx = box.querySelector("[data-next]"); if (nx) nx.disabled = n >= it.length - 1;
    };
    box.addEventListener("click", e => {
      if (e.target.closest("[data-next]")) { n++; box._sync(); const li = items()[n]; li && li.focus && (li.tabIndex = -1, li.focus()); }
      if (e.target.closest("[data-reset]")) { n = 0; box._sync(); }
      if (e.target.closest("[data-all]")) { n = items().length - 1; box._sync(); }
    });
    box._sync();
  }

  /* Niveaus als Reiter: <div class="seg" role="tablist"><button role="tab" aria-controls="p1">…</div><div class="panel" id="p1" role="tabpanel"> */
  function tabs(list) {
    const tabsEls = [...list.querySelectorAll("[role=tab]")];
    const sel = b => tabsEls.forEach(x => { const on = x === b; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; });
    list.addEventListener("click", e => { const b = e.target.closest("[role=tab]"); if (b) sel(b); });
    list.addEventListener("keydown", e => {
      const i = tabsEls.indexOf(document.activeElement); if (i < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const j = (i + (e.key === "ArrowRight" ? 1 : -1) + tabsEls.length) % tabsEls.length; sel(tabsEls[j]); tabsEls[j].focus(); e.preventDefault(); }
    });
    sel(tabsEls.find(b => b.getAttribute("aria-selected") === "true") || tabsEls[0]);
  }

  /* Aufgabe prüfen: <form data-check="hintKey|hintKey2"> mit <input data-ans="8|8.0"> … <p class="fb"></p>
     Jede Eingabe darf mehrere richtige Antworten haben (|). data-tol = erlaubte Abweichung. data-hint am Input = eigener Tipp. */
  function check(form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const fb = form.querySelector(".fb"), ins = [...form.querySelectorAll("input[data-ans]")];
      if (ins.some(i => i.value.trim() === "")) { fb.className = "fb hint"; fb.textContent = t("empty"); return; }
      const wrong = ins.find(i => { const v = num(i.value), tol = +(i.dataset.tol || 1e-9); return !i.dataset.ans.split("|").some(a => Math.abs(num(a) - v) <= tol); });
      ins.forEach(i => i.setAttribute("aria-invalid", i === wrong));
      if (!wrong) { fb.className = "fb ok"; fb.textContent = t(form.dataset.ok || "ok"); }
      else { fb.className = "fb hint"; fb.textContent = t(wrong.dataset.hint || form.dataset.hint || "empty"); wrong.focus(); }
    });
  }

  /* Kontrollkarte: <button data-kk="kk1"> öffnet/schließt <section class="kk" id="kk1" hidden> */
  function kk(btn) {
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", () => { const k = document.getElementById(btn.dataset.kk); k.hidden = !k.hidden; btn.setAttribute("aria-expanded", !k.hidden); if (!k.hidden) k.querySelector("h3").focus(); });
  }

  /* Drucken: Kontrollkarten wandern für den Druck in einen Anhang am Ende (eigene Seite), danach zurück an ihren Platz. */
  let moved = [], app = null;
  function beforePrint() {
    const kks = [...document.querySelectorAll(".kk")]; if (!kks.length || app) return;
    app = document.createElement("section"); app.className = "kk-app print-only";
    const h = document.createElement("h2"); h.textContent = t("kkAll"); app.append(h);
    kks.forEach(k => {
      moved.push([k, k.parentNode, k.nextSibling]);
      const lv = k.closest(".panel")?.querySelector(".print-only");
      if (lv) { const h3 = document.createElement("h3"); h3.textContent = lv.textContent; app.append(h3); }
      app.append(k);
    });
    const foot = document.querySelector(".foot");
    foot ? foot.before(app) : (document.querySelector("main") || document.body).append(app);
  }
  function afterPrint() {
    moved.forEach(([k, parent, next]) => parent.insertBefore(k, next));
    moved = []; if (app) { app.remove(); app = null; }
  }

  function init() {
    document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
    document.querySelectorAll("[data-reveal]").forEach(reveal);
    document.querySelectorAll("[role=tablist]").forEach(tabs);
    document.querySelectorAll("form[data-check]").forEach(check);
    document.querySelectorAll("[data-kk]").forEach(kk);
    document.querySelectorAll(".kk h3").forEach(h => h.tabIndex = -1);
    document.querySelectorAll("[data-print]").forEach(b => b.addEventListener("click", () => { try { window.print(); } catch (e) {} }));
    addEventListener("beforeprint", beforePrint);
    addEventListener("afterprint", afterPrint);
    apply();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else setTimeout(init);
  return { t, nf, num, onLang: f => { subs.push(f); }, get lang() { return lang; }, setLang, apply };
})();
