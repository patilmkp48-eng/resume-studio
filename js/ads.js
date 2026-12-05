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
       - "top"     = Banner 728x90 (डेस्कटॉप) / 320x50 (मोबाईल)
       - "editor"  = Banner 300x250
       - "gallery" = Banner 320x50
   ============================================================ */
const ADS_CONFIG = {
  enabled: true,                 // false केल्यास सगळ्या जाहिराती बंद
  network: "adsense",            // "adsense" किंवा "adsterra"

  adsense: {
    client: "",                  // उदा. "ca-pub-1234567890123456"
    slots: { top: "", editor: "", gallery: "" }
  },

  adsterra: {
    host: "www.highperformanceformat.com",
    keys: { top: "", editor: "", gallery: "" }
  }
};

(function () {
  const cfg = ADS_CONFIG;
  const PLACEMENTS = ["top", "editor", "gallery"];
  let adsenseLoaderAdded = false;

  /* खालील तीन जागांसाठी वेगवेगळे banner आकार */
  const ADSTERRA_SIZES = {
    top: { width: 728, height: 90 },
    editor: { width: 300, height: 250 },
    gallery: { width: 320, height: 50 }
  };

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
    const key = ((cfg.adsterra.keys && cfg.adsterra.keys[name]) || "").trim();
    if (!key) return false;
    const size = ADSTERRA_SIZES[name] || { width: 728, height: 90 };
    // प्रत्येक banner वेगळ्या iframe मध्ये — कारण Adsterra चा atOptions
    // global असतो, एकाच पानावर अनेक banners असल्यास key मिसळते.
    const doc =
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>' +
      '<script type="text/javascript">atOptions={"key":"' + key + '","format":"iframe","height":' +
      size.height + ',"width":' + size.width + ',"params":{}};<\/script>' +
      '<script type="text/javascript" src="https://' + cfg.adsterra.host + '/' + key + '/invoke.js"><\/script>' +
      '</body></html>';

    const frame = document.createElement("iframe");
    frame.className = "ad-frame";
    frame.title = "Advertisement";
    frame.setAttribute("scrolling", "no");
    frame.setAttribute("frameborder", "0");
    frame.style.width = size.width + "px";
    frame.style.height = size.height + "px";
    frame.srcdoc = doc;
    inner.appendChild(frame);
    return true;
  }

  function mount(name) {
    const slot = document.querySelector('.ad-slot[data-ad="' + name + '"]');
    if (!slot) return;
    const inner = slot.querySelector(".ad-inner");
    if (!inner) return;

    let ok = false;
    if (cfg.network === "adsense") ok = validAdsense() && renderAdsense(inner, name);
    else if (cfg.network === "adsterra") ok = validAdsterra() && renderAdsterra(inner, name);
    if (!ok) inner.remove();
    slot.classList.toggle("is-on", ok);
  }

  /* वरचा banner किती उंच आहे ते मोजून layout adjust करतो,
     जेणेकरून खालचा भाग व्यवस्थित बसेल */
  function syncTopHeight() {
    const top = document.querySelector('.ad-slot[data-ad="top"]');
    const h = top && top.classList.contains("is-on") ? Math.round(top.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty("--ad-h", h + "px");
  }

  function init() {
    if (!cfg.enabled) return;
    PLACEMENTS.forEach(mount);
    syncTopHeight();
    const top = document.querySelector('.ad-slot[data-ad="top"]');
    if (top && "ResizeObserver" in window) {
      new ResizeObserver(syncTopHeight).observe(top);
    } else {
      window.addEventListener("resize", syncTopHeight);
    }
  }

  window.ResumeAds = { init: init, config: cfg };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
