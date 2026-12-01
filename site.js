/* =========================================================
   Khatu Shyam Enterprises — shared site script
   EDIT CONTACT DETAILS HERE. Every page reads from this block.
   ========================================================= */
const SITE = {
  name: "Khatu Shyam Enterprises",
  tagline: "Decades of Trust, Woven into Every Product",
  phoneDisplay: "+91 00000 00000",      // TODO: real number
  phoneDial: "+910000000000",           // TODO: same number, no spaces
  whatsapp: "910000000000",             // TODO: country code + number, digits only
  email: "info@khatushyamenterprises.com", // TODO: real business email
  addressLines: ["Khatu Shyam Enterprises", "Panipat, Haryana", "India"], // TODO: full street address
  mapQuery: "Panipat, Haryana, India",  // TODO: exact address or Google Maps place name
  social: {
    instagram: "",                      // TODO: paste full profile URLs; empty = hidden
    facebook: "",
    linkedin: "",
  },
  // The grey strip under the header scrolls these lines. Use it for news such as trade fairs:
  // e.g. "Meet us at IHGF Delhi Fair, Hall X, Stand Y". Leave the list empty to hide the strip.
  announcements: [
    "Manufacturers of dari, rugs, poufs and bath mats",
    "Panipat, India · since 1992",
    "In-house fabric and dari weaving",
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
  ["showroom.html", "Showroom", "showroom"],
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
        <li><a href="dari.html">Dari</a></li>
        <li><a href="rugs.html">Rugs</a></li>
        <li><a href="poufs.html">Poufs</a></li>
        <li><a href="bath-mats.html">Bath mats</a></li>
        <li><a href="manufacturing.html">Manufacturing</a></li>
        <li><a href="design-development.html">Design</a></li>
        <li><a href="showroom.html">Showroom</a></li>
        <li><a href="contact.html#faq">Buyer FAQ</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <div class="footer-contact">
        <span>${SITE.addressLines.slice(1).join(", ")}</span>
        ${HAS_PHONE ? `<a href="tel:${SITE.phoneDial}">${SITE.phoneDisplay}</a>` : ""}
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
      if (HAS_PHONE) { el.textContent = SITE.phoneDisplay; el.href = `tel:${SITE.phoneDial}`; }
      else { const row = el.closest("li"); (row || el).hidden = true; }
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
   Weft-faced dari stripes (red / navy / cotton) cross blue warp bands;
   where blue crosses red the cell turns navy — the same crossing as the KE logo.
   Weaves upward once on load; reduced-motion users get the finished cloth. */
function initLoom() {
  // Stand-in for the hero photograph: skipped as soon as an <img> is placed in .hero-media
  const fig = document.querySelector(".hero-media");
  if (!fig || fig.querySelector("img")) return;
  const canvas = fig.querySelector("canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  // tonal undyed-cotton dari: calm enough to sit behind the headline like a photograph
  const C = { cotton: "#b9a998", red: "#9c8471", navy: "#6f5f52", blue: "#a89684", gap: "#5d5045" };

  const expand = (bands) => bands.flatMap(([color, n]) => Array(n).fill(color));
  const weft = expand([
    ["cotton", 9], ["red", 7], ["cotton", 2], ["navy", 3], ["cotton", 2], ["red", 7],
    ["cotton", 16], ["blue", 3], ["cotton", 2], ["blue", 3], ["cotton", 14], ["navy", 8],
    ["cotton", 3], ["red", 3], ["cotton", 3], ["navy", 8], ["cotton", 12],
  ]);
  const warpBlue = expand([
    [false, 10], [true, 7], [false, 2], [true, 2], [false, 22], [true, 12], [false, 18], [true, 3], [false, 6],
  ]);

  const cellColor = (r, c) => {
    const w = weft[r % weft.length];
    if (warpBlue[c % warpBlue.length]) {
      if (w === "cotton") return C.blue;
      if (w === "red") return C.navy;
    }
    return C[w];
  };

  let size = 7, cols = 0, rows = 0, dpr = 1, raf = 0;
  const unwovenRows = () => 0;

  function setup() {
    const rect = fig.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size = rect.width < 500 ? 7 : 10;
    cols = Math.ceil(rect.width / size);
    rows = Math.ceil(rect.height / size);
    // background + bare warp threads
    ctx.fillStyle = C.gap;
    ctx.fillRect(0, 0, rect.width, rect.height);
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = warpBlue[c % warpBlue.length] ? "rgba(168,150,132,0.6)" : "rgba(233,223,211,0.25)";
      ctx.fillRect(c * size + 2, 0, size - 4, rect.height);
    }
  }

  function weaveRow(r) {
    // r counts from the bottom
    const y = (rows - 1 - r) * size;
    for (let c = 0; c < cols; c++) {
      const x = c * size;
      ctx.fillStyle = cellColor(r, c);
      ctx.fillRect(x, y, size, size);
      // soft shadow between weft picks (same hue, so cotton stays cloth-like)
      ctx.fillStyle = "rgba(19,32,58,0.08)";
      ctx.fillRect(x, y + size - 1, size, 1);
    }
  }

  function reed(r) {
    const y = (rows - 1 - r) * size;
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(0, y - 3, cols * size, 2);
  }

  function drawStatic() {
    setup();
    const target = rows - unwovenRows();
    for (let r = 0; r < target; r++) weaveRow(r);
  }

  function animate() {
    setup();
    const target = rows - unwovenRows();
    const duration = 1900;
    const start = performance.now();
    let done = 0;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const upTo = Math.floor(eased * target);
      for (; done < upTo; done++) weaveRow(done);
      if (t < 1) {
        // redraw the row just above to clear the previous reed line
        if (done < rows) {
          const y = (rows - 1 - done) * size;
          ctx.fillStyle = C.gap;
          ctx.fillRect(0, y - 4, cols * size, 4);
          for (let c = 0; c < cols; c++) {
            ctx.fillStyle = warpBlue[c % warpBlue.length] ? "rgba(168,150,132,0.6)" : "rgba(233,223,211,0.25)";
            ctx.fillRect(c * size + 2, y - 4, size - 4, 4);
          }
        }
        reed(done);
        raf = requestAnimationFrame(step);
      } else {
        drawStatic();
      }
    };
    raf = requestAnimationFrame(step);
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  reduce ? drawStatic() : animate();

  let lastW = fig.clientWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(fig.clientWidth - lastW) < 2 && fig.clientHeight * dpr === canvas.height) return;
    lastW = fig.clientWidth;
    cancelAnimationFrame(raf);
    drawStatic();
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
});
