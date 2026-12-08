/* ============================================================
   Resume Studio — Application logic
   ============================================================ */

const LS_KEY = "resumeStudio.v1";
const LIST_KEYS = ["experience", "education", "projects", "skills", "certifications", "awards", "publications", "research", "languages", "interests"];

/* -------- element refs -------- */
const $ = (id) => document.getElementById(id);
const formContainer = $("formContainer");
const preview = $("preview");
const previewScroll = $("previewScroll");
const previewPagewrap = document.querySelector(".preview-pagewrap");
const currentTemplateName = $("currentTemplateName");
const resumeSelect = $("resumeSelect");
const profileSelect = $("profileSelect");
const levelModal = $("levelModal");
const levelGrid = $("levelGrid");
const levelBlank = $("levelBlank");
const templateModal = $("templateModal");
const tplGrid = $("tplGrid");
const tplSearch = $("tplSearch");
const tplCategories = $("tplCategories");
const tplCount = $("tplCount");
const toastEl = $("toast");
const printArea = $("printArea");
const zoomLevel = $("zoomLevel");
const editorPane = $("editorPane");

/* -------- state -------- */
let store = { currentId: null, resumes: {} };
let data = null;
let state = { zoom: 1, view3d: false, rx: 0, ry: 0 };
let galleryCat = "All";
let galleryBuildId = 0;
let galleryItems = [];
let galleryIndex = 0;
const GALLERY_BATCH_SIZE = 12;

const cur = () => store.resumes[store.currentId];
const getTpl = (id) => TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
const getProfile = (key) => PROFILES.find((p) => p.key === key) || PROFILES.find((p) => p.key === "all");

/* ============================================================
   Persistence
   ============================================================ */
function loadStore() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)); } catch (e) { return null; }
}
function saveStore() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch (e) {}
}
let saveTimer = null;
function autoSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    updateCurrentName();
    saveStore();
    refreshResumeSelect();
  }, 400);
}

function updateCurrentName() {
  const r = cur();
  if (!r) return;
  r.name = (data.personal.fullName || "").trim() || "My Resume";
}

function normalize(d) {
  const out = clone(EMPTY_RESUME);
  d = d || {};
  out.personal = Object.assign({}, EMPTY_RESUME.personal, d.personal || {});
  LIST_KEYS.forEach((k) => { out[k] = Array.isArray(d[k]) ? d[k] : []; });
  return out;
}

function refreshResumeSelect() {
  resumeSelect.innerHTML = Object.values(store.resumes)
    .map((r) => `<option value="${r.id}" ${r.id === store.currentId ? "selected" : ""}>${esc(r.name || "My Resume")}</option>`)
    .join("");
}

function refreshProfileSelect() {
  const active = cur().profile || "all";
  profileSelect.innerHTML = PROFILES.map(
    (p) => `<option value="${p.key}" ${p.key === active ? "selected" : ""}>${esc(p.name)}</option>`
  ).join("");
}

/** Change the resume's education level. Optionally load a level example / clear data / pick a design. */
function setProfile(key, opts = {}) {
  const prof = getProfile(key);
  cur().profile = prof.key;
  if (opts.clear) cur().data = clone(EMPTY_RESUME);
  else if (opts.loadSample) cur().data = clone(SAMPLE_BY_KEY[prof.sample] || SAMPLE_RESEARCH);
  cur().data = normalize(cur().data);
  data = cur().data;
  if (opts.pickTemplate && prof.template) {
    const t = TEMPLATES.find((x) => x.category === prof.template);
    if (t) cur().templateId = t.id;
  }
  renderForm();
  refreshProfileSelect();
  renderPreview();
  updateCurrentName();
  saveStore();
  refreshResumeSelect();
}

function setCurrent(id) {
  store.currentId = id;
  const r = cur();
  r.data = normalize(r.data);
  data = r.data;
  if (!r.templateId) r.templateId = "classic-navy";
  $("templateBtn").textContent = `Designs (${TEMPLATES.length})`;
  renderForm();
  refreshResumeSelect();
  refreshProfileSelect();
  renderPreview();
}

/* ============================================================
   Form building
   ============================================================ */
function fieldHTML(f, value, owner) {
  const val = value == null ? "" : value;
  const savedBold = owner && owner._bold && Object.prototype.hasOwnProperty.call(owner._bold, f.key)
    ? owner._bold[f.key]
    : f.boldDefault === true;
  const boldControl = f.boldable === false ? "" : `<label class="field-bold" title="Toggle bold for ${esc(f.label)}">
    <input type="checkbox" data-bold-field="${f.key}" ${savedBold ? "checked" : ""} />
    <span>Bold</span>
  </label>`;
  const label = `<div class="field-label-row"><label>${esc(f.label)}</label>${boldControl}</div>`;
  if (f.type === "textarea") {
    return `<div class="field">${label}<textarea data-field="${f.key}" rows="3">${esc(val)}</textarea></div>`;
  }
  return `<div class="field">${label}<input type="text" data-field="${f.key}" value="${esc(val)}"></div>`;
}

function renderFields(fields, item) {
  let html = "";
  let i = 0;
  while (i < fields.length) {
    const f = fields[i];
    if (f.half && fields[i + 1] && fields[i + 1].half) {
      html += `<div class="grid2">${fieldHTML(f, item[f.key], item)}${fieldHTML(fields[i + 1], item[fields[i + 1].key], item)}</div>`;
      i += 2;
    } else {
      html += fieldHTML(f, item[f.key], item);
      i += 1;
    }
  }
  return html;
}

function repItemHTML(sec, item, idx) {
  return `<div class="rep-item" data-sec="${sec.key}" data-index="${idx}">
    <button class="rep-del" data-del="${sec.key}" data-index="${idx}" title="Remove">&#10005;</button>
    <div class="rep-head">${esc(sec.itemLabel || "Item")} ${idx + 1}</div>
    ${renderFields(sec.fields, item || {})}
  </div>`;
}

function sectionContentHTML(sec) {
  if (sec.repeat) {
    const list = data[sec.key] || [];
    return list.map((it, i) => repItemHTML(sec, it, i)).join("") +
      `<button class="add-btn" data-add="${sec.key}">+ Add ${esc(sec.itemLabel || sec.title)}</button>`;
  }
  return renderFields(sec.fields, data[sec.key]);
}

function fsHTML(sec) {
  return `<div class="fs" data-sec="${sec.key}">
    <div class="fs-head">
      <span class="fs-title"><span class="dot"></span>${esc(sec.title)}</span>
      <span class="caret">&#9662;</span>
    </div>
    <div class="fs-body">
      ${sec.hint ? `<p class="hint">${esc(sec.hint)}</p>` : ""}
      <div class="sec-content">${sectionContentHTML(sec)}</div>
    </div>
  </div>`;
}

function renderForm() {
  const prof = getProfile(cur().profile);
  const order = ["personal", ...prof.sections];
  formContainer.innerHTML = order
    .map((k) => {
      const sec = SECTION_CONFIG.find((s) => s.key === k);
      return sec ? fsHTML(sec) : "";
    })
    .join("");
}

function refreshSection(key) {
  const sec = SECTION_CONFIG.find((s) => s.key === key);
  const fs = formContainer.querySelector(`.fs[data-sec="${key}"]`);
  if (sec && fs) fs.querySelector(".sec-content").innerHTML = sectionContentHTML(sec);
}

/* ============================================================
   Preview
   ============================================================ */
let previewRaf = null;
function schedulePreview() {
  if (previewRaf) return;
  previewRaf = requestAnimationFrame(() => { previewRaf = null; renderPreview(); });
}

function renderPreview() {
  const prof = getProfile(cur().profile);
  const tpl = getTpl(cur().templateId);
  preview.innerHTML = renderResume(data, tpl, new Set(prof.sections), prof.titles || null);
  currentTemplateName.textContent = tpl.name;
  applyZoom();
}

function applyZoom() {
  const s = state.zoom;
  const w = preview.offsetWidth || 794;
  const h = preview.offsetHeight || 1123;
  preview.style.transformOrigin = "top left";
  preview.style.transform = `scale(${s})`;
  previewPagewrap.style.width = Math.ceil(w * s) + "px";
  previewPagewrap.style.height = Math.ceil(h * s) + "px";
  previewPagewrap.style.transform = state.view3d
    ? `perspective(1600px) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg)`
    : "";
}

function toggle3dView() {
  state.view3d = !state.view3d;
  const btn = $("view3dBtn");
  if (btn) btn.classList.toggle("active", state.view3d);
  previewPagewrap.classList.toggle("is-3d", state.view3d);
  if (state.view3d) {
    state.rx = 3;
    state.ry = -4;
    toast("3D Preview ON — move mouse over resume");
  } else {
    state.rx = 0;
    state.ry = 0;
  }
  applyZoom();
}
function setZoom(z) {
  state.zoom = Math.min(1.6, Math.max(0.3, z));
  zoomLevel.textContent = Math.round(state.zoom * 100) + "%";
  applyZoom();
}
function fitZoom() {
  if (!previewScroll.clientWidth) return;
  const pad = window.innerWidth <= 820 ? 20 : 60;
  const avail = Math.max(200, previewScroll.clientWidth - pad);
  const w = preview.offsetWidth || 794;
  setZoom(Math.min(1.2, avail / w));
}

/* ============================================================
   Template gallery
   ============================================================ */
function thumbHTML(tpl) {
  const prof = getProfile(cur().profile);
  return `<div class="tpl-thumb"><div class="mini">${renderResume(data, tpl, new Set(prof.sections), prof.titles || null)}</div></div>`;
}

function templateCardHTML(t) {
  let preview;
  try {
    preview = thumbHTML(t);
  } catch (error) {
    console.error(`Unable to render design preview: ${t.id}`, error);
    preview = `<div class="tpl-preview-error">Preview unavailable</div>`;
  }
  const current = t.id === cur().templateId;
  return `<div class="tpl-card ${current ? "active" : ""}" data-tpl="${t.id}">
    ${current ? `<span class="tpl-current">Current</span>` : ""}
    ${t.category === "3D" ? `<span class="tpl-badge-3d">3D</span>` : ""}
    ${preview}
    <div class="tpl-meta"><div class="nm">${esc(t.name)}</div><div class="cat">${esc(t.category)}</div></div>
  </div>`;
}

function appendGalleryBatch(buildId) {
  if (buildId !== galleryBuildId || galleryIndex >= galleryItems.length) return;
  const batch = galleryItems.slice(galleryIndex, galleryIndex + GALLERY_BATCH_SIZE);
  const html = batch.map(templateCardHTML).join("");
  const status = tplGrid.querySelector(".tpl-load-more");
  if (status) status.insertAdjacentHTML("beforebegin", html);
  else tplGrid.insertAdjacentHTML("beforeend", html);
  galleryIndex += batch.length;

  const remaining = galleryItems.length - galleryIndex;
  if (!remaining) {
    status?.remove();
  } else if (status) {
    status.textContent = `Scroll down to load more designs (${remaining} remaining)`;
  } else {
    tplGrid.insertAdjacentHTML(
      "beforeend",
      `<div class="tpl-load-more" role="status">Scroll down to load more designs (${remaining} remaining)</div>`
    );
  }
}

function buildGallery() {
  const buildId = ++galleryBuildId;
  const q = tplSearch.value.trim().toLowerCase();
  galleryItems = TEMPLATES.filter(
    (t) =>
      (galleryCat === "All" || t.category === galleryCat) &&
      (!q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
  );
  galleryIndex = 0;
  tplGrid.innerHTML = "";
  tplGrid.scrollTop = 0;
  if (!galleryItems.length) {
    tplGrid.innerHTML = `<div class="tpl-empty">No designs found. Try another search or category.</div>`;
    return;
  }
  appendGalleryBatch(buildId);
}

function buildCategoryChips() {
  tplCategories.innerHTML = CATEGORIES.map(
    (c) => `<button class="chip ${c === galleryCat ? "active" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
}

function openGallery() {
  tplCount.textContent = TEMPLATES.length;
  buildCategoryChips();
  buildGallery();
  templateModal.classList.add("open");
  templateModal.setAttribute("aria-hidden", "false");
}
function closeGallery() {
  templateModal.classList.remove("open");
  templateModal.setAttribute("aria-hidden", "true");
}

/* ---------------- Level / onboarding ---------------- */
function openLevelModal() {
  levelGrid.innerHTML = PROFILES.filter((p) => p.key !== "all")
    .map(
      (p) => `<div class="level-card" data-level="${p.key}">
        <div class="lv-name">${esc(p.name)}</div>
        <div class="lv-desc">${esc(p.desc)}</div>
      </div>`
    )
    .join("");
  levelModal.classList.add("open");
  levelModal.setAttribute("aria-hidden", "false");
}
function closeLevelModal() {
  levelModal.classList.remove("open");
  levelModal.setAttribute("aria-hidden", "true");
}

function selectTemplate(id) {
  cur().templateId = id;
  renderPreview();
  saveStore();
}

function stepTemplate(dir) {
  const i = TEMPLATES.findIndex((t) => t.id === cur().templateId);
  const n = (i + dir + TEMPLATES.length) % TEMPLATES.length;
  selectTemplate(TEMPLATES[n].id);
}

/* ============================================================
   Resume management
   ============================================================ */
function newResume() {
  if (!confirm("Start fresh? This will clear the current resume.")) return;
  cur().data = clone(EMPTY_RESUME);
  data = cur().data;
  updateCurrentName();
  renderForm();
  renderPreview();
  saveStore();
  refreshResumeSelect();
  toast("Resume cleared — start fresh");
}

function exportJSON() {
  updateCurrentName();
  const payload = { name: cur().name, templateId: cur().templateId, data };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = (cur().name || "resume").replace(/[^\w]+/g, "_") + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Exported JSON");
}

function importJSON(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const obj = JSON.parse(reader.result);
      const id = "r" + Date.now();
      store.resumes[id] = {
        id,
        name: obj.name || "Imported Resume",
        data: normalize(obj.data || obj),
        templateId: obj.templateId || cur().templateId
      };
      saveStore();
      setCurrent(id);
      toast("Resume imported");
    } catch (e) {
      toast("Invalid JSON file");
    }
  };
  reader.readAsText(file);
}

let html2pdfPromise = null;
function loadHtml2Pdf() {
  if (window.html2pdf) return Promise.resolve(window.html2pdf);
  if (html2pdfPromise) return html2pdfPromise;
  html2pdfPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src*="html2pdf"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(window.html2pdf));
      existing.addEventListener("error", () => reject(new Error("Failed to load html2pdf")));
      setTimeout(() => (window.html2pdf ? resolve(window.html2pdf) : reject(new Error("Timeout"))), 6000);
      return;
    }
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    s.onload = () => resolve(window.html2pdf);
    s.onerror = () => reject(new Error("Failed to load html2pdf"));
    document.head.appendChild(s);
  });
  return html2pdfPromise;
}

function runPrintPDF() {
  const tpl = getTpl(cur().templateId);
  const prof = getProfile(cur().profile);
  const prevTitle = document.title;
  const cleanName = (data.personal.fullName || cur().name || "Resume").trim();
  document.title = cleanName || "Resume";
  // render exactly like the preview (same profile sections + titles)
  const html = renderResume(data, tpl, new Set(prof.sections), prof.titles || null);
  printArea.innerHTML = `<table class="print-sheet">
    <thead><tr><td class="print-pad-y"></td></tr></thead>
    <tbody><tr><td class="print-pad-x">${html}</td></tr></tbody>
    <tfoot><tr><td class="print-pad-y"></td></tr></tfoot>
  </table>`;
  const restore = () => { document.title = prevTitle; };
  window.addEventListener("afterprint", restore, { once: true });
  // Call window.print() synchronously inside the click handler so mobile/iOS browsers allow it.
  window.print();
  setTimeout(restore, 1000);
}

async function downloadMobilePDF() {
  const overlay = $("pdfLoading");
  let stage = null;
  if (overlay) {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
  }
  try {
    const h2p = await loadHtml2Pdf();
    if (!h2p) throw new Error("html2pdf unavailable");

    const tpl = getTpl(cur().templateId);
    const prof = getProfile(cur().profile);
    const cleanName = (data.personal.fullName || cur().name || "Resume").trim().replace(/[^\w\- ]+/g, "").replace(/\s+/g, "_") || "Resume";
    const html = renderResume(data, tpl, new Set(prof.sections), prof.titles || null);

    stage = document.createElement("div");
    stage.className = "pdf-render-stage";
    stage.innerHTML = html;
    document.body.appendChild(stage);

    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]);
    }
    const imgs = Array.from(stage.querySelectorAll("img"));
    if (imgs.length) {
      await Promise.race([
        Promise.all(imgs.map((img) => img.complete ? null : new Promise((r) => { img.onload = r; img.onerror = r; }))),
        new Promise((r) => setTimeout(r, 1200))
      ]);
    }

    const target = stage.querySelector(".resume") || stage;
    await h2p().set({
      margin: 0,
      filename: cleanName + ".pdf",
      image: { type: "jpeg", quality: 0.96 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        scrollX: 0,
        scrollY: 0,
        windowWidth: 794
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"] }
    }).from(target).save();

    toast("PDF downloaded");
  } catch (err) {
    console.error("Mobile PDF download fallback:", err);
    if (overlay) {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
    }
    if (stage) { stage.remove(); stage = null; }
    runPrintPDF();
    return;
  } finally {
    if (stage) stage.remove();
    if (overlay) {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
    }
  }
}

function downloadPDF() {
  if (window.innerWidth <= 820) {
    downloadMobilePDF();
    return;
  }
  runPrintPDF();
}

let toastTimer = null;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

/* ============================================================
   Events
   ============================================================ */
function bind() {
  // live edit
  document.addEventListener("input", (e) => {
    const el = e.target.closest("[data-field]");
    if (!el) return;
    const secEl = el.closest("[data-sec]");
    if (!secEl) return;
    const secKey = secEl.dataset.sec;
    const field = el.dataset.field;
    if (secKey === "personal") {
      data.personal[field] = el.value;
    } else {
      const idx = +el.closest("[data-index]").dataset.index;
      data[secKey][idx][field] = el.value;
    }
    schedulePreview();
    autoSave();
  });

  document.addEventListener("change", (e) => {
    const toggle = e.target.closest("[data-bold-field]");
    if (!toggle) return;
    const secEl = toggle.closest(".fs[data-sec]");
    if (!secEl) return;
    const secKey = secEl.dataset.sec;
    const itemEl = toggle.closest("[data-index]");
    const owner = secKey === "personal" ? data.personal : data[secKey][+itemEl.dataset.index];
    owner._bold = owner._bold || {};
    owner._bold[toggle.dataset.boldField] = toggle.checked;
    renderPreview();
    autoSave();
  });

  // add / remove / collapse
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const key = addBtn.dataset.add;
      data[key].push({});
      refreshSection(key);
      schedulePreview();
      autoSave();
      return;
    }
    const delBtn = e.target.closest("[data-del]");
    if (delBtn) {
      const key = delBtn.dataset.del;
      data[key].splice(+delBtn.dataset.index, 1);
      refreshSection(key);
      schedulePreview();
      autoSave();
      return;
    }
    const head = e.target.closest(".fs-head");
    if (head) { head.parentElement.classList.toggle("collapsed"); return; }
  }, true);

  const isMobile = () => window.innerWidth <= 820;
  const headerActions = $("headerActions");
  const mobileMenuBackdrop = $("mobileMenuBackdrop");
  const mobileMenuBtn = $("mobileMenuBtn");

  function closeMobileMenu() {
    headerActions?.classList.remove("open");
    mobileMenuBackdrop?.classList.remove("open");
    mobileMenuBackdrop?.setAttribute("aria-hidden", "true");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
  }
  function openMobileMenu() {
    headerActions?.classList.add("open");
    mobileMenuBackdrop?.classList.add("open");
    mobileMenuBackdrop?.setAttribute("aria-hidden", "false");
    mobileMenuBtn?.setAttribute("aria-expanded", "true");
  }
  function setMobileTab(tab) {
    closeMobileMenu();
    if (tab === "edit") {
      document.body.classList.remove("mobile-preview-mode");
      $("navEditBtn")?.classList.add("active");
      $("navPreviewBtn")?.classList.remove("active");
    } else if (tab === "preview") {
      document.body.classList.add("mobile-preview-mode");
      $("navPreviewBtn")?.classList.add("active");
      $("navEditBtn")?.classList.remove("active");
      requestAnimationFrame(() => {
        renderPreview();
        fitZoom();
      });
    } else if (tab === "designs") {
      openGallery();
    } else if (tab === "pdf") {
      downloadPDF();
    }
  }

  mobileMenuBtn?.addEventListener("click", () => {
    if (headerActions?.classList.contains("open")) closeMobileMenu();
    else openMobileMenu();
  });
  $("mobileMenuClose")?.addEventListener("click", closeMobileMenu);
  mobileMenuBackdrop?.addEventListener("click", closeMobileMenu);
  $("mobileQuickSaveBtn")?.addEventListener("click", () => {
    updateCurrentName(); saveStore(); refreshResumeSelect(); toast("Saved");
  });
  $("mobileToPreviewBtn")?.addEventListener("click", () => setMobileTab("preview"));
  document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => setMobileTab(btn.dataset.mobileTab));
  });

  // gallery
  $("templateBtn").addEventListener("click", () => { closeMobileMenu(); openGallery(); });
  tplGrid.addEventListener("scroll", () => {
    if (tplGrid.scrollTop + tplGrid.clientHeight >= tplGrid.scrollHeight - 220) {
      appendGalleryBatch(galleryBuildId);
    }
  });
  templateModal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) { closeGallery(); return; }
    const chip = e.target.closest("[data-cat]");
    if (chip) { galleryCat = chip.dataset.cat; buildCategoryChips(); buildGallery(); return; }
    const card = e.target.closest("[data-tpl]");
    if (card) {
      const id = card.dataset.tpl;
      selectTemplate(id);
      closeGallery();
      if (isMobile()) setMobileTab("preview");
      toast("Design applied");
    }
  });
  tplSearch.addEventListener("input", buildGallery);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeGallery();
      closeMobileMenu();
    }
  });

  // education level
  profileSelect.addEventListener("change", () => { setProfile(profileSelect.value); closeMobileMenu(); });
  levelModal.addEventListener("click", (e) => {
    const card = e.target.closest("[data-level]");
    if (card) {
      setProfile(card.dataset.level, { loadSample: true, pickTemplate: true });
      closeLevelModal();
      toast("Your resume is ready \u2014 just edit the details");
    }
  });
  levelBlank.addEventListener("click", () => {
    setProfile("all", { clear: true });
    closeLevelModal();
    toast("Blank resume ready");
  });

  // toolbar
  $("prevTpl").addEventListener("click", () => stepTemplate(-1));
  $("nextTpl").addEventListener("click", () => stepTemplate(1));
  $("view3dBtn").addEventListener("click", toggle3dView);
  previewScroll.addEventListener("mousemove", (e) => {
    if (!state.view3d) return;
    const rect = previewScroll.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    state.ry = nx * 8;
    state.rx = -ny * 6;
    applyZoom();
  });
  previewScroll.addEventListener("mouseleave", () => {
    if (!state.view3d) return;
    state.rx = 3;
    state.ry = -4;
    applyZoom();
  });
  $("zoomIn").addEventListener("click", () => setZoom(state.zoom + 0.1));
  $("zoomOut").addEventListener("click", () => setZoom(state.zoom - 0.1));
  $("fitBtn").addEventListener("click", fitZoom);
  $("downloadBtn").addEventListener("click", () => { closeMobileMenu(); downloadPDF(); });
  $("exportBtn").addEventListener("click", () => { closeMobileMenu(); exportJSON(); });
  $("importBtn").addEventListener("click", () => { closeMobileMenu(); $("importFile").click(); });
  $("importFile").addEventListener("change", (e) => {
    if (e.target.files[0]) importJSON(e.target.files[0]);
    e.target.value = "";
  });
  $("newResumeBtn").addEventListener("click", () => { closeMobileMenu(); newResume(); });
  $("saveBtn").addEventListener("click", () => { updateCurrentName(); saveStore(); refreshResumeSelect(); closeMobileMenu(); toast("Saved"); });
  resumeSelect.addEventListener("change", () => { saveStore(); setCurrent(resumeSelect.value); closeMobileMenu(); });
  $("collapseEditor").addEventListener("click", () => {
    editorPane.classList.toggle("collapsed");
    setTimeout(applyZoom, 260);
  });

  // resizable editor
  const handle = $("dragHandle");
  let dragging = false;
  handle.addEventListener("mousedown", () => { dragging = true; handle.classList.add("active"); document.body.style.cursor = "col-resize"; });
  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    const w = Math.min(720, Math.max(300, e.clientX));
    editorPane.style.width = w + "px";
  });
  window.addEventListener("mouseup", () => { if (dragging) { dragging = false; handle.classList.remove("active"); document.body.style.cursor = ""; applyZoom(); } });
  window.addEventListener("resize", () => {
    if (!isMobile()) closeMobileMenu();
    if (isMobile() && document.body.classList.contains("mobile-preview-mode")) fitZoom();
    else applyZoom();
  });
}

/* ============================================================
   Init
   ============================================================ */
function init() {
  const saved = loadStore();
  if (saved && saved.resumes && Object.keys(saved.resumes).length) {
    store = saved;
    // keep only one resume — prefer one with a real name, else current/first
    const ids = Object.keys(store.resumes);
    const withName = ids.find((id) => {
      const n = (store.resumes[id].data && store.resumes[id].data.personal && store.resumes[id].data.personal.fullName) || "";
      return n.trim().length > 0;
    });
    const keepId = withName || (store.resumes[store.currentId] ? store.currentId : ids[0]);
    const kept = store.resumes[keepId];
    store.resumes = { [keepId]: kept };
    store.currentId = keepId;
  } else {
    const id = "r1";
    store = { currentId: id, resumes: {} };
    store.resumes[id] = { id, name: "My Resume", data: clone(SAMPLE_RESUME), templateId: "classic-navy" };
  }
  if (!store.resumes[store.currentId]) store.currentId = Object.keys(store.resumes)[0];
  const r = cur();
  r.data = normalize(r.data);
  data = r.data;
  if (!r.templateId) r.templateId = "classic-navy";

  $("templateBtn").textContent = `Designs (${TEMPLATES.length})`;
  renderForm();
  refreshResumeSelect();
  refreshProfileSelect();
  renderPreview();
  bind();
  if (!cur().profile) openLevelModal();
  setTimeout(fitZoom, 80);
}

document.addEventListener("DOMContentLoaded", init);
