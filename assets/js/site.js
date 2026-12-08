/* =========================================================
   Khatu Shyam Enterprises — shared site script
   EDIT CONTACT DETAILS HERE. Every page reads from this block.
   ========================================================= */
const SITE = {
  name: "Khatu Shyam Enterprises",
  tagline: "Decades of Trust, Woven into Every Product",
  // Details from the company's visiting card
  phoneDisplay: "+91 72061 37000",
  phoneDial: "+917206137000",
  phone2Display: "+91 91323 97000",     // second office line; "" to hide
  phone2Dial: "+919132397000",
  whatsapp: "917206137000",             // country code + number, digits only
  email: "khatushyamenterprises@yahoo.com",
  people: [                             // named contacts shown on the contact page
    ["Ashok Garg", "+91 98121 26464", "+919812126464"],
    ["Sandeep Garg", "+91 98122 36464", "+919812236464"],
  ],
  addressLines: [
    "Khatu Shyam Enterprises",
    "Plot No. 71-72, Gali No. 10, Baljeet Nagar",
    "Opp. Malik Petrol Pump, Sanoli Road",
    "Panipat 132103, Haryana, India",
  ],
  footerAddress: "Plot 71-72, Gali 10, Baljeet Nagar, Sanoli Road, Panipat 132103",
  mapQuery: "Malik Petrol Pump, Sanoli Road, Panipat, Haryana 132103",
  social: {
    instagram: "",                      // TODO: paste full profile URLs; empty = hidden
    facebook: "",
    linkedin: "",
  },
  // The grey strip under the header scrolls these lines. Use it for news such as trade fairs:
  // e.g. "Meet us at IHGF Delhi Fair, Hall X, Stand Y". Leave the list empty to hide the strip.
  announcements: [
    "Manufacturers of rugs, poufs, throws, cushions, bed linen and table linen",
    "Panipat, India · since 1992",
    "In-house fabric and rug weaving",
    "Original collections and buyer-specific development",
    "Visit our product showroom in Panipat",
  ],
};

const NAV = [
  ["index.html", "Home", "home"],
  ["about.html", "About Us", "about"],
  ["products.html", "Products", "products"],
  ["manufacturing.html", "Manufacturing", "manufacturing"],
  ["design-development.html", "Design & Development", "design"],
  ["contact.html", "Contact Us", "contact"],
];

const ICONS = {
  whatsapp:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path d="M16.6 14.3c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.4z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v8h4v-8H17l.5-4h-4V9c0-.6.4-1 1-1z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="5" r="2"/><path d="M10 9h4v2c.6-1.2 2-2.3 4-2.3 3.3 0 4 2.2 4 5V21h-4v-6.3c0-1.5-.3-2.8-1.9-2.8-1.7 0-2.1 1.2-2.1 2.7V21h-4z"/></svg>',
};

/* Error prevention: the TODO placeholder numbers above must never go live as working links.
   While a value still looks like a placeholder, phone links are hidden and WhatsApp
   links fall back to the enquiry form. */
const isReal = (v) => Boolean(v) && !/0{5,}/.test(String(v).replace(/\D/g, ""));
const HAS_PHONE = isReal(SITE.phoneDial);
const HAS_WA = isReal(SITE.whatsapp);
if (!HAS_PHONE || !HAS_WA) console.warn("site.js: phone/WhatsApp in SITE are still placeholders; those links are hidden or redirected to the form.");

const waLink = (text) =>
  HAS_WA
    ? `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`
    : "contact.html#enquiry";
const waTarget = HAS_WA ? ' target="_blank" rel="noopener"' : "";

/* ---------- Header ---------- */
function renderHeader() {
  const slot = document.querySelector("[data-header]");
  if (!slot) return;
  const page = document.body.dataset.page || "";
  const links = NAV.map(
    ([href, label, key]) =>
      `<li><a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a></li>`
  ).join("");
  slot.outerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="${SITE.name}, home">
        <img src="assets/img/logo-mark.svg" alt="" width="54" height="34">
        <span><b>Khatu Shyam Enterprises</b><small>Home textiles since 1992</small></span>
      </a>
      <a class="btn header-cta" href="contact.html#enquiry">Enquire</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><i></i><span class="vh">Menu</span></button>
      <nav class="nav" id="site-nav" aria-label="Main">
        <ul>${links}</ul>
        <a class="btn" href="contact.html#enquiry">Send an enquiry</a>
      </nav>
    </div>
  </header>${renderTicker()}`;

  const toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
}

/* ---------- Announcement strip ---------- */
function renderTicker() {
  const items = (SITE.announcements || []).filter(Boolean);
  if (!items.length) return "";
  // repeat so one copy always fills wide screens, then duplicate for a seamless loop
  const base = Array.from({ length: Math.max(1, Math.ceil(6 / items.length)) }, () => items).flat();
  const list = base.map((t) => `<li>${t}</li>`).join("");
  return `
  <div class="ticker" role="region" aria-label="Announcements">
    <div class="ticker-track"><ul>${list}</ul><ul aria-hidden="true">${list}</ul></div>
    <button class="ticker-toggle" type="button" aria-label="Pause announcements">
      <svg class="pause" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1" width="3" height="10"/><rect x="7" y="1" width="3" height="10"/></svg>
      <svg class="play" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1l8 5-8 5z"/></svg>
    </button>
  </div>`;
}

function initTicker() {
  const t = document.querySelector(".ticker");
  const b = t && t.querySelector(".ticker-toggle");
  if (!b) return;
  b.addEventListener("click", () => {
    // the label itself changes, so no aria-pressed (a pressed "Play" button would be misread)
    const paused = t.classList.toggle("paused");
    b.setAttribute("aria-label", paused ? "Play announcements" : "Pause announcements");
  });
}

/* ---------- Footer ---------- */
function renderFooter() {
  const slot = document.querySelector("[data-footer]");
  if (!slot) return;
  const socials = Object.entries(SITE.social)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}">${ICONS[k]}</a>`)
    .join("");
  const year = new Date().getFullYear();
  slot.outerHTML = `
  <footer class="site-footer">
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="${SITE.name}, home">
        <img src="assets/img/logo-mark.svg" alt="" width="60" height="38">
        <span><b>Khatu Shyam Enterprises</b><small>Panipat, India</small></span>
      </a>
      <p class="footer-line">${SITE.tagline}</p>
      <ul class="footer-links">
        <li><a href="about.html">About us</a></li>
        <li><a href="products.html">All products</a></li>
        <li><a href="rugs.html">Rugs</a></li>
        <li><a href="runners.html">Runners</a></li>
        <li><a href="poufs.html">Poufs</a></li>
        <li><a href="throws.html">Throws</a></li>
        <li><a href="bedcovers.html">Bedcovers</a></li>
        <li><a href="bath-mats.html">Bath mats</a></li>
        <li><a href="manufacturing.html">Manufacturing</a></li>
        <li><a href="design-development.html">Design</a></li>
        <li><a href="contact.html#faq">Buyer FAQ</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <div class="footer-contact">
        <span>${SITE.footerAddress || SITE.addressLines.slice(1).join(", ")}</span>
        ${HAS_PHONE ? `<a href="tel:${SITE.phoneDial}">${SITE.phoneDisplay}</a>` : ""}
        ${SITE.phone2Display ? `<a href="tel:${SITE.phone2Dial}">${SITE.phone2Display}</a>` : ""}
        <a href="mailto:${SITE.email}">${SITE.email}</a>
      </div>
      ${socials ? `<div class="socials">${socials}</div>` : ""}
      ${HAS_WA ? `<a class="btn outline" href="${waLink("Hello, I would like to enquire about your products.")}"${waTarget}>WhatsApp us</a>` : `<a class="btn outline" href="contact.html#enquiry">Send an enquiry</a>`}
      <p class="footer-bottom">© ${year} ${SITE.name}. All rights reserved.</p>
    </div>
  </footer>
  ${HAS_WA ? `<a class="wa-float" href="${waLink("Hello, I would like to enquire about your products.")}"${waTarget} aria-label="Chat with us on WhatsApp">${ICONS.whatsapp}</a>` : ""}`;
}

/* ---------- Fill contact details anywhere on the page ---------- */
function fillSiteData() {
  document.querySelectorAll("[data-site]").forEach((el) => {
    const key = el.dataset.site;
    if (key === "phone") {
      if (HAS_PHONE) {
        el.textContent = SITE.phoneDisplay; el.href = `tel:${SITE.phoneDial}`;
        if (SITE.phone2Display && el.closest(".contact-lines")) {
          el.insertAdjacentHTML("afterend", `<br><a href="tel:${SITE.phone2Dial}">${SITE.phone2Display}</a>`);
        }
      }
      else { const row = el.closest("li"); (row || el).hidden = true; }
    }
    if (key === "people") {
      el.innerHTML = (SITE.people || []).map(([n, d, tel]) => `${n}: <a href="tel:${tel}">${d}</a>`).join("<br>");
      if (!(SITE.people || []).length) { const row = el.closest("li"); (row || el).hidden = true; }
    }
    if (key === "email") { el.textContent = SITE.email; el.href = `mailto:${SITE.email}`; }
    if (key === "whatsapp") {
      if (HAS_WA) { el.href = waLink("Hello, I would like to enquire about your products."); }
      else {
        // hide WhatsApp-only rows/buttons rather than send people to a dead number
        const row = el.closest(".contact-lines li");
        (row || el).hidden = true;
        el.removeAttribute("target");
      }
    }
    if (key === "address") { el.innerHTML = SITE.addressLines.join("<br>"); }
    if (key === "map") {
      el.src = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=13&output=embed`;
    }
    if (key === "map-link") {
      el.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`;
    }
  });
  document.querySelectorAll("[data-wa-icon]").forEach((el) => el.insertAdjacentHTML("afterbegin", ICONS.whatsapp));
}

/* ---------- The loom (home hero) ----------
   A loom that never stops: bare warp threads at the top, a shuttle that
   carries each weft pick across, the reed that beats it in, and cloth that
   rolls down out of the frame. Dari stripes alternate with kilim diamonds
   and zigzags; where a blue warp band crosses red weft the cell turns navy,
   the same crossing as the KE logo. Tones stay muted so the headline reads.
   Reduced-motion visitors get a still frame of the cloth. */
function initLoom() {
  // Stand-in for the hero photograph: skipped as soon as an <img> is placed in .hero-media
  const fig = document.querySelector(".hero-media");
  if (!fig || fig.querySelector("img")) return;
  const canvas = fig.querySelector("canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const C = { cotton: "#b9a998", red: "#9c8471", navy: "#6f5f52", blue: "#a89684", gap: "#4f443b" };

  const expand = (bands) => bands.flatMap(([v, n]) => Array(n).fill(v));
  const warpBlue = expand([
    [false, 10], [true, 7], [false, 2], [true, 2], [false, 22], [true, 12], [false, 18], [true, 3], [false, 6],
  ]);

  // one repeat of the cloth, bottom to top; motif bands draw a pattern per cell
  const diamond = (k, c) => {
    const d = Math.abs((c % 14) - 7) + Math.abs(k - 6);
    return d === 6 ? "red" : d <= 2 ? "navy" : d === 4 ? "blue" : "cotton";
  };
  const zigzag = (k, c) => {
    const p = c % 16, z = p < 8 ? p : 16 - p;
    return Math.abs(k - z) <= 1 ? "navy" : "cotton";
  };
  const bands = [
    [6, "cotton"], [3, "navy"], [2, "cotton"], [13, diamond], [2, "cotton"], [3, "navy"],
    [9, "cotton"], [7, "red"], [2, "cotton"], [2, "blue"], [2, "cotton"], [9, zigzag],
    [2, "cotton"], [2, "blue"], [2, "cotton"], [7, "red"], [12, "cotton"],
  ];
  const recipe = bands.flatMap(([n, w]) => Array.from({ length: n }, (_, k) => [w, k]));

  const colour = (r, c) => {
    const [w, k] = recipe[r % recipe.length];
    const yarn = typeof w === "function" ? w(k, c) : w;
    if (warpBlue[c % warpBlue.length]) {
      if (yarn === "cotton") return C.blue;
      if (yarn === "red") return C.navy;
    }
    return C[yarn];
  };

  // all geometry in device pixels so rows never leave hairline seams
  let W = 0, H = 0, dpr = 1, size = 10, cols = 0, fellY = 0;
  let cloth, cctx, spare, sctx, nextRow = 0, pick = 0, dir = 1;
  let state = "pass", phaseStart = 0, last = 0, raf = 0, running = false;
  let passMs = 1400;
  const beatMs = 460;

  function rowCells(g, r, y, from = 0, to = cols) {
    for (let c = from; c < to; c++) {
      const x = c * size;
      g.fillStyle = colour(r, c);
      g.fillRect(x, y, size, size);
      // over-under texture: alternate cells sit a shade deeper
      if ((c + r) & 1) { g.fillStyle = "rgba(40,30,22,0.07)"; g.fillRect(x, y, size, size); }
      g.fillStyle = "rgba(19,32,58,0.09)";
      g.fillRect(x, y + size - Math.max(1, dpr | 0), size, Math.max(1, dpr | 0));
    }
  }

  function setup() {
    const rect = fig.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = Math.max(1, Math.round(rect.width * dpr));
    H = canvas.height = Math.max(1, Math.round(rect.height * dpr));
    size = Math.round((rect.width < 500 ? 7 : 10) * dpr);
    cols = Math.ceil(W / size);
    fellY = Math.round((H * 0.26) / size) * size;
    passMs = 650 + rect.width * 0.3;

    const ch = H - fellY + size;
    cloth = document.createElement("canvas"); cloth.width = W; cloth.height = ch; cctx = cloth.getContext("2d");
    spare = document.createElement("canvas"); spare.width = W; spare.height = ch; sctx = spare.getContext("2d");
    // start with the frame already full of cloth: newest row on top
    const n = Math.ceil(ch / size);
    nextRow = recipe.length * 4 + n;
    for (let i = 0; i < n; i++) rowCells(cctx, nextRow - 1 - i, i * size);
  }

  // finished pick joins the cloth: everything rolls down one row
  function commit() {
    sctx.clearRect(0, 0, W, spare.height);
    sctx.drawImage(cloth, 0, 0);
    cctx.clearRect(0, 0, W, cloth.height);
    cctx.drawImage(spare, 0, size);
    rowCells(cctx, nextRow, 0);
    nextRow++;
  }

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function drawWarp(shedMix) {
    ctx.fillStyle = C.gap;
    ctx.fillRect(0, 0, W, fellY);
    const tw = Math.max(1, size - 4 * dpr);
    for (let c = 0; c < cols; c++) {
      // the shed: alternate threads lift for each pick, crossfading on the beat
      const up = (c + pick) & 1;
      const lift = up ? 1 - shedMix : shedMix;
      const base = warpBlue[c % warpBlue.length] ? [168, 150, 132] : [233, 223, 211];
      const a = warpBlue[c % warpBlue.length] ? 0.4 + 0.35 * lift : 0.14 + 0.22 * lift;
      ctx.fillStyle = `rgba(${base[0]},${base[1]},${base[2]},${a.toFixed(3)})`;
      ctx.fillRect(c * size + (size - tw) / 2, 0, tw, fellY);
    }
    // threads arrive out of shadow at the top
    const g = ctx.createLinearGradient(0, 0, 0, fellY * 0.7);
    g.addColorStop(0, "rgba(40,33,28,0.85)");
    g.addColorStop(1, "rgba(40,33,28,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, fellY);
  }

  function drawReed(y) {
    const h = size * 2;
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.fillRect(0, y, W, h);
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    const t = Math.max(1, Math.round(dpr));
    for (let c = 0; c <= cols; c++) ctx.fillRect(c * size - (t >> 1), y, t, h);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(0, y, W, 2 * t);
    ctx.fillRect(0, y + h - 2 * t, W, 2 * t);
  }

  function drawShuttle(x, y) {
    const sw = size * 9, sh = size * 1.25;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = 6 * dpr;
    ctx.shadowOffsetY = 2 * dpr;
    ctx.beginPath();
    ctx.moveTo(x - sw / 2, y);
    ctx.quadraticCurveTo(x - sw / 4, y - sh, x, y - sh);
    ctx.quadraticCurveTo(x + sw / 4, y - sh, x + sw / 2, y);
    ctx.quadraticCurveTo(x + sw / 4, y + sh, x, y + sh);
    ctx.quadraticCurveTo(x - sw / 4, y + sh, x - sw / 2, y);
    ctx.fillStyle = "#d9c7b2";
    ctx.fill();
    ctx.restore();
    // bobbin slot with the weft yarn wound on it
    ctx.fillStyle = "#6f5f52";
    ctx.fillRect(x - sw * 0.2, y - sh * 0.35, sw * 0.4, sh * 0.7);
    ctx.fillStyle = "#b9a998";
    ctx.fillRect(x - sw * 0.16, y - sh * 0.2, sw * 0.32, sh * 0.4);
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(x - sw * 0.3, y - sh * 0.75, sw * 0.6, Math.max(1, dpr));
  }

  function frame(now) {
    // after a pause (tab hidden, scrolled away) pick up where we left off
    if (last && now - last > 250) phaseStart += now - last - 16;
    last = now;
    const t = now - phaseStart;
    const reedRest = fellY - size * 6;
    let off = 0, reedY = reedRest, shedMix = 0, shuttleX = null, laid = cols;

    if (state === "pass") {
      const p = Math.min(1, t / passMs);
      const e = ease(p);
      const sw = size * 9;
      shuttleX = dir > 0 ? -sw + (W + 2 * sw) * e : W + sw - (W + 2 * sw) * e;
      laid = Math.max(0, Math.min(cols, Math.floor((dir > 0 ? shuttleX - sw * 0.3 : W - shuttleX - sw * 0.3) / size)));
      if (p >= 1) { state = "beat"; phaseStart = now; }
    } else {
      const p = Math.min(1, t / beatMs);
      // reed swings down to the fell, packs the pick, and returns
      reedY = reedRest + (fellY - size * 3 - reedRest) * Math.sin(Math.PI * Math.min(1, p * 1.4));
      off = size * ease(Math.max(0, (p - 0.35) / 0.65));
      shedMix = ease(p);
      if (p >= 1) {
        commit();
        pick++; dir = -dir; off = 0; shedMix = 0;
        state = "pass"; phaseStart = now;
      }
    }

    drawWarp(shedMix);
    ctx.drawImage(cloth, 0, fellY + off);
    // the pick being laid, growing behind the shuttle
    const rowY = fellY - size + off;
    if (laid > 0) rowCells(ctx, nextRow, rowY, dir > 0 ? 0 : cols - laid, dir > 0 ? laid : cols);
    // soft shadow along the fell line
    ctx.fillStyle = "rgba(30,24,20,0.22)";
    ctx.fillRect(0, rowY - Math.max(1, dpr), W, Math.max(1, dpr) * 2);
    drawReed(reedY);
    if (shuttleX !== null) drawShuttle(shuttleX, fellY - size * 1.5);
  }

  function loop(now) {
    frame(now);
    raf = requestAnimationFrame(loop);
  }
  function start() {
    if (running) return;
    running = true; last = 0;
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  setup();
  phaseStart = performance.now();
  if (reduce.matches) {
    state = "beat"; phaseStart = -1e9; frame(performance.now()); // still frame, cloth settled
  } else {
    start();
    // only weave while the hero is on screen
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(fig);
    }
  }

  let lastW = fig.clientWidth, lastH = fig.clientHeight, timer = 0;
  window.addEventListener("resize", () => {
    if (Math.abs(fig.clientWidth - lastW) < 2 && Math.abs(fig.clientHeight - lastH) < 2) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      lastW = fig.clientWidth; lastH = fig.clientHeight;
      setup();
      state = "pass"; phaseStart = performance.now();
      if (reduce.matches) { state = "beat"; phaseStart = -1e9; frame(performance.now()); }
    }, 150);
  });
}

/* ---------- Enquiry forms ----------
   No server needed: "Send by email" opens the visitor's mail app with the
   enquiry filled in; "Send on WhatsApp" opens WhatsApp with the same text.
   To collect enquiries in an inbox automatically, connect a form service
   (e.g. Formspree) — see README.md. */
function initForms() {
  const params = new URLSearchParams(location.search);
  const product = params.get("product");
  const purpose = params.get("purpose"); // e.g. ?purpose=catalogue from "Request a catalogue"

  document.querySelectorAll("form[data-enquiry]").forEach((form) => {
    if (purpose) {
      const field = form.querySelector('[name="purpose"]');
      const match = field && [...field.options].find((o) => o.dataset.key === purpose);
      if (match) field.value = match.value;
    }
    if (product) {
      const field = form.querySelector('[name="product"]');
      if (field) {
        const match = [...field.options].find((o) => product.toLowerCase().startsWith(o.value.toLowerCase()) && o.value);
        if (match) field.value = match.value;
      }
      const msg = form.querySelector('[name="message"]');
      if (msg && !msg.value) msg.value = `I'm interested in: ${product}\n\n`;
    }

    const compose = () => {
      const d = new FormData(form);
      const lines = [
        `Name: ${d.get("name") || ""}`,
        `Company: ${d.get("company") || ""}`,
        `Country: ${d.get("country") || ""}`,
        `Email: ${d.get("email") || ""}`,
        `Phone: ${d.get("phone") || ""}`,
        `Looking for: ${d.get("purpose") || ""}`,
        `Buyer type: ${d.get("buyer") || ""}`,
        `Product interest: ${d.get("product") || ""}`,
        "",
        `${d.get("message") || ""}`,
      ];
      const what = d.get("purpose") ? `${d.get("purpose")}: ` : "";
      return { subject: `${what}Business enquiry from ${d.get("company") || d.get("name")}`, body: lines.join("\n") };
    };
    const status = form.querySelector(".form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const { subject, body } = compose();
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (status) {
        status.textContent = "Your email app should now be open with the enquiry filled in. Press send there to reach us. Nothing opened? Email us directly at " + SITE.email + ".";
        status.classList.add("show");
      }
    });

    const waBtn = form.querySelector("[data-send-wa]");
    if (waBtn && !HAS_WA) waBtn.hidden = true;
    if (waBtn && HAS_WA) {
      waBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        window.open(waLink(compose().body), "_blank", "noopener");
        if (status) {
          status.textContent = "WhatsApp should now be open in a new tab with your enquiry typed in. Press send there to reach us.";
          status.classList.add("show");
        }
      });
    }
  });
}

/* ---------- Product carousel ---------- */
function initCarousels() {
  document.querySelectorAll(".carousel").forEach((root) => {
    const track = root.querySelector(".carousel-track");
    const prev = root.querySelector(".carousel-btn.prev");
    const next = root.querySelector(".carousel-btn.next");
    if (!track || !prev || !next) return;
    const step = () => {
      const item = track.querySelector("li");
      return item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
    };
    // progress line under the row: shows how much of the range is in view and where
    let bar = root.querySelector(".carousel-progress span");
    if (!bar) {
      root.insertAdjacentHTML("beforeend", '<div class="carousel-progress" aria-hidden="true"><span></span></div>');
      bar = root.querySelector(".carousel-progress span");
    }
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
      const vis = track.clientWidth / track.scrollWidth;
      bar.style.width = `${Math.min(100, vis * 100)}%`;
      bar.style.left = `${(track.scrollLeft / track.scrollWidth) * 100}%`;
      root.querySelector(".carousel-progress").hidden = vis >= 0.99;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
}

/* ---------- Sections fade up as they enter the screen ----------
   Offset & delay: inside a revealed block, items of a list or grid follow one another
   (each gets --d), so the eye reads them in order instead of all at once. */
const STAGGER = ".icon-grid > li, .carousel-track > li, .dots > li, .intro .facts > div, .journey > li, .collection > .item, .process > li, .strengths > li, .faq > details, .pillars > div, .facts-grid > div, .gallery > div, .index > li, .ticks > li";

function initReveal() {
  const blocks = document.querySelectorAll("main .section .wrap > *, main .feature > *, main .enquire .wrap");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const show = (block) => {
    block.classList.add("in");
    block.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  blocks.forEach((block) => {
    if (block.getBoundingClientRect().top < innerHeight) return; // already on screen: leave alone
    block.classList.add("reveal");
    prepareThread(block);
    let i = 0, parent = null;
    block.querySelectorAll(STAGGER).forEach((el) => {
      if (el.parentElement !== parent) { parent = el.parentElement; i = 0; } // restart per list
      el.classList.add("reveal");
      el.style.setProperty("--d", `${Math.min(i++, 8) * 90}ms`);
    });
    io.observe(block);
  });
}

/* ---------- Value change: figures count up the first time they are seen ----------
   Years are left alone (a year counting up reads as noise); only quantities animate.
   Screen readers get the final value from aria-label straight away. */
function initCounters() {
  const els = [...document.querySelectorAll("[data-count], .intro .facts b")];
  if (!els.length || !("IntersectionObserver" in window)) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const run = (el) => {
    const m = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!m) return;
    const end = Number(m[1]), suffix = m[2];
    if (end >= 1000 || reduce) return; // a year, or motion is reduced: show as is
    el.setAttribute("aria-label", el.textContent.trim());
    const start = performance.now(), dur = 1400;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      el.textContent = `${Math.round(ease(t) * end)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

/* =========================================================
   THE THREAD: a second layer of motion (styles at the end of style.css)
   ========================================================= */
const FINE_POINTER = matchMedia("(hover: hover) and (pointer: fine)").matches;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Headings rise word by word: wrap each word, keeping <br> and inline tags as they are.
   The text itself is unchanged, so screen readers and aria-labelledby read it normally. */
function splitWords(h) {
  if (h.dataset.split) return;
  h.dataset.split = "1";
  let wi = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const w = document.createElement("span");
          const inner = document.createElement("span");
          w.className = "w";
          w.style.setProperty("--wi", wi++);
          inner.textContent = part;
          w.append(inner);
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === Node.ELEMENT_NODE && n.tagName !== "BR") walk(n);
    });
  };
  walk(h);
  h.classList.add("words-pending");
}

/* Called by initReveal for each block that will animate in */
function prepareThread(block) {
  (block.matches("h2") ? [block] : block.querySelectorAll("h2")).forEach(splitWords);
  [...(block.matches(".icon-grid") ? [block] : []), ...block.querySelectorAll(".icon-grid")].forEach((grid) => {
    grid.classList.add("stitch");
    grid.querySelectorAll("svg").forEach((svg) => {
      [...svg.children].forEach((shape, si) => {
        shape.setAttribute("pathLength", "1");
        shape.style.setProperty("--si", si);
      });
    });
  });
}

/* A clicked product photo becomes the photo on the product page (cross-document view transition) */
function initPageTransitions() {
  const clear = () => document.querySelectorAll(".ph").forEach((el) => { if (el.style.viewTransitionName) el.style.viewTransitionName = ""; });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="product.html"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    clear();
    const ph = a.querySelector(".ph");
    if (!ph) return;
    // only one element may carry the name: on a product page, the main photo gives it up
    document.querySelectorAll(".detail .ph.main").forEach((el) => { if (el !== ph) el.style.viewTransitionName = "none"; });
    ph.style.viewTransitionName = "product-photo";
  });
  window.addEventListener("pageshow", clear); // coming back to this page: no stale names
}

/* Product cards lean toward the pointer, and light follows it across the photo */
function initTilt() {
  if (!FINE_POINTER || REDUCED) return;
  let current = null;
  const release = () => {
    if (!current) return;
    current.classList.remove("tilting");
    const ph = current.querySelector(".ph");
    if (ph) { ph.style.setProperty("--rx", "0deg"); ph.style.setProperty("--ry", "0deg"); }
    current = null;
  };
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".carousel-track a, .item > a, .index a");
    if (card !== current) release();
    if (!card) return;
    const ph = card.querySelector(".ph");
    if (!ph) return;
    const r = ph.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    card.classList.add("tilt", "tilting");
    ph.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
    ph.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
    ph.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    ph.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    current = card;
  }, { passive: true });
  document.addEventListener("pointerleave", release);
}

/* Product page: a round magnifier follows the pointer over the main photo */
function initLoupe() {
  const box = document.querySelector(".detail .ph.main");
  if (!box || !FINE_POINTER) return;
  const holder = box.parentElement;
  holder.style.position = "relative";
  const lens = document.createElement("div");
  lens.className = "loupe";
  lens.setAttribute("aria-hidden", "true");
  holder.append(lens);
  const R = 95, Z = 2.4;
  box.addEventListener("pointermove", (e) => {
    const img = box.querySelector("img");
    if (!img || !img.naturalWidth) return;
    const b = box.getBoundingClientRect(), h = holder.getBoundingClientRect();
    // match object-fit: cover, so the lens shows exactly what is under the pointer
    const s = Math.max(b.width / img.naturalWidth, b.height / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    const ix = (e.clientX - b.left - (b.width - dw) / 2) / dw;
    const iy = (e.clientY - b.top - (b.height - dh) / 2) / dh;
    lens.style.left = `${e.clientX - h.left - R}px`;
    lens.style.top = `${e.clientY - h.top - R}px`;
    lens.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    lens.style.backgroundSize = `${dw * Z}px ${dh * Z}px`;
    lens.style.backgroundPosition = `${R - ix * dw * Z}px ${R - iy * dh * Z}px`;
    lens.classList.add("on");
  });
  box.addEventListener("pointerleave", () => lens.classList.remove("on"));
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initTicker();
  if (typeof renderCatalogue === "function") renderCatalogue();
  fillSiteData();
  initLoom();
  initCarousels();
  initForms();
  initReveal();
  initCounters();
  initPageTransitions();
  initTilt();
  initLoupe();
});
