/* ============================================================
   Resume Studio — Template engine
   24 base layouts  x  12 colour themes  =  288 designs
   ============================================================ */

/* ---------------- helpers ---------------- */
const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

const has = (v) => v != null && String(v).trim() !== "";

const lines = (t) =>
  String(t || "")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

const commaList = (t) =>
  String(t || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

const validItems = (arr) =>
  (arr || []).filter((o) => o && Object.entries(o).some(([k, v]) => k !== "_bold" && has(v)));

function fieldText(owner, key, value, defaultBold = false) {
  if (!has(value)) return "";
  const bold = owner && owner._bold && Object.prototype.hasOwnProperty.call(owner._bold, key)
    ? owner._bold[key] === true
    : defaultBold;
  return `<span class="r-field-text ${bold ? "bold-on" : "bold-off"}">${esc(value)}</span>`;
}

/* deterministic 72–96% width for infographic skill bars */
function skillWidth(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 97;
  return 72 + (h % 25);
}

/* ---------------- themes (colour + font) ---------------- */
const THEMES = [
  { key: "navy",     name: "Navy",     accent: "#2b4c8c", soft: "#e7eefb", sidebar: "#223c6e", font: "Arial, Helvetica, sans-serif" },
  { key: "teal",     name: "Teal",     accent: "#0f766e", soft: "#e2f5f2", sidebar: "#0b5d56", font: "Arial, Helvetica, sans-serif" },
  { key: "burgundy", name: "Burgundy", accent: "#8a1f3d", soft: "#fbe6ec", sidebar: "#6f1730", font: "Georgia, 'Times New Roman', serif" },
  { key: "forest",   name: "Forest",   accent: "#2f6b3d", soft: "#e6f3e9", sidebar: "#275230", font: "Arial, Helvetica, sans-serif" },
  { key: "slate",    name: "Slate",    accent: "#3b4a63", soft: "#eaedf3", sidebar: "#2c374a", font: "Arial, Helvetica, sans-serif" },
  { key: "indigo",   name: "Indigo",   accent: "#4338ca", soft: "#e9e7fc", sidebar: "#3328a8", font: "Arial, Helvetica, sans-serif" },
  { key: "charcoal", name: "Charcoal", accent: "#111827", soft: "#e8eaed", sidebar: "#0b0f18", font: "Georgia, 'Times New Roman', serif" },
  { key: "gold",     name: "Gold",     accent: "#a0762b", soft: "#f6efe0", sidebar: "#7d5c1f", font: "'Times New Roman', Georgia, serif" },
  { key: "ruby",     name: "Ruby",     accent: "#c2255c", soft: "#fce4ee", sidebar: "#96204a", font: "Arial, Helvetica, sans-serif" },
  { key: "sky",      name: "Sky",      accent: "#0b7285", soft: "#e0f2f5", sidebar: "#075c69", font: "Arial, Helvetica, sans-serif" },
  { key: "violet",   name: "Violet",   accent: "#6d28d9", soft: "#ede9fe", sidebar: "#4c1d95", font: "Arial, Helvetica, sans-serif" },
  { key: "coral",    name: "Coral",    accent: "#d9480f", soft: "#fff0eb", sidebar: "#9c2f06", font: "Arial, Helvetica, sans-serif" }
];

/* ---------------- contact ---------------- */
function contactHTML(p) {
  const out = [];
  if (has(p.email))    out.push(`<span><b class="ico">&#9993;</b>${fieldText(p, "email", p.email)}</span>`);
  if (has(p.phone))    out.push(`<span><b class="ico">&#9742;</b>${fieldText(p, "phone", p.phone)}</span>`);
  if (has(p.location)) out.push(`<span><b class="ico">&#8962;</b>${fieldText(p, "location", p.location)}</span>`);
  if (has(p.linkedin)) out.push(`<span><b class="ico">in</b>${fieldText(p, "linkedin", p.linkedin)}</span>`);
  if (has(p.github))   out.push(`<span><b class="ico">gh</b>${fieldText(p, "github", p.github)}</span>`);
  if (has(p.website))  out.push(`<span><b class="ico">&#8599;</b>${fieldText(p, "website", p.website)}</span>`);
  return out.join("");
}

function nameBlock(p) {
  return (
    (has(p.fullName) ? `<h1 class="r-name">${fieldText(p, "fullName", p.fullName, true)}</h1>` : "") +
    (has(p.jobTitle) ? `<div class="r-role">${fieldText(p, "jobTitle", p.jobTitle, true)}</div>` : "")
  );
}

function avatarBadge(p, extraClass = "") {
  if (has(p.photo)) return `<img class="hdr-photo ${extraClass}" src="${esc(p.photo)}" alt="">`;
  const ch = esc((p.fullName || "?").trim().charAt(0).toUpperCase());
  return `<div class="hdr-photo hdr-initial ${extraClass}">${ch}</div>`;
}

/* ---------------- section builders ---------------- */
function secTitle(text, style) {
  const map = {
    line: "st-line", bar: "st-bar", boxed: "st-boxed",
    center: "st-center", plain: "st-plain", under: "st-under",
    pill3d: "st-pill3d", extrude: "st-extrude", tech: "st-tech"
  };
  return `<h3 class="r-sec-title ${map[style] || "st-line"}">${esc(text)}</h3>`;
}

function section(title, style, body) {
  if (!body) return "";
  return `<div class="r-section">${secTitle(title, style)}${body}</div>`;
}

function experienceBody(items) {
  return items
    .map((it) => {
      const meta = [it.start, it.end].filter(has).join(" \u2013 ");
      const bl = lines(it.bullets);
      return `<div class="r-item">
        <div class="r-item-top">
          <div>
            <div class="r-item-title">${fieldText(it, "role", it.role, true)}</div>
            <div class="r-item-sub">${fieldText(it, "company", it.company)}${has(it.location) ? ` \u00b7 ${fieldText(it, "location", it.location)}` : ""}</div>
          </div>
          ${has(meta) ? `<div class="r-item-meta">${[it.start, it.end].filter(has).map((v, n) => `${n ? " \u2013 " : ""}${fieldText(it, n ? "end" : "start", v)}`).join("")}</div>` : ""}
        </div>
        ${bl.length ? `<ul class="r-bullets">${bl.map((b) => `<li>${fieldText(it, "bullets", b)}</li>`).join("")}</ul>` : ""}
      </div>`;
    })
    .join("");
}

function educationBody(items) {
  return items
    .map((it) => {
      const meta = [it.start, it.end].filter(has).join(" \u2013 ");
      return `<div class="r-item">
        <div class="r-item-top">
          <div>
            <div class="r-item-title">${fieldText(it, "degree", it.degree, true)}</div>
            <div class="r-item-sub">${fieldText(it, "school", it.school)}${has(it.location) ? ` \u00b7 ${fieldText(it, "location", it.location)}` : ""}</div>
          </div>
          <div class="r-item-meta">${[it.start, it.end].filter(has).map((v, n) => `${n ? " \u2013 " : ""}${fieldText(it, n ? "end" : "start", v)}`).join("")}</div>
        </div>
        ${has(it.score) ? `<div class="r-item-desc"><b>Grade:</b> ${fieldText(it, "score", it.score)}</div>` : ""}
        ${has(it.details) ? `<div class="r-item-desc">${fieldText(it, "details", it.details)}</div>` : ""}
      </div>`;
    })
    .join("");
}

function projectsBody(items, opts = {}) {
  const render = (it) => `<div class="${opts.cards ? "r-card" : "r-item"}">
      <div class="r-item-top">
        <div class="r-item-title">${fieldText(it, "name", it.name, true)}</div>
        ${has(it.link) ? `<div class="r-item-meta">${fieldText(it, "link", it.link)}</div>` : ""}
      </div>
      ${has(it.tech) ? `<div class="r-tags"><b>Tech:</b> ${fieldText(it, "tech", it.tech)}</div>` : ""}
      ${has(it.description) ? `<div class="r-item-desc">${fieldText(it, "description", it.description)}</div>` : ""}
    </div>`;
  return opts.cards ? `<div class="r-cards">${items.map(render).join("")}</div>` : items.map(render).join("");
}

function skillsBody(items, style) {
  if (style === "chips" || style === "chips3d") {
    const all = items.flatMap((s) => commaList(s.items).map((x) => fieldText(s, "items", x)));
    const cls = style === "chips3d" ? "r-chip r-chip-3d" : "r-chip";
    return `<div class="r-chips">${all.map((x) => `<span class="${cls}">${x}</span>`).join("")}</div>`;
  }
  if (style === "bars" || style === "bars3d") {
    const rowCls = style === "bars3d" ? "r-skillrow r-skillrow-3d" : "r-skillrow";
    return items
      .map((s) => {
        const list = commaList(s.items);
        return `<div class="r-skillgroup">
          ${has(s.category) ? `<div class="r-skills-cat">${fieldText(s, "category", s.category, true)}</div>` : ""}
          ${list.map((x) => `<div class="${rowCls}"><span>${fieldText(s, "items", x)}</span><i style="--pct:${skillWidth(x)}%"></i></div>`).join("")}
        </div>`;
      })
      .join("");
  }
  return items
    .map(
      (s) =>
        `<div class="r-skills-line">${has(s.category) ? `<b>${fieldText(s, "category", s.category, true)}:</b> ` : ""}${fieldText(s, "items", s.items)}`
        + `</div>`
    )
    .join("");
}

function pubsBody(items) {
  return items
    .map(
      (p, i) =>
        `<div class="r-pub" data-n="${i + 1}.">
          <span class="t">${fieldText(p, "title", p.title, true)}</span>${has(p.authors) ? " \u2014 " + fieldText(p, "authors", p.authors) : ""}
          ${has(p.venue) || has(p.year) ? `<span class="v"> ${fieldText(p, "venue", p.venue)}${has(p.year) ? `, ${fieldText(p, "year", p.year)}` : ""}</span>` : ""}
          ${has(p.link) ? ` <span class="v">${fieldText(p, "link", p.link)}</span>` : ""}
        </div>`
    )
    .join("");
}

function researchBody(items) {
  return items
    .map(
      (it) => `<div class="r-item">
        <div class="r-item-top">
          <div class="r-item-title">${fieldText(it, "topic", it.topic, true)}</div>
          ${has(it.institution) ? `<div class="r-item-meta">${fieldText(it, "institution", it.institution)}</div>` : ""}
        </div>
        ${has(it.description) ? `<div class="r-item-desc">${fieldText(it, "description", it.description)}</div>` : ""}
      </div>`
    )
    .join("");
}

function certsBody(items) {
  return items
    .map(
      (it) => `<div class="r-item">
        <div class="r-item-top">
          <div class="r-item-title">${fieldText(it, "name", it.name, true)}</div>
          ${has(it.year) ? `<div class="r-item-meta">${fieldText(it, "year", it.year)}</div>` : ""}
        </div>
        ${has(it.issuer) ? `<div class="r-item-sub">${fieldText(it, "issuer", it.issuer)}</div>` : ""}
      </div>`
    )
    .join("");
}

function awardsBody(items) {
  return items
    .map(
      (it) => `<div class="r-item">
        <div class="r-item-top">
          <div class="r-item-title">${fieldText(it, "title", it.title, true)}</div>
          ${has(it.year) ? `<div class="r-item-meta">${fieldText(it, "year", it.year)}</div>` : ""}
        </div>
        ${has(it.description) ? `<div class="r-item-desc">${fieldText(it, "description", it.description)}</div>` : ""}
      </div>`
    )
    .join("");
}

function languagesBody(items, style) {
  if (style === "chips" || style === "chips3d") {
    const cls = style === "chips3d" ? "r-chip r-chip-3d" : "r-chip";
    return `<div class="r-chips">${items
      .map((l) => `<span class="${cls}">${fieldText(l, "name", l.name, true)}${has(l.level) ? " \u00b7 " + fieldText(l, "level", l.level) : ""}</span>`)
      .join("")}</div>`;
  }
  return items
    .map((l) => `<div class="r-skills-line"><b>${fieldText(l, "name", l.name, true)}</b>${has(l.level) ? " \u2014 " + fieldText(l, "level", l.level) : ""}</div>`)
    .join("");
}

function interestsBody(items, style) {
  if (style === "chips" || style === "chips3d") {
    const cls = style === "chips3d" ? "r-chip r-chip-3d" : "r-chip";
    return `<div class="r-chips">${items.map((i) => `<span class="${cls}">${fieldText(i, "name", i.name)}</span>`).join("")}</div>`;
  }
  return items.map((i) => `<span class="r-skills-line">${fieldText(i, "name", i.name)}</span>`).join(", ");
}

/* ---------------- declaration (always at the end) ---------------- */
function declarationHTML(data, opts) {
  const p = data.personal || {};
  if (!has(p.declaration)) return "";
  const style = (opts && opts.titleStyle) || "line";
  const place = has(p.declarationPlace) ? p.declarationPlace : p.location;
  const date = p.declarationDate;
  return `<div class="r-section r-declaration">
    ${secTitle("Declaration", style)}
    <p class="r-decl-text">${fieldText(p, "declaration", p.declaration)}</p>
    <div class="r-decl-bottom">
      <div class="r-decl-left">
        ${has(place) ? `<div><b>Place:</b> ${fieldText(p, has(p.declarationPlace) ? "declarationPlace" : "location", place)}</div>` : ""}
        ${has(date) ? `<div><b>Date:</b> ${fieldText(p, "declarationDate", date)}</div>` : ""}
      </div>
      <div class="r-decl-right">
        <div class="r-decl-signline"></div>
        <div class="r-decl-name">${fieldText(p, "fullName", p.fullName, true)}</div>
        <div class="r-decl-cap">Signature</div>
      </div>
    </div>
  </div>`;
}

/* ---------------- section dispatcher ---------------- */
const DEFAULT_TITLES = {
  summary: "Profile",
  experience: "Work Experience",
  education: "Education",
  projects: "Projects",
  skills: "Skills",
  publications: "Publications",
  research: "Research Experience",
  certifications: "Certifications",
  awards: "Awards & Honours",
  languages: "Languages",
  interests: "Interests",
  contact: "Contact"
};

/* Active section filter + title overrides (set per render by renderResume) */
let CURRENT_ALLOWED = null;
let CURRENT_TITLES = null;

function buildSectionByKey(key, data, opts) {
  if (CURRENT_ALLOWED && key !== "contact" && key !== "declaration" && !CURRENT_ALLOWED.has(key)) return "";
  const t = opts.titles || {};
  const style = opts.titleStyle || "line";
  const T = (k) => t[k] || (CURRENT_TITLES && CURRENT_TITLES[k]) || DEFAULT_TITLES[k];
  const p = data.personal || {};
  const skillStyle = opts.skillStyle || "lines";

  switch (key) {
    case "contact":
      return section(T("contact"), style, `<div class="r-contact">${contactHTML(p)}</div>`);
    case "declaration":
      return declarationHTML(data, opts);
    case "summary":
      if (!has(p.summary)) return "";
      return section(
        T("summary"),
        style,
        `<div class="r-summary ${opts.summaryBoxed ? "r-summary-boxed" : ""}">${fieldText(p, "summary", p.summary)}</div>`
      );
    case "experience": {
      const a = validItems(data.experience);
      return a.length ? section(T("experience"), style, experienceBody(a)) : "";
    }
    case "education": {
      const a = validItems(data.education);
      return a.length ? section(T("education"), style, educationBody(a)) : "";
    }
    case "projects": {
      const a = validItems(data.projects);
      return a.length ? section(T("projects"), style, projectsBody(a, opts)) : "";
    }
    case "skills": {
      const a = validItems(data.skills);
      return a.length ? section(T("skills"), style, skillsBody(a, skillStyle)) : "";
    }
    case "publications": {
      const a = validItems(data.publications);
      return a.length ? section(T("publications"), style, pubsBody(a)) : "";
    }
    case "research": {
      const a = validItems(data.research);
      return a.length ? section(T("research"), style, researchBody(a)) : "";
    }
    case "certifications": {
      const a = validItems(data.certifications);
      return a.length ? section(T("certifications"), style, certsBody(a)) : "";
    }
    case "awards": {
      const a = validItems(data.awards);
      return a.length ? section(T("awards"), style, awardsBody(a)) : "";
    }
    case "languages": {
      const a = validItems(data.languages);
      return a.length ? section(T("languages"), style, languagesBody(a, skillStyle)) : "";
    }
    case "interests": {
      const a = validItems(data.interests);
      return a.length ? section(T("interests"), style, interestsBody(a, skillStyle)) : "";
    }
  }
  return "";
}

function renderOrder(order, data, opts) {
  return order.map((k) => buildSectionByKey(k, data, opts)).filter(Boolean).join("");
}

const DEFAULT_ORDER = [
  "summary", "experience", "education", "projects", "publications",
  "research", "skills", "certifications", "awards", "languages", "interests", "declaration"
];

/* ---------------- layouts ---------------- */
const LAYOUTS = [
  {
    id: "classic",
    name: "Classic",
    category: "Classic",
    build(data) {
      const p = data.personal || {};
      const head = has(p.photo)
        ? `<div class="hdr-flex"><div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
             <img class="hdr-photo" src="${esc(p.photo)}" alt=""></div>`
        : `${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div>`;
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        ${renderOrder(DEFAULT_ORDER, data, { titleStyle: "line" })}
      </div>`;
    }
  },

  {
    id: "banner",
    name: "Banner",
    category: "Modern",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-banner">
        ${has(p.photo) ? `<div class="hdr-flex"><div style="flex:1">${nameBlock(p)}</div><img class="hdr-photo" src="${esc(p.photo)}" alt=""></div>` : nameBlock(p)}
        <div class="r-contact">${contactHTML(p)}</div>
      </div>`;
      return `<div class="r-page noPad">
        ${head}
        <div class="r-pageInner">
          ${renderOrder(DEFAULT_ORDER, data, { titleStyle: "boxed" })}
        </div>
      </div>`;
    }
  },

  {
    id: "sidebar-left",
    name: "Left Sidebar",
    category: "Two-Column",
    build(data) {
      const p = data.personal || {};
      const sideHead = `<div class="side-name">
        ${has(p.photo) ? `<img class="hdr-photo" src="${esc(p.photo)}" alt="" style="margin:0 auto 12px;display:block">` : ""}
        ${nameBlock(p)}<div class="hdr-rule" style="margin-left:auto;margin-right:auto"></div>
      </div>`;
      const sideSecs = ["contact", "skills", "languages", "certifications", "interests"];
      const mainSecs = ["summary", "experience", "education", "projects", "publications", "research", "awards", "declaration"];
      return `<div class="r-cols side-left">
        <aside class="r-sidebar">
          ${sideHead}
          ${renderOrder(sideSecs, data, { titleStyle: "line", skillStyle: "lines", titles: { contact: "Get in Touch" } })}
        </aside>
        <div class="r-main">
          ${renderOrder(mainSecs, data, { titleStyle: "bar" })}
        </div>
      </div>`;
    }
  },

  {
    id: "sidebar-right",
    name: "Right Sidebar",
    category: "Two-Column",
    build(data) {
      const p = data.personal || {};
      const head = `${nameBlock(p)}<div class="hdr-rule"></div><div class="r-contact" style="margin-top:10px">${contactHTML(p)}</div>`;
      const sideSecs = ["skills", "languages", "certifications", "awards", "interests"];
      const mainSecs = ["summary", "experience", "education", "projects", "publications", "research", "declaration"];
      return `<div class="r-cols side-right">
        <aside class="r-sidebar">
          <h3 class="r-sec-title st-line">Skills &amp; More</h3>
          ${renderOrder(sideSecs, data, { titleStyle: "line", skillStyle: "chips" })}
        </aside>
        <div class="r-main">
          <div class="r-header">${head}</div>
          ${renderOrder(mainSecs, data, { titleStyle: "bar" })}
        </div>
      </div>`;
    }
  },

  {
    id: "timeline",
    name: "Timeline",
    category: "Modern",
    build(data) {
      const p = data.personal || {};
      const head = `${nameBlock(p)}<div class="hdr-rule"></div><div class="r-contact" style="margin-top:10px">${contactHTML(p)}</div>`;
      const exp = validItems(data.experience);
      const edu = validItems(data.education);
      const pre = renderOrder(["summary"], data, { titleStyle: "bar" });
      const expSec = exp.length ? section("Experience Timeline", "bar", `<div class="r-timeline">${experienceBody(exp)}</div>`) : "";
      const eduSec = edu.length ? section("Education Timeline", "bar", `<div class="r-timeline">${educationBody(edu)}</div>`) : "";
      const rest = renderOrder(["projects", "publications", "research", "skills", "certifications", "awards", "languages", "interests", "declaration"], data, { titleStyle: "bar" });
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        ${pre}${expSec}${eduSec}${rest}
      </div>`;
    }
  },

  {
    id: "minimal",
    name: "Minimal",
    category: "Minimal",
    build(data) {
      const p = data.personal || {};
      const head = `${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div>`;
      return `<div class="r-page">
        <div class="r-header hdr-center">${head}</div>
        ${renderOrder(DEFAULT_ORDER, data, { titleStyle: "plain", skillStyle: "chips" })}
      </div>`;
    }
  },

  {
    id: "executive",
    name: "Executive",
    category: "Executive",
    build(data) {
      const p = data.personal || {};
      const head = has(p.photo)
        ? `<div class="hdr-flex"><img class="hdr-photo r-photo-sq" src="${esc(p.photo)}" alt="">
             <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div></div>`
        : `${nameBlock(p)}<div class="hdr-rule"></div><div class="r-contact" style="margin-top:9px">${contactHTML(p)}</div>`;
      const order = ["summary", "experience", "projects", "education", "skills", "certifications", "publications", "awards", "languages", "interests", "declaration"];
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        ${renderOrder(order, data, { titleStyle: "line", summaryBoxed: true })}
      </div>`;
    }
  },

  {
    id: "academic",
    name: "Academic",
    category: "Academic",
    build(data) {
      const p = data.personal || {};
      const head = `${nameBlock(p)}<div class="hdr-rule" style="margin-left:auto;margin-right:auto"></div><div class="r-contact" style="margin-top:10px">${contactHTML(p)}</div>`;
      const order = ["summary", "education", "research", "publications", "experience", "awards", "projects", "skills", "certifications", "languages", "declaration"];
      return `<div class="r-page">
        <div class="r-header hdr-center">${head}</div>
        ${renderOrder(order, data, { titleStyle: "center", titles: { summary: "Research Profile", publications: "Selected Publications", research: "Research Experience", experience: "Teaching & Professional Experience" } })}
      </div>`;
    }
  },

  {
    id: "creative",
    name: "Creative",
    category: "Creative",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-flex">
        ${has(p.photo) ? `<img class="hdr-photo" src="${esc(p.photo)}" alt="">` : `<div class="hdr-photo" style="display:grid;place-items:center;font-weight:800;color:var(--accent)">${esc((p.fullName || "?").trim().charAt(0))}</div>`}
        <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
      </div>`;
      const order = ["summary", "experience", "projects", "education", "skills", "publications", "research", "certifications", "awards", "languages", "interests", "declaration"];
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        ${renderOrder(order, data, { titleStyle: "boxed", skillStyle: "chips", cards: true })}
      </div>`;
    }
  },

  {
    id: "compact",
    name: "Compact ATS",
    category: "ATS",
    build(data) {
      const p = data.personal || {};
      const head = `${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div>`;
      const left = ["skills", "education", "certifications", "languages", "interests"];
      const right = ["summary", "experience", "projects", "publications", "research", "awards", "declaration"];
      return `<div class="r-page compact-wrap">
        <div class="r-header">${head}</div>
        <div class="r-two">
          <div class="r-col-l">${renderOrder(left, data, { titleStyle: "bar", skillStyle: "lines" })}</div>
          <div class="r-col-r">${renderOrder(right, data, { titleStyle: "bar" })}</div>
        </div>
      </div>`;
    }
  },

  {
    id: "elegant",
    name: "Elegant",
    category: "Classic",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-elegant">
        ${has(p.fullName) ? `<div class="r-name">${fieldText(p, "fullName", p.fullName, true)}</div>` : ""}
        ${has(p.jobTitle) ? `<div class="r-role">${fieldText(p, "jobTitle", p.jobTitle, true)}</div>` : ""}
        <div class="hdr-double"></div>
        <div class="r-contact">${contactHTML(p)}</div>
      </div>`;
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        ${renderOrder(DEFAULT_ORDER, data, { titleStyle: "center", skillStyle: "chips" })}
      </div>`;
    }
  },

  {
    id: "statement",
    name: "Statement",
    category: "Modern",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-hero">
        <div class="hdr-hero-flex">
          ${has(p.photo) ? `<img class="hdr-photo" src="${esc(p.photo)}" alt="">` : ""}
          <div style="flex:1">${nameBlock(p)}</div>
        </div>
        <div class="r-contact" style="margin-top:12px">${contactHTML(p)}</div>
      </div>`;
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        ${renderOrder(DEFAULT_ORDER, data, { titleStyle: "bar", skillStyle: "chips" })}
      </div>`;
    }
  },

  {
    id: "grid",
    name: "Card Grid",
    category: "Modern",
    build(data) {
      const p = data.personal || {};
      const head = `${nameBlock(p)}<div class="hdr-rule"></div><div class="r-contact" style="margin-top:9px">${contactHTML(p)}</div>`;
      const cells = DEFAULT_ORDER.map((k) => {
        const html = buildSectionByKey(k, data, { titleStyle: "boxed", skillStyle: "chips" });
        if (!html) return "";
        const wide = ["experience", "education", "declaration"].includes(k) ? " span2" : "";
        return `<div class="grid-cell${wide}">${html}</div>`;
      }).join("");
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        <div class="grid-sections">${cells}</div>
      </div>`;
    }
  },

  {
    id: "profile",
    name: "Profile",
    category: "Two-Column",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-profile">
        ${
          has(p.photo)
            ? `<img class="hdr-photo ring-photo" src="${esc(p.photo)}" alt="">`
            : `<div class="hdr-photo ring-photo ring-initial">${esc((p.fullName || "?").trim().charAt(0))}</div>`
        }
        ${has(p.fullName) ? `<h1 class="r-name">${fieldText(p, "fullName", p.fullName, true)}</h1>` : ""}
        ${has(p.jobTitle) ? `<div class="r-role">${fieldText(p, "jobTitle", p.jobTitle, true)}</div>` : ""}
        <div class="r-contact hdr-contact-center">${contactHTML(p)}</div>
      </div>`;
      const left = ["skills", "education", "certifications", "languages", "interests"];
      const right = ["summary", "experience", "projects", "publications", "research", "awards", "declaration"];
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        <div class="profile-cols">
          <div class="profile-l">${renderOrder(left, data, { titleStyle: "line", skillStyle: "chips" })}</div>
          <div class="profile-r">${renderOrder(right, data, { titleStyle: "bar" })}</div>
        </div>
      </div>`;
    }
  },

  {
    id: "spotlight",
    name: "Spotlight",
    category: "Creative",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-spot">
        ${has(p.photo) ? `<img class="hdr-photo" src="${esc(p.photo)}" alt="">` : ""}
        <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
      </div>`;
      return `<div class="r-page">
        <span class="spot-bar"></span>
        <div class="r-header">${head}</div>
        ${renderOrder(DEFAULT_ORDER, data, { titleStyle: "bar", skillStyle: "chips" })}
      </div>`;
    }
  },

  {
    id: "infographic",
    name: "Infographic",
    category: "Creative",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-spot">
        ${
          has(p.photo)
            ? `<img class="hdr-photo" src="${esc(p.photo)}" alt="">`
            : `<div class="hdr-photo" style="display:grid;place-items:center;font-weight:800;color:var(--accent)">${esc((p.fullName || "?").trim().charAt(0))}</div>`
        }
        <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
      </div>`;
      const left = ["skills", "languages", "interests", "certifications"];
      const right = ["summary", "experience", "education", "projects", "publications", "research", "awards", "declaration"];
      return `<div class="r-page">
        <div class="r-header">${head}</div>
        <div class="info-cols">
          <div class="info-l">${renderOrder(left, data, { titleStyle: "boxed", skillStyle: "bars" })}</div>
          <div class="info-r">${renderOrder(right, data, { titleStyle: "bar" })}</div>
        </div>
      </div>`;
    }
  },

  /* ---------------- 3D & NEW MODERN LAYOUTS ---------------- */
  {
    id: "3d-floating",
    name: "3D Floating",
    category: "3D",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="r3d-float-hero">
        <div class="hdr-flex">
          ${avatarBadge(p, "r3d-avatar")}
          <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
        </div>
      </div>`;
      const left = ["summary", "skills", "certifications", "languages", "interests"];
      const right = ["experience", "education", "projects", "publications", "research", "awards", "declaration"];
      const wrap = (keys, opts) =>
        keys
          .map((k) => buildSectionByKey(k, data, opts))
          .filter(Boolean)
          .map((h) => `<div class="r3d-float-card">${h}</div>`)
          .join("");
      return `<div class="r-page r3d-canvas">
        ${head}
        <div class="r3d-cols">
          <div class="r3d-col-l">${wrap(left, { titleStyle: "pill3d", skillStyle: "bars3d" })}</div>
          <div class="r3d-col-r">${wrap(right, { titleStyle: "pill3d", skillStyle: "chips3d", cards: true })}</div>
        </div>
      </div>`;
    }
  },

  {
    id: "3d-extrude",
    name: "3D Extrude",
    category: "3D",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="r3d-extrude-hero">
        <div class="hdr-flex">
          ${avatarBadge(p, "r-photo-sq r3d-extrude-avatar")}
          <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
        </div>
      </div>`;
      const blocks = DEFAULT_ORDER.map((k) => {
        const html = buildSectionByKey(k, data, { titleStyle: "extrude", skillStyle: "chips3d", cards: true });
        if (!html) return "";
        const wide = ["summary", "experience", "education", "projects", "declaration"].includes(k) ? " span2" : "";
        return `<div class="r3d-block${wide}">${html}</div>`;
      }).join("");
      return `<div class="r-page r3d-extrude-page">
        ${head}
        <div class="grid-sections">${blocks}</div>
      </div>`;
    }
  },

  {
    id: "3d-prism",
    name: "3D Prism",
    category: "3D",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="r3d-prism-top">
        <div class="prism-facet f1"></div>
        <div class="prism-facet f2"></div>
        <div class="prism-facet f3"></div>
      </div>
      <div class="r3d-prism-card">
        <div class="hdr-flex">
          ${avatarBadge(p, "r3d-sphere-photo")}
          <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
        </div>
      </div>`;
      const exp = validItems(data.experience);
      const edu = validItems(data.education);
      const left = ["skills", "certifications", "languages", "interests"];
      const pre = renderOrder(["summary"], data, { titleStyle: "pill3d" });
      const expSec = exp.length ? section("Experience", "pill3d", `<div class="r-timeline r3d-timeline">${experienceBody(exp)}</div>`) : "";
      const eduSec = edu.length ? section("Education", "pill3d", `<div class="r-timeline r3d-timeline">${educationBody(edu)}</div>`) : "";
      const rest = renderOrder(["projects", "publications", "research", "awards", "declaration"], data, { titleStyle: "pill3d", cards: true });
      return `<div class="r-page r3d-prism-page">
        ${head}
        <div class="r3d-prism-body">
          <div class="r3d-prism-l">${renderOrder(left, data, { titleStyle: "pill3d", skillStyle: "bars3d" })}</div>
          <div class="r3d-prism-r">${pre}${expSec}${eduSec}${rest}</div>
        </div>
      </div>`;
    }
  },

  {
    id: "3d-ribbon",
    name: "3D Ribbon",
    category: "3D",
    build(data) {
      const p = data.personal || {};
      const sideHead = `<div class="r3d-ribbon-wrap">
        ${has(p.photo) ? `<img class="hdr-photo r3d-ribbon-photo" src="${esc(p.photo)}" alt="">` : ""}
        <div class="r3d-ribbon-banner">
          ${nameBlock(p)}
        </div>
      </div>`;
      const sideSecs = ["contact", "skills", "languages", "certifications", "interests"];
      const mainSecs = ["summary", "experience", "education", "projects", "publications", "research", "awards", "declaration"];
      return `<div class="r-cols side-left r3d-ribbon-cols">
        <aside class="r-sidebar r3d-ribbon-side">
          ${sideHead}
          ${renderOrder(sideSecs, data, { titleStyle: "line", skillStyle: "bars3d", titles: { contact: "Contact" } })}
        </aside>
        <div class="r-main r3d-ribbon-main">
          ${renderOrder(mainSecs, data, { titleStyle: "pill3d", cards: true })}
        </div>
      </div>`;
    }
  },

  {
    id: "3d-bento",
    name: "3D Bento",
    category: "3D",
    build(data) {
      const p = data.personal || {};
      const expCount = validItems(data.experience).length;
      const projCount = validItems(data.projects).length;
      const skillCount = validItems(data.skills).reduce((n, s) => n + commaList(s.items).length, 0);
      const topBento = `<div class="bento-top">
        <div class="bento-tile bento-hero">
          <div class="hdr-flex">
            ${avatarBadge(p, "r3d-avatar")}
            <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
          </div>
        </div>
        <div class="bento-tile bento-stats">
          <div class="bento-stat"><b>${expCount || 1}</b><span>Roles</span></div>
          <div class="bento-stat"><b>${projCount || 2}</b><span>Projects</span></div>
          <div class="bento-stat"><b>${skillCount || 8}</b><span>Skills</span></div>
        </div>
      </div>`;
      const cells = DEFAULT_ORDER.map((k) => {
        const html = buildSectionByKey(k, data, { titleStyle: "pill3d", skillStyle: "chips3d" });
        if (!html) return "";
        const wide = ["summary", "experience", "education", "declaration"].includes(k) ? " span2" : "";
        return `<div class="bento-tile${wide}">${html}</div>`;
      }).join("");
      return `<div class="r-page r3d-bento-page">
        ${topBento}
        <div class="grid-sections">${cells}</div>
      </div>`;
    }
  },

  {
    id: "modern-diagonal",
    name: "Diagonal Pro",
    category: "Modern",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-diag">
        <div class="hdr-flex">
          ${avatarBadge(p, "r3d-sphere-photo")}
          <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
        </div>
      </div>`;
      const left = ["skills", "education", "certifications", "languages", "interests"];
      const right = ["summary", "experience", "projects", "publications", "research", "awards", "declaration"];
      return `<div class="r-page noPad mod-diag-page">
        ${head}
        <div class="mod-diag-body">
          <div class="mod-diag-l">${renderOrder(left, data, { titleStyle: "bar", skillStyle: "chips" })}</div>
          <div class="mod-diag-r">${renderOrder(right, data, { titleStyle: "bar" })}</div>
        </div>
      </div>`;
    }
  },

  {
    id: "modern-editorial",
    name: "Editorial",
    category: "Modern",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-editorial">
        <div class="ed-top-bar"></div>
        <div class="hdr-flex">
          <div style="flex:1">${nameBlock(p)}</div>
          ${has(p.photo) ? `<img class="hdr-photo r-photo-sq" src="${esc(p.photo)}" alt="">` : ""}
        </div>
        <div class="r-contact">${contactHTML(p)}</div>
      </div>`;
      const rows = DEFAULT_ORDER.map((k) => {
        if (CURRENT_ALLOWED && k !== "declaration" && !CURRENT_ALLOWED.has(k)) return "";
        const html = buildSectionByKey(k, data, { titleStyle: "plain", skillStyle: "chips" });
        if (!html) return "";
        return `<div class="ed-row">${html}</div>`;
      }).join("");
      return `<div class="r-page mod-editorial-page">
        ${head}
        <div class="ed-rows">${rows}</div>
      </div>`;
    }
  },

  {
    id: "modern-tech",
    name: "Tech Noir",
    category: "Modern",
    build(data) {
      const p = data.personal || {};
      const head = `<div class="hdr-tech">
        <div class="tech-tag">RESUME // PROFILE</div>
        <div class="hdr-flex">
          ${has(p.photo) ? `<img class="hdr-photo r-photo-sq" src="${esc(p.photo)}" alt="">` : ""}
          <div style="flex:1">${nameBlock(p)}<div class="r-contact">${contactHTML(p)}</div></div>
        </div>
      </div>`;
      let num = 1;
      const body = DEFAULT_ORDER.map((k) => {
        const html = buildSectionByKey(k, data, { titleStyle: "tech", skillStyle: "chips3d", cards: true });
        if (!html) return "";
        const tag = String(num++).padStart(2, "0");
        return `<div class="tech-sec" data-idx="${tag}">${html}</div>`;
      }).join("");
      return `<div class="r-page mod-tech-page">
        ${head}
        <div class="tech-body">${body}</div>
      </div>`;
    }
  }
];

/* ---------------- build the 288 templates ---------------- */
const TEMPLATES = [];
LAYOUTS.forEach((layout) => {
  THEMES.forEach((theme) => {
    TEMPLATES.push({
      id: `${layout.id}-${theme.key}`,
      name: `${layout.name} ${theme.name}`,
      category: layout.category,
      layout,
      theme
    });
  });
});

const CATEGORIES = ["All", "3D", ...Array.from(new Set(LAYOUTS.map((l) => l.category))).filter((c) => c !== "3D")];

/**
 * Render full resume HTML for given data + template.
 * @param allowed  optional array/Set of section keys to include
 * @param titles   optional { sectionKey: customTitle } overrides
 */
function renderResume(data, tpl, allowed, titles) {
  const prevA = CURRENT_ALLOWED, prevT = CURRENT_TITLES;
  CURRENT_ALLOWED = allowed ? (allowed instanceof Set ? allowed : new Set(allowed)) : null;
  CURRENT_TITLES = titles || null;
  const t = tpl.theme;
  const style =
    `--accent:${t.accent};--accent-soft:${t.soft};--sidebar-bg:${t.sidebar};` +
    `--font-main:${t.font};--font-head:${t.font};`;
  const html = `<div class="resume layout-${tpl.layout.id}" style="${style}">${tpl.layout.build(data)}</div>`;
  CURRENT_ALLOWED = prevA;
  CURRENT_TITLES = prevT;
  return html;
}
