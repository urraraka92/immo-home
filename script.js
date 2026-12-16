"use strict";

const TYPES = {
  maison:      { label: "Maison",      icon: '<path d="M10 52V28L48 10l38 18v24"/><path d="M38 52V36h20v16"/><path d="M6 52h84"/>' },
  appartement: { label: "Appartement", icon: '<rect x="22" y="8" width="52" height="80" rx="3"/><path d="M34 22h8M54 22h8M34 38h8M54 38h8M34 54h8M54 54h8M42 88V72h12v16"/>' },
  immeuble:    { label: "Immeuble",    icon: '<rect x="12" y="24" width="34" height="64"/><rect x="46" y="8" width="38" height="80"/><path d="M20 38h8M20 54h8M20 70h8M56 22h8M72 22h4M56 38h8M72 38h4M56 54h8M72 54h4M56 70h8M72 70h4"/>' },
  residence:   { label: "Résidence",   icon: '<path d="M6 88V44l22-14 20 12 20-12 22 14v44"/><path d="M6 88h84M24 56h8M24 72h8M64 56h8M64 72h8M42 88V68h12v20"/>' },
  villa:       { label: "Villa",       icon: '<path d="M6 54L48 20l42 34"/><path d="M16 54v30h64V54"/><path d="M30 84V66h12v18M54 62h20v12H54M4 90c8 4 14-4 22 0s14-4 22 0 14-4 22 0 14-4 22 0"/>' }
};

const BIENS = [
  { id: 1,  type: "maison",      titre: "Maison de ville avec jardin",   ville: "Lyon",       prix: 585000,  surface: 135, pieces: 6,  desc: "Maison rénovée à deux pas du métro, jardin de 120 m² et garage fermé." },
  { id: 2,  type: "maison",      titre: "Longère rénovée",               ville: "Rennes",     prix: 412000,  surface: 160, pieces: 7,  desc: "Longère en pierre, poutres apparentes, terrain arboré de 900 m²." },
  { id: 3,  type: "appartement", titre: "Trois pièces lumineux",         ville: "Paris 11e",  prix: 698000,  surface: 68,  pieces: 3,  desc: "Étage élevé, double exposition, parquet ancien, cave incluse." },
  { id: 4,  type: "appartement", titre: "Studio proche gare",            ville: "Bordeaux",   prix: 189000,  surface: 29,  pieces: 1,  desc: "Studio meublé, idéal investissement locatif, charges faibles." },
  { id: 5,  type: "immeuble",    titre: "Immeuble de rapport, 8 lots",   ville: "Marseille",  prix: 1250000, surface: 520, pieces: 24, desc: "Huit lots loués, rendement brut de 6,4 %, toiture refaite en 2021." },
  { id: 6,  type: "immeuble",    titre: "Immeuble mixte commerce et logements", ville: "Lille", prix: 960000, surface: 410, pieces: 16, desc: "Local commercial en rez-de-chaussée et cinq appartements à l'étage." },
  { id: 7,  type: "residence",   titre: "Résidence étudiante, 42 studios", ville: "Toulouse", prix: 3900000, surface: 1050, pieces: 42, desc: "Résidence gérée, bail commercial en cours, proche campus." },
  { id: 8,  type: "residence",   titre: "Résidence seniors neuve",       ville: "Nantes",     prix: 2750000, surface: 880, pieces: 30, desc: "Parties communes équipées, ascenseurs, jardin paysager." },
  { id: 9,  type: "villa",       titre: "Villa contemporaine vue mer",   ville: "Nice",       prix: 2480000, surface: 260, pieces: 8,  desc: "Piscine à débordement, domotique, terrasse de 80 m² plein sud." },
  { id: 10, type: "villa",       titre: "Villa provençale avec piscine", ville: "Aix-en-Provence", prix: 1390000, surface: 220, pieces: 7, desc: "Pierre dorée, oliveraie, pool house et garage double." }
];

const DOCS = ["Plan du bien", "Diagnostic énergétique (DPE)", "Diagnostics techniques", "Titre de propriété"];

const $ = (s) => document.querySelector(s);
const euro = (n) => n.toLocaleString("fr-FR") + " €";
const state = { type: "tous", ville: "", prix: Infinity, current: null, zoom: 1 };

/* ---------- Liste des biens ---------- */
function icon(type) {
  return `<svg viewBox="0 0 96 96" aria-hidden="true">${TYPES[type].icon}</svg>`;
}

function buildTabs() {
  const tabs = $("#tabs");
  const all = [["tous", "Tous"], ...Object.entries(TYPES).map(([k, v]) => [k, v.label + "s"])];
  tabs.innerHTML = all.map(([k, l]) => `<button role="tab" data-type="${k}" aria-selected="${k === state.type}">${l}</button>`).join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.type = b.dataset.type;
    $("#f-type").value = state.type;
    render();
  });
}

function render() {
  document.querySelectorAll("#tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.type === state.type));
  const list = BIENS.filter((b) =>
    (state.type === "tous" || b.type === state.type) &&
    b.ville.toLowerCase().includes(state.ville) &&
    b.prix <= state.prix
  );
  $("#count").textContent = list.length + (list.length > 1 ? " biens trouvés" : " bien trouvé");
  $("#grid").innerHTML = list.length
    ? list.map((b) => `
      <button class="card" data-id="${b.id}" style="--c:var(--${b.type})">
        <div class="visual">${icon(b.type)}</div>
        <div class="txt">
          <span class="tag">${TYPES[b.type].label}</span>
          <h3>${b.titre}</h3>
          <span class="meta">${b.ville} · ${b.surface} m² · ${b.pieces} pièces</span>
          <span class="price">${euro(b.prix)}</span>
        </div>
      </button>`).join("")
    : '<p class="empty">Aucun bien ne correspond. Élargissez la ville ou le budget.</p>';
}

$("#grid").addEventListener("click", (e) => {
  const c = e.target.closest(".card");
  if (c) openModal(+c.dataset.id);
});

$("#search").addEventListener("submit", (e) => {
  e.preventDefault();
  state.type = $("#f-type").value;
  state.ville = $("#f-ville").value.trim().toLowerCase();
  state.prix = +$("#f-prix").value || Infinity;
  render();
  $("#biens").scrollIntoView();
});

/* ---------- Scans (documents générés en SVG) ---------- */
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function scanSVG(bien, docIndex) {
  const r = rng(bien.id * 97 + docIndex * 13 + 7);
  const W = 520, H = 700;
  const ink = "#2b3640";
  let body = "";
  const lines = (x, y, n, w) => {
    let o = "";
    for (let i = 0; i < n; i++) o += `<rect x="${x}" y="${y + i * 14}" width="${w * (0.55 + r() * 0.45)}" height="5" fill="${ink}" opacity=".35"/>`;
    return o;
  };

  if (docIndex === 0) { // plan
    body += `<text x="40" y="70" font-size="20" font-weight="700" fill="${ink}">PLAN – ${TYPES[bien.type].label.toUpperCase()}</text>`;
    body += `<rect x="40" y="100" width="440" height="360" fill="none" stroke="${ink}" stroke-width="5"/>`;
    const cols = 2 + Math.floor(r() * 2);
    const cw = 440 / cols;
    for (let i = 1; i < cols; i++) body += `<line x1="${40 + i * cw}" y1="100" x2="${40 + i * cw}" y2="460" stroke="${ink}" stroke-width="3"/>`;
    for (let i = 0; i < cols; i++) {
      const y = 190 + r() * 150;
      body += `<line x1="${40 + i * cw}" y1="${y}" x2="${40 + (i + 1) * cw}" y2="${y}" stroke="${ink}" stroke-width="3"/>`;
      body += `<path d="M${40 + i * cw + 20} ${y} a22 22 0 0 1 22 22" fill="none" stroke="${ink}" stroke-width="1.5"/>`;
    }
    body += `<text x="40" y="500" font-size="13" fill="${ink}">Surface : ${bien.surface} m² · ${bien.pieces} pièces</text>`;
    body += `<line x1="40" y1="530" x2="140" y2="530" stroke="${ink}" stroke-width="2"/><text x="40" y="550" font-size="11" fill="${ink}">Échelle 1/100</text>`;
  } else if (docIndex === 1) { // DPE
    const cls = ["A", "B", "C", "D", "E", "F", "G"];
    const colors = ["#2e9e4f", "#6ab547", "#b9cf3b", "#f3e03a", "#f2b03a", "#e9772f", "#d23a2c"];
    const pick = Math.floor(r() * 5);
    body += `<text x="40" y="70" font-size="20" font-weight="700" fill="${ink}">DIAGNOSTIC DE PERFORMANCE ÉNERGÉTIQUE</text>`;
    cls.forEach((c, i) => {
      body += `<rect x="40" y="${110 + i * 46}" width="${120 + i * 40}" height="38" fill="${colors[i]}"/><text x="52" y="${136 + i * 46}" font-size="20" font-weight="700" fill="#fff">${c}</text>`;
    });
    body += `<circle cx="430" cy="${130 + pick * 46}" r="26" fill="none" stroke="${ink}" stroke-width="4"/><text x="430" y="${137 + pick * 46}" font-size="20" font-weight="700" text-anchor="middle" fill="${ink}">${cls[pick]}</text>`;
    body += lines(40, 460, 8, 440);
  } else if (docIndex === 2) { // diagnostics
    body += `<text x="40" y="70" font-size="20" font-weight="700" fill="${ink}">DIAGNOSTICS TECHNIQUES</text>`;
    ["Amiante", "Plomb", "Électricité", "Gaz", "Termites"].forEach((t, i) => {
      const y = 110 + i * 56;
      body += `<rect x="40" y="${y}" width="440" height="44" fill="none" stroke="${ink}" opacity=".6"/><text x="52" y="${y + 27}" font-size="14" fill="${ink}">${t}</text><text x="440" y="${y + 27}" font-size="14" font-weight="700" text-anchor="end" fill="${r() > 0.2 ? "#2e7d32" : "#b26a00"}">${r() > 0.2 ? "Conforme" : "À vérifier"}</text>`;
    });
    body += lines(40, 420, 10, 440);
  } else { // titre
    body += `<text x="260" y="80" font-size="18" font-weight="700" text-anchor="middle" fill="${ink}">ACTE DE PROPRIÉTÉ</text><line x1="150" y1="92" x2="370" y2="92" stroke="${ink}" stroke-width="2"/>`;
    body += lines(40, 130, 22, 440);
    body += `<circle cx="400" cy="600" r="38" fill="none" stroke="#9b2c2c" stroke-width="3" opacity=".7"/><text x="400" y="604" font-size="11" text-anchor="middle" fill="#9b2c2c" opacity=".8">NOTAIRE</text>`;
    body += `<path d="M80 610c20-30 30 20 50-10s30 10 50-5" fill="none" stroke="${ink}" stroke-width="2"/>`;
  }

  const noise = `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${bien.id}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .08 0"/></filter>`;
  return `<svg class="paper" viewBox="0 0 ${W} ${H}" role="img" aria-label="${DOCS[docIndex]} – ${bien.titre}"><defs>${noise}</defs>
    <rect width="${W}" height="${H}" fill="#fdfcf7"/>${body}
    <rect width="${W}" height="${H}" filter="url(#n)"/>
    <text x="40" y="${H - 24}" font-size="10" fill="${ink}" opacity=".6">Réf. IH-${String(bien.id).padStart(4, "0")} · scan ${docIndex + 1}/4 · immo-home</text></svg>`;
}

/* ---------- Fenêtre du bien ---------- */
const modal = $("#modal");

function openModal(id) {
  const b = BIENS.find((x) => x.id === id);
  state.current = b;
  $("#m-title").textContent = b.titre;
  $("#m-meta").textContent = `${TYPES[b.type].label} · ${b.ville} · ${b.surface} m² · ${b.pieces} pièces`;
  $("#m-price").textContent = euro(b.prix);
  $("#m-desc").textContent = b.desc;
  $("#m-docs").innerHTML = DOCS.map((d, i) => `<button data-doc="${i}" aria-pressed="false">${d}</button>`).join("");
  showDoc(0);
  modal.showModal();
}

function showDoc(i) {
  document.querySelectorAll("#m-docs button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.doc === i));
  $("#v-name").textContent = DOCS[i];
  const sheet = $("#v-sheet");
  sheet.classList.remove("scanning");
  sheet.innerHTML = scanSVG(state.current, i);
  void sheet.offsetWidth;
  sheet.classList.add("scanning");
}

function setZoom(z) {
  state.zoom = Math.min(2.2, Math.max(0.6, z));
  $("#v-sheet").style.setProperty("--z", state.zoom);
}

$("#m-docs").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) showDoc(+b.dataset.doc);
});
$("#z-in").addEventListener("click", () => setZoom(state.zoom + 0.2));
$("#z-out").addEventListener("click", () => setZoom(state.zoom - 0.2));
$("#m-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ---------- Contact ---------- */
$("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  const msg = $("#form-msg");
  if (!f.nom.value.trim() || !/^\S+@\S+\.\S+$/.test(f.mail.value) || !f.msg.value.trim()) {
    msg.textContent = "Renseignez votre nom, un e-mail valide et votre message.";
    msg.style.color = "#9b2c2c";
    return;
  }
  msg.textContent = "Demande envoyée. Nous vous répondons sous 24 heures.";
  msg.style.color = "#2e7d32";
  f.reset();
});

buildTabs();
render();
