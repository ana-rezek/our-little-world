const STORAGE_KEY = "our-little-world-v1";
const pageNames = {
  home: "Domov",
  memories: "Spomini",
  loki: "Loki",
  shopping: "Nakupi",
  expenses: "Stroški",
  calendar: "Koledar",
};
const expenseCategories = ["Živila", "Loki", "Gospodinjstvo", "Zunaj", "Drugo"];
const shoppingCategories = ["Živila", "Gospodinjstvo", "Loki", "Drugo"];
const memoryAlbums = ["Vsakdan", "Zmenki", "Pustolovščine", "Praznovanja", "Loki"];
const demoPhotos = [
  "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85",
];
const clone = (value) => JSON.parse(JSON.stringify(value));
const dateOffset = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};
const makeId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const fallbackLandscape = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><rect width="640" height="480" fill="#26251f"/><circle cx="500" cy="112" r="52" fill="#b9a987"/><path d="M0 335 175 175l154 160 110-104 201 104v145H0z" fill="#424238"/><path d="m0 390 176-128 152 116 156-94 156 112v84H0z" fill="#30342d"/></svg>')}`;
const fallbackCat = "assets/loki-cat.svg";

function makeDemoState() {
  return {
    names: ["Ana", "Luka"],
    albums: [...memoryAlbums],
    memories: [
      { id: "demo-memory-1", caption: "Nedeljsko jutro ob morju", date: dateOffset(-2), album: "Pustolovščine", image: demoPhotos[0], favorite: true, comments: ["Tole ponoviva čim prej."] },
      { id: "demo-memory-2", caption: "Naš mali umetnik", date: dateOffset(-6), album: "Loki", image: demoPhotos[3], favorite: true, comments: [] },
      { id: "demo-memory-3", caption: "Večer, ki je postal najin", date: dateOffset(-12), album: "Zmenki", image: demoPhotos[1], favorite: false, comments: [] },
      { id: "demo-memory-4", caption: "Rože s tržnice", date: dateOffset(-19), album: "Vsakdan", image: demoPhotos[2], favorite: false, comments: [] },
    ],
    events: [
      { id: "demo-event-1", title: "Loki — letni pregled", date: dateOffset(2), time: "10:30", category: "Veterinar", description: "Redni pregled pri dr. Kovač." },
      { id: "demo-event-2", title: "Večerja za obletnico", date: dateOffset(5), time: "19:00", category: "Najino", description: "Miza pri oknu v najini najljubši restavraciji." },
      { id: "demo-event-3", title: "Ampula proti bolham", date: dateOffset(9), time: "09:00", category: "Loki", description: "Naslednji odmerek zaščite." },
    ],
    inventory: [
      { id: "demo-stock-1", name: "Suha hrana", category: "Hrana", quantity: 2, unit: "kg", lowAt: 1 },
      { id: "demo-stock-2", name: "Mačji pesek", category: "Pesek", quantity: 1, unit: "vreča", lowAt: 2 },
      { id: "demo-stock-3", name: "Lososovi priboljški", category: "Priboljški", quantity: 3, unit: "paket", lowAt: 1 },
    ],
    health: [
      { id: "demo-health-1", title: "Zaščita proti bolham in klopom", type: "Ampula", date: dateOffset(-20), nextDate: dateOffset(9), notes: "Odmerek za 4–8 kg." },
      { id: "demo-health-2", title: "Cepljenje", type: "Cepljenje", date: dateOffset(-160), nextDate: dateOffset(72), notes: "Osvežitveno cepljenje." },
    ],
    shopping: [
      { id: "demo-shop-1", name: "Ovseno mleko", category: "Živila", quantity: 2, unit: "kos", addedBy: "Ana", purchased: false, purchasedBy: "" },
      { id: "demo-shop-2", name: "Mačji pesek", category: "Loki", quantity: 1, unit: "vreča", addedBy: "Luka", purchased: false, purchasedBy: "" },
      { id: "demo-shop-3", name: "Večnamensko čistilo", category: "Gospodinjstvo", quantity: 1, unit: "kos", addedBy: "Ana", purchased: true, purchasedBy: "Luka" },
      { id: "demo-shop-4", name: "Limone", category: "Živila", quantity: 4, unit: "kos", addedBy: "Luka", purchased: false, purchasedBy: "" },
    ],
    expenses: [
      { id: "demo-expense-1", description: "Tedenski nakup", amount: 48.6, date: dateOffset(-1), category: "Živila", payer: "Ana", split: "equal", shareA: 50, shareB: 50 },
      { id: "demo-expense-2", description: "Veterinar — pregled", amount: 42, date: dateOffset(-4), category: "Loki", payer: "Luka", split: "equal", shareA: 50, shareB: 50 },
      { id: "demo-expense-3", description: "Večerja", amount: 36.5, date: dateOffset(-8), category: "Zunaj", payer: "Ana", split: "custom", shareA: 60, shareB: 40 },
      { id: "demo-expense-4", description: "Sveče in milo", amount: 18.9, date: dateOffset(-11), category: "Gospodinjstvo", payer: "Luka", split: "equal", shareA: 50, shareB: 50 },
    ],
    messages: [
      { id: "demo-note-1", title: "Odpri, ko boš pogrešal dom", openWhen: "imaš dolg dan", body: "Doma te čakata večerja in en zelo glasen mačji pozdrav. Komaj čakam, da prideš.", open: false },
    ],
    wishes: [
      { id: "demo-wish-1", title: "Vikend v gorah", note: "Ko se malo otopli", done: false },
      { id: "demo-wish-2", title: "Narediti album za Loki", note: "Zbrati vse njegove najboljše poze", done: true },
      { id: "demo-wish-3", title: "Poskusiti novo testeninsko omako", note: "", done: false },
    ],
  };
}

function makeEmptyState() {
  return {
    names: ["Ti", "Tvoja oseba"], albums: [...memoryAlbums], memories: [], events: [],
    inventory: [], health: [], shopping: [], expenses: [], messages: [], wishes: [],
  };
}

function normalizeState(input, base = makeEmptyState()) {
  const normalized = { ...clone(base), ...(input || {}) };
  for (const key of ["names", "albums", "memories", "events", "inventory", "health", "shopping", "expenses", "messages", "wishes"]) {
    if (!Array.isArray(normalized[key])) normalized[key] = clone(base[key] || []);
  }
  if (normalized.names.length < 2) normalized.names = [...normalized.names, "Tvoja oseba"];
  return normalized;
}

let state = makeDemoState();
let activePage = "home";
let activeAlbum = "Vsi spomini";
let shoppingFilter = "Vsi";
let currentMode = "";
let currentUserName = "";
let supabaseClient = null;
let cloudHouseholdId = "";
let cloudUserId = "";
let realtimeChannel = null;
let photoUrls = {};
let toastTimer;
let authMode = "login";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

function formatDate(value, options = { day: "numeric", month: "long", year: "numeric" }) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("sl-SI", options).format(date);
}

function money(value) {
  return new Intl.NumberFormat("sl-SI", { style: "currency", currency: "EUR" }).format(Number(value) || 0);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
}

function localStateFromStorage() {
  const base = makeDemoState();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return base;
    const previous = JSON.parse(stored);
    const migrated = normalizeState(previous, base);
    if (Array.isArray(previous.memories) && previous.memories.length) migrated.memories = previous.memories;
    if (Array.isArray(previous.messages) && previous.messages.length) migrated.messages = previous.messages;
    if (Array.isArray(previous.wishes) && previous.wishes.length) migrated.wishes = previous.wishes;
    return migrated;
  } catch (error) {
    console.error("Shranjeni demo podatki niso berljivi:", error);
    showToast("Demo podatkov ni bilo mogoče prebrati; prikazani so vzorčni podatki.");
    return base;
  }
}

function stateForCloud() {
  const result = clone(state);
  result.memories = result.memories.map((memory) => {
    if (!memory.imagePath) return memory;
    const { image, ...savedMemory } = memory;
    return savedMemory;
  });
  return result;
}

async function persistState() {
  if (currentMode === "demo") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      $("#sync-state").textContent = "Demo · samo ta brskalnik";
      return true;
    } catch (error) {
      console.error("Demo podatkov ni bilo mogoče shraniti:", error);
      showToast("Shranjevanje ni uspelo. Morda je v brskalniku zmanjkalo prostora.");
      return false;
    }
  }
  if (currentMode !== "cloud" || !cloudHouseholdId) return false;
  $("#sync-state").textContent = "Sinhroniziram …";
  try {
    const { error } = await supabaseClient.from("household_state")
      .update({ data: stateForCloud(), updated_by: cloudUserId, updated_at: new Date().toISOString() })
      .eq("household_id", cloudHouseholdId);
    if (error) throw error;
  } catch (error) {
    console.error("Skupnih podatkov ni bilo mogoče sinhronizirati:", error);
    $("#sync-state").textContent = "Sinhronizacija ni uspela";
    showToast(`Shranjevanje v Supabase ni uspelo: ${error.message || "Preveri povezavo in poskusi znova."}`);
    return false;
  }
  $("#sync-state").textContent = "Sinhronizirano";
  return true;
}

async function commitState(change, successMessage) {
  const previous = clone(state);
  change();
  const saved = await persistState();
  if (!saved) state = previous;
  else if (successMessage) showToast(successMessage);
  await signPhotoUrls();
  renderPage();
  return saved;
}

function setPage(page) {
  if (!pageNames[page]) return;
  activePage = page;
  $$("[data-page]").forEach((button) => button.classList.toggle("active", button.dataset.page === page));
  $("#page-label").textContent = pageNames[page];
  renderPage();
  if (window.matchMedia("(max-width: 700px)").matches) {
    $("#page-content").scrollTo({ top: 0, behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function renderPage() {
  const renderers = {
    home: renderHome,
    memories: renderMemories,
    loki: renderLoki,
    shopping: renderShopping,
    expenses: renderExpenses,
    calendar: renderCalendar,
  };
  $("#page-content").innerHTML = renderers[activePage]();
}

function sectionHeading(eyebrow, title, description, action = "") {
  return `<section class="page-heading"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${description}</p></div>${action}</section>`;
}

function buttonAction(action, label, style = "button-quiet", extra = "") {
  return `<button class="button ${style} button-small" data-action="${action}" ${extra}>${label}</button>`;
}

function itemActions(type, id, label) {
  const name = label || type;
  return `<div class="row-actions"><button class="icon-button row-edit" data-action="edit-${type}" data-id="${escapeHTML(id)}" aria-label="Uredi ${escapeHTML(name)}" title="Uredi">✎</button><button class="icon-button row-delete" data-action="delete-${type}" data-id="${escapeHTML(id)}" aria-label="Izbriši ${escapeHTML(name)}" title="Izbriši">×</button></div>`;
}

function catDrawing() {
  return `<img class="loki-art" src="assets/loki-cat.svg" alt="Ilustracija črnega mačka Lokija" />`;
}

function lokiHomeScene() {
  return `<div class="loki-stage">
    <svg viewBox="0 0 800 200" role="img" aria-label="Loki se sprehaja ob svojem praskalniku" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="loki-home-fur" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#343632"/><stop offset=".55" stop-color="#1b1d1b"/><stop offset="1" stop-color="#101110"/>
        </linearGradient>
        <linearGradient id="loki-home-sisal" x1="0" y1="0" x2="1" y2="0">
          <stop stop-color="#a98f6c"/><stop offset=".5" stop-color="#d0b58a"/><stop offset="1" stop-color="#9a805e"/>
        </linearGradient>
        <radialGradient id="loki-home-eye">
          <stop stop-color="#fff1bc"/><stop offset="1" stop-color="#d5b66e"/>
        </radialGradient>
      </defs>
      <ellipse cx="692" cy="170" rx="61" ry="7" fill="#090a09" opacity=".35"/>
      <path d="M25 168H775" stroke="#48463c" stroke-width="2" stroke-linecap="round"/>
      <path d="M84 168c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0m35 0c8-8 16-8 24 0" fill="none" stroke="#7b7563" stroke-width="1" opacity=".35"/>
      <g class="loki-scratcher">
        <path d="M654 165V63c0-5 4-9 9-9h35c5 0 9 4 9 9v102Z" fill="url(#loki-home-sisal)" stroke="#755f46" stroke-width="2"/>
        <path d="M656 75h49m-49 10h49m-49 10h49m-49 10h49m-49 10h49m-49 10h49m-49 10h49m-49 10h49m-49 10h49" stroke="#795f42" stroke-width="2" opacity=".45"/>
        <path d="M644 165c0-7 6-12 13-12h47c7 0 13 5 13 12v7H644Z" fill="#403b31" stroke="#625845" stroke-width="2"/>
        <path d="M669 51c4-8 13-10 21-5" fill="none" stroke="#c9b99b" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g class="loki-walker">
        <ellipse class="loki-shadow" cx="96" cy="166" rx="67" ry="7" fill="#070808" opacity=".45"/>
        <g class="loki-cat-shape">
          <image href="assets/loki-cat.svg" x="-28" y="-5" width="190" height="190"/>
        </g>
      </g>
      <path d="M632 157c-8-10-19-11-27-4" fill="none" stroke="#aaa083" stroke-width="2" stroke-linecap="round"/>
      <circle cx="602" cy="151" r="3" fill="#c9b99b"/>
    </svg>
  </div>`;
}

function upcomingEvents(limit = 3) {
  const today = dateOffset(0);
  return state.events.filter((item) => item.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit);
}

function upcomingCare(limit = 3) {
  const today = dateOffset(0);
  return state.health.filter((item) => item.nextDate && item.nextDate >= today)
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate)).slice(0, limit);
}

function renderHome() {
  const upcoming = upcomingEvents();
  const lowStock = state.inventory.filter((item) => Number(item.quantity) <= Number(item.lowAt));
  const latestMemories = [...state.memories].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const pending = state.shopping.filter((item) => !item.purchased);
  const monthExpenses = [...expenseMonth()].sort((a, b) => b.date.localeCompare(a.date));
  const monthlyTotal = monthExpenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const latestExpense = monthExpenses[0];
  const nextCare = upcomingCare(1)[0];
  const wishes = state.wishes;
  const notes = [...state.messages].reverse();
  return `
    <article class="panel loki-companion">
      <div class="loki-companion-heading">
        <div><span class="eyebrow">LOKIJEV KOTIČEK</span><h2>Loki je na obhodu</h2><p>${lowStock.length ? `${lowStock.length} ${lowStock.length === 1 ? "izdelek potrebuje" : "izdelka potrebujeta"} zalogo` : "Zaloge so v redu"}${nextCare ? ` · ${escapeHTML(nextCare.title)} ${formatDate(nextCare.nextDate, { day: "numeric", month: "short" })}` : ""}</p></div>
        <button class="text-button" data-page="loki">Njegov profil →</button>
      </div>
      ${lokiHomeScene()}
    </article>
    <section class="dashboard-grid">
      <article class="panel agenda-panel"><div class="panel-heading"><div><span class="eyebrow">NA SPREGLED</span><h2>Prihaja</h2></div><button class="text-button" data-page="calendar">Koledar →</button></div>
        ${upcoming.length ? `<div class="agenda-list">${upcoming.map(eventCard).join("")}</div>` : `<div class="empty-inline">Za zdaj ni prihajajočih dogodkov. <button class="text-button" data-action="new-event">Dodaj dogodek</button></div>`}
      </article>
      <article class="panel shopping-panel"><div class="panel-heading"><div><span class="eyebrow">SKUPNI SEZNAM</span><h2>Za v trgovino <span class="count-badge">${pending.length}</span></h2></div><button class="text-button" data-page="shopping">Seznam →</button></div>
        ${pending.length ? `<div class="home-shopping-list">${pending.slice(0, 4).map((item) => `<div class="home-shopping-row"><span class="tiny-check"></span><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(`${item.quantity} ${item.unit || "kos"}`)}</small></div>`).join("")}</div>` : `<div class="empty-inline">Seznam je prazen. <button class="text-button" data-action="new-shopping">Dodaj izdelek</button></div>`}
      </article>
      <article class="panel memory-panel"><div class="panel-heading"><div><span class="eyebrow">UJETI TRENUTKI</span><h2>Nedavni spomini</h2></div><button class="text-button" data-page="memories">Vsi spomini →</button></div>
        ${latestMemories.length ? `<div class="mini-memory-grid">${latestMemories.map((memory) => `<button class="mini-memory" data-page="memories"><img src="${memoryImage(memory)}" alt="${escapeHTML(memory.caption)}" /><span><strong>${escapeHTML(memory.caption)}</strong><small>${formatDate(memory.date, { day: "numeric", month: "short" })}</small></span></button>`).join("")}</div>` : `<div class="empty-inline">Prvi spomin vaju še čaka. <button class="text-button" data-action="new-memory">Dodaj fotografijo</button></div>`}
      </article>
      <article class="panel expense-home-panel"><div class="panel-heading"><div><span class="eyebrow">SKUPNI PREGLED</span><h2>Stroški</h2></div><button class="text-button" data-page="expenses">Podrobnosti →</button></div>
        <div class="expense-home-total"><strong>${money(monthlyTotal)}</strong><span>ta mesec</span></div>
        ${latestExpense ? `<div class="expense-home-latest"><span>${escapeHTML(latestExpense.description)}</span><strong>${money(latestExpense.amount)}</strong></div>` : `<div class="empty-inline">Ta mesec še ni zabeleženih stroškov.</div>`}
      </article>
    </section>
    <section class="extras-grid">
      <article class="panel small-panel"><div class="panel-heading"><div><span class="eyebrow">KO SE TI ZAHOTI</span><h2>Skupni načrti</h2></div><button class="text-button" data-action="new-wish">＋ Dodaj</button></div>
        ${wishes.length ? wishes.map((wish) => `<div class="legacy-row"><button class="legacy-toggle" data-action="toggle-wish" data-id="${wish.id}"><span class="wish-marker ${wish.done ? "done" : ""}">${wish.done ? "✓" : ""}</span><span><strong>${escapeHTML(wish.title)}</strong><small>${wish.done ? "Opravljeno" : escapeHTML(wish.note || "Na seznamu želja")}</small></span></button>${itemActions("wish", wish.id, "načrt")}</div>`).join("") : `<div class="empty-inline">Dodajta nekaj, kar bi rada doživela. <button class="text-button" data-action="new-wish">Dodaj načrt</button></div>`}
      </article>
      <article class="panel small-panel"><div class="panel-heading"><div><span class="eyebrow">MAJHNA POZORNOST</span><h2>Sporočilca</h2></div><button class="text-button" data-action="new-note">＋ Napiši</button></div>
        ${notes.length ? notes.map((note) => `<div class="legacy-note"><button class="legacy-note-toggle" data-action="toggle-note" data-id="${note.id}"><span class="note-icon">↗</span><span><strong>${escapeHTML(note.title)}</strong><small>${note.open ? escapeHTML(note.body) : `Odpri, ko ${escapeHTML(note.openWhen)}`}</small></span></button>${itemActions("note", note.id, "sporočilce")}</div>`).join("") : `<div class="empty-inline">Shrani nekaj lepih besed za pozneje. <button class="text-button" data-action="new-note">Napiši sporočilce</button></div>`}
      </article>
    </section>`;
}

function eventCard(event) {
  const date = new Date(`${event.date}T12:00:00`);
  return `<div class="agenda-item"><div class="date-tile"><strong>${new Intl.DateTimeFormat("sl-SI", { day: "2-digit" }).format(date)}</strong><small>${new Intl.DateTimeFormat("sl-SI", { month: "short" }).format(date)}</small></div><div class="agenda-copy"><strong>${escapeHTML(event.title)}</strong><small>${escapeHTML(event.category)}${event.time ? ` · ${escapeHTML(event.time)}` : ""}</small></div>${itemActions("event", event.id, "dogodek")}</div>`;
}

function memoryImage(memory) {
  return memory.imagePath ? (photoUrls[memory.imagePath] || "") : (memory.image || "");
}

function renderMemories() {
  const albums = ["Vsi spomini", "Priljubljeni", ...new Set([...(state.albums || []), ...state.memories.map((memory) => memory.album)])];
  const filtered = state.memories.filter((memory) => activeAlbum === "Vsi spomini"
    || (activeAlbum === "Priljubljeni" ? memory.favorite : memory.album === activeAlbum));
  const photos = [...filtered].sort((a, b) => b.date.localeCompare(a.date));
  return `${sectionHeading("VAJINI TRENUTKI", "Spomini", "Fotografije, datumi in drobni detajli, ki jih je lepo obdržati.", `${buttonAction("new-album", "＋ Nov album")} <button class="button button-primary button-small" data-action="new-memory">＋ Dodaj spomin</button>`)}
    <div class="filter-row">${albums.map((album) => `<button class="filter-chip ${activeAlbum === album ? "active" : ""}" data-album="${escapeHTML(album)}">${escapeHTML(album)}</button>`).join("")}</div>
    ${photos.length ? `<section class="memory-grid">${photos.map((memory) => `<article class="memory-card"><img src="${escapeHTML(memoryImage(memory))}" alt="${escapeHTML(memory.caption)}" /><div class="memory-card-body"><div class="memory-card-top"><div><h3>${escapeHTML(memory.caption)}</h3><time>${formatDate(memory.date)}</time></div><button class="heart-button ${memory.favorite ? "liked" : ""}" data-action="toggle-favorite" data-id="${memory.id}" aria-label="${memory.favorite ? "Odstrani iz priljubljenih" : "Dodaj med priljubljene"}">${memory.favorite ? "★" : "☆"}</button></div>${memory.description ? `<p class="memory-description">${escapeHTML(memory.description)}</p>` : ""}<div class="memory-card-actions"><span class="album-tag">${escapeHTML(memory.album)}</span>${itemActions("memory", memory.id, "spomin")}</div><form class="comment-form" data-memory-id="${memory.id}"><input name="comment" maxlength="120" placeholder="Dodaj komentar ..." aria-label="Komentar" required /><button aria-label="Pošlji komentar">↗</button></form>${memory.comments?.length ? `<div class="comment-list">${memory.comments.map((comment) => `<p>${escapeHTML(comment)}</p>`).join("")}</div>` : ""}</div></article>`).join("")}</section>` : `<div class="empty-state"><span>▧</span>${state.memories.length ? "V tem albumu še ni fotografij." : "Tukaj se bo počasi nabrala vajina zgodba."}<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-memory">Dodaj prvi spomin</button></div>`}
    <section class="timeline-section"><div class="panel-heading"><div><span class="eyebrow">S SKUPNIMI DATUMI</span><h2>Časovnica</h2></div></div>${photos.length ? `<div class="timeline">${photos.map((memory) => `<div class="timeline-item"><span class="timeline-marker"></span><time>${formatDate(memory.date, { day: "numeric", month: "long", year: "numeric" })}</time><strong>${escapeHTML(memory.caption)}</strong><small>${escapeHTML(memory.album)}</small></div>`).join("")}</div>` : `<p class="muted-copy">Dodajta fotografijo in začnita graditi časovnico.</p>`}</section>`;
}

function renderLoki() {
  const low = state.inventory.filter((item) => Number(item.quantity) <= Number(item.lowAt));
  const health = [...state.health].sort((a, b) => b.date.localeCompare(a.date));
  const care = upcomingCare(6);
  return `${sectionHeading("NAŠ ČRNODLAKI CIMR", "Loki", "Njegova zaloga, zdravje in vsi pomembni mačji opravki.", `<button class="button button-quiet button-small" data-action="new-health">＋ Zdravstveni zapis</button> <button class="button button-primary button-small" data-action="new-inventory">＋ Dodaj zalogo</button>`)}
    <section class="loki-summary"><div class="loki-summary-art">${catDrawing()}</div><div><span class="eyebrow">URADNI NADZORNIK DOMA</span><h2>Loki</h2><p>Črni kožuh, velika osebnost in zelo jasna mnenja o večerji.</p><div class="loki-pills"><span>● Notranji maček</span><span>● Kralj kavča</span></div></div><div class="loki-summary-stat"><strong>${state.inventory.length}</strong><small>zalogovanih izdelkov</small><strong>${health.length}</strong><small>zdravstvenih zapisov</small></div></section>
    <section class="dashboard-grid loki-dashboard">
      <article class="panel"><div class="panel-heading"><div><span class="eyebrow">HRANA IN POTREBŠČINE</span><h2>Zaloga <span class="count-badge">${low.length} nizko</span></h2></div><button class="text-button" data-action="new-inventory">＋ Dodaj</button></div>
        ${state.inventory.length ? `<div class="inventory-list">${state.inventory.map((item) => `<div class="inventory-row"><span class="inventory-icon">${item.category === "Pesek" ? "◌" : item.category === "Priboljški" ? "✳" : "◍"}</span><div class="inventory-copy"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.category)}</small></div><strong class="stock-amount ${Number(item.quantity) <= Number(item.lowAt) ? "stock-low" : ""}">${escapeHTML(item.quantity)} <small>${escapeHTML(item.unit)}</small></strong>${itemActions("inventory", item.id, "zalogo")}</div>`).join("")}</div>` : `<div class="empty-inline">Dodajta hrano, pesek in priboljške za Loki.</div>`}
      </article>
      <article class="panel"><div class="panel-heading"><div><span class="eyebrow">OPOMNIKI</span><h2>Prihaja</h2></div><button class="text-button" data-action="new-health">＋ Dodaj</button></div>
        ${care.length ? `<div class="care-list">${care.map((record) => `<div class="care-reminder care-card"><span class="reminder-dot"></span><div><strong>${escapeHTML(record.title)}</strong><small>${formatDate(record.nextDate)} · ${escapeHTML(record.type)}</small></div>${itemActions("health", record.id, "opomnik")}</div>`).join("")}</div>` : `<div class="empty-inline">Ni načrtovanih obiskov ali zdravljenj.</div>`}
      </article>
    </section>
    <section class="panel table-panel"><div class="panel-heading"><div><span class="eyebrow">ZDRAVJE IN NEGA</span><h2>Zdravstveni zapisi</h2></div><button class="text-button" data-action="new-health">＋ Dodaj zapis</button></div>
      ${health.length ? `<div class="health-list">${health.map((record) => `<article class="health-row"><span class="health-icon">${record.type === "Veterinar" ? "✚" : "◷"}</span><div><strong>${escapeHTML(record.title)}</strong><small>${escapeHTML(record.type)} · ${formatDate(record.date)}</small>${record.notes ? `<p>${escapeHTML(record.notes)}</p>` : ""}</div><div class="health-next">${record.nextDate ? `<small>NASLEDNJI OPOMNIK</small><strong>${formatDate(record.nextDate)}</strong>` : `<small>BREZ OPOMNIKA</small>`}</div>${itemActions("health", record.id, "zdravstveni zapis")}</article>`).join("")}</div>` : `<div class="empty-inline">Dodajta cepljenja, ampule, zdravila ali obiske pri veterinarju.</div>`}
    </section>`;
}

function renderShopping() {
  const items = state.shopping.filter((item) => shoppingFilter === "Vsi" || item.category === shoppingFilter);
  const openCount = state.shopping.filter((item) => !item.purchased).length;
  return `${sectionHeading("NAJIN SKUPNI SEZNAM", "Nakupi", `${openCount} stvari čaka na naslednji obisk trgovine.`, `<button class="button button-primary button-small" data-action="new-shopping">＋ Dodaj izdelek</button>`)}
    <div class="filter-row">${["Vsi", ...shoppingCategories].map((category) => `<button class="filter-chip ${shoppingFilter === category ? "active" : ""}" data-shopping-filter="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("")}</div>
    <section class="panel shopping-list-panel"><div class="panel-heading"><div><span class="eyebrow">SKUPAJ V GOSPODINJSTVU</span><h2>Seznam <span class="count-badge">${openCount} odprtih</span></h2></div><span class="muted-copy">${state.shopping.length} izdelkov</span></div>
      ${items.length ? `<div class="shopping-list">${items.map((item) => `<article class="shopping-row ${item.purchased ? "purchased" : ""}"><button class="check-button ${item.purchased ? "checked" : ""}" data-action="toggle-purchased" data-id="${item.id}" aria-label="${item.purchased ? "Označi kot potrebno" : "Označi kot kupljeno"}">${item.purchased ? "✓" : ""}</button><div class="shopping-item-copy"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.category)} · dodal/-a ${escapeHTML(item.addedBy || "Vidva")}${item.purchasedBy ? ` · kupil/-a ${escapeHTML(item.purchasedBy)}` : ""}</small></div><span class="quantity-pill">${escapeHTML(item.quantity)} ${escapeHTML(item.unit || "kos")}</span>${itemActions("shopping", item.id, "izdelek")}</article>`).join("")}</div>` : `<div class="empty-state"><span>□</span>Za ta filter ni izdelkov.<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-shopping">Dodaj na seznam</button></div>`}
    </section>`;
}

function expenseMonth() {
  const month = new Date().toISOString().slice(0, 7);
  return state.expenses.filter((item) => item.date?.slice(0, 7) === month);
}

function renderExpenses() {
  const expenses = expenseMonth().sort((a, b) => b.date.localeCompare(a.date));
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const byCategory = expenseCategories.map((category) => ({
    category, total: expenses.filter((item) => item.category === category).reduce((sum, item) => sum + Number(item.amount), 0),
  })).filter((item) => item.total > 0);
  const paid = state.names.map((name) => ({ name, total: expenses.filter((item) => item.payer === name).reduce((sum, item) => sum + Number(item.amount), 0) }));
  return `${sectionHeading("SKUPNI PRORAČUN", "Stroški", "Pregled vajinih skupnih izdatkov in mesečne porabe.", `<button class="button button-primary button-small" data-action="new-expense">＋ Zabeleži strošek</button>`)}
    <section class="expense-overview">
      <article class="expense-total panel"><span class="eyebrow">PORABA TA MESEC</span><strong>${money(total)}</strong><small>${expenses.length} zabeleženih ${expenses.length === 1 ? "strošek" : "stroškov"}</small><div class="expense-bars">${byCategory.map((item) => `<span style="width:${total ? Math.max(4, item.total / total * 100) : 0}%" title="${escapeHTML(item.category)} ${money(item.total)}"></span>`).join("") || '<span class="empty-bar"></span>'}</div><div class="bar-legend">${byCategory.map((item) => `<span><i></i>${escapeHTML(item.category)}</span>`).join("")}</div></article>
      <article class="panel paid-panel"><div class="panel-heading"><div><span class="eyebrow">KDO JE PLAČAL</span><h2>Prispevki</h2></div></div>${paid.map((item, index) => `<div class="paid-person"><span class="avatar ${index ? "avatar-olive" : "avatar-sand"}">${escapeHTML(item.name.slice(0, 1).toUpperCase())}</span><div><strong>${escapeHTML(item.name)}</strong><small>Ta mesec</small></div><b>${money(item.total)}</b></div>`).join("")}</article>
    </section>
    <section class="panel table-panel"><div class="panel-heading"><div><span class="eyebrow">PODROBNOSTI</span><h2>Ta mesec</h2></div><span class="muted-copy">${new Intl.DateTimeFormat("sl-SI", { month: "long", year: "numeric" }).format(new Date())}</span></div>
      ${expenses.length ? `<div class="expense-list">${expenses.map((item) => `<article class="expense-row"><span class="expense-icon">${item.category === "Loki" ? "✳" : item.category === "Živila" ? "◍" : "◫"}</span><div class="expense-copy"><strong>${escapeHTML(item.description)}</strong><small>${formatDate(item.date, { day: "numeric", month: "short" })} · ${escapeHTML(item.category)} · plačal/-a ${escapeHTML(item.payer)}</small><small>Delitev ${item.split === "custom" ? `${escapeHTML(item.shareA)}% / ${escapeHTML(item.shareB)}%` : "50% / 50%"}</small></div><strong class="expense-amount">${money(item.amount)}</strong>${itemActions("expense", item.id, "strošek")}</article>`).join("")}</div>` : `<div class="empty-inline">Ta mesec še ni stroškov. <button class="text-button" data-action="new-expense">Zabeleži prvega</button></div>`}
    </section>`;
}

function renderCalendar() {
  const reminders = state.health.filter((record) => record.nextDate >= dateOffset(0)).map((record) => ({
    id: record.id,
    title: record.title,
    date: record.nextDate,
    category: record.type === "Veterinar" ? "Veterinar" : "Loki",
    description: record.notes,
    isHealthReminder: true,
  }));
  const events = [...state.events, ...reminders].sort((a, b) => a.date.localeCompare(b.date));
  const monthEvents = events.filter((event) => event.date?.slice(0, 7) === new Date().toISOString().slice(0, 7));
  return `${sectionHeading("DATUMI ZA VAJU", "Koledar", "Dogodki, obletnice in vsi pomembni Loki-jevi obiski.", `<button class="button button-primary button-small" data-action="new-event">＋ Dodaj dogodek</button>`)}
    <section class="calendar-summary"><div class="calendar-month-mark"><span>${new Intl.DateTimeFormat("sl-SI", { month: "short" }).format(new Date()).toUpperCase()}</span><strong>${new Date().getFullYear()}</strong></div><div><span class="eyebrow">TA MESEC</span><h2>${monthEvents.length} načrtovanih dogodkov</h2><p>Vajina skupna agenda, na enem mestu.</p></div><button class="button button-quiet button-small" data-action="new-event">＋ Nov dogodek</button></section>
    <section class="panel table-panel"><div class="panel-heading"><div><span class="eyebrow">AGENDA</span><h2>Prihajajoči datumi</h2></div><button class="text-button" data-action="new-event">Dodaj datum →</button></div>
      ${events.length ? `<div class="calendar-list">${events.map((event) => `<article class="calendar-row"><div class="calendar-date"><strong>${new Intl.DateTimeFormat("sl-SI", { day: "2-digit" }).format(new Date(`${event.date}T12:00:00`))}</strong><small>${new Intl.DateTimeFormat("sl-SI", { month: "short" }).format(new Date(`${event.date}T12:00:00`))}</small></div><span class="event-type ${event.category === "Veterinar" || event.category === "Loki" ? "event-loki" : ""}">${escapeHTML(event.category)}</span><div class="calendar-copy"><strong>${escapeHTML(event.title)}</strong><small>${escapeHTML(event.description || "")}</small></div><span class="calendar-time">${escapeHTML(event.time || "")}</span>${itemActions(event.isHealthReminder ? "health" : "event", event.id, event.isHealthReminder ? "opomnik" : "dogodek")}</article>`).join("")}</div>` : `<div class="empty-state"><span>▦</span>Koledar je še prazen.<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-event">Dodaj prvi dogodek</button></div>`}
    </section>`;
}

function showApp(mode, name) {
  currentMode = mode;
  currentUserName = name;
  activePage = "home";
  activeAlbum = "Vsi spomini";
  $("#auth-screen").hidden = true;
  $("#app-shell").hidden = false;
  $("#active-profile").textContent = name;
  $("#profile-avatar").textContent = name.slice(0, 1).toUpperCase();
  $("#mode-label").textContent = mode === "cloud" ? "Povezan račun" : "Demo · samo ta brskalnik";
  $("#sync-state").textContent = mode === "cloud" ? "Povezano" : "Demo · lokalno";
  renderPage();
}

function showAuth() {
  $("#app-shell").hidden = true;
  $("#auth-screen").hidden = false;
  $("#household-setup").hidden = true;
  $("#invite-banner").hidden = true;
  $$(".demo-users").forEach((element) => { element.hidden = false; });
  $("#auth-form").hidden = !supabaseClient;
  $("#auth-switch").hidden = !supabaseClient;
}

function setAuthMode(mode) {
  authMode = mode;
  const signup = mode === "signup";
  $("#auth-title").textContent = signup ? "Ustvarita vajin račun." : "Dobrodošla nazaj.";
  $("#auth-description").textContent = signup ? "Vsak od vaju ustvari svoj račun, nato se povežita v skupni prostor." : "Vajin mali svet, urejen na enem mestu.";
  $("#auth-submit").innerHTML = signup ? "Ustvari račun <span>→</span>" : "Prijava <span>→</span>";
  $("#auth-switch").innerHTML = signup
    ? 'Že imata račun? <button type="button" data-auth-mode="login">Prijava</button>'
    : 'Nimaš računa? <button type="button" data-auth-mode="signup">Ustvari račun</button>';
}

function loadSupabaseSdk() {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.onload = resolve;
    script.onerror = () => reject(new Error("Supabase odjemalnika ni bilo mogoče prenesti."));
    document.head.append(script);
  });
}

async function initialize() {
  $("#today-label").textContent = new Intl.DateTimeFormat("sl-SI", { weekday: "short", day: "numeric", month: "short" }).format(new Date());
  const config = window.OLW_SUPABASE_CONFIG || {};
  const configured = Boolean(config.url && config.anonKey);
  if (configured) {
    try {
      if (!window.supabase?.createClient) await loadSupabaseSdk();
      if (!window.supabase?.createClient) throw new Error("Supabase odjemalnik ni na voljo.");
      supabaseClient = window.supabase.createClient(config.url, config.anonKey);
      $("#demo-notice").innerHTML = '<strong>Supabase je pripravljen.</strong> Prijava in skupni podatki so povezani.';
      $("#demo-notice").classList.add("configured");
      $("#auth-form").hidden = false;
      $("#auth-switch").hidden = false;
      $("#auth-footnote").textContent = "Demo računa ostaneta ločena od Supabase podatkov.";
      const { data: { session }, error } = await supabaseClient.auth.getSession();
      if (error) throw error;
      if (session) {
        await handleCloudSession(session);
        return;
      }
    } catch (error) {
      console.error("Supabase se ni mogel zagnati:", error);
      $("#demo-notice").textContent = `Povezava s Supabase ni uspela: ${error.message}. Demo način je še vedno na voljo.`;
      $("#demo-notice").classList.remove("configured");
    }
  } else {
    $("#demo-notice").innerHTML = configured
      ? "<strong>Demo način.</strong> Supabase odjemalnik ni dosegljiv; za prijavo preveri internetno povezavo."
      : "<strong>Demo način.</strong> Supabase še ni konfiguriran. Vzorčni podatki so shranjeni samo v tem brskalniku.";
    $("#auth-form").hidden = true;
    $("#auth-switch").hidden = true;
  }
  showAuth();
}

async function handleCloudSession(session) {
  cloudUserId = session.user.id;
  const { data: member, error: memberError } = await supabaseClient.from("household_members")
    .select("household_id,member_name").eq("user_id", cloudUserId).maybeSingle();
  if (memberError) {
    showToast(`Podatkov o gospodinjstvu ni bilo mogoče naložiti: ${memberError.message}`);
    return;
  }
  if (!member) {
    $("#auth-form").hidden = true;
    $("#auth-switch").hidden = true;
    $$(".demo-users").forEach((element) => { element.hidden = true; });
    $("#demo-notice").textContent = `Prijavljen kot ${session.user.email}. Ustvari skupni prostor ali vnesi partnerjevo povabilno kodo.`;
    $("#household-setup").hidden = false;
    return;
  }
  cloudHouseholdId = member.household_id;
  currentUserName = member.member_name;
  const [{ data: members, error: membersError }, { data: cloud, error: cloudError }, { data: household, error: householdError }] = await Promise.all([
    supabaseClient.from("household_members").select("member_name").eq("household_id", cloudHouseholdId).order("joined_at"),
    supabaseClient.from("household_state").select("data").eq("household_id", cloudHouseholdId).single(),
    supabaseClient.from("households").select("invite_code").eq("id", cloudHouseholdId).single(),
  ]);
  if (membersError || cloudError || householdError) {
    const error = membersError || cloudError || householdError;
    showToast(`Skupnih podatkov ni bilo mogoče naložiti: ${error.message}`);
    return;
  }
  state = normalizeState(cloud.data, makeEmptyState());
  if (members?.length) state.names = [members[0].member_name, members[1]?.member_name || "Druga oseba"];
  currentMode = "cloud";
  await signPhotoUrls();
  showApp("cloud", currentUserName);
  if (household?.invite_code) {
    $("#invite-banner").innerHTML = `<span>Vajin prostor · povabilna koda <strong>${escapeHTML(household.invite_code)}</strong></span><button class="button button-quiet button-small" data-action="copy-invite" data-code="${escapeHTML(household.invite_code)}">Kopiraj kodo</button>`;
    $("#invite-banner").hidden = false;
  }
  subscribeToCloud();
}

function subscribeToCloud() {
  if (realtimeChannel) supabaseClient.removeChannel(realtimeChannel);
  realtimeChannel = supabaseClient.channel(`household-${cloudHouseholdId}`)
    .on("postgres_changes", {
      event: "UPDATE", schema: "public", table: "household_state", filter: `household_id=eq.${cloudHouseholdId}`,
    }, async (payload) => {
      if (payload.new.updated_by === cloudUserId) return;
      state = normalizeState(payload.new.data, makeEmptyState());
      await signPhotoUrls();
      renderPage();
      $("#sync-state").textContent = "Posodobljeno v živo";
    }).subscribe();
}

async function signPhotoUrls() {
  if (currentMode !== "cloud" || !supabaseClient) return;
  const paths = state.memories.map((memory) => memory.imagePath).filter(Boolean);
  for (const path of paths) {
    if (photoUrls[path]) continue;
    const { data, error } = await supabaseClient.storage.from("memories").createSignedUrl(path, 3600);
    if (error) {
      console.error("Zasebne fotografije ni bilo mogoče odpreti:", error);
      continue;
    }
    photoUrls[path] = data.signedUrl;
  }
}

function openDialog(type, id = "") {
  const form = $("#action-form");
  const dialog = $("#action-dialog");
  form.dataset.formType = type;
  form.dataset.recordId = id;
  if (type === "quick") {
    form.innerHTML = `<button type="button" class="modal-close" data-close-dialog aria-label="Zapri">×</button><p class="eyebrow">HITRO USTVARI</p><h2>Kaj dodava?</h2><div class="quick-grid">
      <button type="button" data-action="quick-type" data-type="expense"><span>€</span><strong>Strošek</strong></button>
      <button type="button" data-action="quick-type" data-type="shopping"><span>□</span><strong>Nakup</strong></button>
      <button type="button" data-action="quick-type" data-type="memory"><span>▧</span><strong>Spomin</strong></button>
      <button type="button" data-action="quick-type" data-type="event"><span>▦</span><strong>Dogodek</strong></button>
    </div>`;
    if (!dialog.open) dialog.showModal();
    return;
  }
  const collections = { memory: "memories", event: "events", shopping: "shopping", expense: "expenses", inventory: "inventory", health: "health", note: "messages", wish: "wishes" };
  const record = id ? state[collections[type]]?.find((item) => item.id === id) : null;
  if (id && !record) {
    showToast("Tega vnosa ni bilo mogoče najti.");
    return;
  }
  const field = (key) => escapeHTML(record?.[key] ?? "");
  const option = (items, selected) => items.map((item) => `<option value="${escapeHTML(item)}" ${item === selected ? "selected" : ""}>${escapeHTML(item)}</option>`).join("");
  const titles = {
    memory: id ? "Uredi spomin" : "Shrani spomin",
    event: id ? "Uredi dogodek" : "Dodaj dogodek",
    shopping: id ? "Uredi izdelek" : "Dodaj na seznam",
    expense: id ? "Uredi strošek" : "Zabeleži strošek",
    album: "Ustvari album",
    inventory: id ? "Uredi zalogo" : "Dodaj zalogo",
    health: id ? "Uredi zdravstveni zapis" : "Zdravstveni zapis",
    note: id ? "Uredi sporočilce" : "Napiši sporočilce",
    wish: id ? "Uredi skupni načrt" : "Dodaj skupni načrt",
  };
  const albums = [...new Set([...(state.albums || memoryAlbums), record?.album].filter(Boolean))];
  const content = {
    memory: `${id ? "" : '<label>Fotografija<input name="photo" type="file" accept="image/*" required /></label>'}<label>Naslov<input name="caption" maxlength="120" placeholder="Kaj si želita zapomniti?" value="${field("caption")}" required /></label><label>Opis <span class="optional">(neobvezno)</span><textarea name="description" rows="2" maxlength="250" placeholder="Dodaj majhen detajl ...">${field("description")}</textarea></label><div class="form-row"><label>Datum<input name="date" type="date" value="${field("date") || dateOffset(0)}" required /></label><label>Album<select name="album">${option(albums, record?.album || albums[0])}</select></label></div>`,
    event: `<label>Ime dogodka<input name="title" maxlength="100" placeholder="Na primer: obisk veterinarja" value="${field("title")}" required /></label><div class="form-row"><label>Datum<input name="date" type="date" value="${field("date") || dateOffset(0)}" required /></label><label>Ura<input name="time" type="time" value="${field("time")}" /></label></div><label>Kategorija<select name="category">${option(["Najino", "Rojstni dan", "Obletnica", "Veterinar", "Loki", "Drugo"], record?.category || "Najino")}</select></label><label>Opis<input name="description" maxlength="180" placeholder="Podrobnosti (neobvezno)" value="${field("description")}" /></label>`,
    shopping: `<label>Izdelek<input name="name" maxlength="100" placeholder="Kaj potrebujeta?" value="${field("name")}" required /></label><div class="form-row"><label>Količina<input name="quantity" type="number" min="0.1" step="0.1" value="${field("quantity") || "1"}" required /></label><label>Enota<input name="unit" maxlength="16" value="${field("unit") || "kos"}" required /></label></div><label>Kategorija<select name="category">${option(shoppingCategories, record?.category || shoppingCategories[0])}</select></label>`,
    expense: `<label>Opis<input name="description" maxlength="100" placeholder="Na primer: tedenski nakup" value="${field("description")}" required /></label><div class="form-row"><label>Znesek (€)<input name="amount" type="number" min="0.01" step="0.01" value="${field("amount")}" required /></label><label>Datum<input name="date" type="date" value="${field("date") || dateOffset(0)}" required /></label></div><label>Kategorija<select name="category">${option(expenseCategories, record?.category || expenseCategories[0])}</select></label><label>Kdo je plačal?<select name="payer">${option(state.names, record?.payer || state.names[0])}</select></label><label>Delitev<select name="split"><option value="equal" ${record?.split !== "custom" ? "selected" : ""}>Enako · 50 / 50</option><option value="custom" ${record?.split === "custom" ? "selected" : ""}>Po meri</option></select></label><div class="form-row split-fields" ${record?.split !== "custom" ? "hidden" : ""}><label>${escapeHTML(state.names[0])} (%)<input name="shareA" type="number" min="0" max="100" value="${field("shareA") || "50"}" /></label><label>${escapeHTML(state.names[1])} (%)<input name="shareB" type="number" min="0" max="100" value="${field("shareB") || "50"}" /></label></div>`,
    album: `<label>Ime albuma<input name="name" maxlength="40" placeholder="Na primer: Poletje ob morju" required /></label>`,
    inventory: `<label>Izdelek<input name="name" maxlength="70" placeholder="Na primer: mokra hrana" value="${field("name")}" required /></label><div class="form-row"><label>Količina<input name="quantity" type="number" min="0" step="0.1" value="${field("quantity") || "1"}" required /></label><label>Enota<input name="unit" maxlength="16" value="${field("unit") || "kos"}" required /></label></div><div class="form-row"><label>Kategorija<select name="category">${option(["Hrana", "Pesek", "Priboljški", "Nega", "Drugo"], record?.category || "Hrana")}</select></label><label>Opozori pri količini<input name="lowAt" type="number" min="0" step="0.1" value="${field("lowAt") || "1"}" required /></label></div>`,
    health: `<label>Zapis ali opomnik<input name="title" maxlength="100" placeholder="Na primer: ampula proti klopom" value="${field("title")}" required /></label><div class="form-row"><label>Vrsta<select name="type">${option(["Veterinar", "Cepljenje", "Ampula", "Zdravilo", "Drugo zdravljenje"], record?.type || "Veterinar")}</select></label><label>Datum<input name="date" type="date" value="${field("date") || dateOffset(0)}" required /></label></div><label>Naslednji opomnik<input name="nextDate" type="date" value="${field("nextDate")}" /></label><label>Opombe<input name="notes" maxlength="180" placeholder="Odmerek, veterinar ... (neobvezno)" value="${field("notes")}" /></label>`,
    note: `<label>Naslov<input name="title" maxlength="60" placeholder="Nekaj zate ..." value="${field("title")}" required /></label><label>Odpri, ko …<select name="openWhen">${option(["kadarkoli potrebuješ nasmeh", "imaš slab dan", "me pogrešaš", "je tvoj rojstni dan"], record?.openWhen || "kadarkoli potrebuješ nasmeh")}</select></label><label>Sporočilo<textarea name="body" rows="4" maxlength="500" required>${field("body")}</textarea></label>`,
    wish: `<label>Skupni načrt<input name="title" maxlength="100" placeholder="Na primer: vikend ob morju" value="${field("title")}" required /></label><label>Opomba<input name="note" maxlength="120" placeholder="Kdaj ali kje? (neobvezno)" value="${field("note")}" /></label>`,
  };
  form.innerHTML = `<button type="button" class="modal-close" data-close-dialog aria-label="Zapri">×</button><p class="eyebrow">OUR LITTLE WORLD</p><h2>${titles[type]}</h2>${content[type]}<button class="button button-primary full-button" type="submit">Shrani <span>→</span></button>`;
  const split = form.elements.split;
  if (split) split.addEventListener("change", () => { form.querySelector(".split-fields").hidden = split.value !== "custom"; });
  if (!dialog.open) dialog.showModal();
}

function closeDialog() {
  $("#action-dialog").close();
}

async function resizeImage(file) {
  if (!file?.type.startsWith("image/")) throw new Error("Izbrana datoteka ni fotografija.");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Fotografije ni bilo mogoče prebrati."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Fotografije ni bilo mogoče odpreti."));
      image.onload = () => {
        const scale = Math.min(1, 1500 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext("2d");
        if (!context) return reject(new Error("Brskalnik ne podpira obdelave fotografije."));
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function uploadPhoto(dataUrl, id) {
  if (currentMode !== "cloud") return { image: dataUrl };
  const path = `${cloudHouseholdId}/${cloudUserId}/${id}.jpg`;
  const blob = await (await fetch(dataUrl)).blob();
  const { error } = await supabaseClient.storage.from("memories").upload(path, blob, { contentType: "image/jpeg", upsert: false });
  if (error) throw error;
  const { data, error: signingError } = await supabaseClient.storage.from("memories").createSignedUrl(path, 3600);
  if (signingError) throw signingError;
  photoUrls[path] = data.signedUrl;
  return { imagePath: path, image: data.signedUrl };
}

async function submitAction(form) {
  const type = form.dataset.formType;
  const recordId = form.dataset.recordId;
  const values = new FormData(form);
  const value = (key) => String(values.get(key) || "").trim();
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = true;
  try {
    const saveRecord = (collection, createRecord, changes, message) => commitState(() => {
      if (recordId) {
        const record = collection.find((item) => item.id === recordId);
        if (!record) throw new Error("Tega vnosa ni bilo mogoče najti.");
        Object.assign(record, changes);
      } else {
        collection.push(createRecord);
      }
    }, message);
    let saved = false;
    if (type === "memory") {
      const changes = { caption: value("caption"), description: value("description"), date: value("date"), album: value("album") };
      if (recordId) {
        saved = await saveRecord(state.memories, null, changes, "Spomin je posodobljen.");
      } else {
        const id = makeId();
        const photoData = await resizeImage(form.elements.photo.files[0]);
        const uploaded = await uploadPhoto(photoData, id);
        saved = await saveRecord(state.memories, {
          id, ...uploaded, ...changes, favorite: false, comments: [],
        }, changes, "Spomin je shranjen.");
        if (!saved && uploaded.imagePath) {
          const { error } = await supabaseClient.storage.from("memories").remove([uploaded.imagePath]);
          if (error) console.error("Nove fotografije ni bilo mogoče počistiti po neuspešnem shranjevanju:", error);
        }
      }
    } else if (type === "event") {
      const changes = { title: value("title"), date: value("date"), time: value("time"), category: value("category"), description: value("description") };
      saved = await saveRecord(state.events, { id: makeId(), ...changes }, changes, recordId ? "Dogodek je posodobljen." : "Dogodek je dodan v koledar.");
    } else if (type === "shopping") {
      const changes = { name: value("name"), category: value("category"), quantity: Number(value("quantity")), unit: value("unit") };
      saved = await saveRecord(state.shopping, {
        id: makeId(), ...changes, addedBy: currentUserName, purchased: false, purchasedBy: "",
      }, changes, recordId ? "Izdelek je posodobljen." : "Dodano na skupni nakupovalni seznam.");
    } else if (type === "expense") {
      const split = value("split");
      const shareA = split === "custom" ? Number(value("shareA")) : 50;
      const shareB = split === "custom" ? Number(value("shareB")) : 50;
      if (shareA + shareB !== 100) throw new Error("Odstotka delitve morata skupaj znašati 100 %.");
      const changes = { description: value("description"), amount: Number(value("amount")), date: value("date"), category: value("category"), payer: value("payer"), split, shareA, shareB };
      saved = await saveRecord(state.expenses, { id: makeId(), ...changes }, changes, recordId ? "Strošek je posodobljen." : "Strošek je zabeležen.");
    } else if (type === "album") {
      const name = value("name");
      if ((state.albums || []).some((album) => album.toLowerCase() === name.toLowerCase())) throw new Error("Album s tem imenom že obstaja.");
      saved = await commitState(() => state.albums.push(name), "Album je ustvarjen.");
      if (saved) activeAlbum = name;
    } else if (type === "inventory") {
      const changes = { name: value("name"), quantity: Number(value("quantity")), unit: value("unit"), category: value("category"), lowAt: Number(value("lowAt")) };
      saved = await saveRecord(state.inventory, { id: makeId(), ...changes }, changes, recordId ? "Zaloga je posodobljena." : "Loki-jeva zaloga je posodobljena.");
    } else if (type === "health") {
      const changes = { title: value("title"), type: value("type"), date: value("date"), nextDate: value("nextDate"), notes: value("notes") };
      saved = await saveRecord(state.health, { id: makeId(), ...changes }, changes, recordId ? "Zdravstveni zapis je posodobljen." : "Zdravstveni zapis je shranjen.");
    } else if (type === "note") {
      const changes = { title: value("title"), openWhen: value("openWhen"), body: value("body") };
      saved = await saveRecord(state.messages, { id: makeId(), ...changes, open: false }, changes, recordId ? "Sporočilce je posodobljeno." : "Sporočilce je shranjeno.");
    } else if (type === "wish") {
      const changes = { title: value("title"), note: value("note") };
      saved = await saveRecord(state.wishes, { id: makeId(), ...changes, done: false }, changes, recordId ? "Načrt je posodobljen." : "Načrt je dodan na vajin seznam.");
    }
    if (!saved) return;
    closeDialog();
    form.reset();
    renderPage();
  } catch (error) {
    console.error("Akcije ni bilo mogoče shraniti:", error);
    showToast(error.message || "Shranjevanje ni uspelo.");
  } finally {
    submit.disabled = false;
  }
}

async function mutate(action, id) {
  const messages = {
    favorite: "Priljubljeni spomini so posodobljeni.",
    purchased: "Nakupovalni seznam je posodobljen.",
    wish: "Skupni načrt je posodobljen.",
    note: "Sporočilce je posodobljeno.",
  };
  await commitState(() => {
    if (action === "favorite") {
      const memory = state.memories.find((item) => item.id === id);
      if (memory) memory.favorite = !memory.favorite;
    } else if (action === "purchased") {
      const item = state.shopping.find((product) => product.id === id);
      if (item) { item.purchased = !item.purchased; item.purchasedBy = item.purchased ? currentUserName : ""; }
    } else if (action === "wish") {
      const wish = state.wishes.find((item) => item.id === id);
      if (wish) wish.done = !wish.done;
    } else if (action === "note") {
      const note = state.messages.find((item) => item.id === id);
      if (note) note.open = !note.open;
    }
  }, messages[action]);
}

async function deleteItem(type, id) {
  const collections = {
    memory: "memories",
    shopping: "shopping",
    expense: "expenses",
    event: "events",
    inventory: "inventory",
    health: "health",
    wish: "wishes",
    note: "messages",
  };
  const collection = state[collections[type]];
  const record = collection?.find((item) => item.id === id);
  if (!record) return showToast("Tega vnosa ni bilo mogoče najti.");
  const confirmation = type === "memory"
    ? "Are you sure you want to delete this memory?"
    : "Are you sure you want to delete this item?";
  if (!window.confirm(confirmation)) return;

  if (type !== "memory" || currentMode !== "cloud" || !record.imagePath) {
    const successMessage = type === "memory" ? "Spomin je izbrisan." : "Element je izbrisan.";
    await commitState(() => { state[collections[type]] = collection.filter((item) => item.id !== id); }, successMessage);
    return;
  }

  const deletedMemory = clone(record);
  const saved = await commitState(() => {
    state.memories = state.memories.filter((item) => item.id !== id);
  });
  if (!saved) return;
  let removalError;
  try {
    const { error } = await supabaseClient.storage.from("memories").remove([record.imagePath]);
    removalError = error;
  } catch (error) {
    removalError = error;
  }
  if (removalError) {
    console.error("Spomin je odstranjen, vendar fotografije ni bilo mogoče izbrisati:", removalError);
    const restored = await commitState(() => state.memories.push(deletedMemory));
    showToast(restored
      ? `Fotografije ni bilo mogoče izbrisati; spomin je bil obnovljen. ${removalError.message || ""}`
      : `Fotografije ni bilo mogoče izbrisati, spomina pa tudi ni bilo mogoče obnoviti. ${removalError.message || ""}`);
    return;
  }
  delete photoUrls[record.imagePath];
  showToast("Spomin in fotografija sta izbrisana.");
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!supabaseClient) return showToast("Supabase ni konfiguriran. Demo način ostaja ločen in lokalen.");
  const form = event.currentTarget;
  const button = $("#auth-submit");
  button.disabled = true;
  const credentials = new FormData(form);
  const email = String(credentials.get("email")).trim();
  const password = String(credentials.get("password"));
  try {
    const result = authMode === "signup"
      ? await supabaseClient.auth.signUp({ email, password, options: { emailRedirectTo: window.location.href } })
      : await supabaseClient.auth.signInWithPassword({ email, password });
    if (result.error) throw result.error;
    if (authMode === "signup" && !result.data.session) {
      showToast("Preveri e-pošto in potrdi naslov, nato se prijavi.");
      setAuthMode("login");
      return;
    }
    if (result.data.session) await handleCloudSession(result.data.session);
  } catch (error) {
    console.error("Prijava ni uspela:", error);
    showToast(`Prijava ni uspela: ${error.message}`);
  } finally {
    button.disabled = false;
  }
}

async function createHousehold(event) {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get("name").toString().trim();
  const { data, error } = await supabaseClient.rpc("create_household", { p_member_name: name });
  if (error) return showToast(`Skupnega prostora ni bilo mogoče ustvariti: ${error.message}`);
  const household = Array.isArray(data) ? data[0] : data;
  await handleCloudSession({ user: { id: cloudUserId } });
  $("#invite-banner").innerHTML = `<span>Vajin prostor je ustvarjen · povabilna koda <strong>${escapeHTML(household.invite_code)}</strong></span><button class="button button-quiet button-small" data-action="copy-invite" data-code="${escapeHTML(household.invite_code)}">Kopiraj kodo</button>`;
  $("#invite-banner").hidden = false;
  showToast("Skupni prostor je ustvarjen. Povabi še drugo osebo.");
}

async function joinHousehold(event) {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const { error } = await supabaseClient.rpc("join_household", {
    p_invite_code: values.get("code").toString().trim(),
    p_member_name: values.get("name").toString().trim(),
  });
  if (error) return showToast(`Pridružitev ni uspela: ${error.message}`);
  await handleCloudSession({ user: { id: cloudUserId } });
  showToast("Povezala sta se v skupnem prostoru.");
}

async function signOut() {
  if (currentMode === "cloud") {
    if (realtimeChannel) await supabaseClient.removeChannel(realtimeChannel);
    const { error } = await supabaseClient.auth.signOut();
    if (error) return showToast(`Odjava ni uspela: ${error.message}`);
    cloudHouseholdId = "";
    cloudUserId = "";
    photoUrls = {};
  }
  currentMode = "";
  currentUserName = "";
  showAuth();
}

document.addEventListener("click", async (event) => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    setPage(pageButton.dataset.page);
    return;
  }
  const authModeButton = event.target.closest("[data-auth-mode]");
  if (authModeButton) return setAuthMode(authModeButton.dataset.authMode);
  const demoButton = event.target.closest("[data-demo-user]");
  if (demoButton) {
    state = localStateFromStorage();
    showApp("demo", demoButton.dataset.demoUser);
    return;
  }
  if (event.target.closest("[data-close-dialog]")) return closeDialog();
  const filterButton = event.target.closest("[data-album]");
  if (filterButton) { activeAlbum = filterButton.dataset.album; return renderPage(); }
  const shoppingButton = event.target.closest("[data-shopping-filter]");
  if (shoppingButton) { shoppingFilter = shoppingButton.dataset.shoppingFilter; return renderPage(); }
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const { action, id, type } = actionButton.dataset;
  if (action === "quick-add") return openDialog("quick");
  if (action === "quick-type") return openDialog(type);
  if (action === "new-memory") return openDialog("memory");
  if (action === "new-event") return openDialog("event");
  if (action === "new-shopping") return openDialog("shopping");
  if (action === "new-expense") return openDialog("expense");
  if (action === "new-album") return openDialog("album");
  if (action === "new-inventory") return openDialog("inventory");
  if (action === "new-health") return openDialog("health");
  if (action === "new-note") return openDialog("note");
  if (action === "new-wish") return openDialog("wish");
  if (action.startsWith("edit-")) return openDialog(action.slice(5), id);
  if (action === "copy-invite") {
    try {
      await navigator.clipboard.writeText(actionButton.dataset.code);
      showToast("Povabilna koda je kopirana.");
    } catch (error) {
      console.error("Povabilne kode ni bilo mogoče kopirati:", error);
      showToast(`Kopiranje ni uspelo. Povabilna koda: ${actionButton.dataset.code}`);
    }
    return;
  }
  if (action === "toggle-favorite") return mutate("favorite", id);
  if (action === "toggle-purchased") return mutate("purchased", id);
  if (action === "toggle-wish") return mutate("wish", id);
  if (action === "toggle-note") return mutate("note", id);
  if (action.startsWith("delete-")) return deleteItem(action.slice(7), id);
  if (action === "signout") return signOut();
});

$("#action-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitAction(event.currentTarget);
});
document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "true";
  image.src = image.alt.toLowerCase().includes("loki") ? fallbackCat : fallbackLandscape;
}, true);
$("#page-content").addEventListener("submit", (event) => {
  const form = event.target.closest(".comment-form");
  if (!form) return;
  event.preventDefault();
  const comment = new FormData(form).get("comment").toString().trim();
  const memory = state.memories.find((item) => item.id === form.dataset.memoryId);
  if (!memory || !comment) return;
  commitState(() => { memory.comments = [...(memory.comments || []), comment]; }, "Komentar je dodan.");
});
$("#auth-form").addEventListener("submit", handleAuthSubmit);
$("#create-household-form").addEventListener("submit", createHousehold);
$("#join-household-form").addEventListener("submit", joinHousehold);
$("#profile-button").setAttribute("data-action", "signout");

initialize();
