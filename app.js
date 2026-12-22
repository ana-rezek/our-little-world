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
const fallbackCat = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><rect width="640" height="480" fill="#26251f"/><circle cx="320" cy="260" r="128" fill="#111212"/><path d="m207 205-26-130 117 74m124 0L538 75l-18 134" fill="#111212"/><ellipse cx="273" cy="258" rx="8" ry="17" fill="#d0be95"/><ellipse cx="368" cy="258" rx="8" ry="17" fill="#d0be95"/><path d="m313 287 20 0-10 10z" fill="#a88e80"/><path d="M320 299c-13 13-27 13-37 5m37-5c13 13 27 13 37 5" fill="none" stroke="#938476" stroke-width="5" stroke-linecap="round"/></svg>')}`;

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
  const { error } = await supabaseClient.from("household_state")
    .update({ data: stateForCloud(), updated_by: cloudUserId, updated_at: new Date().toISOString() })
    .eq("household_id", cloudHouseholdId);
  if (error) {
    console.error("Skupnih podatkov ni bilo mogoče sinhronizirati:", error);
    $("#sync-state").textContent = "Sinhronizacija ni uspela";
    showToast(`Shranjevanje v Supabase ni uspelo: ${error.message}`);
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

function catDrawing() {
  return `<svg class="loki-art" viewBox="0 0 320 280" role="img" aria-label="Ilustracija črnega mačka Lokija" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="loki-fur" cx="42%" cy="28%" r="78%">
        <stop stop-color="#30312f"/><stop offset=".48" stop-color="#171918"/><stop offset="1" stop-color="#090a0a"/>
      </radialGradient>
      <linearGradient id="loki-tail" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="#242624"/><stop offset=".55" stop-color="#111312"/><stop offset="1" stop-color="#080909"/>
      </linearGradient>
      <radialGradient id="loki-eye" cx="38%" cy="28%" r="76%">
        <stop stop-color="#fff0bd"/><stop offset=".48" stop-color="#ddc27e"/><stop offset="1" stop-color="#987747"/>
      </radialGradient>
    </defs>
    <ellipse cx="154" cy="253" rx="91" ry="12" fill="#050606" opacity=".42"/>
    <path class="cat-tail" d="M212 206c39 3 62 22 58 43-3 17-28 17-34 5-5-10 4-18 13-16" fill="none" stroke="url(#loki-tail)" stroke-width="25" stroke-linecap="round"/>
    <path d="M83 200c-12-29-8-62 11-81 17-17 42-22 66-22 44 0 72 27 76 68 3 33-11 67-35 78-14 6-84 7-103-3-7-4-12-18-15-40Z" fill="url(#loki-fur)"/>
    <path d="M119 174c4 23 14 43 31 54 19-11 29-31 34-54 9 10 14 25 12 40-3 20-20 31-46 31-28 0-45-11-48-31-2-15 4-30 17-40Z" fill="#242624" opacity=".72"/>
    <path d="M105 228c10-8 22-9 32-1 5 4 7 11 5 17H99c-2-6 0-12 6-16Zm54 0c10-8 22-9 32-1 6 4 8 11 6 17h-43c-2-6 0-12 5-16Z" fill="#171918"/>
    <path d="M97 118c-13-22-21-55-15-76 21 8 41 25 54 47m50 0c13-22 33-39 54-47 6 21-2 54-15 76" fill="#101211" stroke="#080909" stroke-width="3" stroke-linejoin="round"/>
    <path d="M94 105c-6-15-10-32-9-46 14 8 26 19 35 33m85 0c9-14 21-25 35-33 1 14-3 31-9 46" fill="#594a3d" opacity=".72"/>
    <g class="cat-head">
      <path d="M87 126c-1-24 5-43 20-55l-1 12c12-13 25-20 42-21l-5 10c13-7 27-8 41-4l-7 9c17 2 31 10 42 23l-1-12c15 12 22 31 21 53-1 39-30 67-75 70-46 2-75-26-77-65Z" fill="url(#loki-fur)"/>
      <path d="M99 118c3-10 8-18 15-24m90 0c7 6 12 14 15 24" fill="none" stroke="#4a4b46" stroke-width="2" stroke-linecap="round" opacity=".65"/>
      <path d="M109 139c8-11 21-15 33-9m20 0c12-6 25-2 33 9" fill="none" stroke="#a99a78" stroke-width="3.5" stroke-linecap="round"/>
      <g class="cat-eye">
        <ellipse cx="126" cy="140" rx="10" ry="13" fill="url(#loki-eye)"/>
        <ellipse cx="126" cy="141" rx="3.1" ry="8.5" fill="#181713"/>
        <circle cx="123" cy="136" r="2.1" fill="#fff9e8"/>
      </g>
      <g class="cat-eye">
        <ellipse cx="194" cy="140" rx="10" ry="13" fill="url(#loki-eye)"/>
        <ellipse cx="194" cy="141" rx="3.1" ry="8.5" fill="#181713"/>
        <circle cx="191" cy="136" r="2.1" fill="#fff9e8"/>
      </g>
      <path d="M143 157c4-5 9-7 17-7s13 2 17 7c-5 9-11 13-17 13s-12-4-17-13Z" fill="#292322"/>
      <path d="m155 155 9 0-4.5 5.5Z" fill="#b58d83"/>
      <path d="M160 161c-5 8-11 10-17 6m17-6c5 8 11 10 17 6" fill="none" stroke="#a98f82" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M139 166c-12 1-22-2-30-8m72 8c12 1 22-2 30-8m-73 16-28 3m72-3 28 3" fill="none" stroke="#b2aa96" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>
      <path d="M156 105c2-5 4-8 7-10m-14 12c1-5 2-8 4-11" fill="none" stroke="#454640" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      <path d="M101 179c-3 4-5 7-6 11m124-11c3 4 5 7 6 11" fill="none" stroke="#454640" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    </g>
    <path d="M128 205c6 8 12 12 20 14m16 0c8-2 14-6 20-14" fill="none" stroke="#41423d" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <path d="M119 239c5 2 10 2 15 0m39 0c5 2 10 2 15 0" fill="none" stroke="#4a4941" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`;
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
          <path d="M27 67c-13-5-17-18-8-25 6-5 13 0 10 6-2 3-6 2-6-1-2 8 8 12 22 11 12-12 29-18 50-17 8-12 19-16 31-15l-2-15c0-5 4-6 7-2l10 14c8-3 16-2 23 2l13-14c3-4 7-2 6 3l-2 18c10 9 13 21 9 33-4 12-14 18-27 19l-3 21c-1 5 5 7 11 8l2 5h-23l-3-28c-4-4-8-5-12-4-3 2-1 6 0 10l-1 12c0 5 5 7 10 8l2 5h-23l-1-27c-5-4-9-5-14-4-4 1-5 5-4 9l-3 11c-1 5 4 7 9 8l2 5H84l3-29c-12-4-24-10-34-18-4 5-6 11-7 17l-3 19c-1 5 4 7 9 8l2 5H31l4-40c-4-4-7-8-8-13Z" fill="url(#loki-home-fur)" stroke="#0c0d0c" stroke-width="2" stroke-linejoin="round"/>
          <path d="m127 30-1-16 11 16m25 1 13-14-2 19" fill="#272925" stroke="#171816" stroke-width="2" stroke-linejoin="round"/>
          <path d="M151 51c4-4 9-4 13-1" fill="none" stroke="#c0ad7d" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="160" cy="57" rx="3.8" ry="5.3" fill="url(#loki-home-eye)"/>
          <ellipse cx="161" cy="57" rx="1" ry="4" fill="#171713"/>
          <circle cx="159" cy="55" r="1" fill="#fff9e8"/>
          <path d="m171 67 5 2-4 3Z" fill="#bd9484"/>
          <path d="M172 72c-3 4-7 5-10 3m10-3c3 3 6 4 9 2m-13-3-12-2m13 5-13 2" fill="none" stroke="#b8b2a1" stroke-width="1" stroke-linecap="round" opacity=".8"/>
          <path d="M52 62c13-9 29-13 44-12" fill="none" stroke="#4a4b45" stroke-width="2" stroke-linecap="round" opacity=".65"/>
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
        ${wishes.length ? wishes.map((wish) => `<div class="legacy-row"><button class="legacy-toggle" data-action="toggle-wish" data-id="${wish.id}"><span class="wish-marker ${wish.done ? "done" : ""}">${wish.done ? "✓" : ""}</span><span><strong>${escapeHTML(wish.title)}</strong><small>${wish.done ? "Opravljeno" : escapeHTML(wish.note || "Na seznamu želja")}</small></span></button><button class="icon-button row-delete" data-action="delete-wish" data-id="${wish.id}" aria-label="Odstrani načrt">×</button></div>`).join("") : `<div class="empty-inline">Dodajta nekaj, kar bi rada doživela. <button class="text-button" data-action="new-wish">Dodaj načrt</button></div>`}
      </article>
      <article class="panel small-panel"><div class="panel-heading"><div><span class="eyebrow">MAJHNA POZORNOST</span><h2>Sporočilca</h2></div><button class="text-button" data-action="new-note">＋ Napiši</button></div>
        ${notes.length ? notes.map((note) => `<button class="legacy-note" data-action="toggle-note" data-id="${note.id}"><span class="note-icon">↗</span><span><strong>${escapeHTML(note.title)}</strong><small>${note.open ? escapeHTML(note.body) : `Odpri, ko ${escapeHTML(note.openWhen)}`}</small></span></button>`).join("") : `<div class="empty-inline">Shrani nekaj lepih besed za pozneje. <button class="text-button" data-action="new-note">Napiši sporočilce</button></div>`}
      </article>
    </section>`;
}

function eventCard(event) {
  const date = new Date(`${event.date}T12:00:00`);
  return `<div class="agenda-item"><div class="date-tile"><strong>${new Intl.DateTimeFormat("sl-SI", { day: "2-digit" }).format(date)}</strong><small>${new Intl.DateTimeFormat("sl-SI", { month: "short" }).format(date)}</small></div><div class="agenda-copy"><strong>${escapeHTML(event.title)}</strong><small>${escapeHTML(event.category)}${event.time ? ` · ${escapeHTML(event.time)}` : ""}</small></div><span class="agenda-dot ${event.category.toLowerCase().includes("loki") || event.category === "Veterinar" ? "dot-olive" : ""}"></span></div>`;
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
    ${photos.length ? `<section class="memory-grid">${photos.map((memory) => `<article class="memory-card"><img src="${escapeHTML(memoryImage(memory))}" alt="${escapeHTML(memory.caption)}" /><div class="memory-card-body"><div class="memory-card-top"><div><h3>${escapeHTML(memory.caption)}</h3><time>${formatDate(memory.date)}</time></div><button class="heart-button ${memory.favorite ? "liked" : ""}" data-action="toggle-favorite" data-id="${memory.id}" aria-label="${memory.favorite ? "Odstrani iz priljubljenih" : "Dodaj med priljubljene"}">${memory.favorite ? "★" : "☆"}</button></div>${memory.description ? `<p class="memory-description">${escapeHTML(memory.description)}</p>` : ""}<span class="album-tag">${escapeHTML(memory.album)}</span><form class="comment-form" data-memory-id="${memory.id}"><input name="comment" maxlength="120" placeholder="Dodaj komentar ..." aria-label="Komentar" required /><button aria-label="Pošlji komentar">↗</button></form>${memory.comments?.length ? `<div class="comment-list">${memory.comments.map((comment) => `<p>${escapeHTML(comment)}</p>`).join("")}</div>` : ""}</div></article>`).join("")}</section>` : `<div class="empty-state"><span>▧</span>${state.memories.length ? "V tem albumu še ni fotografij." : "Tukaj se bo počasi nabrala vajina zgodba."}<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-memory">Dodaj prvi spomin</button></div>`}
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
        ${state.inventory.length ? `<div class="inventory-list">${state.inventory.map((item) => `<div class="inventory-row"><span class="inventory-icon">${item.category === "Pesek" ? "◌" : item.category === "Priboljški" ? "✳" : "◍"}</span><div class="inventory-copy"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.category)}</small></div><strong class="stock-amount ${Number(item.quantity) <= Number(item.lowAt) ? "stock-low" : ""}">${escapeHTML(item.quantity)} <small>${escapeHTML(item.unit)}</small></strong><button class="icon-button row-delete" data-action="delete-inventory" data-id="${item.id}" aria-label="Odstrani zalogo">×</button></div>`).join("")}</div>` : `<div class="empty-inline">Dodajta hrano, pesek in priboljške za Loki.</div>`}
      </article>
      <article class="panel"><div class="panel-heading"><div><span class="eyebrow">OPOMNIKI</span><h2>Prihaja</h2></div><button class="text-button" data-action="new-health">＋ Dodaj</button></div>
        ${care.length ? `<div class="care-list">${care.map((record) => `<div class="care-reminder care-card"><span class="reminder-dot"></span><div><strong>${escapeHTML(record.title)}</strong><small>${formatDate(record.nextDate)} · ${escapeHTML(record.type)}</small></div><button class="icon-button row-delete" data-action="delete-health" data-id="${record.id}" aria-label="Odstrani opomnik">×</button></div>`).join("")}</div>` : `<div class="empty-inline">Ni načrtovanih obiskov ali zdravljenj.</div>`}
      </article>
    </section>
    <section class="panel table-panel"><div class="panel-heading"><div><span class="eyebrow">ZDRAVJE IN NEGA</span><h2>Zdravstveni zapisi</h2></div><button class="text-button" data-action="new-health">＋ Dodaj zapis</button></div>
      ${health.length ? `<div class="health-list">${health.map((record) => `<article class="health-row"><span class="health-icon">${record.type === "Veterinar" ? "✚" : "◷"}</span><div><strong>${escapeHTML(record.title)}</strong><small>${escapeHTML(record.type)} · ${formatDate(record.date)}</small>${record.notes ? `<p>${escapeHTML(record.notes)}</p>` : ""}</div><div class="health-next">${record.nextDate ? `<small>NASLEDNJI OPOMNIK</small><strong>${formatDate(record.nextDate)}</strong>` : `<small>BREZ OPOMNIKA</small>`}</div></article>`).join("")}</div>` : `<div class="empty-inline">Dodajta cepljenja, ampule, zdravila ali obiske pri veterinarju.</div>`}
    </section>`;
}

function renderShopping() {
  const items = state.shopping.filter((item) => shoppingFilter === "Vsi" || item.category === shoppingFilter);
  const openCount = state.shopping.filter((item) => !item.purchased).length;
  return `${sectionHeading("NAJIN SKUPNI SEZNAM", "Nakupi", `${openCount} stvari čaka na naslednji obisk trgovine.`, `<button class="button button-primary button-small" data-action="new-shopping">＋ Dodaj izdelek</button>`)}
    <div class="filter-row">${["Vsi", ...shoppingCategories].map((category) => `<button class="filter-chip ${shoppingFilter === category ? "active" : ""}" data-shopping-filter="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("")}</div>
    <section class="panel shopping-list-panel"><div class="panel-heading"><div><span class="eyebrow">SKUPAJ V GOSPODINJSTVU</span><h2>Seznam <span class="count-badge">${openCount} odprtih</span></h2></div><span class="muted-copy">${state.shopping.length} izdelkov</span></div>
      ${items.length ? `<div class="shopping-list">${items.map((item) => `<article class="shopping-row ${item.purchased ? "purchased" : ""}"><button class="check-button ${item.purchased ? "checked" : ""}" data-action="toggle-purchased" data-id="${item.id}" aria-label="${item.purchased ? "Označi kot potrebno" : "Označi kot kupljeno"}">${item.purchased ? "✓" : ""}</button><div class="shopping-item-copy"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.category)} · dodal/-a ${escapeHTML(item.addedBy || "Vidva")}${item.purchasedBy ? ` · kupil/-a ${escapeHTML(item.purchasedBy)}` : ""}</small></div><span class="quantity-pill">${escapeHTML(item.quantity)} ${escapeHTML(item.unit || "kos")}</span><button class="icon-button row-delete" data-action="delete-shopping" data-id="${item.id}" aria-label="Odstrani izdelek">×</button></article>`).join("")}</div>` : `<div class="empty-state"><span>□</span>Za ta filter ni izdelkov.<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-shopping">Dodaj na seznam</button></div>`}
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
      ${expenses.length ? `<div class="expense-list">${expenses.map((item) => `<article class="expense-row"><span class="expense-icon">${item.category === "Loki" ? "✳" : item.category === "Živila" ? "◍" : "◫"}</span><div class="expense-copy"><strong>${escapeHTML(item.description)}</strong><small>${formatDate(item.date, { day: "numeric", month: "short" })} · ${escapeHTML(item.category)} · plačal/-a ${escapeHTML(item.payer)}</small><small>Delitev ${item.split === "custom" ? `${escapeHTML(item.shareA)}% / ${escapeHTML(item.shareB)}%` : "50% / 50%"}</small></div><strong class="expense-amount">${money(item.amount)}</strong><button class="icon-button row-delete" data-action="delete-expense" data-id="${item.id}" aria-label="Odstrani strošek">×</button></article>`).join("")}</div>` : `<div class="empty-inline">Ta mesec še ni stroškov. <button class="text-button" data-action="new-expense">Zabeleži prvega</button></div>`}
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
      ${events.length ? `<div class="calendar-list">${events.map((event) => `<article class="calendar-row"><div class="calendar-date"><strong>${new Intl.DateTimeFormat("sl-SI", { day: "2-digit" }).format(new Date(`${event.date}T12:00:00`))}</strong><small>${new Intl.DateTimeFormat("sl-SI", { month: "short" }).format(new Date(`${event.date}T12:00:00`))}</small></div><span class="event-type ${event.category === "Veterinar" || event.category === "Loki" ? "event-loki" : ""}">${escapeHTML(event.category)}</span><div class="calendar-copy"><strong>${escapeHTML(event.title)}</strong><small>${escapeHTML(event.description || "")}</small></div><span class="calendar-time">${escapeHTML(event.time || "")}</span><button class="icon-button row-delete" data-action="${event.isHealthReminder ? "delete-health" : "delete-event"}" data-id="${event.id}" aria-label="Odstrani dogodek">×</button></article>`).join("")}</div>` : `<div class="empty-state"><span>▦</span>Koledar je še prazen.<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-event">Dodaj prvi dogodek</button></div>`}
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

function openDialog(type) {
  const form = $("#action-form");
  const dialog = $("#action-dialog");
  form.dataset.formType = type;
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
  const titles = { memory: "Shrani spomin", event: "Dodaj dogodek", shopping: "Dodaj na seznam", expense: "Zabeleži strošek", album: "Ustvari album", inventory: "Dodaj zalogo", health: "Zdravstveni zapis", note: "Napiši sporočilce", wish: "Dodaj skupni načrt" };
  const content = {
    memory: `<label>Fotografija<input name="photo" type="file" accept="image/*" required /></label><label>Naslov<input name="caption" maxlength="120" placeholder="Kaj si želita zapomniti?" required /></label><label>Opis <span class="optional">(neobvezno)</span><textarea name="description" rows="2" maxlength="250" placeholder="Dodaj majhen detajl ..."></textarea></label><div class="form-row"><label>Datum<input name="date" type="date" value="${dateOffset(0)}" required /></label><label>Album<select name="album">${(state.albums || memoryAlbums).map((item) => `<option>${escapeHTML(item)}</option>`).join("")}</select></label></div>`,
    event: `<label>Ime dogodka<input name="title" maxlength="100" placeholder="Na primer: obisk veterinarja" required /></label><div class="form-row"><label>Datum<input name="date" type="date" value="${dateOffset(0)}" required /></label><label>Ura<input name="time" type="time" /></label></div><label>Kategorija<select name="category"><option>Najino</option><option>Rojstni dan</option><option>Obletnica</option><option>Veterinar</option><option>Loki</option><option>Drugo</option></select></label><label>Opis<input name="description" maxlength="180" placeholder="Podrobnosti (neobvezno)" /></label>`,
    shopping: `<label>Izdelek<input name="name" maxlength="100" placeholder="Kaj potrebujeta?" required /></label><div class="form-row"><label>Količina<input name="quantity" type="number" min="0.1" step="0.1" value="1" required /></label><label>Enota<input name="unit" maxlength="16" value="kos" required /></label></div><label>Kategorija<select name="category">${shoppingCategories.map((item) => `<option>${item}</option>`).join("")}</select></label>`,
    expense: `<label>Opis<input name="description" maxlength="100" placeholder="Na primer: tedenski nakup" required /></label><div class="form-row"><label>Znesek (€)<input name="amount" type="number" min="0.01" step="0.01" placeholder="0,00" required /></label><label>Datum<input name="date" type="date" value="${dateOffset(0)}" required /></label></div><label>Kategorija<select name="category">${expenseCategories.map((item) => `<option>${item}</option>`).join("")}</select></label><label>Kdo je plačal?<select name="payer">${state.names.map((name) => `<option>${escapeHTML(name)}</option>`).join("")}</select></label><label>Delitev<select name="split"><option value="equal">Enako · 50 / 50</option><option value="custom">Po meri</option></select></label><div class="form-row split-fields" hidden><label>${escapeHTML(state.names[0])} (%)<input name="shareA" type="number" min="0" max="100" value="50" /></label><label>${escapeHTML(state.names[1])} (%)<input name="shareB" type="number" min="0" max="100" value="50" /></label></div>`,
    album: `<label>Ime albuma<input name="name" maxlength="40" placeholder="Na primer: Poletje ob morju" required /></label>`,
    inventory: `<label>Izdelek<input name="name" maxlength="70" placeholder="Na primer: mokra hrana" required /></label><div class="form-row"><label>Količina<input name="quantity" type="number" min="0" step="0.1" value="1" required /></label><label>Enota<input name="unit" maxlength="16" value="kos" required /></label></div><div class="form-row"><label>Kategorija<select name="category"><option>Hrana</option><option>Pesek</option><option>Priboljški</option><option>Nega</option><option>Drugo</option></select></label><label>Opozori pri količini<input name="lowAt" type="number" min="0" step="0.1" value="1" required /></label></div>`,
    health: `<label>Zapis ali opomnik<input name="title" maxlength="100" placeholder="Na primer: ampula proti klopom" required /></label><div class="form-row"><label>Vrsta<select name="type"><option>Veterinar</option><option>Cepljenje</option><option>Ampula</option><option>Zdravilo</option><option>Drugo zdravljenje</option></select></label><label>Datum<input name="date" type="date" value="${dateOffset(0)}" required /></label></div><label>Naslednji opomnik<input name="nextDate" type="date" /></label><label>Opombe<input name="notes" maxlength="180" placeholder="Odmerek, veterinar ... (neobvezno)" /></label>`,
    note: `<label>Naslov<input name="title" maxlength="60" placeholder="Nekaj zate ..." required /></label><label>Odpri, ko …<select name="openWhen"><option>kadarkoli potrebuješ nasmeh</option><option>imaš slab dan</option><option>me pogrešaš</option><option>je tvoj rojstni dan</option></select></label><label>Sporočilo<textarea name="body" rows="4" maxlength="500" required></textarea></label>`,
    wish: `<label>Skupni načrt<input name="title" maxlength="100" placeholder="Na primer: vikend ob morju" required /></label><label>Opomba<input name="note" maxlength="120" placeholder="Kdaj ali kje? (neobvezno)" /></label>`,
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
  const values = new FormData(form);
  const value = (key) => String(values.get(key) || "").trim();
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = true;
  try {
    if (type === "memory") {
      const id = makeId();
      const photoData = await resizeImage(form.elements.photo.files[0]);
      const uploaded = await uploadPhoto(photoData, id);
      await commitState(() => state.memories.push({
        id, ...uploaded, caption: value("caption"), description: value("description"),
        date: value("date"), album: value("album"), favorite: false, comments: [],
      }), "Spomin je shranjen.");
    } else if (type === "event") {
      await commitState(() => state.events.push({ id: makeId(), title: value("title"), date: value("date"), time: value("time"), category: value("category"), description: value("description") }), "Dogodek je dodan v koledar.");
    } else if (type === "shopping") {
      await commitState(() => state.shopping.push({ id: makeId(), name: value("name"), category: value("category"), quantity: Number(value("quantity")), unit: value("unit"), addedBy: currentUserName, purchased: false, purchasedBy: "" }), "Dodano na skupni nakupovalni seznam.");
    } else if (type === "expense") {
      const split = value("split");
      const shareA = split === "custom" ? Number(value("shareA")) : 50;
      const shareB = split === "custom" ? Number(value("shareB")) : 50;
      if (shareA + shareB !== 100) throw new Error("Odstotka delitve morata skupaj znašati 100 %.");
      await commitState(() => state.expenses.push({ id: makeId(), description: value("description"), amount: Number(value("amount")), date: value("date"), category: value("category"), payer: value("payer"), split, shareA, shareB }), "Strošek je zabeležen.");
    } else if (type === "album") {
      const name = value("name");
      if ((state.albums || []).some((album) => album.toLowerCase() === name.toLowerCase())) throw new Error("Album s tem imenom že obstaja.");
      await commitState(() => state.albums.push(name), "Album je ustvarjen.");
      activeAlbum = name;
    } else if (type === "inventory") {
      await commitState(() => state.inventory.push({ id: makeId(), name: value("name"), quantity: Number(value("quantity")), unit: value("unit"), category: value("category"), lowAt: Number(value("lowAt")) }), "Loki-jeva zaloga je posodobljena.");
    } else if (type === "health") {
      await commitState(() => state.health.push({ id: makeId(), title: value("title"), type: value("type"), date: value("date"), nextDate: value("nextDate"), notes: value("notes") }), "Zdravstveni zapis je shranjen.");
    } else if (type === "note") {
      await commitState(() => state.messages.push({ id: makeId(), title: value("title"), openWhen: value("openWhen"), body: value("body"), open: false }), "Sporočilce je shranjeno.");
    } else if (type === "wish") {
      await commitState(() => state.wishes.push({ id: makeId(), title: value("title"), note: value("note"), done: false }), "Načrt je dodan na vajin seznam.");
    }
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
    } else if (action === "delete-shopping") state.shopping = state.shopping.filter((item) => item.id !== id);
    else if (action === "delete-expense") state.expenses = state.expenses.filter((item) => item.id !== id);
    else if (action === "delete-event") state.events = state.events.filter((item) => item.id !== id);
    else if (action === "delete-inventory") state.inventory = state.inventory.filter((item) => item.id !== id);
    else if (action === "delete-health") state.health = state.health.filter((item) => item.id !== id);
    else if (action === "delete-wish") state.wishes = state.wishes.filter((item) => item.id !== id);
  }, messages[action] || (action.startsWith("delete") ? "Odstranjeno." : ""));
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
  if (action.startsWith("delete-")) return mutate(action, id);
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
