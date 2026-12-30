(function () {
  "use strict";

  var THEME_KEY = "ss_theme_v1";
  var VALID_THEMES = ["travertine", "olive-clay", "obsidian"];

  function applyTheme(theme) {
    var safe = VALID_THEMES.indexOf(theme) !== -1 ? theme : "travertine";
    document.documentElement.setAttribute("data-theme", safe);
    try {
      localStorage.setItem(THEME_KEY, safe);
    } catch (e) {}
    document.querySelectorAll("[data-theme-pick]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-pick") === safe ? "true" : "false");
    });
  }

  function initImages() {
    if (!window.SS_IMAGES) return;
    document.querySelectorAll("img[data-img]").forEach(function (img) {
      var key = img.getAttribute("data-img");
      if (window.SS_IMAGES[key]) {
        img.src = window.SS_IMAGES[key];
      }
    });
  }

  /* Theme Buttons */
  document.querySelectorAll("[data-theme-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.getAttribute("data-theme-pick"));
    });
  });

  var savedTheme = "travertine";
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || "travertine";
  } catch (e) {}
  applyTheme(savedTheme);
  initImages();

  /* Mobile Drawer */
  var menuBtn = document.getElementById("menuToggle");
  var drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Project Filter */
  var filterChips = document.querySelectorAll("[data-filter]");
  var projectCards = document.querySelectorAll(".project-card");
  filterChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var target = chip.getAttribute("data-filter");
      filterChips.forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      projectCards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        card.hidden = !(target === "all" || cat === target);
      });
    });
  });

  /* Tool 1: Tactile Material Palette Composer */
  var MATERIALS = {
    wall: {
      limewash: { name: "Warm Limewash", code: "PL-01 · Matte Chalk", color: "#E7DFD2", lrv: 74, warmth: 3 },
      tadelakt: { name: "Tadelakt Clay", code: "PL-04 · Burnished Earth", color: "#C9B8A3", lrv: 51, warmth: 4 },
      venetian: { name: "Alabaster Plaster", code: "PL-08 · Silk Mineral", color: "#EFECE6", lrv: 82, warmth: 2 },
      cedar: { name: "Smoked Cedar", code: "WD-09 · Wire-Brushed", color: "#5E4D40", lrv: 18, warmth: 5 }
    },
    stone: {
      travertine: { name: "Honed Travertine", code: "ST-12 · Roman Vein", color: "#D6C7B2", lrv: 58, warmth: 4 },
      calacatta: { name: "Calacatta Viola", code: "ST-17 · Burgundy Vein", color: "#DFD7D1", lrv: 64, warmth: 3 },
      soapstone: { name: "Soapstone Slate", code: "ST-22 · Charcoal Honed", color: "#444746", lrv: 14, warmth: 1 },
      terrazzo: { name: "Terrazzo Chiaro", code: "ST-25 · River Aggregate", color: "#D9D4C9", lrv: 66, warmth: 2 }
    },
    timber: {
      whiteoak: { name: "Rift White Oak", code: "TM-03 · Raw Oil", color: "#C2A17B", lrv: 42, warmth: 4 },
      walnut: { name: "Smoked Walnut", code: "TM-06 · Satin Wax", color: "#684B39", lrv: 16, warmth: 5 },
      ash: { name: "Bleached Ash", code: "TM-11 · Soap Finish", color: "#D7C9B4", lrv: 59, warmth: 2 },
      ebonized: { name: "Ebonized Oak", code: "TM-14 · Matte Carbon", color: "#2D2A27", lrv: 9, warmth: 1 }
    },
    metal: {
      brass: { name: "Unlacquered Brass", code: "MT-01 · Living Patina", color: "#B89352", lrv: 38, warmth: 5 },
      bronze: { name: "Oil-Rubbed Bronze", code: "MT-04 · Deep Umber", color: "#4B3B31", lrv: 12, warmth: 4 },
      nickel: { name: "Brushed Nickel", code: "MT-07 · Soft Pewter", color: "#A9A8A3", lrv: 44, warmth: 1 },
      steel: { name: "Burnished Steel", code: "MT-10 · Graphite Mill", color: "#3A3E42", lrv: 13, warmth: 1 }
    }
  };

  var paletteState = {
    wall: "limewash",
    stone: "travertine",
    timber: "whiteoak",
    metal: "brass"
  };

  function getPaletteLabel() {
    return (
      MATERIALS.wall[paletteState.wall].name + " + " +
      MATERIALS.stone[paletteState.stone].name + " + " +
      MATERIALS.timber[paletteState.timber].name + " + " +
      MATERIALS.metal[paletteState.metal].name
    );
  }

  function renderPalette() {
    var w = MATERIALS.wall[paletteState.wall];
    var s = MATERIALS.stone[paletteState.stone];
    var t = MATERIALS.timber[paletteState.timber];
    var m = MATERIALS.metal[paletteState.metal];

    var tileWall = document.getElementById("tileWall");
    var tileStone = document.getElementById("tileStone");
    var tileTimber = document.getElementById("tileTimber");
    var tileWallLbl = document.getElementById("tileWallLabel");
    var tileStoneLbl = document.getElementById("tileStoneLabel");
    var tileTimberLbl = document.getElementById("tileTimberLabel");

    if (tileWall) tileWall.style.background = "linear-gradient(145deg, " + w.color + ", " + w.color + "dd)";
    if (tileStone) tileStone.style.background = "linear-gradient(135deg, " + s.color + ", " + s.color + "cc)";
    if (tileTimber) tileTimber.style.background = "linear-gradient(125deg, " + t.color + ", " + m.color + " 86%)";

    if (tileWallLbl) tileWallLbl.textContent = "Wall · " + w.name;
    if (tileStoneLbl) tileStoneLbl.textContent = "Stone · " + s.name;
    if (tileTimberLbl) tileTimberLbl.textContent = t.name + " / " + m.name;

    var avgLrv = Math.round((w.lrv * 0.45) + (s.lrv * 0.25) + (t.lrv * 0.2) + (m.lrv * 0.1));
    var warmthScore = w.warmth + s.warmth + t.warmth + m.warmth;
    var direction = "Warm Organic Minimalism";
    var note = "Balanced daylight reflectance with tactile mineral depth suited for Pacific Northwest living spaces.";

    if (avgLrv < 36) {
      direction = "Nocturnal Architectural Warmth";
      note = "Low-glare moody envelope. Pair with 2700K indirect cove lighting and warm brass task fixtures.";
    } else if (warmthScore <= 9) {
      direction = "Monolithic Gallery Restraint";
      note = "Crisp architectural contrast with cooler stone and metal notes. Ideal for north-facing urban lofts.";
    } else if (avgLrv >= 62) {
      direction = "Sunlit Mediterranean Plaster";
      note = "High ambient daylight bounce across chalky mineral walls and natural timber grain.";
    }

    var dirEl = document.getElementById("paletteDirection");
    var lrvEl = document.getElementById("paletteLrv");
    var noteEl = document.getElementById("paletteNote");
    var carriedEl = document.getElementById("carriedPaletteText");

    if (dirEl) dirEl.textContent = direction;
    if (lrvEl) lrvEl.textContent = avgLrv + "% LRV";
    if (noteEl) noteEl.textContent = note;
    if (carriedEl) carriedEl.textContent = "Selected Material Board: " + getPaletteLabel() + " (" + direction + ")";
  }

  document.querySelectorAll("[data-layer]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var layer = btn.getAttribute("data-layer");
      var val = btn.getAttribute("data-val");
      paletteState[layer] = val;
      document.querySelectorAll('[data-layer="' + layer + '"]').forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderPalette();
      syncConsultBanner();
    });
  });

  var sendPaletteBtn = document.getElementById("sendPaletteBtn");
  if (sendPaletteBtn) {
    sendPaletteBtn.addEventListener("click", function () {
      var estSection = document.getElementById("estimator");
      if (estSection) estSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* Tool 2: Room Scope & Investment Estimator */
  var SPACES = {
    residence: { label: "Whole Residence", baseMult: 1.0, baseWeeks: 18 },
    kitchen: { label: "Kitchen & Millwork", baseMult: 1.35, baseWeeks: 14 },
    living: { label: "Living & Dining", baseMult: 0.85, baseWeeks: 10 },
    suite: { label: "Primary Suite & Bath", baseMult: 1.2, baseWeeks: 12 }
  };

  var AREAS = {
    450: { label: "450 sq ft", sqft: 450 },
    950: { label: "950 sq ft", sqft: 950 },
    1800: { label: "1,800 sq ft", sqft: 1800 },
    3200: { label: "3,200 sq ft", sqft: 3200 }
  };

  var TIERS = {
    styling: { label: "Furnishing & Styling", perSqftLow: 65, perSqftHigh: 95, weekFactor: 0.7 },
    architecture: { label: "Interior Architecture", perSqftLow: 125, perSqftHigh: 175, weekFactor: 1.0 },
    fullgut: { label: "Full Gut & Custom Millwork", perSqftLow: 210, perSqftHigh: 285, weekFactor: 1.35 }
  };

  var ADDONS = {
    lighting: { label: "Custom Architectural Lighting Plan", fee: 6500, weeks: 2 },
    millwork: { label: "Bespoke Millwork Shop Drawings", fee: 9000, weeks: 3 },
    curation: { label: "Art, Rugs & Object Curation", fee: 5500, weeks: 1 }
  };

  var scopeState = {
    space: "kitchen",
    area: 950,
    tier: "architecture",
    addons: { lighting: true, millwork: false, curation: false }
  };

  var lastEstimateSummary = "";

  function fmtUSD(n) {
    var rounded = Math.round(n / 500) * 500;
    return "$" + rounded.toLocaleString("en-US");
  }

  function renderEstimate() {
    var sp = SPACES[scopeState.space];
    var ar = AREAS[scopeState.area];
    var tr = TIERS[scopeState.tier];

    var addonFee = 0;
    var addonWeeks = 0;
    Object.keys(scopeState.addons).forEach(function (k) {
      if (scopeState.addons[k]) {
        addonFee += ADDONS[k].fee;
        addonWeeks += ADDONS[k].weeks;
      }
    });

    var low = (ar.sqft * tr.perSqftLow * sp.baseMult) + addonFee;
    var high = (ar.sqft * tr.perSqftHigh * sp.baseMult) + addonFee;
    var totalWeeks = Math.max(8, Math.round((sp.baseWeeks * tr.weekFactor) + addonWeeks));

    var p1 = Math.max(2, Math.round(totalWeeks * 0.2));
    var p2 = Math.max(3, Math.round(totalWeeks * 0.3));
    var p3 = Math.max(2, Math.round(totalWeeks * 0.25));
    var p4 = Math.max(1, totalWeeks - p1 - p2 - p3);

    var rangeStr = fmtUSD(low) + " – " + fmtUSD(high);
    lastEstimateSummary = sp.label + " (" + ar.label + ", " + tr.label + ") · Est. " + rangeStr + " · ~" + totalWeeks + " weeks";

    var rangeEl = document.getElementById("estimateRange");
    var subEl = document.getElementById("estimateSub");
    var p1El = document.getElementById("phase1Weeks");
    var p2El = document.getElementById("phase2Weeks");
    var p3El = document.getElementById("phase3Weeks");
    var p4El = document.getElementById("phase4Weeks");

    if (rangeEl) rangeEl.textContent = rangeStr;
    if (subEl) subEl.textContent = sp.label + " · " + ar.label + " · " + tr.label + " · Approx. " + totalWeeks + " weeks end-to-end";
    if (p1El) p1El.textContent = p1 + " wks";
    if (p2El) p2El.textContent = p2 + " wks";
    if (p3El) p3El.textContent = p3 + " wks";
    if (p4El) p4El.textContent = p4 + " wks";
  }

  document.querySelectorAll("[data-space]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      scopeState.space = btn.getAttribute("data-space");
      document.querySelectorAll("[data-space]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderEstimate();
      syncConsultBanner();
    });
  });

  document.querySelectorAll("[data-area]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      scopeState.area = Number(btn.getAttribute("data-area"));
      document.querySelectorAll("[data-area]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderEstimate();
      syncConsultBanner();
    });
  });

  document.querySelectorAll("[data-tier]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      scopeState.tier = btn.getAttribute("data-tier");
      document.querySelectorAll("[data-tier]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderEstimate();
      syncConsultBanner();
    });
  });

  document.querySelectorAll("[data-addon]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var k = btn.getAttribute("data-addon");
      scopeState.addons[k] = !scopeState.addons[k];
      btn.setAttribute("aria-pressed", scopeState.addons[k] ? "true" : "false");
      renderEstimate();
      syncConsultBanner();
    });
  });

  function syncConsultBanner() {
    var banner = document.getElementById("briefSummaryBanner");
    if (banner) {
      banner.innerHTML =
        "<strong>Attached Studio Brief:</strong> " + lastEstimateSummary +
        "<br><strong>Material Palette:</strong> " + getPaletteLabel();
    }
  }

  var carryScopeBtn = document.getElementById("carryScopeBtn");
  if (carryScopeBtn) {
    carryScopeBtn.addEventListener("click", function () {
      syncConsultBanner();
      var notesField = document.getElementById("consultNotes");
      if (notesField && !notesField.value.trim()) {
        notesField.value = "Interested in " + lastEstimateSummary + " using " + getPaletteLabel() + ".";
      }
      var consultSec = document.getElementById("consult");
      if (consultSec) consultSec.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* Studio Consultation Form */
  var form = document.getElementById("consultForm");
  var errBox = document.getElementById("formError");
  var okBox = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = document.getElementById("clientName").value.trim();
      var email = document.getElementById("clientEmail").value.trim();
      var city = document.getElementById("clientCity").value.trim();
      var quarter = document.getElementById("clientQuarter").value;

      if (errBox) errBox.hidden = true;
      if (okBox) okBox.hidden = true;

      if (!name || !email || email.indexOf("@") === -1 || !city) {
        if (errBox) {
          errBox.textContent = "Please complete your name, a valid email address, and project city so our principal architect can prepare your dossier.";
          errBox.hidden = false;
        }
        return;
      }

      var code = "SS-" + String(1000 + Math.floor(Math.random() * 8999));
      if (okBox) {
        okBox.innerHTML =
          "<strong>Consultation Dossier Registered (" + code + ")</strong> — Thank you, " +
          name.replace(/</g, "&lt;") + ". Our Seattle studio has logged your " + quarter +
          " inquiry for " + city.replace(/</g, "&lt;") + " together with your material board and scope estimate.";
        okBox.hidden = false;
      }
    });
  }

  renderPalette();
  renderEstimate();
  syncConsultBanner();
})();
