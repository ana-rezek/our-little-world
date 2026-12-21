const STORAGE_KEY = "our-little-world-v1";
const pageNames = {
  home: "Domov",
  memories: "Spomini",
  love: "Ljubezen",
  explore: "Najini načrti",
  us: "Midva",
};

const today = new Date();
const defaultState = {
  names: ["Ti", "Tvoja oseba"],
  togetherSince: "",
  memories: [],
  messages: [],
  wishes: [],
};
let state = loadState();
let activePage = "home";
let activeAlbum = "Vsi spomini";
let toastTimer;

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return structuredClone(defaultState);
    const parsed = JSON.parse(stored);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      names: Array.isArray(parsed.names) ? parsed.names : defaultState.names,
      memories: Array.isArray(parsed.memories) ? parsed.memories : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      wishes: Array.isArray(parsed.wishes) ? parsed.wishes : [],
    };
  } catch (error) {
    console.error("Shranjeni podatki niso berljivi:", error);
    window.addEventListener("DOMContentLoaded", () => showToast("Shranjeni podatki se niso mogli naložiti. Osveži stran ali preveri prostor v brskalniku."));
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("Podatkov ni bilo mogoče shraniti:", error);
    showToast("Shranjevanje ni uspelo. Morda je v brskalniku zmanjkalo prostora.");
    return false;
  }
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function formatDate(value, options = { day: "numeric", month: "long", year: "numeric" }) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("sl-SI", options).format(date);
}

function daysTogether() {
  if (!state.togetherSince) return null;
  const start = new Date(`${state.togetherSince}T00:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  return Math.max(0, Math.floor((new Date().setHours(0, 0, 0, 0) - start.getTime()) / 86400000));
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function setPage(page) {
  if (!pageNames[page]) return;
  activePage = page;
  document.querySelectorAll("[data-page]").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });
  document.querySelector("#page-label").textContent = pageNames[page];
  renderPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPage() {
  const content = document.querySelector("#page-content");
  const pages = {
    home: renderHome,
    memories: renderMemories,
    love: renderLove,
    explore: renderExplore,
    us: renderUs,
  };
  content.innerHTML = pages[activePage]();
}

function renderHome() {
  const days = daysTogether();
  const featured = getDailyMemory();
  const done = state.wishes.filter((wish) => wish.done).length;
  const couple = state.names.map(escapeHTML).join(" &amp; ");
  const photo = featured
    ? `<img src="${featured.image}" alt="${escapeHTML(featured.caption)}" />`
    : `<div class="photo-placeholder"><div><span>♡</span>Dodaj vajino najljubšo<br />fotografijo</div></div>`;

  return `
    <section class="greeting-row">
      <div><p class="eyebrow">VAJIN MAJHEN KOTIČEK NA SPLETU</p><h1>Živjo, zaljubljenca <span style="color:var(--rose)">♡</span></h1><p>Še en dan, ki ga pišeta skupaj.</p></div>
      <button class="button button-primary" data-action="new-memory">＋ Dodaj spomin</button>
    </section>
    <section class="hero-card">
      <div class="hero-copy">
        <p class="eyebrow">NAJINA ZGODBA</p>
        <h2>${couple}</h2>
        <p>${days === null ? "Dodajta vajin poseben datum in začnita šteti skupne dni." : `Vsak dan je lepši, ker ga živita skupaj. Vajina zgodba traja že ${days.toLocaleString("sl-SI")} dni.`}</p>
        <div class="hero-date"><span>♡</span>${state.togetherSince ? `Skupaj od ${formatDate(state.togetherSince)}` : "Vajina zgodba se začne tukaj"}</div>
      </div>
      <div class="hero-photo">${photo}<button class="button button-small button-soft photo-picker" data-action="new-memory">${featured ? "＋ Nov spomin" : "＋ Dodaj fotografijo"}</button></div>
    </section>
    <section class="section-heading"><div><h2>Vaš mali svet v številkah</h2><p>Vse lepo, kar nabirata skupaj.</p></div></section>
    <section class="stats-grid">
      <article class="stat-card"><span class="stat-icon">♡</span><div><strong class="stat-value">${days === null ? "—" : days.toLocaleString("sl-SI")}</strong><span class="stat-label">dni skupaj</span></div></article>
      <article class="stat-card"><span class="stat-icon sage">▧</span><div><strong class="stat-value">${state.memories.length}</strong><span class="stat-label">shranjenih spominov</span></div></article>
      <article class="stat-card"><span class="stat-icon sand">✧</span><div><strong class="stat-value">${done}/${state.wishes.length}</strong><span class="stat-label">uresničenih želja</span></div></article>
    </section>
    <section class="section-heading"><div><h2>Spomin dneva</h2><p>Majhen trenutek, ki si zasluži še en pogled.</p></div><button class="text-button" data-page="memories">Vsi spomini →</button></section>
    ${featured ? `<article class="memory-feature"><img src="${featured.image}" alt="${escapeHTML(featured.caption)}" /><div class="memory-feature-copy"><small>♡ ${formatDate(featured.date, { day: "numeric", month: "long" })}</small><strong>${escapeHTML(featured.caption)}</strong><span>${escapeHTML(featured.album)}</span></div></article>` : `<div class="empty-memory"><p>Ko shranita prvi skupni trenutek, se bo tukaj pojavil vajin spomin dneva.</p><button class="button button-small button-quiet" data-action="new-memory">Dodaj prvi spomin</button></div>`}
  `;
}

function getDailyMemory() {
  if (!state.memories.length) return null;
  const dayNumber = Math.floor(Date.now() / 86400000);
  return state.memories[dayNumber % state.memories.length];
}

function renderMemories() {
  const albums = ["Vsi spomini", "Priljubljeni", ...new Set(state.memories.map((memory) => memory.album))];
  const filtered = state.memories.filter((memory) => activeAlbum === "Vsi spomini"
    || (activeAlbum === "Priljubljeni" ? memory.favorite : memory.album === activeAlbum));
  const chips = albums.map((album) => `<button class="filter-chip ${activeAlbum === album ? "active" : ""}" data-album="${escapeHTML(album)}">${escapeHTML(album)}</button>`).join("");
  return `
    <section class="page-heading"><div><p class="eyebrow">VAJINI TRENUTKI, SHRANJENI ZA VEDNO</p><h1>Spomini <span style="color:var(--rose)">♡</span></h1><p>Vsaka fotografija je košček vajine zgodbe.</p></div><button class="button button-primary" data-action="new-memory">＋ Dodaj spomin</button></section>
    <div class="album-filters">${chips}</div>
    ${filtered.length ? `<section class="memory-grid">${filtered.map(renderMemoryCard).join("")}</section>` : `<div class="empty-state"><span>♡</span>${state.memories.length ? "V tem albumu še ni spominov." : "V galeriji še ni fotografij. Shranita prvi skupni trenutek."}<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-memory">Dodaj spomin</button></div>`}
  `;
}

function renderMemoryCard(memory) {
  const comments = (memory.comments || []).map((comment) => `<div>♡ ${escapeHTML(comment)}</div>`).join("");
  return `<article class="memory-card">
    <img src="${memory.image}" alt="${escapeHTML(memory.caption)}" />
    <div class="memory-card-body">
      <div class="memory-card-top"><div><h3>${escapeHTML(memory.caption)}</h3><time>${formatDate(memory.date)}</time></div><button class="heart-button ${memory.favorite ? "liked" : ""}" data-action="toggle-favorite" data-id="${memory.id}" aria-label="${memory.favorite ? "Odstrani iz priljubljenih" : "Dodaj med priljubljene"}">${memory.favorite ? "♥" : "♡"}</button></div>
      <span class="album-tag">${escapeHTML(memory.album)}</span>
      <form class="comment-form" data-memory-id="${memory.id}"><input name="comment" maxlength="120" placeholder="Dodaj komentar ..." aria-label="Komentar" required /><button aria-label="Pošlji komentar">↗</button></form>
      ${comments ? `<div class="comment-list">${comments}</div>` : ""}
    </div>
  </article>`;
}

function renderLove() {
  const messages = [...state.messages].reverse();
  return `
    <section class="page-heading"><div><p class="eyebrow">NEKAJ LEPEGA SAMO ZA VAJU</p><h1>Sporočilca <span style="color:var(--rose)">♡</span></h1><p>Majhne besede, ki polepšajo čisto navaden dan.</p></div><button class="button button-primary" data-action="new-message">＋ Napiši sporočilo</button></section>
    ${messages.length ? `<section class="message-list">${messages.map((message) => `<article class="message-card"><span class="message-icon">✉</span><div><h3>${escapeHTML(message.title)}</h3><p>Odpri, ko ${escapeHTML(message.openWhen)}</p>${message.open ? `<p class="message-body">${escapeHTML(message.body)}</p>` : ""}</div><button class="button button-small ${message.open ? "button-quiet" : "message-lock"}" data-action="toggle-message" data-id="${message.id}">${message.open ? "Zapri" : "♡ Odpri"}</button></article>`).join("")}</section>` : `<div class="empty-state"><span>✉</span>Prvo sporočilce lahko počaka na poseben trenutek.<br />Napiši nekaj, kar bo tvoji osebi polepšalo dan.<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-message">Napiši prvo sporočilo</button></div>`}
  `;
}

function renderExplore() {
  const completed = state.wishes.filter((wish) => wish.done).length;
  const total = state.wishes.length;
  const progress = total ? Math.round((completed / total) * 100) : 0;
  return `
    <section class="page-heading"><div><p class="eyebrow">VSE, KAR ŠE ŽELITA DOŽIVETI</p><h1>Najini načrti <span style="color:var(--rose)">✧</span></h1><p>Velike pustolovščine in čisto majhne želje.</p></div><button class="button button-primary" data-action="new-wish">＋ Dodaj željo</button></section>
    <section class="wish-progress"><div class="progress-label"><span>Vajin seznam dogodivščin</span><strong>${completed} od ${total} uresničenih</strong></div><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div></section>
    ${total ? `<section class="wish-list">${state.wishes.map((wish) => `<article class="wish-card ${wish.done ? "done" : ""}"><button class="wish-check ${wish.done ? "done" : ""}" data-action="toggle-wish" data-id="${wish.id}" aria-label="${wish.done ? "Označi kot nedokončano" : "Označi kot opravljeno"}">${wish.done ? "✓" : ""}</button><div class="wish-copy"><strong>${escapeHTML(wish.title)}</strong>${wish.note ? `<small>${escapeHTML(wish.note)}</small>` : ""}</div><button class="delete-wish" data-action="delete-wish" data-id="${wish.id}" aria-label="Odstrani željo">×</button></article>`).join("")}</section>` : `<div class="empty-state"><span>✧</span>Kam bi šla skupaj? Dodajta prvo željo na seznam.<br /><button class="button button-small button-soft" style="margin-top:13px" data-action="new-wish">Dodaj prvo željo</button></div>`}
  `;
}

function renderUs() {
  const days = daysTogether();
  return `
    <section class="page-heading"><div><p class="eyebrow">VAJIN PROSTOR, VAJINA PRAVILA</p><h1>Midva <span style="color:var(--rose)">♡</span></h1><p>Prilagodita svoj kotiček in praznujta vajino zgodbo.</p></div></section>
    <section class="us-grid">
      <article class="us-card"><h2>Vajina zgodba</h2><p>Shrani imeni in datum, ko se je začela vajina skupna pot.</p>
        <form id="profile-form" class="profile-form">
          <label>Tvoje ime<input name="name1" maxlength="30" value="${escapeHTML(state.names[0] || "")}" placeholder="Na primer: Ana" required /></label>
          <label>Ime tvoje osebe<input name="name2" maxlength="30" value="${escapeHTML(state.names[1] || "")}" placeholder="Na primer: Luka" required /></label>
          <label>Skupaj od<input name="togetherSince" type="date" value="${escapeHTML(state.togetherSince)}" /></label>
          <button class="button button-primary" type="submit">Shrani spremembe <span>♡</span></button>
        </form>
      </article>
      <article class="us-card"><h2>Majhni razlogi za praznovanje</h2><p>Vsak skupni dan je vreden majhnega nasmeha.</p>
        <div class="couple-stat"><span class="stat-icon">♡</span><div><strong>${days === null ? "Začnita šteti" : `${days.toLocaleString("sl-SI")} dni`}</strong><span>${state.togetherSince ? `vajine zgodbe · od ${formatDate(state.togetherSince)}` : "Dodajta vajin poseben datum"}</span></div></div>
        <div class="sync-notice"><strong>O vajinih podatkih</strong><br />Trenutna različica shranjuje fotografije in sporočila samo v tem brskalniku. Za zasebno skupno uporabo in sinhronizacijo med napravama bo treba dodati prijavo in podatkovno zbirko.</div>
      </article>
    </section>
  `;
}

function openDialog(id) {
  const dialog = document.getElementById(id);
  if (id === "memory-dialog") {
    const dateField = dialog.querySelector('[name="date"]');
    dateField.value = new Date().toISOString().slice(0, 10);
  }
  if (typeof dialog.showModal === "function") dialog.showModal();
  else showToast("Ta brskalnik ne podpira obrazcev v pojavnem oknu.");
}

function closeDialog(id) {
  document.getElementById(id).close();
}

function createId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Izbrana datoteka ni fotografija."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Fotografije ni bilo mogoče prebrati."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Fotografije ni bilo mogoče odpreti."));
      image.onload = () => {
        const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

document.addEventListener("click", async (event) => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    setPage(pageButton.dataset.page);
    return;
  }

  const closeButton = event.target.closest("[data-close]");
  if (closeButton) {
    closeDialog(closeButton.dataset.close);
    return;
  }

  const albumButton = event.target.closest("[data-album]");
  if (albumButton) {
    activeAlbum = albumButton.dataset.album;
    renderPage();
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const { action, id } = actionButton.dataset;
  if (action === "new-memory") openDialog("memory-dialog");
  if (action === "new-message") openDialog("message-dialog");
  if (action === "new-wish") openDialog("wish-dialog");
  if (action === "toggle-favorite") {
    const memory = state.memories.find((item) => item.id === id);
    if (memory) { memory.favorite = !memory.favorite; saveState(); renderPage(); }
  }
  if (action === "toggle-message") {
    const message = state.messages.find((item) => item.id === id);
    if (message) { message.open = !message.open; saveState(); renderPage(); }
  }
  if (action === "toggle-wish") {
    const wish = state.wishes.find((item) => item.id === id);
    if (wish) { wish.done = !wish.done; saveState(); renderPage(); }
  }
  if (action === "delete-wish") {
    state.wishes = state.wishes.filter((item) => item.id !== id);
    saveState();
    renderPage();
  }
});

document.querySelector("#memory-photo").addEventListener("change", (event) => {
  document.querySelector("#file-name").textContent = event.target.files[0]?.name || "JPG, PNG ali WebP";
});

document.querySelector("#memory-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('[type="submit"]');
  const file = form.elements.photo.files[0];
  if (!file) return showToast("Najprej izberi fotografijo.");
  submitButton.disabled = true;
  submitButton.textContent = "Shranjujem …";
  try {
    const image = await resizeImage(file);
    state.memories.push({
      id: createId(),
      image,
      caption: form.elements.caption.value.trim(),
      date: form.elements.date.value,
      album: form.elements.album.value,
      favorite: false,
      comments: [],
    });
    if (saveState()) {
      closeDialog("memory-dialog");
      form.reset();
      document.querySelector("#file-name").textContent = "JPG, PNG ali WebP";
      renderPage();
      showToast("Spomin je shranjen. Vajin trenutek je na varnem. ♡");
    }
  } catch (error) {
    console.error("Fotografije ni bilo mogoče shraniti:", error);
    showToast(error.message || "Fotografije ni bilo mogoče shraniti.");
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Shrani vajin spomin <span>♡</span>';
  }
});

document.querySelector("#message-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  state.messages.push({
    id: createId(),
    title: form.elements.title.value.trim(),
    openWhen: form.elements.openWhen.value,
    body: form.elements.body.value.trim(),
    open: false,
  });
  if (saveState()) {
    closeDialog("message-dialog");
    form.reset();
    renderPage();
    showToast("Sporočilce je shranjeno za poseben trenutek. ♡");
  }
});

document.querySelector("#wish-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  state.wishes.push({
    id: createId(),
    title: form.elements.title.value.trim(),
    note: form.elements.note.value.trim(),
    done: false,
  });
  if (saveState()) {
    closeDialog("wish-dialog");
    form.reset();
    renderPage();
    showToast("Dodano na vajin seznam želja. ✧");
  }
});

document.querySelector("#page-content").addEventListener("submit", (event) => {
  const commentForm = event.target.closest(".comment-form");
  if (commentForm) {
    event.preventDefault();
    const memory = state.memories.find((item) => item.id === commentForm.dataset.memoryId);
    const comment = new FormData(commentForm).get("comment").trim();
    if (memory && comment) {
      memory.comments = [...(memory.comments || []), comment];
      if (saveState()) renderPage();
    }
    return;
  }

  const profileForm = event.target.closest("#profile-form");
  if (profileForm) {
    event.preventDefault();
    state.names = [profileForm.elements.name1.value.trim(), profileForm.elements.name2.value.trim()];
    state.togetherSince = profileForm.elements.togetherSince.value;
    if (saveState()) {
      document.querySelector("#sidebar-couple").textContent = state.names.join(" & ");
      renderPage();
      showToast("Vajina zgodba je posodobljena. ♡");
    }
  }
});

document.querySelector("#today-label").textContent = new Intl.DateTimeFormat("sl-SI", { weekday: "short", day: "numeric", month: "short" }).format(today);
document.querySelector("#sidebar-couple").textContent = state.names.join(" & ");
renderPage();
