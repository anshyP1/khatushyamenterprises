/* =========================================================
   PRODUCT CATALOGUE — edit this file to update products.

   To add a product: copy one { ... } block inside "items",
   give it a unique id (lowercase-with-dashes), and fill in the text.
   To add photos: put files in assets/img/products/ and list them in
   "images", e.g. images: ["assets/img/products/dari-classic-1.jpg"].
   The first image is the main one. With no images, a woven
   placeholder is shown instead.

   NOTE: materials, sizes and constructions below are starting
   drafts. Confirm each against the actual product range.
   ========================================================= */
const CATALOGUE = {
  dari: {
    name: "Dari",
    page: "dari.html",
    tint: "t-stripe",
    designs: ["Classic stripes", "Kilim and tribal geometrics", "Chevron and herringbone", "Border and panel layouts", "Solid and two-tone", "Chindi and rag weaves"],
    materials: [
      ["Cotton", "Soft, washable and colourfast. The most popular base for everyday dari."],
      ["Jute and cotton blends", "Natural texture with a firmer hand, suited to earthy collections."],
      ["Recycled fibres", "Chindi and rag dari woven from reclaimed textile strips."],
    ],
    custom: ["Size and shape to order", "Colourways matched to your palette", "Buyer-supplied designs", "Fringe, tassel and edge finishes", "Private-label packing"],
    items: [
      { id: "classic-stripe", name: "Classic Stripe Dari", summary: "Flat-woven cotton dari with bold weft stripes. A dependable staple for any home range.", material: "100% cotton", construction: "Flat-woven", sizes: "60×90 cm to 200×300 cm, and custom", variations: "Multiple stripe widths and colourways", images: [] },
      { id: "kilim-geometric", name: "Kilim Geometric Dari", summary: "Diamond and step motifs drawn from traditional kilim, woven for a contemporary palette.", material: "Cotton or cotton–wool", construction: "Flat-woven", sizes: "Standard and custom sizes", variations: "Muted, bright and monochrome colourways", images: [] },
      { id: "chevron", name: "Chevron Weave Dari", summary: "Herringbone and chevron structures that give a flat weave depth and texture.", material: "Cotton", construction: "Flat-woven, textured", sizes: "Standard and custom sizes", variations: "Tonal and contrast versions", images: [] },
      { id: "chindi", name: "Chindi Rag Dari", summary: "Woven from reclaimed fabric strips. Every piece has its own colour rhythm.", material: "Recycled textile strips", construction: "Hand-woven rag weave", sizes: "Standard and custom sizes", variations: "Multicolour or colour-sorted", images: [] },
      { id: "border-panel", name: "Border Panel Dari", summary: "A calm field framed by a woven border, suited to living and dining spaces.", material: "Cotton", construction: "Flat-woven", sizes: "Standard and custom sizes", variations: "Border width and colour to order", images: [] },
      { id: "solid-tone", name: "Solid Tone Dari", summary: "Single and two-tone dari with a fine woven texture, made to layer and coordinate.", material: "Cotton", construction: "Flat-woven", sizes: "Standard and custom sizes", variations: "Any shade from our colour bank", images: [] },
    ],
  },

  rugs: {
    name: "Rugs",
    page: "rugs.html",
    tint: "t-navy",
    designs: ["Contemporary abstracts", "Traditional and medallion", "Geometric and graphic", "Textured loop and cut pile", "Braided and round", "Outdoor-friendly weaves"],
    materials: [
      ["Cotton", "Light, washable rugs for everyday rooms."],
      ["Wool and wool blends", "Warmth, resilience and a richer colour depth."],
      ["Jute and natural fibres", "Organic texture for natural and coastal collections."],
      ["Polyester and recycled PET", "Durable, easy-care options including outdoor use."],
    ],
    custom: ["Any size including runners and rounds", "Pile height and texture", "Colour matching to swatches", "Exclusive buyer designs", "Backing and finishing options"],
    items: [
      { id: "jute-braided", name: "Braided Jute Rug", summary: "Hand-braided natural jute in round and oval shapes. Earthy and hard-wearing.", material: "Jute", construction: "Hand-braided", sizes: "90 cm to 240 cm rounds, ovals and custom", variations: "Natural, bleached and dyed accents", images: [] },
      { id: "wool-textured", name: "Textured Wool Rug", summary: "Loop and cut pile combined to create tonal patterns you can feel underfoot.", material: "Wool or wool blend", construction: "Hand-tufted", sizes: "Standard and custom sizes", variations: "Tonal or contrast pile", images: [] },
      { id: "geometric-graphic", name: "Graphic Geometric Rug", summary: "Clean lines and confident blocks of colour for modern interiors.", material: "Cotton or wool", construction: "Flat-woven or tufted", sizes: "Standard and custom sizes", variations: "Colourways to order", images: [] },
      { id: "cotton-runner", name: "Cotton Runner", summary: "Long woven runners for hallways and kitchens, easy to wash and replace.", material: "Cotton", construction: "Flat-woven", sizes: "60×150 cm to 75×300 cm", variations: "Stripes, checks and solids", images: [] },
      { id: "outdoor-pet", name: "Indoor–Outdoor Rug", summary: "Woven from recycled PET yarn for patios, porches and high-traffic areas.", material: "Recycled PET", construction: "Flat-woven", sizes: "Standard and custom sizes", variations: "Reversible patterns", images: [] },
      { id: "shaggy", name: "Soft Shag Rug", summary: "Deep, soft pile for bedrooms and lounges.", material: "Polyester or wool", construction: "Hand-tufted shag", sizes: "Standard and custom sizes", variations: "Solid and space-dyed", images: [] },
    ],
  },

  poufs: {
    name: "Poufs",
    page: "poufs.html",
    tint: "t-red",
    designs: ["Round", "Square and cube", "Cylinder", "Floor cushions", "Knitted and braided", "Woven kilim covers"],
    materials: [
      ["Cotton", "Woven, knitted and braided cotton covers."],
      ["Jute", "Natural-fibre poufs with a hand-made character."],
      ["Wool and blends", "Chunky knits and felted textures."],
      ["Fillings", "Bean, EPS beads or recycled-fibre fill. Also supplied as unfilled covers for lower freight."],
    ],
    custom: ["Shapes and dimensions", "Covers to match your rugs and dari", "Zip, handle and base options", "Filled or unfilled supply", "Private-label tags and packing"],
    items: [
      { id: "knitted-round", name: "Knitted Round Pouf", summary: "Chunky hand-knit cotton pouf that works as a footrest or extra seat.", material: "Cotton knit", construction: "Hand-knitted cover", sizes: "Ø 40–50 cm, custom heights", variations: "Solid, ombré and two-tone", images: [] },
      { id: "jute-braided-pouf", name: "Braided Jute Pouf", summary: "Coiled and stitched jute for a natural, sculptural look.", material: "Jute", construction: "Hand-braided", sizes: "Ø 40–55 cm", variations: "Natural or with dyed bands", images: [] },
      { id: "kilim-cube", name: "Kilim Cube Pouf", summary: "Square pouf in woven kilim fabric, made to coordinate with our dari.", material: "Cotton flat-weave", construction: "Woven cover, stitched", sizes: "40×40×40 cm and custom", variations: "Any dari design as cover", images: [] },
      { id: "floor-cushion", name: "Woven Floor Cushion", summary: "Low, generous cushions for relaxed seating and kids' rooms.", material: "Cotton or cotton–jute", construction: "Woven cover", sizes: "60×60 cm and custom", variations: "Stripes, checks and textures", images: [] },
    ],
  },

  "bath-mats": {
    name: "Bath Mats",
    page: "bath-mats.html",
    tint: "t-blue",
    designs: ["Tufted and loop pile", "Chenille", "Cotton tuft with patterns", "Ribbed and waffle textures", "Contour and sets", "Printed and jacquard"],
    materials: [
      ["Cotton", "High absorbency with a soft, quick-drying pile."],
      ["Chenille", "Plush and velvety with excellent water uptake."],
      ["Microfibre and polyester", "Lightweight, quick-drying and colour-rich."],
      ["Backings", "Anti-slip latex or TPR backing available."],
    ],
    custom: ["Sizes, contour and lid-cover sets", "Pile height and density", "Anti-slip backing options", "Colour matching to towel ranges", "Retail-ready packing and labels"],
    items: [
      { id: "cotton-tufted", name: "Cotton Tufted Bath Mat", summary: "Dense cotton pile that absorbs fast and dries quickly.", material: "100% cotton", construction: "Tufted", sizes: "50×80 cm, 60×90 cm and custom", variations: "Solid, striped and bordered", images: [] },
      { id: "chenille", name: "Chenille Bath Mat", summary: "Plush chenille noodles with anti-slip backing for a soft step out of the shower.", material: "Chenille (microfibre)", construction: "Tufted with latex or TPR backing", sizes: "Standard and custom sizes", variations: "Wide colour range", images: [] },
      { id: "ribbed", name: "Ribbed Cotton Bath Mat", summary: "Woven ribs with a crisp, hotel-style texture.", material: "Cotton", construction: "Woven", sizes: "Standard and custom sizes", variations: "Tonal or contrast ribs", images: [] },
      { id: "bath-set", name: "Bath Mat Set", summary: "Coordinated mat, contour and lid cover, ready for retail.", material: "Cotton or microfibre", construction: "Tufted", sizes: "2-piece and 3-piece sets", variations: "Colour-matched to order", images: [] },
    ],
  },
};

const CATEGORY_ORDER = ["dari", "rugs", "poufs", "bath-mats"];

/* ---------- Rendering ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function media(item, cat, cls, label) {
  const img = item.images && item.images[0];
  if (img) return `<div class="ph ${cls}"><img src="${esc(img)}" alt="${esc(item.name)}" loading="lazy"></div>`;
  return `<div class="ph ${cls} ${cat.tint}" data-label="${esc(label || "Photo: " + item.name)}"></div>`;
}

function enquiryHref(name) {
  return `contact.html?product=${encodeURIComponent(name)}#enquiry`;
}

function renderCatalogue() {
  const key = document.body.dataset.category;

  // Category tabs (all product pages)
  const tabs = document.querySelector("[data-tabs]");
  if (tabs) {
    tabs.innerHTML = CATEGORY_ORDER.map((k) => {
      const c = CATALOGUE[k];
      return `<a href="${c.page}"${k === key ? ' aria-current="page"' : ""}>${c.name}</a>`;
    }).join("");
  }

  // Category page
  if (key && CATALOGUE[key] && !document.querySelector("[data-product-detail]")) {
    const cat = CATALOGUE[key];
    const grid = document.querySelector("[data-collection]");
    if (grid) {
      grid.innerHTML = cat.items.map((item) => {
        const url = `product.html?c=${key}&p=${item.id}`;
        return `
        <article class="item">
          <a href="${url}">
            ${media(item, cat, "square")}
            <h3>${esc(item.name)}</h3>
          </a>
          <p>${esc(item.summary)}</p>
          <p class="meta"><b>Material:</b> ${esc(item.material)}</p>
          <div class="actions">
            <a class="text-link" href="${url}">View details</a>
            <a class="text-link" href="${enquiryHref(cat.name + ": " + item.name)}">Enquire</a>
          </div>
        </article>`;
      }).join("");
    }
    const designs = document.querySelector("[data-designs]");
    if (designs) designs.innerHTML = cat.designs.map((d) => `<li>${esc(d)}</li>`).join("");
    const mats = document.querySelector("[data-materials]");
    if (mats) mats.innerHTML = cat.materials.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join("");
    const custom = document.querySelector("[data-custom]");
    if (custom) custom.innerHTML = cat.custom.map((d) => `<li>${esc(d)}</li>`).join("");
  }

  // Product detail page
  const detail = document.querySelector("[data-product-detail]");
  if (detail) {
    const params = new URLSearchParams(location.search);
    const ck = params.get("c");
    const cat = CATALOGUE[ck];
    const item = cat && cat.items.find((i) => i.id === params.get("p"));
    if (!item) {
      detail.innerHTML = `<h1>Product not found</h1><p class="lead">This product may have been renamed or removed. Browse the full range instead.</p><a class="btn" href="products.html">See all products</a>`;
      return;
    }
    document.title = `${item.name} | ${cat.name} | Khatu Shyam Enterprises`;
    document.body.dataset.category = ck;
    const crumbs = document.querySelector("[data-crumbs]");
    if (crumbs) crumbs.innerHTML = `<a href="index.html">Home</a><span aria-hidden="true">/</span><a href="products.html">Products</a><span aria-hidden="true">/</span><a href="${cat.page}">${cat.name}</a><span aria-hidden="true">/</span>${esc(item.name)}`;

    const thumbs = (item.images && item.images.length > 1 ? item.images.slice(1, 5) : [null, null, null, null])
      .map((src) => src ? `<div class="ph"><img src="${esc(src)}" alt="" loading="lazy"></div>` : `<div class="ph ${cat.tint}"></div>`).join("");
    const enquiry = enquiryHref(cat.name + ": " + item.name);
    detail.innerHTML = `
      <div>
        ${media(item, cat, "main", "Main product photo")}
        <div class="thumbs">${thumbs}</div>
      </div>
      <div>
        <p class="kicker">${esc(cat.name)}</p>
        <h1 style="font-size:clamp(2.2rem,4.6vw,3.6rem)">${esc(item.name)}</h1>
        <p class="lead">${esc(item.summary)}</p>
        <table class="specs">
          <tr><th scope="row">Material</th><td>${esc(item.material)}</td></tr>
          <tr><th scope="row">Construction</th><td>${esc(item.construction)}</td></tr>
          <tr><th scope="row">Sizes</th><td>${esc(item.sizes)}</td></tr>
          <tr><th scope="row">Variations</th><td>${esc(item.variations)}</td></tr>
        </table>
        <div class="note-box">
          <h4>Made to your brief</h4>
          <p>${esc(cat.custom.join(". "))}.</p>
        </div>
        <div class="btns">
          <a class="btn" href="${enquiry}">Enquire about this product</a>
          <a class="btn wa" data-wa-product href="#" target="_blank" rel="noopener">WhatsApp us</a>
        </div>
      </div>`;
    const wa = detail.querySelector("[data-wa-product]");
    wa.insertAdjacentHTML("afterbegin", ICONS.whatsapp);
    wa.href = waLink(`Hello, I'd like details on ${cat.name}: ${item.name}.`);

    const more = document.querySelector("[data-more]");
    if (more) {
      more.innerHTML = cat.items.filter((i) => i.id !== item.id).slice(0, 3).map((i) => `
        <article class="item">
          <a href="product.html?c=${ck}&p=${i.id}">${media(i, cat, "square")}<h3>${esc(i.name)}</h3></a>
          <p>${esc(i.summary)}</p>
        </article>`).join("");
    }
    const moreTitle = document.querySelector("[data-more-title]");
    if (moreTitle) moreTitle.textContent = `More ${cat.name.toLowerCase()}`;
  }
}
