/* =========================================================
   PRODUCT CATALOGUE — edit this file to update products.

   Each category has a list of products. A product row looks like:
     p("id", "Name", "One-line description", "Material", "Construction")
   The Construction value is kept for reference but is not shown on the site.
   The photo is found automatically at
     assets/img/products/<category>/<id>.jpg
   For several photos, add a list as the last value:
     p("id", ..., ["assets/img/products/throws/a.jpg", "assets/img/products/throws/b.jpg"])
   A product with no photo shows a woven placeholder instead.

   Prices are intentionally not shown on the site. Sizes are in inches.

   NOTE: materials, constructions and sizes are starting drafts based
   on the photos. Confirm each against the actual product range.
   ========================================================= */

/* Helper: builds one product row. */
function p(id, name, summary, material, construction, images) {
  return { id, name, summary, material, construction, images };
}
/* Helper: fills in the default photo path for every product in a category. */
function withPhotos(key, rows) {
  return rows.map((r) => ({ ...r, images: r.images || [`assets/img/products/${key}/${r.id}.jpg`] }));
}

const CATALOGUE = {
  rugs: {
    name: "Rugs",
    cover: "assets/img/covers/rugs.jpg", // category cover only, not a product
    page: "rugs.html",
    tint: "t-navy",
    blurb: "Woven and tufted rugs in modern, boho and botanical designs",
    sizes: "24×36 in to 94×134 in, and custom",
    variations: "Colourways and sizes to order",
    designs: ["Contemporary abstracts", "Geometric and tribal", "Floral and botanical", "Boho and Moroccan", "Textured high-low pile", "Fringed and tasselled finishes"],
    materials: [
      ["Cotton", "Light, washable rugs for everyday rooms."],
      ["Wool and wool blends", "Warmth, resilience and a richer colour depth."],
      ["Jute and natural fibres", "Organic texture for natural and coastal collections."],
      ["Polyester and recycled PET", "Durable, easy-care options including outdoor use."],
    ],
    custom: ["Any size including runners and rounds", "Pile height and texture", "Colour matching to swatches", "Exclusive buyer designs", "Backing and finishing options"],
    items: withPhotos("rugs", [
      p("boho-geometric", "Boho Geometric Rug", "Bands of small black-and-ivory motifs, finished with a short fringe.", "Cotton", "Flat-woven"),
      p("earthy-modern", "Earthy Modern Rug", "Abstract shapes in rust, olive and navy on a soft ivory ground.", "Wool and cotton", "Hand-tufted, fringed ends"),
      p("bold-geometric", "Bold Geometric Rug", "Green, yellow and black zigzag stripes with a raised, hand-woven texture.", "Wool and cotton", "Hand-woven, textured"),
      p("bohemian-floral", "Bohemian Floral Rug", "Ivory floral medallions repeated across a warm caramel ground.", "Cotton", "Flat-woven"),
      p("boho-abstract", "Boho Abstract Rug", "Painterly strokes of rust, navy and gold on a textured grey weave.", "Wool and cotton", "Hand-woven, fringed ends"),
      p("botanical-leaf", "Botanical Leaf Rug", "Rows of ivory leaf silhouettes on a calm sage green ground.", "Cotton", "Flat-woven"),
    ]),
  },

  braided: {
    name: "Braided Rugs",
    cover: "assets/img/covers/braided.jpg", // category cover only, not a product
    page: "braided.html",
    tint: "t-stripe",
    blurb: "Hand-braided jute and cotton rugs, rounds and shapes",
    sizes: "Ø 24 in to 94 in rounds, ovals, rectangles and custom",
    variations: "Natural, bleached and dyed accents",
    designs: ["Round and oval", "Coiled medallions", "Spiral braids", "Multicolour cotton braids", "Floral rope shapes", "Fringed and open borders"],
    materials: [
      ["Jute", "Natural, hard-wearing and fully biodegradable."],
      ["Dyed jute", "Natural fibre in fast colours for medallions and accents."],
      ["Recycled cotton", "Bright cotton braids made from reclaimed fabric."],
    ],
    custom: ["Any diameter or shape", "Colour accents to your palette", "Fringe and tassel finishes", "Anti-slip backing", "Private-label packing"],
    items: withPhotos("braided", [
      p("flowerburst-jute", "Boho Flowerburst Jute Rug", "A round jute rug ringed with blue, black and natural braided coils.", "Natural and dyed jute", "Hand-braided"),
      p("jute-ring", "Boho Jute Ring Rug", "Coiled medallions set inside a clean braided jute frame.", "Natural and dyed jute", "Hand-braided"),
      p("colourful-fringed-jute", "Colourful Braided Jute Rug", "A natural jute centre wrapped in vivid cotton braids and a tassel fringe.", "Jute and recycled cotton", "Hand-braided, tasselled"),
      p("boho-braided-round", "Boho Braided Round Rug", "Rings of multicolour cotton braid between bands of natural jute.", "Jute and recycled cotton", "Hand-braided"),
      p("jute-circle-rectangle", "Boho Jute Circle Rug", "A rectangular rug of blue, ivory and natural jute coils.", "Natural and dyed jute", "Hand-braided, stitched"),
      p("floral-rope", "Floral Rope Rug", "Rope flowers and scrolls frame a braided jute centre panel.", "Jute", "Hand-braided, hand-shaped"),
      p("braided-spiral", "Boho Braided Spiral Rug", "Two tones of jute braided in one continuous spiral.", "Jute", "Hand-braided"),
      p("black-halo-jute", "Black Halo Jute Rug", "A natural jute centre circled by black coiled medallions.", "Natural and dyed jute", "Hand-braided"),
      p("open-border-jute", "Sunlit Woven Jute Rug", "Tonal braided rings finished with an open lattice border.", "Jute", "Hand-braided"),
    ]),
  },

  runners: {
    name: "Runners",
    cover: "assets/img/covers/runners.jpg", // category cover only, not a product
    page: "runners.html",
    tint: "t-navy",
    blurb: "Table runners and floor runners for halls and kitchens",
    sizes: "Table: 13×59 in to 16×94 in. Floor: 24×59 in to 30×118 in. Custom on request",
    variations: "Colourways and lengths to order",
    designs: ["Kilim and tribal", "Stripes and pinstripes", "Herringbone and chevron", "Geometric blocks", "Rag and upcycled weaves", "Fringe and tassel ends"],
    materials: [
      ["Cotton", "Soft, washable runners for tables and kitchens."],
      ["Wool and wool–jute", "Hard-wearing floor runners for halls and corridors."],
      ["Recycled cotton", "Rag-woven runners made from reclaimed fabric."],
    ],
    custom: ["Any length and width", "Matching placemats and napkins", "Fringe, tassel and hem finishes", "Colours matched to your range", "Private-label packing"],
    items: withPhotos("runners", [
      p("kilim-diamond-table", "Kilim Diamond Table Runner", "Red and navy kilim diamonds on natural cotton, with fringed ends.", "Cotton", "Hand-woven"),
      p("natural-woven-table", "Natural Woven Table Runner", "Natural cotton with navy stripes and a relaxed fringe.", "Cotton", "Handloom"),
      p("ochre-chevron", "Ochre Chevron Runner", "Grey and white chevron framed by ochre bands and tassels.", "Cotton", "Flat-woven"),
      p("tribal-spiral-hallway", "Tribal Spiral Hallway Runner", "A long runner with black spirals between red borders.", "Wool", "Hand-woven"),
      p("charcoal-handloom-table", "Charcoal Handloom Table Runner", "Charcoal cotton with fine gold pinstripes and knotted fringe.", "Cotton", "Handloom"),
      p("fish-pattern-kitchen", "Fish Pattern Kitchen Runner", "Rows of fish on olive green, made for narrow kitchens and halls.", "Wool", "Hand-knotted"),
      p("confetti-stripe-tassel", "Confetti Stripe Tassel Runner", "Ivory cotton with raised colourful stripes and tassel corners.", "Cotton", "Flat-woven, tasselled"),
      p("modern-geometric", "Modern Geometric Runner Rug", "Green squares inside a rust border, for entryways and corridors.", "Wool and jute", "Hand-woven"),
      p("black-cotton-table", "Black Cotton Woven Table Runner", "Ivory cotton with black pinstripes and a bold woven end.", "Cotton", "Handloom"),
      p("monochrome-herringbone-table", "Monochrome Herringbone Table Runner", "Black-and-white herringbone with fringed ends.", "Cotton", "Handloom"),
      p("aztec-table", "Aztec Print Table Runner", "Ivory runner with black Aztec bands and tassel ends.", "Cotton", "Woven and printed"),
      p("upcycled-rag", "Upcycled Rag Runner", "Bright colour blocks woven from reclaimed cotton.", "Recycled cotton", "Rag-woven"),
      p("emerald-triangle", "Emerald Triangle Flatweave Runner", "Emerald and ivory triangles in a crisp flat weave.", "Cotton", "Flat-woven"),
    ]),
  },

  poufs: {
    name: "Poufs",
    cover: "assets/img/covers/poufs.jpg", // category cover only, not a product
    page: "poufs.html",
    tint: "t-red",
    blurb: "Knitted and macramé poufs and footstools",
    sizes: "Ø 16–22 in, custom heights",
    variations: "Colours to order; filled or unfilled",
    designs: ["Round", "Square and cube", "Donut", "Footstool with wooden legs", "Chunky knits", "Macramé knots"],
    materials: [
      ["Cotton", "Knitted and macramé cotton cord covers."],
      ["Jute", "Natural-fibre poufs with a hand-made character."],
      ["Wool and blends", "Chunky knits and felted textures."],
      ["Fillings", "Bean, EPS beads or recycled-fibre fill. Also supplied as unfilled covers for lower freight."],
    ],
    custom: ["Shapes and dimensions", "Covers to match your rugs and cushions", "Zip, handle and base options", "Filled or unfilled supply", "Private-label tags and packing"],
    items: withPhotos("poufs", [
      p("macrame-donut", "Macramé Donut Pouf", "A ring-shaped pouf in diamond-knotted cotton macramé.", "Cotton cord", "Hand-knotted macramé"),
      p("macrame-square", "Boho Macramé Square Pouf", "A soft cube pouf in knotted ivory macramé.", "Cotton cord", "Hand-knotted macramé"),
      p("ivory-chunky-knit", "Ivory Chunky Knit Pouf", "A rounded pouf in a chunky, hand-knit ivory cotton.", "Cotton", "Hand-knitted"),
      p("teal-knit-legs", "Teal Knit Pouf with Wooden Legs", "Chunky teal knit raised on natural wooden legs.", "Cotton, wooden legs", "Hand-knitted"),
      p("lavender-grey-knit", "Lavender Grey Knitted Pouf", "A ribbed round pouf in soft lavender grey.", "Cotton", "Hand-knitted"),
      p("macrame-footstool", "Macramé Footstool", "A diamond macramé cover on a wooden-legged stool.", "Cotton cord, wooden legs", "Hand-knotted macramé"),
      p("mandala-macrame-footstool", "Mandala Macramé Footstool", "A mandala-knotted top with diamond sides on wooden legs.", "Cotton cord, wooden legs", "Hand-knotted macramé"),
      p("charcoal-cable-knit", "Charcoal Cable Knit Pouf", "A wide, low pouf in a charcoal chunky knit.", "Cotton", "Hand-knitted"),
      p("macrame-floral-band", "Macramé Round Pouf – Floral Band", "A round macramé pouf with a knotted floral band.", "Cotton cord", "Hand-knotted macramé"),
      p("macrame-diamond", "Macramé Round Pouf – Diamond", "Overlapping diamond knots all around a round pouf.", "Cotton cord", "Hand-knotted macramé"),
      p("macrame-lattice", "Macramé Lattice Pouf", "A fine lattice with flower knots in ivory cotton cord.", "Cotton cord", "Hand-knotted macramé"),
    ]),
  },

  cushions: {
    name: "Cushions",
    cover: "assets/img/covers/cushions.jpg", // category cover only, not a product
    page: "cushions.html",
    tint: "t-red",
    blurb: "Woven, tufted and textured cushions and covers",
    sizes: "16×16 in, 18×18 in, 20×20 in, 12×20 in lumbar and custom",
    variations: "Colourways to order; covers or filled cushions",
    designs: ["Handloom stripes", "Kilim diamonds", "Tufted dots and lattices", "Bouclé and loop textures", "Checks and patchwork", "Ikat-style weaves"],
    materials: [
      ["Cotton", "Soft, washable woven and tufted covers."],
      ["Cotton slub and jute", "Rustic texture for natural collections."],
      ["Wool and acrylic yarns", "Raised loops, bouclé and pompom details."],
    ],
    custom: ["Sizes and shapes", "Zip, envelope or button closures", "Piping, tassels and pompoms", "Covers or filled cushions", "Private-label packing"],
    items: withPhotos("cushions", [
      p("mocha-slub", "Mocha Slub Weave Cushion", "Brown and black slub yarns in a textured handloom weave.", "Cotton slub", "Handloom"),
      p("rainbow-loop", "Rainbow Loop Cushion", "Bright bands of looped yarn in every colour.", "Cotton and acrylic", "Hand-woven, looped"),
      p("blush-boucle", "Blush Bouclé Cushion", "Raised bouclé bobbles and waves in soft blush.", "Cotton and wool", "Hand-woven, textured"),
      p("monochrome-band-stripe", "Monochrome Band Stripe Cushion", "Black bands and pinstripes on natural cotton.", "Cotton", "Handloom"),
      p("rust-tweed", "Rust Tweed Woven Cushion", "A rust tweed stripe across a natural linen-look ground.", "Cotton", "Handloom"),
      p("rose-tufted-dot", "Rose Tufted Dot Cushion", "Soft tufted dots on a dusty rose cotton cover.", "Cotton", "Tufted"),
      p("herringbone-stripe", "Herringbone Stripe Cushion", "A natural herringbone weave with crisp black stripes.", "Cotton", "Handloom"),
      p("black-diamond-kilim", "Black Diamond Kilim Cushion", "Bold black-and-ivory diamonds in a kilim weave.", "Cotton", "Flat-woven kilim"),
      p("teal-plum-check", "Teal & Plum Check Cushion", "Woven checks in teal, plum and ivory.", "Cotton", "Handloom"),
      p("mustard-lattice", "Mustard Lattice Cushion", "A tufted mustard lattice over an ivory base.", "Cotton", "Tufted"),
      p("mustard-pompom", "Mustard Pompom Cushion", "Mustard cotton dotted with tufted ivory knots.", "Cotton", "Woven, hand-tufted"),
      p("indigo-patchwork", "Indigo Patchwork Cushion", "Denim blue and natural blocks in a woven patchwork.", "Cotton", "Hand-woven"),
      p("warm-woven-ikat", "Warm Woven Ikat Cushion", "Soft ikat-style zigzags in ochre, grey and cream.", "Cotton", "Hand-woven"),
      p("tufted-diamond-grid", "Tufted Diamond Grid Cushion", "Black-and-ivory diamonds framed by a tufted grid.", "Cotton", "Woven, tufted"),
    ]),
  },

  throws: {
    name: "Throws",
    cover: "assets/img/covers/throws.jpg", // category cover only, not a product
    page: "throws.html",
    tint: "t-stripe",
    blurb: "Handloom and knitted throws with fringed finishes",
    sizes: "50×60 in, 51×67 in and custom",
    variations: "Colourways to order",
    designs: ["Handloom stripes", "Grids and checks", "Waffle and textured weaves", "Ikat and jacquard", "Chunky knits", "Fringe and tassel ends"],
    materials: [
      ["Cotton", "Soft, breathable throws for every season."],
      ["Cotton slub and linen blends", "Relaxed, natural texture."],
      ["Acrylic and wool blends", "Warm knitted and chunky throws."],
    ],
    custom: ["Sizes to order", "Matching cushions", "Fringe, tassel and hem finishes", "Colours matched to your range", "Private-label packing"],
    items: withPhotos("throws", [
      p("sand-dune-slub", "Sand Dune Slub Throw", "Natural slub yarns in sand and sage, with a knotted fringe.", "Cotton slub", "Handloom"),
      p("earth-stripe-handloom", "Earth Stripe Handloom Throw", "Wide stripes in clay, taupe and cream.", "Cotton", "Handloom"),
      p("charcoal-stripe-fringed", "Charcoal Stripe Fringed Throw", "A loose ivory weave with charcoal stripes.", "Cotton", "Handloom"),
      p("grid-woven", "Grid Woven Throw", "A textured grid in taupe and cream with tasselled ends.", "Cotton", "Handloom", ["assets/img/products/throws/grid-woven-1.jpg", "assets/img/products/throws/grid-woven-2.jpg"]),
      p("matelasse-ikat", "Matelassé Ikat Cotton Throw", "Terracotta ikat motifs in a soft matelassé cotton.", "Cotton", "Matelassé jacquard"),
      p("olive-windowpane", "Olive Windowpane Throw", "Raised windowpane checks in olive green.", "Cotton", "Handloom"),
      p("caramel-block-stripe", "Caramel Block Stripe Throw", "Caramel stripes framing textured cream panels.", "Cotton", "Handloom, textured"),
      p("checkered-cotton", "Checkered Cotton Throw", "Taupe and ivory checks in cotton, with fringed ends.", "Cotton", "Woven"),
      p("olive-knit-fringe", "Olive Knit Fringe Throw", "A soft knit throw in olive with a long fringe.", "Acrylic", "Knitted"),
      p("ivory-waffle", "Ivory Waffle Weave Throw", "A chunky waffle texture with a generous fringe.", "Cotton", "Woven, waffle"),
      p("terracotta-grid", "Terracotta Grid Throw", "A terracotta and ivory grid with tasselled ends.", "Cotton", "Woven"),
      p("coastal-stripe", "Coastal Stripe Throw", "Sand, sea-grey and cream stripes in a loose weave.", "Cotton", "Handloom"),
    ]),
  },

  bedcovers: {
    name: "Bedcovers",
    cover: "assets/img/covers/bedcovers.jpg", // category cover only, not a product
    page: "bedcovers.html",
    tint: "t-blue",
    blurb: "Bedcovers, duvet sets and printed bed linen",
    sizes: "Single, double, queen and king, and custom",
    variations: "Colourways and prints to order",
    designs: ["Hand block prints", "Tie-dye and shibori", "Stripes and checks", "Watercolour prints", "Seersucker and textured weaves", "Tufted and embroidered covers"],
    materials: [
      ["Cotton percale", "Crisp, cool and easy to wash."],
      ["Cotton seersucker", "Crinkled texture that never needs ironing."],
      ["Cotton voile and mulmul", "Light, soft layers for block-printed quilts and covers."],
    ],
    custom: ["Sizes for every market", "Duvet covers, bedcovers, sheets and shams", "Prints and colourways to order", "Matching pillowcases", "Retail-ready packing"],
    items: withPhotos("bedcovers", [
      p("peach-tie-dye", "Peach Tie-Dye Duvet Set", "Soft peach marbling dyed on cotton, with matching pillowcases.", "Cotton", "Tie-dyed"),
      p("ivory-fern-textured", "Ivory Fern Textured Bedcover", "Tone-on-tone fern patterns on an ivory cover, layered with sage.", "Cotton", "Tufted texture"),
      p("indigo-block-print", "Indigo Hand Block Print Bedcover", "Indigo motifs and border, hand block-printed on natural cotton.", "Cotton", "Hand block printed"),
      p("natural-stripe-seersucker", "Natural Stripe Seersucker Duvet Set", "Grey and natural stripes in a relaxed, crinkled seersucker.", "Cotton seersucker", "Woven"),
      p("charcoal-linear-stripe", "Charcoal Linear Stripe Duvet Set", "Graphic dashes in charcoal and grey, reversing to plain.", "Cotton", "Printed"),
      p("ochre-dash", "Ochre Dash Duvet Set", "A mid-century dash print in ochre, rust and grey.", "Cotton", "Printed"),
      p("ochre-grey-check", "Ochre & Grey Check Duvet Set", "Large-scale checks in ochre, grey and white.", "Cotton", "Printed"),
      p("indigo-shibori-stripe", "Indigo Shibori Stripe Duvet Set", "Watery indigo bands inspired by shibori dyeing.", "Cotton", "Printed"),
      p("sage-blush-watercolour", "Sage & Blush Watercolour Bedding", "Soft watercolour washes of sage green and blush.", "Cotton", "Printed"),
    ]),
  },

  placemats: {
    name: "Placemats",
    cover: "assets/img/covers/placemats.jpg", // category cover only, not a product
    page: "placemats.html",
    tint: "t-blue",
    blurb: "Woven placemats in cotton, jute and seagrass",
    sizes: "13×19 in standard, rounds and custom; sets of 4 or 6",
    variations: "Colourways to order",
    designs: ["Natural fibre weaves", "Stripes and ticking", "Colour-block", "Herringbone and ribbed", "Open mesh", "Fringed edges"],
    materials: [
      ["Cotton", "Washable, soft and colourfast."],
      ["Jute", "Natural texture and an open, airy weave."],
      ["Seagrass and water hyacinth", "Sturdy natural fibres for a rustic table."],
    ],
    custom: ["Sizes and shapes", "Sets of 4, 6 or 8", "Matching runners and napkins", "Colours matched to your range", "Retail-ready packing"],
    items: withPhotos("placemats", [
      p("seagrass-brick-stripe", "Seagrass Placemat – Brick Stripe", "A natural seagrass weave with a brick-red border stripe.", "Seagrass", "Hand-woven"),
      p("teal-fringed-cotton", "Teal Fringed Cotton Placemat", "Textured teal weave with a natural fringed edge.", "Cotton", "Handloom"),
      p("cocoa-colour-block", "Cocoa Colour-Block Placemat", "Cocoa and cream halves with a soft fringe.", "Cotton and jute", "Handloom"),
      p("dune-weave-set", "Dune Weave Placemat Set of 6", "Ivory cotton with taupe stripes, sold in sets of six.", "Cotton", "Woven"),
      p("heritage-ticking-stripe", "Heritage Ticking Stripe Placemat", "A classic blue ticking stripe with a matching chambray.", "Cotton", "Woven"),
      p("indigo-ribbed", "Indigo Ribbed Placemat", "A ribbed weave in indigo and denim tones.", "Cotton", "Woven, ribbed"),
      p("open-weave-jute", "Open-Weave Jute Placemat", "An airy jute mesh in natural, olive and charcoal.", "Jute", "Hand-woven"),
      p("teal-butter-handloom", "Teal & Butter Handloom Placemat", "Handloom blocks of teal, butter yellow and sky blue.", "Cotton", "Handloom"),
      p("indigo-herringbone", "Indigo Herringbone Fringed Placemat", "Indigo herringbone with fringed ends.", "Cotton", "Handloom"),
    ]),
  },

  "bath-mats": {
    name: "Bath Mats",
    cover: "assets/img/covers/bath-mats.jpg", // category cover only, not a product
    page: "bath-mats.html",
    tint: "t-blue",
    blurb: "Tufted, shaggy and memory-foam bath mats",
    sizes: "16×24 in, 20×32 in, 24×36 in and custom",
    variations: "Colourways to order",
    designs: ["Tufted patterns", "Shaggy and loop pile", "Stripes and colour-block", "Leaf and botanical", "Carved and embossed", "Ovals and long runners"],
    materials: [
      ["Cotton", "High absorbency with a soft, quick-drying pile."],
      ["Microfibre and polyester", "Plush, lightweight and colour-rich."],
      ["Memory foam", "Cushioned comfort with a soft velvet-touch top."],
      ["Backings", "Anti-slip latex or TPR backing available."],
    ],
    custom: ["Sizes, contour and lid-cover sets", "Pile height and density", "Anti-slip backing options", "Colour matching to towel ranges", "Retail-ready packing and labels"],
    items: withPhotos("bath-mats", [
      p("riverbend-wave", "Riverbend Wave Bath Mat", "Soft shaggy loops in grey, taupe and ivory, flowing in a gentle wave.", "Microfibre", "Tufted, anti-slip backing"),
      p("blush-bloom", "Blush Bloom Tufted Bath Mat", "Rosy petal shapes tufted on an ivory ground.", "Cotton", "Tufted"),
      p("burgundy-swirl-shaggy", "Plush Shaggy Bath Mat – Burgundy", "Deep burgundy pile with carved swirls, soft and non-slip.", "Microfibre", "Tufted, carved, anti-slip backing"),
      p("arc-stripe-collection", "Arc & Stripe Bath Mat Collection", "Bold arcs and fine stripes in terracotta, olive and ivory, made to mix and match.", "Cotton", "Tufted"),
      p("sage-leaf", "Sage Leaf Tufted Bath Mat", "Ivory leaf sprigs on a calm sage ground.", "Cotton", "Tufted"),
      p("charcoal-trellis", "Moroccan Trellis Bath Mat – Charcoal", "A classic ivory trellis on charcoal.", "Cotton", "Tufted"),
      p("colour-block-stripe", "Striped Cotton Bath Mat", "Playful blocks of pink, mint, caramel and slate.", "100% cotton", "Tufted"),
      p("coral-stripe", "Coral Stripe Cotton Bath Mat", "Coral and blush stripes with a soft cut pile.", "Cotton", "Tufted"),
      p("marigold-chunky-loop", "Chunky Loop Stripe Bath Mat – Marigold", "Chunky loop stripes in charcoal, oat and marigold.", "Cotton", "Loop pile"),
      p("olive-arch-oval", "Olive Arch Oval Bath Mat", "An oval mat with sculpted arches in olive green.", "Microfibre", "Tufted, carved"),
      p("fern-garden-runner", "Fern Garden Bath Runner", "A long moss-green runner with raised ivory botanicals.", "Cotton", "Tufted, high-low pile"),
      p("neutral-arc", "Rainbow Arc Bath Mat – Neutral", "Earthy rainbow arcs on a clean white ground.", "Cotton", "Tufted"),
      p("mint-chevron", "Mint Chevron Bath Mat", "A fresh mint and white zigzag.", "Cotton", "Tufted"),
      p("leaf-embossed-foam", "Leaf Embossed Foam Bath Mat – Green", "Memory foam with an embossed leaf pattern, cushioned and quick-drying.", "Velvet-touch microfibre over memory foam", "Embossed"),
      p("autumn-leaf", "Autumn Leaf Tufted Bath Mat", "Cinnamon and ivory leaves on a warm sand ground.", "Cotton", "Tufted"),
    ]),
  },
};

const CATEGORY_ORDER = ["rugs", "braided", "runners", "poufs", "cushions", "throws", "bedcovers", "placemats", "bath-mats"];

/* ---------- Rendering ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function media(item, cat, cls, label, withAlt = false) {
  const img = item.images && item.images[0];
  // withAlt: a second photo, if there is one, waits underneath and shows on hover
  const alt = withAlt && (item.images || [])[1] ? `<img class="alt" src="${esc(item.images[1])}" alt="" loading="lazy">` : "";
  if (img) return `<div class="ph ${cls}"><img src="${esc(img)}" alt="${esc(item.name)}" loading="lazy">${alt}</div>`;
  return `<div class="ph ${cls} ${cat.tint}" data-label="${esc(label || "Photo: " + item.name)}"></div>`;
}

/* Overview tiles (home carousel, products page): the category cover if one is set,
   otherwise the first product photo. Covers are never listed as products. */
function coverImage(cat, index = 0) {
  if (index === 0 && cat.cover) return cat.cover;
  const withImg = cat.items.filter((i) => i.images && i.images.length);
  const item = withImg[index % Math.max(1, withImg.length)];
  return item ? item.images[0] : null;
}
function coverTile(cat, cls = "", index = 0) {
  const src = coverImage(cat, index);
  return src
    ? `<div class="ph ${cls}"><img src="${esc(src)}" alt="${esc(cat.name)}" loading="lazy"></div>`
    : `<div class="ph ${cls} ${cat.tint}" data-label="Photo: ${esc(cat.name.toLowerCase())}"></div>`;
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

  // Products overview list (products.html)
  const index = document.querySelector("[data-index]");
  if (index) {
    index.innerHTML = CATEGORY_ORDER.map((k) => {
      const c = CATALOGUE[k];
      return `<li><a href="${c.page}">
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.blurb)}. ${c.items.length} designs, plus custom development.</p>
        ${coverTile(c)}
      </a></li>`;
    }).join("");
  }

  // Home page product carousel
  const home = document.querySelector("[data-home-cats]");
  if (home) {
    home.insertAdjacentHTML("afterbegin", CATEGORY_ORDER.map((k) => {
      const c = CATALOGUE[k];
      return `<li><a href="${c.page}">${coverTile(c)}<h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></a></li>`;
    }).join(""));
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
            ${media(item, cat, "square", null, true)}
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
    const feature = document.querySelector("[data-feature-photo]");
    if (feature) feature.outerHTML = coverTile(cat, "square", 1);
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

    const imgs = item.images || [];
    // with several photos, show them all as thumbnails; clicking one swaps the main photo
    const thumbs = imgs.length > 1
      ? `<div class="thumbs">${imgs.slice(0, 4).map((src, n) => `<button type="button" class="ph" data-thumb="${esc(src)}" aria-label="Show photo ${n + 1}"${n === 0 ? ' aria-current="true"' : ""}><img src="${esc(src)}" alt="" loading="lazy"></button>`).join("")}</div>`
      : imgs.length ? "" : `<div class="thumbs">${'<div class="ph ' + cat.tint + '"></div>'.repeat(4)}</div>`;
    const enquiry = enquiryHref(cat.name + ": " + item.name);
    detail.innerHTML = `
      <div>
        ${media(item, cat, "main", "Main product photo")}
        ${thumbs}
      </div>
      <div>
        <p class="kicker">${esc(cat.name)}</p>
        <h1 style="font-size:clamp(2.2rem,4.6vw,3.6rem)">${esc(item.name)}</h1>
        <p class="lead">${esc(item.summary)}</p>
        <table class="specs">
          <tr><th scope="row">Material</th><td>${esc(item.material)}</td></tr>
          <tr><th scope="row">Sizes</th><td>${esc(item.sizes || cat.sizes)}</td></tr>
          <tr><th scope="row">Variations</th><td>${esc(item.variations || cat.variations)}</td></tr>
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
    const mainImg = detail.querySelector(".ph.main img");
    detail.querySelectorAll("[data-thumb]").forEach((b) => b.addEventListener("click", () => {
      mainImg.src = b.dataset.thumb;
      detail.querySelectorAll("[data-thumb]").forEach((o) => o.removeAttribute("aria-current"));
      b.setAttribute("aria-current", "true");
    }));
    const wa = detail.querySelector("[data-wa-product]");
    wa.insertAdjacentHTML("afterbegin", ICONS.whatsapp);
    wa.href = waLink(`Hello, I'd like details on ${cat.name}: ${item.name}.`);

    const more = document.querySelector("[data-more]");
    if (more) {
      const others = cat.items.filter((i) => i.id !== item.id);
      const start = Math.max(0, cat.items.indexOf(item)) % Math.max(1, others.length);
      const picks = others.slice(start, start + 3).concat(others.slice(0, Math.max(0, start + 3 - others.length)));
      more.innerHTML = picks.map((i) => `
        <article class="item">
          <a href="product.html?c=${ck}&p=${i.id}">${media(i, cat, "square")}<h3>${esc(i.name)}</h3></a>
          <p>${esc(i.summary)}</p>
        </article>`).join("");
    }
    const moreTitle = document.querySelector("[data-more-title]");
    if (moreTitle) moreTitle.textContent = `More ${cat.name.toLowerCase()}`;
  }
}
