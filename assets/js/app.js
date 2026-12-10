/* =========================================================
   CAKES AMI — site script (no backend, no build step)
   ========================================================= */
(function () {
  "use strict";
  const C = window.CA_CONFIG;
  const D = window.CA_DATA;
  const B = C.business;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page;

  /* ---------- Icons ---------- */
  const I = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2.6l2.7 12.4a1.6 1.6 0 0 0 1.6 1.2h9.3a1.6 1.6 0 0 0 1.6-1.2L21.5 7H5.6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5.2-8-11.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8 2.8C20 15.8 12 21 12 21z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.4-.7a11.7 11.7 0 0 1-4.6-4.1c-.4-.5-1.1-1.7-1.1-3.1s.8-2.1 1-2.4a1.1 1.1 0 0 1 .8-.4h.6c.2 0 .4 0 .6.5l.9 2.1a.6.6 0 0 1 0 .5l-.3.5-.4.5c-.2.2-.3.3-.1.7a8.6 8.6 0 0 0 1.6 2 7.8 7.8 0 0 0 2.3 1.4c.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3a2.5 2.5 0 0 1-.1 1.3z"/></svg>',
    cake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"/><path d="M5 16c1.5 1 2.5 1 3.5 0s2.5-1 3.5 0 2.5 1 3.5 0 2.5-1 3.5 0"/><path d="M12 12V8M12 5.5a1 1 0 1 0 0-.01"/></svg>',
    whisk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10l7-7M12 4c3 0 6 3 6 6s-4 7-7 7-6-3-6-6 4-7 7-7z" transform="rotate(0)"/><path d="M8 14l-5 7"/></svg>',
    brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3l3 3-9 9-3-3z"/><path d="M9 12c-3 0-5 2-5 5 0 2-1 3-1 3s5 1 7-1 2-4 2-4"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/></svg>',
    cherry: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="16" r="5"/><path d="M9 11c0-4 3-7 7-8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>',
    oven: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/><rect x="7" y="12" width="10" height="5" rx="1"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.9L22 9.5l-5.4 4.7 1.6 7.3L12 17.8 5.8 21.5l1.6-7.3L2 9.5l7.1-.6z"/></svg>'
  };
  window.CA_ICONS = I;

  /* ---------- Safe storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------- Header & footer ---------- */
  const NAV = [
    ["index.html", "Home", "home"], ["shop.html", "Shop", "shop"], ["gallery.html", "Gallery", "gallery"], ["about.html", "About", "about"],
    ["contact.html", "Contact", "contact"]
  ];
  const activeKey = { product: "shop", cart: "", checkout: "" }[page] ?? page;
  const tel = "tel:" + B.phone.replace(/[^\d+]/g, "");

  function renderChrome() {
    const header = document.createElement("div");
    header.innerHTML = `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" id="siteHeader"><div class="container nav-wrap">
  <a class="brand" href="index.html" aria-label="${esc(B.name)} home">
    <img src="assets/img/logo.png" alt="" width="78" height="78">
    <span class="brand-text">Cakes Ami<small>Baked with love</small></span>
  </a>
  <nav class="main-nav" id="mainNav" aria-label="Main">
    <button class="icon-btn nav-close" type="button" aria-label="Close menu">${I.close}</button>
    <ul>${NAV.map(([h, t, k]) => `<li><a href="${h}"${k === activeKey ? ' class="active" aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul>
  </nav>
  <div class="nav-actions">
    <a class="cart-btn" href="contact.html#custom" aria-label="Get a free quote">${I.mail}<span class="cart-label">Get a free quote</span></a>
    <button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">${I.menu}</button>
  </div>
</div></header>
<div class="nav-backdrop"></div>`;
    document.body.prepend(...header.childNodes);

    const socials = [
      B.instagram && `<a href="${esc(B.instagram)}" target="_blank" rel="noopener" aria-label="Instagram" class="s-ig">${I.insta}</a>`,
      B.facebook && `<a href="${esc(B.facebook)}" target="_blank" rel="noopener" aria-label="Facebook" class="s-fb">${I.fb}</a>`,
      B.whatsapp && `<a href="https://wa.me/${esc(B.whatsapp)}" target="_blank" rel="noopener" aria-label="WhatsApp" class="s-wa">${I.wa}</a>`
    ].filter(Boolean).join("");

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
<div class="container">
  <div class="f-top">
    <div class="f-brand">
      <a href="index.html" class="f-logo"><img src="assets/img/logo.png" alt="${esc(B.name)} logo" width="88" height="92" loading="lazy"></a>
      <div>
        <p class="f-name">${esc(B.name)}</p>
        <p class="f-tag">${esc(B.tagline)}</p>
      </div>
    </div>
    <a class="btn light f-cta" href="contact.html#custom">Request a quote</a>
  </div>

  <div class="footer-grid">
    <div class="f-about">
      <h4>About us</h4>
      <p>Custom cakes and cupcakes, made to order and decorated by hand for life's sweetest moments.</p>
      ${socials ? `<div class="socials">${socials}</div>` : ""}
    </div>
    <div class="f-explore"><h4>Explore</h4><ul class="f-links">
      <li><a href="shop.html">Shop cakes</a></li><li><a href="gallery.html">Gallery</a></li><li><a href="about.html">Our story</a></li><li><a href="contact.html">Contact us</a></li>
    </ul></div>
    <div class="f-help"><h4>Help</h4><ul class="f-links">
      <li><a href="contact.html#custom">Request a quote</a></li>
      <li><a href="contact.html#faq">FAQ</a></li>
    </ul></div>
    <div class="f-say"><h4>Say hello</h4><ul class="f-contact">
      <li><span class="f-ic">${I.phone}</span><a href="${tel}">${esc(B.phone)}</a></li>
      <li><span class="f-ic">${I.mail}</span><a href="mailto:${esc(B.email)}">${esc(B.email)}</a></li>
      <li><span class="f-ic">${I.pin}</span><span>${esc(B.area)}</span></li>
    </ul></div>
    ${B.instagram ? `<div class="f-follow"><h4>Follow us</h4><a class="f-qr" href="${esc(B.instagram)}" target="_blank" rel="noopener"><img src="assets/img/instagram-qr.svg" alt="QR code for our Instagram, ${esc(B.instagramHandle)}" width="96" height="96" loading="lazy"><span>Scan to follow us on Instagram<b>${esc(B.instagramHandle)}</b></span></a><a class="f-ig-btn" href="${esc(B.instagram)}" target="_blank" rel="noopener">${I.insta}<span>Follow <b>${esc(B.instagramHandle)}</b> on Instagram</span></a></div>` : ""}
  </div>

  <div class="footer-bottom">
    <span>© ${new Date().getFullYear()} ${esc(B.name)}. All rights reserved.</span>
    <a href="#top" class="f-up" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">Back to top ↑</a>
  </div>
</div>`;
    document.body.append(footer);

    const toast = document.createElement("div");
    toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
    document.body.append(toast);

    // mobile menu
    const nav = $("#mainNav"), tog = $(".menu-toggle"), bd = $(".nav-backdrop");
    const setMenu = open => { nav.classList.toggle("open", open); bd.classList.toggle("show", open); tog.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; };
    tog.addEventListener("click", () => setMenu(true));
    $(".nav-close").addEventListener("click", () => setMenu(false));
    bd.addEventListener("click", () => setMenu(false));
    nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

    const hdr = $("#siteHeader");
    const onScroll = () => hdr.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  let toastTimer;
  function showToast(html) {
    const t = $(".toast"); t.innerHTML = html; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3800);
  }

  /* ---------- Forms (static): EmailJS → Formspree → mailto ----------
     kind:   "order" | "contact" | "newsletter"  (picks the EmailJS template)
     data:   human-readable fields (used for Formspree + mailto)
     params: EmailJS template variables (see EMAILJS-SETUP.md) */
  const EJ = C.emailjs || {};
  const emailjsReady = () => !!(EJ.publicKey && EJ.serviceId);
  function emailjsSend(templateId, params) {
    return fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id: EJ.serviceId, template_id: templateId, user_id: EJ.publicKey, template_params: params })
    }).then(r => { if (!r.ok) return r.text().then(t => { throw new Error("EmailJS: " + t); }); return "sent"; });
  }
  function sendForm(kind, subject, data, params, silentMailto) {
    const tpl = (EJ.templates || {})[kind];
    if (emailjsReady() && tpl) {
      const all = Object.assign({ subject, business_name: B.name, business_email: B.email, business_phone: B.phone,
        message: Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n") }, params || {});
      const main = emailjsSend(tpl, all);
      // Optional second email: confirmation to the customer
      if (kind === "order" && EJ.templates.orderCustomer && all.customer_email) main.then(() => emailjsSend(EJ.templates.orderCustomer, all)).catch(() => {});
      return main;
    }
    if (C.formEndpoint) {
      return fetch(C.formEndpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.assign({ _subject: subject }, data))
      }).then(r => { if (!r.ok) throw new Error("send failed"); return "sent"; });
    }
    if (silentMailto) return Promise.resolve("local");
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${B.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return Promise.resolve("mailto");
  }

  /* ---------- Products (no prices: every cake is quoted on request) ---------- */
  const byId = id => D.products.find(p => p.id === id);
  const catName = id => (D.categories.find(c => c.id === id) || {}).name || "";
  
  function productCard(p) {
    return `<article class="p-card reveal">
  <a class="p-img" href="product.html?id=${p.id}">
    <img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy">
    ${p.tag ? `<span class="p-tag">${esc(p.tag)}</span>` : ""}
  </a>
  <div class="p-body">
    <span class="p-cat">${esc(catName(p.category))}</span>
    <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
    <div class="p-foot">
      <a class="quote-link" href="product.html?id=${p.id}#quote">Request a quote</a>
      <a class="icon-btn" href="product.html?id=${p.id}" aria-label="View ${esc(p.name)}">${I.plus}</a>
    </div>
  </div>
</article>`;
  }

  /* ---------- Reveal on scroll ---------- */
  let io;
  function reveal() {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Lightbox ---------- */
  let lbItems = [], lbIdx = 0;
  function lightbox() {
    let lb = $(".lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
      lb.innerHTML = `<button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button><img alt=""><button class="lb-next" aria-label="Next">›</button><div class="lb-cap"></div>`;
      document.body.append(lb);
      const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
      const go = d => { lbIdx = (lbIdx + d + lbItems.length) % lbItems.length; show(); };
      $(".lb-close", lb).onclick = close; $(".lb-prev", lb).onclick = () => go(-1); $(".lb-next", lb).onclick = () => go(1);
      lb.addEventListener("click", e => { if (e.target === lb) close(); });
      document.addEventListener("keydown", e => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
      let sx = 0; lb.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
      lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); });
    }
    return lb;
  }
  function show() { const lb = lightbox(), it = lbItems[lbIdx]; $("img", lb).src = it.src; $("img", lb).alt = it.title || ""; $(".lb-cap", lb).textContent = it.title || ""; }
  function openLightbox(items, i) { lbItems = items; lbIdx = i; const lb = lightbox(); show(); lb.classList.add("open"); document.body.style.overflow = "hidden"; $(".lb-close", lb).focus(); }

  /* Mixed-size gallery layout: photos are placed in blocks that each fill a whole
     2-row band, so the grid never has holes whatever the photo count.
     Each cell is [col, colSpan, row, rowSpan]. Desktop = 4 columns, mobile = 2. */
  const BLOCKS4 = {
    1: [[[1,4,1,2]]],
    2: [[[1,2,1,2],[3,2,1,2]]],
    3: [[[1,2,1,2],[3,2,1,1],[3,2,2,1]]],
    4: [[[1,2,1,2],[3,1,1,2],[4,1,1,1],[4,1,2,1]], [[1,1,1,1],[1,1,2,1],[2,1,1,2],[3,2,1,2]]],
    5: [[[1,1,1,2],[2,2,1,1],[4,1,1,1],[2,1,2,1],[3,2,2,1]]],
    6: [[[1,2,1,1],[3,1,1,1],[4,1,1,1],[1,1,2,1],[2,2,2,1],[4,1,2,1]]]
  };
  const BLOCKS2 = {
    1: [[[1,2,1,2]]],
    2: [[[1,1,1,2],[2,1,1,2]]],
    3: [[[1,2,1,1],[1,1,2,1],[2,1,2,1]], [[1,1,1,2],[2,1,1,1],[2,1,2,1]]]
  };
  function bentoPlan(n, blocks, seq) {
    const cells = [], use = {}; let row = 1, k = 0;
    while (cells.length < n) {
      const left = n - cells.length;
      let size = Math.min(seq[k++ % seq.length], left);
      if (left - size === 1 && blocks[size + 1]) size++;          // never leave a lone photo
      else if (left - size === 1 && size > 2) size--;
      const variants = blocks[size], times = use[size] || 0;
      use[size] = times + 1;
      const v = variants[times % variants.length];                 // alternate mirrored versions
      v.forEach(([c, cs, r, rs]) => cells.push([`${c} / span ${cs}`, `${row + r - 1} / span ${rs}`]));
      row += 2;
    }
    return cells;
  }
  function bento(container) {
    const figs = $$("figure", container); if (!figs.length) return;
    const d = bentoPlan(figs.length, BLOCKS4, [4, 5, 4, 6]);
    const m = bentoPlan(figs.length, BLOCKS2, [3]);
    figs.forEach((f, i) => {
      f.style.setProperty("--gc", d[i][0]); f.style.setProperty("--gr", d[i][1]);
      f.style.setProperty("--mc", m[i][0]); f.style.setProperty("--mr", m[i][1]);
    });
  }

  function mosaic(container, items) {
    container.innerHTML = items.map((it, i) => `<figure class="reveal" tabindex="0" data-i="${i}"><img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy"${it.fallbacks ? ` data-fallbacks="${esc(it.fallbacks.join("|"))}"` : ""}>${it.title ? `<figcaption>${esc(it.title)}</figcaption>` : ""}</figure>`).join("");
    // Try each fallback source in turn (Drive image links are sometimes rate-limited)
    $$("img[data-fallbacks]", container).forEach((img, n) => {
      const list = img.dataset.fallbacks.split("|");
      img.addEventListener("error", function next() {
        const src = list.shift();
        if (!src) { img.removeEventListener("error", next); img.closest("figure").style.display = "none"; return; }
        img.src = src;
        const it = items[+img.closest("figure").dataset.i]; if (it) it.src = src; // keep lightbox in sync
      });
    });
    $$("figure", container).forEach(f => {
      const open = () => openLightbox(items, +f.dataset.i);
      f.addEventListener("click", open);
      f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    if (container.id === "galGrid") bento(container);
    reveal();
  }

  /* =========================================================
     PAGES
     ========================================================= */
  const pages = {};

  pages.home = () => {
    const cats = $("#homeCats");
    if (cats) cats.innerHTML = D.categories.map(c => `
<a class="bento-tile reveal" href="shop.html?cat=${c.id}">
  <img src="${D.IMG + c.cover}.jpg" alt="" loading="lazy">
  <span class="bt-body"><h3>${esc(c.name)}</h3><span class="bt-count">${D.products.filter(p => p.category === c.id).length} designs</span></span>
  <span class="bt-go" aria-hidden="true">→</span>
</a>`).join("");
    const feat = $("#homeFeatured");
    if (feat) feat.innerHTML = ["rose-basket", "garden-rose-tiers", "little-shark", "tea-party-teapot", "rose-swirl-cupcakes", "maple-citizenship", "teddy-tiers", "glam-makeup"].map(id => productCard(byId(id))).join("");
    const m = $("#homeMosaic");
    if (m) mosaic(m, D.portfolio.slice(0, 8));
    $$('[data-count="designs"]').forEach(el => el.textContent = D.products.length);
    pages.home2();
    pages.homeCare();
    journey();
  };

  /* ---------- Home: "How ordering works" steps ----------
     A looping sequence while the section is on screen: the icing trail
     draws, the steps pop in one by one, it holds, then resets and replays.
     On phones the trail runs vertically and is shaped to the real badge positions. */
  function journey() {
    const J = $(".journey"); if (!J) return;
    const steps = $$(".jr-step", J);
    const svg = $(".jr-trail-v", J), line = $(".jr-line-v", J), draw = $(".jr-draw-v", J);
    const mobile = matchMedia("(max-width: 760px)");
    const build = () => {
      if (!svg || !mobile.matches) return;
      const jr = J.getBoundingClientRect();
      const pts = steps.map(s => { const b = $(".jr-badge", s).getBoundingClientRect(); return [b.left - jr.left + b.width / 2, b.top - jr.top + b.height / 2]; });
      svg.setAttribute("viewBox", `0 0 ${jr.width} ${jr.height}`);
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], bx = x0 + (i % 2 ? 1 : -1) * 38, h = (y1 - y0) * .3;
        d += `C${bx} ${y0 + h} ${bx} ${y1 - h} ${x1} ${y1}`;
      }
      line.setAttribute("d", d); draw.setAttribute("d", d);
    };
    addEventListener("resize", build);
    addEventListener("load", build, { once: true });
    build();

    const show = on => { J.classList.toggle("play", on); steps.forEach(s => s.classList.toggle("on", on)); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { show(true); return; }

    const PLAY = 6800, RESET = 700, GAP = 400;   // ms: play + hold, fade out, pause
    let timer = null, visible = false;
    const cycle = () => {
      J.classList.remove("reset"); show(true);
      timer = setTimeout(() => {
        J.classList.add("reset"); show(false);
        timer = setTimeout(() => { timer = setTimeout(visible ? cycle : stop, GAP); }, RESET);
      }, PLAY);
    };
    const stop = () => { clearTimeout(timer); timer = null; };
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !timer) { build(); cycle(); }
    }, { threshold: .25 }).observe(J);
  }

  pages.shop = () => {
    const grid = $("#shopGrid"), chips = $("#shopCats"), q = $("#shopSearch"), sort = $("#shopSort"), countEl = $("#shopCount");
    let cat = params.get("cat") || "all";
    if (cat !== "all" && !D.categories.some(c => c.id === cat)) cat = "all";
    chips.innerHTML = [{ id: "all", name: "All" }].concat(D.categories).map(c => `<button class="chip${c.id === cat ? " active" : ""}" data-cat="${c.id}" type="button" aria-pressed="${c.id === cat}">${esc(c.name)}</button>`).join("");
    const draw = () => {
      const term = q.value.trim().toLowerCase();
      let list = D.products.filter(p => (cat === "all" || p.category === cat) && (!term || (p.name + " " + p.description + " " + catName(p.category)).toLowerCase().includes(term)));
      if (sort.value === "name") list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
      countEl.textContent = `${list.length} ${list.length === 1 ? "design" : "designs"}`;
      grid.innerHTML = list.length ? list.map(productCard).join("") :
        `<div class="empty" style="grid-column:1/-1"><h3>No cakes match that search</h3><p>Try another word, or <a href="contact.html#custom">ask us for a custom design</a>, we love a new challenge.</p></div>`;
      reveal();
    };
    chips.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      cat = b.dataset.cat;
      $$(".chip", chips).forEach(c => { c.classList.toggle("active", c === b); c.setAttribute("aria-pressed", c === b); });
      const u = new URL(location.href); cat === "all" ? u.searchParams.delete("cat") : u.searchParams.set("cat", cat); history.replaceState(null, "", u);
      draw();
    });
    q.addEventListener("input", draw); sort.addEventListener("change", draw);
    draw();
  };

  pages.product = () => {
    const p = byId(params.get("id"));
    const root = $("#product");
    if (!p) { root.innerHTML = `<div class="empty"><h3>We couldn't find that cake</h3><p><a class="btn" href="shop.html">Back to the shop</a></p></div>`; return; }
    document.title = `${p.name} | ${B.name}`;
    $("#crumbName").textContent = p.name;
    root.innerHTML = `
<div class="pd-grid">
  <div class="pd-media">
    <div class="pd-main"><img id="pdMain" src="${p.images[0]}" alt="${esc(p.name)}"></div>
    ${p.images.length > 1 ? `<div class="pd-thumbs">${p.images.map((s, i) => `<button type="button" class="${i ? "" : "active"}" data-src="${s}" aria-label="View photo ${i + 1}"><img src="${s}" alt=""></button>`).join("")}</div>` : ""}
  </div>
  <div class="pd-info">
    <span class="eyebrow">${esc(catName(p.category))}</span>
    <h1 style="font-size:clamp(2.2rem,4.5vw,3.4rem)">${esc(p.name)}</h1>
    <p><span class="quote-badge">Price on request</span></p>
    <p class="lead" style="font-size:1.05rem">${esc(p.description)}</p>
    <span id="quote" class="anchor"></span>
    <div id="pdQuote"></div>
    ${leadNote()}
  </div>
</div>`;
    $$(".pd-thumbs button").forEach(b => b.addEventListener("click", () => { $("#pdMain").src = b.dataset.src; $$(".pd-thumbs button").forEach(x => x.classList.toggle("active", x === b)); }));
    quoteForm($("#pdQuote"), { product: p });
    if (location.hash === "#quote") setTimeout(() => $("#quote").scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    const rel = $("#related");
    if (rel) rel.innerHTML = D.products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4).map(productCard).join("");
    reveal();
  };

  const isoDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  /* ---------- Order tracking ---------- */
  const STEPS = [["Received", I.check], ["Confirmed", I.card], ["Baking", I.oven], ["Ready", I.box], ["Completed", I.heart]];
  function parseCSV(text) {
    const rows = []; let row = [], cur = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(cur); cur = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
      else cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  pages.track = () => {
    const form = $("#trackForm"), out = $("#trackResult"), input = $("#trackId");
    const render = (id, rec) => {
      if (!rec) {
        out.innerHTML = `<div class="card empty" style="padding:40px"><h3>We couldn't find order “${esc(id)}”</h3><p>Check the number in your confirmation, or contact us on <a href="${tel}">${esc(B.phone)}</a> and we'll help right away.</p></div>`;
        return;
      }
      const idx = Math.max(0, STEPS.findIndex(s => s[0].toLowerCase() === String(rec.status).trim().toLowerCase()));
      out.innerHTML = `
<div class="card">
  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:baseline">
    <div><span class="eyebrow" style="margin:0">Order</span><h3 style="margin:0">${esc(rec.id)}</h3></div>
    <div class="muted">${rec.pickup ? "Pickup: <strong style='color:var(--ink);font-weight:500'>" + esc(rec.pickup) + "</strong>" : ""}</div>
  </div>
  <ol class="timeline">${STEPS.map(([s, ic], i) => `<li class="${i < idx ? "done" : i === idx ? (idx === STEPS.length - 1 ? "done" : "current") : ""}"><span class="dot">${ic}</span>${s}</li>`).join("")}</ol>
  ${rec.note ? `<div class="note-box">${I.info}<div>${esc(rec.note)}</div></div>` : ""}
  ${rec.local ? `<p class="muted" style="font-size:.88rem;margin:22px 0 0">Status shown is from when the order was placed on this device. We'll contact you by email or phone as your order progresses.</p>` : ""}
</div>`;
    };
    const lookup = id => {
      id = id.trim().toUpperCase();
      if (!id) return;
      out.innerHTML = '<div class="spinner" aria-label="Loading"></div>';
      const local = () => {
        const o = store.get("cakesami_orders", []).find(x => x.id === id);
        render(id, o && { id: o.id, status: o.status, pickup: new Date(o.pickupDate + "T12:00").toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" }) + ", " + o.pickupTime, note: "", local: true });
      };
      if (!C.trackingSheetCsv) return local();
      fetch(C.trackingSheetCsv, { cache: "no-store" }).then(r => r.text()).then(t => {
        const rows = parseCSV(t).filter(r => r.length && r.some(Boolean));
        const head = rows.shift().map(h => h.trim().toLowerCase());
        const col = n => head.findIndex(h => h.includes(n));
        const r = rows.find(x => (x[col("order")] || "").trim().toUpperCase() === id);
        if (!r) return local();
        render(id, { id, status: r[col("status")], pickup: r[col("pickup")] || "", note: col("note") > -1 ? r[col("note")] : "" });
      }).catch(local);
    };
    form.addEventListener("submit", e => { e.preventDefault(); const v = input.value; const u = new URL(location.href); u.searchParams.set("id", v.trim().toUpperCase()); history.replaceState(null, "", u); lookup(v); });
    if (params.get("id")) { input.value = params.get("id"); lookup(params.get("id")); }
    const recent = store.get("cakesami_orders", []);
    if (recent.length && $("#recentOrders")) {
      $("#recentOrders").innerHTML = `<p class="muted center" style="margin-top:18px;font-size:.9rem">Orders from this device: ${recent.slice(0, 3).map(o => `<a href="#" data-id="${esc(o.id)}">${esc(o.id)}</a>`).join(" · ")}</p>`;
      $("#recentOrders").addEventListener("click", e => { const a = e.target.closest("a[data-id]"); if (!a) return; e.preventDefault(); input.value = a.dataset.id; form.requestSubmit(); });
    }
  };

  /* ---------- Gallery: Google Drive photos first, then the local photos (no repeats) ---------- */
  pages.gallery = () => {
    const grid = $("#galGrid"), status = $("#galStatus"), chips = $("#galFilters");
    const g = C.googleDrive || {};
    const local = (extra = []) => {
      const used = D.categories.filter(c => D.portfolio.some(p => p.category === c.id));
      chips.innerHTML = [{ id: "all", name: "All work" }].concat(used).map((c, i) => `<button class="chip${i ? "" : " active"}" type="button" data-cat="${c.id}" aria-pressed="${!i}">${esc(c.name)}</button>`).join("");
      const draw = cat => mosaic(grid, cat === "all" ? extra.concat(D.portfolio) : D.portfolio.filter(p => p.category === cat));
      chips.onclick = e => { const b = e.target.closest(".chip"); if (!b) return; $$(".chip", chips).forEach(c => { c.classList.toggle("active", c === b); c.setAttribute("aria-pressed", c === b); }); draw(b.dataset.cat); };
      draw("all");
    };
    if (!g.apiKey || !g.folderId) { local(); return; }
    grid.innerHTML = '<div class="spinner" aria-label="Loading photos"></div>';
    const all = [];
    const load = token => {
      const q = encodeURIComponent(`'${g.folderId}' in parents and mimeType contains 'image/' and trashed = false`);
      const url = `https://www.googleapis.com/drive/v3/files?q=${q}&key=${encodeURIComponent(g.apiKey)}&fields=nextPageToken,files(id,name,thumbnailLink)&pageSize=200&orderBy=createdTime desc${token ? "&pageToken=" + token : ""}`;
      return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => {
        all.push(...(j.files || []));
        return j.nextPageToken && all.length < 1000 ? load(j.nextPageToken) : all;
      });
    };
    load().then(files => {
      const key = encodeURIComponent(g.apiKey);
      const drive = files.map(f => {
        const srcs = [
          f.thumbnailLink && f.thumbnailLink.replace(/=s\d+$/, "=s1200"),
          `https://lh3.googleusercontent.com/d/${f.id}=w1200`,
          `https://www.googleapis.com/drive/v3/files/${f.id}?alt=media&key=${key}`
        ].filter(Boolean);
        return { src: srcs[0], fallbacks: srcs.slice(1), title: f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") };
      });
      local(drive);
      if (status) status.textContent = "";
    }).catch(() => local());
  };

  /* ---------- Contact ---------- */
  pages.contact = () => {
    quoteForm($("#quoteForm"), { anchor: true });
    if (location.hash === "#custom") {   // re-land on the form after JS content and images shift the layout
      const go = () => $("#custom").scrollIntoView({ block: "start" });
      setTimeout(go, 100); window.addEventListener("load", () => setTimeout(go, 50), { once: true });
    }
  };

  /* ---------- Home: "Made with care" — list drives the photo ---------- */
  pages.homeCare = () => {
    const list = $(".care-list"); if (!list) return;
    const items = [...list.children], imgs = [...document.querySelectorAll(".care-frame img")];
    let cur = 0, timer;
    const show = i => {
      cur = i;
      items.forEach((li, k) => { li.classList.toggle("on", k === i); li.setAttribute("aria-selected", k === i); });
      imgs.forEach((im, k) => im.classList.toggle("on", k === i));
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () => { if (calm) return; clearInterval(timer); timer = setInterval(() => show((cur + 1) % items.length), 4500); };
    items.forEach((li, i) => {
      li.addEventListener("mouseenter", () => { show(i); clearInterval(timer); });
      li.addEventListener("click", () => { show(i); start(); });
      li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i); start(); } });
    });
    list.addEventListener("mouseleave", start);
    start();
  };

  /* ---------- Home: Google reviews ---------- */
  pages.home2 = () => {
    const host = $("#reviews"); if (!host) return;
    const G = C.googleReviews || {};
    const readUrl = G.url || "https://www.google.com/search?q=" + encodeURIComponent(B.name + " " + B.area + " reviews");
    const stars = n => `<span class="stars" aria-label="${n} out of 5 stars">${I.star.repeat(Math.round(n))}</span>`;
    const list = (G.reviews || []).filter(r => r && r.text);
    const gSvg = `<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>`;
    const initials = n => String(n || "?").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
    const paras = t => String(t).split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join("");
    const card = (r, i) => `<figure class="rv-card reveal">
  <header class="rv-head">
    <span class="rv-avatar rv-av${i % 4}" aria-hidden="true">${esc(initials(r.name))}</span>
    <span class="rv-who"><b>${esc(r.name || "")}</b>${r.meta ? `<small>${esc(r.meta)}</small>` : ""}</span>
    <span class="rv-g" title="Posted on Google" aria-label="Posted on Google">${gSvg}</span>
  </header>
  <div class="rv-rate">${stars(r.stars || 5)}${r.when ? `<small>${esc(r.when)}</small>` : ""}</div>
  <blockquote class="rv-text">${paras(r.text)}</blockquote>
  <button type="button" class="rv-more" hidden>Read more</button>
</figure>`;
    const H = G.highlight;
    const gBtn = `<a class="g-btn" href="${esc(readUrl)}" target="_blank" rel="noopener">
    <span class="g-logo" aria-hidden="true">${gSvg}</span>
    <span class="g-text"><span class="stars" aria-hidden="true">${I.star.repeat(5)}</span><b>Read our Google reviews</b></span>
    <span class="g-arrow" aria-hidden="true">→</span>
  </a>${G.writeUrl ? `<a class="btn" href="${esc(G.writeUrl)}" target="_blank" rel="noopener">Leave a review</a>` : ""}`;
    const btnHost = $("#rvBtn");
    if (btnHost) btnHost.innerHTML = `<div class="rv-btns">${gBtn}</div>`;
    host.innerHTML = `
${G.rating ? `<p class="rv-summary">${stars(+G.rating)}<strong>${esc(G.rating)}</strong> on Google${G.count ? ` · ${esc(G.count)} reviews` : ""}</p>` : ""}
${list.length ? `<div class="rv-grid">${list.map(card).join("")}</div>` :
  `<p class="center muted rv-empty">Ordered from us before? We'd love to hear how your cake went.</p>`}
${btnHost ? "" : `<div class="rv-btns">${gBtn}</div>`}`;
    // Long reviews are clamped; show "Read more" only where text is actually cut off
    const fit = () => host.querySelectorAll(".rv-card").forEach(c => {
      const t = c.querySelector(".rv-text"), b = c.querySelector(".rv-more");
      if (c.classList.contains("open")) return;
      b.hidden = t.scrollHeight <= t.clientHeight + 2;
    });
    host.addEventListener("click", e => {
      const b = e.target.closest(".rv-more"); if (!b) return;
      const c = b.closest(".rv-card"), open = c.classList.toggle("open");
      b.textContent = open ? "Show less" : "Read more";
      b.setAttribute("aria-expanded", open);
    });
    fit(); window.addEventListener("load", fit, { once: true });
    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(fit, 150); });
  };

  /* ---------- Quote form: one form for the Contact page and every cake page ---------- */
  const Q = D.QUOTE;
  const leadNote = () => `<div class="note-box">${I.info}<div>Every cake is made to order, so we'll reply with a personal quote. Please give us at least <strong>${C.leadTimeDays} days</strong> for simple cakes and <strong>2 weeks</strong> for themed, sculpted or tiered designs. Pickup only.</div></div>`;

  function quoteForm(host, opts = {}) {
    const p = opts.product;
    const preKind = p ? ({ cupcake: "cupcakes", dessert: "dessert" }[p.kind] || "cake") : "";
    const preTiers = p && preKind === "cake" ? (p.kind === "tiered" ? 2 : 1) : "";
    const tiles = (name, list, pre) => list.map(o => `<label class="tile sm"><input type="radio" name="${name}" value="${esc(o.v)}"${o.v === pre ? " checked" : ""}><span class="emo">${o.emo}</span><b>${esc(o.label || o.v)}</b></label>`).join("");
    const chips = (name, list, pre) => list.map(o => (typeof o === "string" ? { v: o } : o)).map(o => `<label class="pchip"><input type="radio" name="${name}" value="${esc(o.v)}"${o.v === pre ? " checked" : ""}><span>${esc(o.v)}${o.note ? `<small>${esc(o.note)}</small>` : ""}</span></label>`).join("");
    host.innerHTML = `
<form class="card builder" id="qForm" novalidate>${opts.anchor ? '<span id="custom" class="anchor"></span>' : ""}
  <h3>${p ? "Request a quote for this design" : "Get a free quote"}</h3>
  <p class="muted b-sub">Tap a few choices and we'll reply with a personal quote within one business day.</p>
  <ol class="b-progress two" aria-label="Steps"><li class="on"><span>1</span>Your order</li><li><span>2</span>Your details</li></ol>

  <div class="b-step on" data-step="1">
    <p class="b-label">Theme <span class="req">*</span></p>
    <div class="tiles t3" data-group="theme">${tiles("theme", Q.themes)}</div>
    <div class="field b-other" id="qThemeWrap" hidden><input id="qThemeText" name="themeText" maxlength="60" aria-label="Tell us more about the occasion"></div>

    <p class="b-label">What would you like? <span class="req">*</span></p>
    <div class="tiles t3" data-group="kind">${tiles("kind", Q.kinds, preKind)}</div>

    <div class="b-branch" data-for="cake" hidden>
      <p class="b-label">Cake size <span class="req">*</span></p>
      <div class="pchips" data-group="cakeSize">${chips("cakeSize", Q.cakeSizes)}</div>
      <p class="b-label">How many tiers? <span class="req">*</span></p>
      <div class="field b-num"><input id="qTiers" name="tiers" type="number" min="1" step="1" value="${preTiers}" inputmode="numeric" placeholder="e.g. 1" aria-label="How many tiers"></div>
    </div>

    <div class="b-branch" data-for="cupcakes" hidden>
      <p class="b-label">Cupcakes per box <span class="req">*</span></p>
      <div class="pchips" data-group="box">${chips("box", Q.cupcakeBox)}</div>
    </div>

    <div class="b-branch" data-for="dessert" hidden>
      <p class="b-label">Amount of dessert cups <span class="req">*</span> <small>minimum ${Q.dessertMin}</small></p>
      <div class="field b-num"><input id="qCups" name="cups" type="number" min="${Q.dessertMin}" step="1" value="${Q.dessertMin}" inputmode="numeric" aria-label="Amount of dessert cups"></div>
      <p class="b-label">Cup size <span class="req">*</span></p>
      <div class="pchips" data-group="cup">${chips("cup", Q.dessertSizes)}</div>
    </div>

    <div class="b-branch" data-for="any" hidden>
      <p class="b-label">Flavour <span class="req">*</span> <small>pick any</small></p>
      <div class="pchips" data-group="flavour" id="qFlav"></div>
      <div class="field b-other" id="qFlavWrap" hidden><input id="qFlavText" name="flavourText" maxlength="60" placeholder="Which flavour? e.g. Coffee, Pistachio, Mango" aria-label="Other flavour"></div>
      <div class="form-grid" style="margin-top:24px">
        <div class="field full" id="qIdeaWrap"><label for="qIdea"><span id="qIdeaLabel">Your cake idea</span> <span class="req" id="qIdeaReq">*</span></label><textarea id="qIdea" name="idea" rows="3"></textarea></div>
        <div class="field full"><label for="qNotes">Additional notes</label><textarea id="qNotes" name="notes" rows="2" placeholder="Allergies, message on the cake, pickup time, anything else"></textarea></div>
      </div>
    </div>
  </div>

  <div class="b-step" data-step="2">
    <div class="form-grid">
      <div class="field"><label for="qName">Your name <span class="req">*</span></label><input id="qName" autocomplete="name" required></div>
      <div class="field"><label for="qEmail">Email <span class="req">*</span></label><input id="qEmail" type="email" autocomplete="email" required></div>
      <div class="field"><label for="qPhone">Phone <span class="req">*</span></label><input id="qPhone" type="tel" autocomplete="tel" required></div>
      <div class="field"><label for="qDate">Pickup date <span class="req">*</span></label><input id="qDate" type="date" required></div>
    </div>
  </div>

  <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="form-msg" id="qMsg" role="status"></div>
  <div class="b-nav">
    <button class="btn ghost" type="button" id="qBack" hidden>Back</button>
    <button class="btn" type="button" id="qNext">Next</button>
    <button class="btn" type="submit" id="qSend" hidden>Send my request</button>
  </div>
</form>`;

    const form = $("#qForm", host), msg = $("#qMsg", form), send = $("#qSend", form), back = $("#qBack", form), next = $("#qNext", form);
    const dateIn = $("#qDate", form);
    const t = new Date(); t.setDate(t.getDate() + 1); dateIn.min = isoDate(t);   // only past days and today are locked
    const pick = n => $$(`[name="${n}"]:checked`, form).map(i => i.value).join(", ");
    const say = (txt, ok) => { msg.className = "form-msg show " + (ok ? "ok" : "err"); msg.textContent = txt; };
    const shake = el => { el.classList.add("shake"); setTimeout(() => el.classList.remove("shake"), 500); el.scrollIntoView({ behavior: "smooth", block: "center" }); };
    const grp = n => $(`[data-group="${n}"]`, form);
    const themeWrap = $("#qThemeWrap", form), themeText = $("#qThemeText", form);
    const flavWrap = $("#qFlavWrap", form), flavText = $("#qFlavText", form), idea = $("#qIdea", form);
    const kind = () => pick("kind");
    const kindLabel = () => (Q.kinds.find(k => k.v === kind()) || {}).label || "";
    const ideaNeeded = () => !p && kind() !== "dessert";

    // flavour chips depend on what they're ordering
    function drawFlavours() {
      const k = kind(); if (!k) return;
      const was = $$('[name="flavour"]:checked', form).map(i => i.value);
      $("#qFlav", form).innerHTML = Q.flavours[k].map(f => `<label class="pchip sw"><input type="checkbox" name="flavour" value="${esc(f)}"${was.includes(f) ? " checked" : ""}><span><i style="--c:${Q.swatch[f] || "var(--lilac)"}"></i>${esc(f)}</span></label>`).join("")
        + `<label class="pchip"><input type="checkbox" id="qFlavOther"${flavWrap.hidden ? "" : " checked"}><span>＋ Other</span></label>`;
    }
    function syncKind() {
      const k = kind();
      $$(".b-branch", form).forEach(b => b.hidden = !(b.dataset.for === k || (b.dataset.for === "any" && k)));
      drawFlavours();
      const word = { cake: "cake", cupcakes: "cupcake" }[k] || "";
      $("#qIdeaWrap", form).hidden = k === "dessert";
      $("#qIdeaLabel", form).textContent = p ? "Changes or personal touches" : `Your ${word} idea`;
      $("#qIdeaReq", form).hidden = !ideaNeeded();
      idea.placeholder = p ? "Colours, name or age, changes to this design" : "Theme, colours, message, inspiration links…";
    }
    syncKind();

    form.addEventListener("change", e => {
      const n = e.target.name;
      if (msg.classList.contains("err")) msg.className = "form-msg";
      if (n === "theme") {
        const th = Q.themes.find(x => x.v === e.target.value);
        themeWrap.hidden = !th.ask; themeText.placeholder = th.ask || ""; themeText.value = "";
        if (th.ask) themeText.focus();
        msg.className = "form-msg";
      }
      if (n === "kind") syncKind();
      if (e.target.id === "qFlavOther") { flavWrap.hidden = !e.target.checked; if (e.target.checked) flavText.focus(); }
    });


    const theme = () => { const v = pick("theme"), x = themeText.value.trim(); if (!x) return v; return v === "Something else" ? x : `${v} (${x})`; };
    const flavours = () => [pick("flavour"), !flavWrap.hidden && flavText.value.trim()].filter(Boolean).join(", ");
    const num = el => Math.floor(+el.value || 0);
    // what they're ordering, in a few words
    function order() {
      const k = kind();
      if (k === "cake") {
        const t = num($("#qTiers", form)), tiers = `${t} tier${t > 1 ? "s" : ""}`;
        return { short: `${pick("cakeSize")} cake, ${tiers}`, lines: [["Size", pick("cakeSize")], ["Tiers", tiers]] };
      }
      if (k === "cupcakes") {
        return { short: `Cupcakes, ${pick("box")}`, lines: [["Cupcakes", pick("box")]] };
      }
      const n = num($("#qCups", form));
      return { short: `${n} × ${pick("cup")} dessert cups`, lines: [["Dessert cups", `${n} cups, ${pick("cup")} each`]] };
    }

    const steps = $$(".b-step", form), dots = $$(".b-progress li", form);
    function show(i) {
      steps.forEach((s, j) => s.classList.toggle("on", j === i));
      dots.forEach((s, j) => { s.classList.toggle("on", j === i); s.classList.toggle("done", j < i); });
      back.hidden = i === 0; next.hidden = i === 1; send.hidden = i !== 1;
      msg.className = "form-msg";
      const top = form.getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.scrollY + top - 100, behavior: "smooth" });
      if (i === 1) setTimeout(() => $("#qName", form).focus({ preventScroll: true }), 50);
    }
    const step1Ok = () => {
      if (!pick("theme")) { say("Please choose a theme."); shake(grp("theme")); return false; }
      const k = kind();
      if (!k) { say("Please choose a cake, cupcakes or dessert cups."); shake(grp("kind")); return false; }
      if (k === "cake") {
        if (!pick("cakeSize")) { say("Please choose a cake size."); shake(grp("cakeSize")); return false; }
        if (num($("#qTiers", form)) < 1) { say("Please type how many tiers."); $("#qTiers", form).focus(); return false; }
      }
      if (k === "cupcakes") {
        if (!pick("box")) { say("Please choose 6 or 12 cupcakes per box."); shake(grp("box")); return false; }
      }
      if (k === "dessert") {
        if (num($("#qCups", form)) < Q.dessertMin) { say(`The minimum order is ${Q.dessertMin} dessert cups.`); $("#qCups", form).focus(); return false; }
        if (!pick("cup")) { say("Please choose a cup size."); shake(grp("cup")); return false; }
      }
      if (!flavours()) {
        if (!flavWrap.hidden) { say("Please type your flavour."); flavText.focus(); }
        else { say("Please pick at least one flavour."); shake(grp("flavour")); }
        return false;
      }
      if (ideaNeeded() && !idea.value.trim()) { say(`Please tell us a little about your ${kind() === "cupcakes" ? "cupcake" : "cake"} idea.`); idea.focus(); return false; }
      return true;
    };
    next.addEventListener("click", () => { if (step1Ok()) show(1); });
    back.addEventListener("click", () => show(0));
    dots[0].addEventListener("click", () => show(0));
    form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "INPUT" && !next.hidden) { e.preventDefault(); next.click(); } });

    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (form.company.value) return; // bot
      if (!next.hidden) return next.click();
      if (!step1Ok()) return show(0);
      const bad = $$("[required]", steps[1]).find(f => !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)));
      if (bad) { say("Please add your name, a valid email, phone and pickup date."); bad.focus(); return; }
      if (dateIn.value < dateIn.min) { say("Please choose a pickup date from tomorrow onwards."); dateIn.focus(); return; }

      const name = $("#qName", form).value.trim(), email = $("#qEmail", form).value.trim(), phone = $("#qPhone", form).value.trim(), date = dateIn.value;
      const o = order(), notes = $("#qNotes", form).value.trim(), ideaTxt = kind() === "dessert" ? "" : idea.value.trim();
      const lines = [["Theme", theme()], ["Order", kindLabel()], p && ["Design", p.name], ...o.lines, ["Flavours", flavours()],
        ideaTxt && [p ? "Changes" : "Idea", ideaTxt], notes && ["Notes", notes]].filter(Boolean);
      const enquiry = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
      const data = Object.assign({ Name: name, Email: email, Phone: phone, "Pickup date": date }, Object.fromEntries(lines));
      const prm = { from_name: name, reply_to: email, phone, date_needed: date, guests: o.short, enquiry,
        occasion: `${theme()}: ${kindLabel()}${p ? ` (${p.name})` : ""}` };
      const subject = `Quote request: ${kindLabel()}${p ? ` (${p.name})` : ""} for ${theme()}, from ${name}`;

      send.disabled = true; send.textContent = "Sending…";
      try {
        const mode = await sendForm("contact", subject, data, prm);
        if (mode === "mailto") say("Your email app has opened with your request. Just press send!", true);
        else {
          form.reset(); themeWrap.hidden = flavWrap.hidden = true; syncKind(); show(0);
          say("Thank you! We'll reply with your quote within one business day.", true);
        }
      } catch (err) {
        say(`Something went wrong. Please call or text us on ${B.phone}.`);
      } finally { send.disabled = false; send.textContent = "Send my request"; }
    });
  }

  /* ---------- Fill contact placeholders on any page ---------- */
  function fillBusiness() {
    $$("[data-biz]").forEach(el => {
      const k = el.dataset.biz;
      if (k === "phone") { el.textContent = B.phone; if (el.tagName === "A") el.href = tel; }
      else if (k === "email") { el.textContent = B.email; if (el.tagName === "A") el.href = "mailto:" + B.email; }
      else if (B[k] != null) el.textContent = B[k];
    });
    $$("[data-lead]").forEach(el => el.textContent = C.leadTimeDays);
    $$("[data-icon]").forEach(el => el.innerHTML = I[el.dataset.icon] || "");
  }

  /* ---------- Banner photo row on inner pages ---------- */
  const BANNER = {
    about: ["red-rose-bouquet", "woodland-fox", "rose-cupcakes"], shop: ["rose-basket", "garden-rose-tiers", "rose-cupcakes"],
    gallery: ["teapot", "silver-jubilee", "little-shark"],
    contact: ["garden-rose-tiers", "frangipani-leaf", "glam-makeup"], track: ["dessert-cups", "graduation-cap", "rose-cupcakes"]
  };
  function bannerPhotos() {
    const b = $(".page-banner .container"), imgs = BANNER[page];
    if (!b || !imgs) return;
    // wrap the text in its own column so the banner can sit side by side with the photos
    const txt = document.createElement("div"); txt.className = "banner-text";
    while (b.firstChild) txt.append(b.firstChild);
    b.append(txt);
    // the photo itself is a faded CSS backdrop (.page-banner.has-photo::after); no arch photos here any more
    b.closest(".page-banner").classList.add("has-photo");
  }

  /* ---------- Boot ---------- */
  renderChrome();
  fillBusiness();
  bannerPhotos();
  if (pages[page]) pages[page]();
  reveal();
})();
