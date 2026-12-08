/* ============================================================
   Resume Studio — Ad network integration (AdSense / Adsterra)
   ------------------------------------------------------------
   वापर: खालील ADS_CONFIG मध्ये फक्त तुमचा ID टाका. बाकी काही
   बदलण्याची गरज नाही. ID रिकामा असेल तर ती जागा दिसत नाही
   (कोणतीही रिकामी पट्टी दिसणार नाही).

   ── AdSense ──
     network: "adsense"
     client:  "ca-pub-XXXXXXXXXXXXXXXX"  (तुमचा publisher ID)
     slots:   प्रत्येक जागेसाठी Ad unit ID (उदा. 1234567890)

   ── Adsterra ──
     network: "adsterra"
     keys:
       - "top"     = Banner 728x90
       - "editor"  = Banner 300x250
       - "gallery" = Banner 320x50
   ============================================================ */
const ADS_CONFIG = {
  enabled: true,                 // false केल्यास सगळ्या जाहिराती बंद
  network: "adsterra",           // "adsense" किंवा "adsterra"

  adsense: {
    client: "",                  // उदा. "ca-pub-1234567890123456"
    slots: { top: "", editor: "", gallery: "" }
  },

  adsterra: {
    scriptBase: "https://bauval.org/22/",
    smartlink: "https://auctionr.org/4/a84e9f70e122db3eb10c56f263033a46",
    keys: {
      top: "a196f31b6d5eb23c9b75206ac00bff8a",
      editor: "0d953135dfdd5f95432d7445763bf67e",
      gallery: "ccc0f8c22fc0ba4f453b5a7a310c5fe0"
    }
  }
};

(function () {
  const cfg = ADS_CONFIG;
  const PLACEMENTS = ["top", "gallery"];
  const mountedPlacements = new Set();
  let adsenseLoaderAdded = false;

  /* खालील तीन जागांसाठी वेगवेगळे banner आकार */
  const ADSTERRA_SIZES = {
    top: { width: 728, height: 90 },
    editor: { width: 300, height: 250 },
    gallery: { width: 320, height: 50 }
  };
  let adsterraQueue = Promise.resolve(true);

  const validAdsense = () => /^ca-pub-\d{6,}$/.test((cfg.adsense.client || "").trim());
  const validAdsterra = () => !!(cfg.adsterra.keys && Object.values(cfg.adsterra.keys).some(Boolean));

  function ensureAdsenseLoader() {
    if (adsenseLoaderAdded) return;
    adsenseLoaderAdded = true;
    const s = document.createElement("script");
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
      encodeURIComponent(cfg.adsense.client.trim());
    document.head.appendChild(s);
  }

  function renderAdsense(inner, name) {
    const slotId = (cfg.adsense.slots[name] || "").trim();
    if (!slotId) return false;
    ensureAdsenseLoader();
    const ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", cfg.adsense.client.trim());
    ins.setAttribute("data-ad-slot", slotId);
    ins.setAttribute("data-ad-format", name === "editor" ? "auto" : "horizontal");
    ins.setAttribute("data-full-width-responsive", "true");
    inner.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    return true;
  }

  function renderAdsterra(inner, name) {
    const isMobileTop = name === "top" && window.innerWidth <= 760 && cfg.adsterra.keys && cfg.adsterra.keys.gallery;
    const key = ((cfg.adsterra.keys && (isMobileTop ? cfg.adsterra.keys.gallery : cfg.adsterra.keys[name])) || "").trim();
    if (!key) return false;
    const size = isMobileTop ? ADSTERRA_SIZES.gallery : (ADSTERRA_SIZES[name] || { width: 728, height: 90 });
    // Adsterra uses the page-level atOptions global, so load each unit in order.
    adsterraQueue = adsterraQueue.then(() => new Promise((resolve) => {
      const script = document.createElement("script");
      let settled = false;
      const finish = (loaded) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        if (!loaded) script.remove();
        resolve(loaded);
      };
      const timeout = window.setTimeout(() => finish(false), 15000);

      window.atOptions = {
        key: key,
        format: "iframe",
        height: size.height,
        width: size.width,
        params: {}
      };
      script.type = "text/javascript";
      script.setAttribute("data-cfasync", "false");
      script.onload = () => finish(true);
      script.onerror = () => finish(false);
      script.src = cfg.adsterra.scriptBase + encodeURIComponent(key);
      inner.appendChild(script);
    }));
    return adsterraQueue;
  }

  async function mount(name) {
    const slot = document.querySelector('.ad-slot[data-ad="' + name + '"]');
    if (!slot || mountedPlacements.has(name)) return;
    const inner = slot.querySelector(".ad-inner");
    if (!inner) return;

    let ok = false;
    if (cfg.network === "adsense") ok = validAdsense() && renderAdsense(inner, name);
    else if (cfg.network === "adsterra" && validAdsterra()) {
      ok = await renderAdsterra(inner, name);
    }
    if (!ok) inner.remove();
    else {
      mountedPlacements.add(name);
      slot.classList.add("is-on");
    }
  }

  /* वरचा banner किती उंच आहे ते मोजून layout adjust करतो,
     जेणेकरून खालचा भाग व्यवस्थित बसेल */
  function syncTopHeight() {
    const top = document.querySelector('.ad-slot[data-ad="top"]');
    const h = top && top.classList.contains("is-on") ? Math.round(top.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty("--ad-h", h + "px");
  }

  async function init() {
    if (!cfg.enabled) return;
    await Promise.all(PLACEMENTS.filter(name => name !== "gallery").map(mount));
    syncTopHeight();
    const top = document.querySelector('.ad-slot[data-ad="top"]');
    if (top && "ResizeObserver" in window) {
      new ResizeObserver(syncTopHeight).observe(top);
    } else {
      window.addEventListener("resize", syncTopHeight);
    }
    const galleryModal = document.querySelector("#templateModal");
    if (galleryModal && "MutationObserver" in window) {
      new MutationObserver(() => {
        if (galleryModal.classList.contains("open")) mount("gallery");
      }).observe(galleryModal, { attributes: true, attributeFilter: ["class"] });
    }
  }

  const DL_AD_KEY = "resumeStudio.dlAdAt";
  const DL_AD_COOLDOWN_MS = 10 * 60 * 1000;

  function triggerDownloadAd() {
    if (!cfg.enabled || cfg.network !== "adsterra") return false;
    const url = (cfg.adsterra && cfg.adsterra.smartlink || "").trim();
    if (!url) return false;
    try {
      const last = Number(sessionStorage.getItem(DL_AD_KEY) || 0);
      if (last && Date.now() - last < DL_AD_COOLDOWN_MS) return false;
      sessionStorage.setItem(DL_AD_KEY, String(Date.now()));
    } catch (e) {}
    const win = window.open(url, "_blank", "noopener,noreferrer");
    return !!win;
  }

  window.ResumeAds = { init: init, config: cfg, triggerDownloadAd: triggerDownloadAd };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
