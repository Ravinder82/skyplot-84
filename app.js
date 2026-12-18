import {
  SITE_INFO,
  SATELLITE_PLOTS,
  TIERS,
  ADDON_DELTAS,
  WATERPROOF_LAYERS,
  REEL_VS_REALITY,
  VENDORS,
  PLANTS_PALETTE,
} from "./data.js";
import {
  renderSatelliteMap,
  renderBareTerraceIso,
  renderGreenTerraceIso,
  renderCadPlan,
} from "./terrace-studio.js";
import {
  renderWaterproofCutaway,
  renderSupplyRadar,
} from "./engineering-views.js";

const STATE_KEY = "skyplot84_state_v2";
const THEME_KEY = "skyplot84_theme";

function defaultState() {
  return {
    plotId: "B-14",
    tierId: "signature",
    viewMode: "iso",
    lighting: "day",
    splitPct: 32,
    scanning: false,
    activeLayerId: 2,
    activeVendorId: "chanchal",
    modules: { ...TIERS.signature.modules },
    theme: "light",
  };
}

function loadState() {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (SATELLITE_PLOTS.some((p) => p.id === parsed.plotId)) base.plotId = parsed.plotId;
        if (parsed.tierId && TIERS[parsed.tierId]) {
          base.tierId = parsed.tierId;
          base.modules = { ...TIERS[parsed.tierId].modules };
        }
        if (parsed.modules && typeof parsed.modules === "object") {
          base.modules = { ...base.modules, ...parsed.modules };
        }
        if (parsed.viewMode === "iso" || parsed.viewMode === "cad") base.viewMode = parsed.viewMode;
        if (parsed.lighting === "day" || parsed.lighting === "dusk") base.lighting = parsed.lighting;
        if (typeof parsed.splitPct === "number" && parsed.splitPct >= 5 && parsed.splitPct <= 95) {
          base.splitPct = parsed.splitPct;
        }
        if (WATERPROOF_LAYERS.some((l) => l.id === Number(parsed.activeLayerId))) {
          base.activeLayerId = Number(parsed.activeLayerId);
        }
        if (VENDORS.some((v) => v.id === parsed.activeVendorId)) {
          base.activeVendorId = parsed.activeVendorId;
        }
        if (parsed.theme === "light" || parsed.theme === "dark") {
          base.theme = parsed.theme;
        }
      }
    }
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      base.theme = savedTheme;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  // Honor ?tier= query param when navigating from overview cards
  try {
    const params = new URLSearchParams(window.location.search);
    const tierParam = params.get("tier");
    if (tierParam && TIERS[tierParam] && tierParam !== base.tierId) {
      base.tierId = tierParam;
      base.modules = { ...TIERS[tierParam].modules };
    }
  } catch {
    // Ignore URL parsing issues
  }

  return base;
}

const state = loadState();

function saveState() {
  try {
    const toStore = {
      plotId: state.plotId,
      tierId: state.tierId,
      viewMode: state.viewMode,
      lighting: state.lighting,
      splitPct: state.splitPct,
      activeLayerId: state.activeLayerId,
      activeVendorId: state.activeVendorId,
      modules: state.modules,
      theme: state.theme,
    };
    localStorage.setItem(STATE_KEY, JSON.stringify(toStore));
    localStorage.setItem(THEME_KEY, state.theme);
  } catch {
    // Ignore storage access errors
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = state.theme === "dark" ? "Light" : "Dark";
    toggleBtn.setAttribute(
      "aria-label",
      state.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }
}

applyTheme();

function $(id) {
  return document.getElementById(id);
}

function setText(id, text) {
  const el = $(id);
  if (el) el.textContent = text;
}

function fmtINR(num) {
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

function fmtLakhs(num) {
  return "₹" + (num / 100000).toFixed(2) + "L";
}

function getActivePlot() {
  return SATELLITE_PLOTS.find((p) => p.id === state.plotId) || SATELLITE_PLOTS[0];
}

function getActiveTier() {
  return TIERS[state.tierId] || TIERS.signature;
}

function getWeightLabel(loadKgM2) {
  if (loadKgM2 > SITE_INFO.is875LimitKgM2) return "Over Safe Limit";
  if (loadKgM2 <= 88) return "Safe · Light";
  return "Safe · Medium";
}

function computeLiveMetrics() {
  const plot = getActivePlot();
  const tier = getActiveTier();
  const areaFactor = plot.usableSqFt / 1198;

  let cost = tier.baseCost * areaFactor;
  let load = tier.loadKgM2;
  let days = tier.days;
  let care = tier.careMinsWeek;

  Object.entries(ADDON_DELTAS).forEach(([key, delta]) => {
    const baseOn = Boolean(tier.modules[key]);
    const nowOn = Boolean(state.modules[key]);
    if (nowOn !== baseOn) {
      const sign = nowOn ? 1 : -1;
      cost += sign * delta.cost * areaFactor;
      load += sign * delta.loadKgM2;
      days += sign * delta.days;
      care += sign * delta.careDelta;
    }
  });

  const roundedCost = Math.max(85000, Math.round(cost / 500) * 500);
  const roundedLoad = Math.max(45, Math.round(load));

  return {
    cost: roundedCost,
    load: roundedLoad,
    days: Math.max(4, Math.round(days)),
    care: Math.max(12, Math.round(care)),
    areaFactor,
    isSafe: roundedLoad <= SITE_INFO.is875LimitKgM2,
    weightLabel: getWeightLabel(roundedLoad),
  };
}

function getScaledBomRows(tier, areaFactor) {
  const baseRows = tier.bom.map((row) => ({
    item: row.item,
    qty: row.qty,
    cost: Math.round((row.cost * areaFactor) / 100) * 100,
    vendorId: row.vendorId,
    isDelta: false,
  }));

  const vendorMap = {
    pergola: "imperial",
    decking: "imperial",
    drip: "jainpipe",
    misting: "jainpipe",
    lighting: "rk",
    barCounter: "rk",
  };

  Object.entries(ADDON_DELTAS).forEach(([key, info]) => {
    const baseOn = Boolean(tier.modules[key]);
    const nowOn = Boolean(state.modules[key]);
    if (nowOn !== baseOn) {
      const sign = nowOn ? 1 : -1;
      baseRows.push({
        item: `${nowOn ? "Added" : "Removed"}: ${info.label}`,
        qty: nowOn ? "Custom add-on" : "Excluded",
        cost: sign * Math.round((info.cost * areaFactor) / 100) * 100,
        vendorId: vendorMap[key] || "imperial",
        isDelta: true,
      });
    }
  });

  return baseRows;
}

function copyTextWithFeedback(text, btnId, defaultLabel) {
  const btn = $(btnId);
  const done = () => {
    if (!btn) return;
    btn.textContent = "Copied ✓";
    setTimeout(() => {
      btn.textContent = defaultLabel;
    }, 1800);
  };

  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, onDone) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    onDone();
  } catch {
    // Ignore clipboard fallback failures
  }
}

function buildEstimateText(plot, tier, m, rows) {
  const enabledFeatures = Object.entries(ADDON_DELTAS)
    .filter(([k]) => Boolean(state.modules[k]))
    .map(([, info]) => info.label);

  const lines = [
    `SKYPLOT 84 — ROOFTOP ESTIMATE`,
    `Location: ${SITE_INFO.cluster}`,
    `Plot: ${plot.label} (${plot.widthFt}×${plot.depthFt} ft · ${plot.usableSqFt.toLocaleString("en-IN")} sq.ft. usable)`,
    `Package: ${tier.name} (${tier.badge})`,
    `Roof Weight: ${m.weightLabel}`,
    `Build Time: ${m.days} Days · Weekly Care: ${m.care}m / wk`,
    `Included Features: ${enabledFeatures.length ? enabledFeatures.join(", ") : "Standard Planters"}`,
    ``,
    `ITEMIZED ESTIMATE:`,
    ...rows.map((r) => `- ${r.item} (${r.qty}): ${fmtINR(r.cost)}`),
    ``,
    `Estimated Total: ${fmtINR(m.cost)} (${fmtLakhs(m.cost)})`,
  ];
  return lines.join("\n");
}

function buildEstimateModalHtml(plot, tier, m, rows) {
  const enabledFeatures = Object.entries(ADDON_DELTAS)
    .filter(([k]) => Boolean(state.modules[k]))
    .map(([, info]) => info.label);

  return `
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px">
      <div class="metric-box">
        <div class="m-k">Selected Plot</div>
        <div class="m-v">${plot.label} · ${plot.usableSqFt.toLocaleString("en-IN")} sq.ft.</div>
      </div>
      <div class="metric-box">
        <div class="m-k">Package &amp; Time</div>
        <div class="m-v">${tier.name} · ${m.days} Days</div>
      </div>
      <div class="metric-box">
        <div class="m-k">Roof Safety</div>
        <div class="m-v" style="color:${m.isSafe ? "var(--emerald)" : "var(--danger)"}">${m.weightLabel}</div>
      </div>
      <div class="metric-box">
        <div class="m-k">Estimated Total</div>
        <div class="m-v" style="color:var(--accent)">${fmtINR(m.cost)}</div>
      </div>
    </div>
    <p style="margin-bottom:12px;font-size:0.84rem;color:var(--text-secondary)">
      <strong>Features:</strong> ${enabledFeatures.length ? enabledFeatures.join(" · ") : "Base planters & light mix"}
    </p>
    <table class="bom-table" style="font-size:0.8rem">
      <thead>
        <tr>
          <th>Item</th>
          <th style="text-align:right">INR</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((r) => `
          <tr>
            <td><strong>${r.item}</strong><br/><span style="color:var(--text-muted);font-size:0.72rem">${r.qty}</span></td>
            <td style="text-align:right;font-family:var(--font-mono);font-weight:700">${fmtINR(r.cost)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function renderAll() {
  const plot = getActivePlot();
  const tier = getActiveTier();
  const m = computeLiveMetrics();
  const scaledRows = getScaledBomRows(tier, m.areaFactor);

  // Shared Navbar Price Pill across all 5 pages
  setText("nav-price-pill", `${plot.id} · ${fmtLakhs(m.cost)}`);

  // 1. Overview KPI Strip (index.html)
  setText("kpi-cost", fmtLakhs(m.cost));
  setText("kpi-days", `${m.days} Days`);
  setText("kpi-load", m.weightLabel);
  setText("kpi-care", `${m.care}m / wk`);
  const loadChip = $("kpi-load-chip");
  if (loadChip) {
    loadChip.classList.toggle("safe", m.isSafe);
    loadChip.classList.toggle("warn", !m.isSafe);
  }

  // 2. Satellite Map & Plot Selector (index.html)
  const satWrap = $("sat-svg-wrap");
  if (satWrap) {
    satWrap.innerHTML = renderSatelliteMap(SATELLITE_PLOTS, state.plotId, state.scanning);
    satWrap.querySelectorAll(".sat-plot").forEach((el) => {
      el.addEventListener("click", () => selectPlot(el.dataset.plot));
    });
  }

  setText("sat-active-label", `${plot.label} · ${plot.widthFt}×${plot.depthFt} ft`);
  setText("map-heading", plot.id === "B-14" ? "Plot B-14 Pre-Selected" : `${plot.label} Selected`);

  const plotList = $("plot-selector");
  if (plotList) {
    plotList.innerHTML = SATELLITE_PLOTS.map((p) => `
      <button type="button" class="plot-btn ${p.id === state.plotId ? "active" : ""}" data-plot="${p.id}">
        <div class="p-top"><span>${p.label}</span><span>${p.plotSqYd} yd²</span></div>
        <div class="p-meta">${p.widthFt}×${p.depthFt} ft · ${p.usableSqFt.toLocaleString("en-IN")} ft²</div>
      </button>
    `).join("");
    plotList.querySelectorAll(".plot-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectPlot(btn.dataset.plot));
    });
  }

  setText("m-usable", `${plot.usableSqFt.toLocaleString("en-IN")} sq.ft.`);
  setText("m-parapet", `${plot.parapetRft} r.ft.`);
  setText("m-sun", `${plot.sunHoursSummer} hrs / day`);
  setText("m-orient", plot.orientation);

  // 3. Home Tiers Grid (index.html)
  const homeTiersGrid = $("home-tiers-grid");
  if (homeTiersGrid) {
    homeTiersGrid.innerHTML = Object.values(TIERS).map((t) => {
      const scaledTierCost = Math.round((t.baseCost * m.areaFactor) / 500) * 500;
      const isFeatured = t.id === "signature";
      const isSelected = t.id === state.tierId;
      return `
        <a href="./studio.html" class="tier-preview-card ${isFeatured ? "featured" : ""} ${isSelected ? "active" : ""}" data-tier="${t.id}">
          <span class="sec-tag">${t.badge} · ${t.days} Days</span>
          <h3>${t.name} · ${fmtLakhs(scaledTierCost)}</h3>
          <p>${t.summary}</p>
        </a>
      `;
    }).join("");
    homeTiersGrid.querySelectorAll(".tier-preview-card").forEach((card) => {
      card.addEventListener("click", () => {
        const nextTier = card.dataset.tier;
        if (nextTier && TIERS[nextTier]) {
          state.tierId = nextTier;
          state.modules = { ...TIERS[nextTier].modules };
          saveState();
        }
      });
    });
  }

  // 4. Studio Page Controls & Canvas (studio.html)
  const tierBar = $("tier-bar");
  if (tierBar) {
    tierBar.innerHTML = Object.values(TIERS).map((t) => `
      <button type="button" class="tier-pill ${t.id === state.tierId ? "active" : ""}" data-tier="${t.id}">
        <span class="t-name">${t.name}</span>
        <span class="t-price">${fmtLakhs(t.baseCost * m.areaFactor)}</span>
        <span class="t-days">${t.days}d</span>
      </button>
    `).join("");
    tierBar.querySelectorAll(".tier-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tierId = btn.dataset.tier;
        state.modules = { ...TIERS[state.tierId].modules };
        saveState();
        renderAll();
      });
    });
  }

  const plotPillBar = $("plot-pill-bar");
  if (plotPillBar) {
    plotPillBar.innerHTML = SATELLITE_PLOTS.map((p) => `
      <button type="button" class="plot-pill ${p.id === state.plotId ? "active" : ""}" data-plot="${p.id}">
        ${p.id} · ${p.widthFt}×${p.depthFt} ft
      </button>
    `).join("");
    plotPillBar.querySelectorAll(".plot-pill").forEach((btn) => {
      btn.addEventListener("click", () => selectPlot(btn.dataset.plot));
    });
  }

  const modeIsoBtn = $("mode-iso");
  const modeCadBtn = $("mode-cad");
  if (modeIsoBtn) modeIsoBtn.classList.toggle("active", state.viewMode === "iso");
  if (modeCadBtn) modeCadBtn.classList.toggle("active", state.viewMode === "cad");

  const lightDayBtn = $("light-day");
  const lightDuskBtn = $("light-dusk");
  if (lightDayBtn) lightDayBtn.classList.toggle("active", state.lighting === "day");
  if (lightDuskBtn) lightDuskBtn.classList.toggle("active", state.lighting === "dusk");

  const wipeWrap = $("wipe-wrap");
  if (wipeWrap) {
    if (state.viewMode === "iso") {
      wipeWrap.style.setProperty("--split", `${state.splitPct}%`);
      wipeWrap.innerHTML = `
        <div class="wipe-layer">${renderBareTerraceIso(plot)}</div>
        <div class="wipe-layer wipe-after">${renderGreenTerraceIso(tier, state.modules, state.lighting)}</div>
        <div class="wipe-divider"><div class="wipe-handle">↔</div></div>
        <span class="wipe-badge left">BARE ROOF</span>
        <span class="wipe-badge right">${tier.name.toUpperCase()} · ${fmtLakhs(m.cost)}${state.lighting === "dusk" ? " · DUSK" : ""}</span>
        <input id="wipe-range" class="wipe-range" type="range" min="5" max="95" value="${state.splitPct}" aria-label="Before and after slider" />
      `;
      const range = $("wipe-range");
      if (range) {
        range.addEventListener("input", (e) => {
          state.splitPct = Number(e.target.value);
          wipeWrap.style.setProperty("--split", `${state.splitPct}%`);
          saveState();
        });
      }
    } else {
      wipeWrap.innerHTML = `<div class="wipe-layer">${renderCadPlan(plot, tier, state.modules)}</div>`;
    }
  }

  // Studio Module Toggles & Structural Safety Gauge
  const modList = $("module-list");
  if (modList) {
    modList.innerHTML = Object.entries(ADDON_DELTAS).map(([key, info]) => {
      const on = Boolean(state.modules[key]);
      return `
        <button type="button" class="mod-toggle ${on ? "on" : ""}" data-mod="${key}">
          <div class="mt-top"><span>${info.label}</span><span class="mod-dot"></span></div>
          <div class="mt-cost">${on ? "Included" : `+${fmtINR(info.cost * m.areaFactor)}`} · ${info.weightLabel}</div>
        </button>
      `;
    }).join("");
    modList.querySelectorAll(".mod-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.mod;
        state.modules[k] = !state.modules[k];
        saveState();
        renderAll();
      });
    });
  }

  const loadPct = Math.min(100, Math.round((m.load / SITE_INFO.is875LimitKgM2) * 100));
  setText("gauge-val", m.weightLabel);
  const gFill = $("gauge-fill");
  if (gFill) {
    gFill.style.width = `${loadPct}%`;
    gFill.classList.toggle("danger", !m.isSafe);
  }

  setText("sm-planters", `${tier.plantersCount} Planters`);
  setText("sm-plants", `${tier.plantsCount} Plants`);
  setText("sm-care", `${m.care}m / wk`);

  // Refresh estimate modal body if currently open
  const estimateModal = $("estimate-modal");
  const estimateBody = $("estimate-body");
  if (estimateModal && !estimateModal.hidden && estimateBody) {
    estimateBody.innerHTML = buildEstimateModalHtml(plot, tier, m, scaledRows);
  }

  // 5. Leak Shield Page (shield.html)
  const wpCanvas = $("wp-canvas-svg");
  if (wpCanvas) {
    wpCanvas.innerHTML = renderWaterproofCutaway(WATERPROOF_LAYERS, state.activeLayerId);
    wpCanvas.querySelectorAll(".wp-slab").forEach((el) => {
      el.addEventListener("click", () => {
        state.activeLayerId = Number(el.dataset.layer);
        saveState();
        renderAll();
      });
    });
  }

  const wpList = $("wp-layers-list");
  if (wpList) {
    wpList.innerHTML = WATERPROOF_LAYERS.map((l) => `
      <button type="button" class="wp-layer-btn ${l.id === state.activeLayerId ? "active" : ""}" data-layer="${l.id}">
        <div class="wp-num" style="background:${l.color}">${l.id}</div>
        <div>
          <div class="wp-title">${l.name}</div>
          <div class="wp-spec">${l.spec}</div>
        </div>
        <div class="wp-price">${l.costSqFt}<br/><span style="font-size:10px;color:var(--text-muted)">${l.metric}</span></div>
      </button>
    `).join("");
    wpList.querySelectorAll(".wp-layer-btn").forEach((el) => {
      el.addEventListener("click", () => {
        state.activeLayerId = Number(el.dataset.layer);
        saveState();
        renderAll();
      });
    });
  }

  const reelGrid = $("reel-grid");
  if (reelGrid) {
    reelGrid.innerHTML = REEL_VS_REALITY.map((r) => `
      <div class="reel-card">
        <div class="reel-myth">${r.myth}</div>
        <div class="reel-fix">${r.fix}</div>
        <div class="reel-metric">${r.metric}</div>
      </div>
    `).join("");
  }

  // 6. Local Shops Page (suppliers.html)
  const radarSvg = $("radar-svg");
  if (radarSvg) {
    radarSvg.innerHTML = renderSupplyRadar(VENDORS, state.activeVendorId);
    radarSvg.querySelectorAll(".radar-pin").forEach((el) => {
      el.addEventListener("click", () => {
        state.activeVendorId = el.dataset.vendor;
        saveState();
        renderAll();
      });
    });
  }

  const vendorDetailBar = $("vendor-detail-bar");
  if (vendorDetailBar) {
    const av = VENDORS.find((v) => v.id === state.activeVendorId) || VENDORS[0];
    vendorDetailBar.innerHTML = `
      <div>
        <div class="vd-name">${av.name} · ${av.distanceKm} km (${av.driveMin} min)</div>
        <div class="vd-addr">${av.address} · ${av.priceHint}</div>
      </div>
      <a class="vd-link" href="${av.mapsUrl}" target="_blank" rel="noopener">Open Maps →</a>
    `;
  }

  const bomBody = $("bom-tbody");
  if (bomBody) {
    bomBody.innerHTML = scaledRows.map((row) => {
      const v = VENDORS.find((x) => x.id === row.vendorId);
      const isHl = v && v.id === state.activeVendorId;
      return `
        <tr class="${isHl ? "hl" : ""}" data-vendor="${row.vendorId}" style="cursor:pointer">
          <td><strong>${row.item}</strong><br/><span style="color:var(--text-muted);font-size:11px">${row.qty}</span></td>
          <td><a class="vendor-chip" href="${v ? v.mapsUrl : "#"}" target="_blank" rel="noopener">${v ? v.name.split(" ")[0] : "Local"} · ${v ? v.distanceKm : ""}km</a></td>
          <td style="text-align:right;font-family:var(--font-mono);font-weight:700">${fmtINR(row.cost)}</td>
        </tr>
      `;
    }).join("");
    bomBody.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => {
        state.activeVendorId = tr.dataset.vendor;
        saveState();
        renderAll();
      });
    });
  }

  setText("bom-total-val", `${fmtINR(m.cost)} · ${m.days} Days`);

  // 7. Build Guide Page (guide.html)
  const timelineList = $("timeline-list");
  if (timelineList) {
    timelineList.innerHTML = tier.timeline.map((step) => `
      <div class="timeline-item">
        <div class="tl-day">${step.day}</div>
        <div class="tl-title">${step.title}</div>
        <div class="tl-gate">${step.gate}</div>
      </div>
    `).join("");
  }

  const plantsGrid = $("plants-grid");
  if (plantsGrid) {
    plantsGrid.innerHTML = PLANTS_PALETTE.map((pl) => `
      <div class="plant-card">
        <div class="plant-swatch" style="background:${pl.color}">${pl.name[0]}</div>
        <div>
          <div class="plant-name">${pl.name}</div>
          <div class="plant-meta">${pl.zone} · ${pl.heat} · ${pl.price}</div>
        </div>
      </div>
    `).join("");
  }
}

function selectPlot(plotId) {
  if (!SATELLITE_PLOTS.some((p) => p.id === plotId)) return;
  state.plotId = plotId;
  state.scanning = true;
  saveState();
  renderAll();
  setTimeout(() => {
    state.scanning = false;
    renderAll();
  }, 650);
}

// Wire Static Controls Safely Across All Pages
const themeToggleBtn = $("theme-toggle");
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });
}

const modeIsoBtn = $("mode-iso");
if (modeIsoBtn) {
  modeIsoBtn.addEventListener("click", () => {
    state.viewMode = "iso";
    saveState();
    renderAll();
  });
}

const modeCadBtn = $("mode-cad");
if (modeCadBtn) {
  modeCadBtn.addEventListener("click", () => {
    state.viewMode = "cad";
    saveState();
    renderAll();
  });
}

const lightDayBtn = $("light-day");
if (lightDayBtn) {
  lightDayBtn.addEventListener("click", () => {
    state.lighting = "day";
    if (state.viewMode === "cad") state.viewMode = "iso";
    saveState();
    renderAll();
  });
}

const lightDuskBtn = $("light-dusk");
if (lightDuskBtn) {
  lightDuskBtn.addEventListener("click", () => {
    state.lighting = "dusk";
    if (state.viewMode === "cad") state.viewMode = "iso";
    saveState();
    renderAll();
  });
}

const resetBuildBtn = $("reset-build-btn");
if (resetBuildBtn) {
  resetBuildBtn.addEventListener("click", () => {
    const tier = getActiveTier();
    state.modules = { ...tier.modules };
    state.lighting = "day";
    state.viewMode = "iso";
    state.splitPct = 32;
    saveState();
    renderAll();
  });
}

const openEstimateBtn = $("open-estimate-btn");
const estimateModal = $("estimate-modal");
const estimateBody = $("estimate-body");
if (openEstimateBtn && estimateModal && estimateBody) {
  openEstimateBtn.addEventListener("click", () => {
    const plot = getActivePlot();
    const tier = getActiveTier();
    const m = computeLiveMetrics();
    const rows = getScaledBomRows(tier, m.areaFactor);
    estimateBody.innerHTML = buildEstimateModalHtml(plot, tier, m, rows);
    estimateModal.hidden = false;
  });
}

const closeEstimateBtn = $("close-estimate-btn");
if (closeEstimateBtn && estimateModal) {
  closeEstimateBtn.addEventListener("click", () => {
    estimateModal.hidden = true;
  });
}

if (estimateModal) {
  estimateModal.addEventListener("click", (e) => {
    if (e.target === estimateModal) {
      estimateModal.hidden = true;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !estimateModal.hidden) {
      estimateModal.hidden = true;
    }
  });
}

const copyEstimateBtn = $("copy-estimate-btn");
if (copyEstimateBtn) {
  copyEstimateBtn.addEventListener("click", () => {
    const plot = getActivePlot();
    const tier = getActiveTier();
    const m = computeLiveMetrics();
    const rows = getScaledBomRows(tier, m.areaFactor);
    const text = buildEstimateText(plot, tier, m, rows);
    copyTextWithFeedback(text, "copy-estimate-btn", "Copy Summary");
  });
}

const printEstimateBtn = $("print-estimate-btn");
if (printEstimateBtn) {
  printEstimateBtn.addEventListener("click", () => {
    window.print();
  });
}

const copyBomBtn = $("copy-bom-btn");
if (copyBomBtn) {
  copyBomBtn.addEventListener("click", () => {
    const plot = getActivePlot();
    const tier = getActiveTier();
    const m = computeLiveMetrics();
    const rows = getScaledBomRows(tier, m.areaFactor);
    const lines = [
      `SKYPLOT 84 — SHOPPING LIST`,
      `Plot: ${plot.label} (${plot.usableSqFt.toLocaleString("en-IN")} sq.ft.) · Package: ${tier.name}`,
      ``,
      ...rows.map((r) => {
        const v = VENDORS.find((x) => x.id === r.vendorId);
        return `- ${r.item} (${r.qty}) | ${v ? v.name : "Local Shop"} (${v ? v.distanceKm + " km" : ""}) | ${fmtINR(r.cost)}`;
      }),
      ``,
      `Complete Build Total: ${fmtINR(m.cost)} · ${m.days} Days`,
    ];
    copyTextWithFeedback(lines.join("\n"), "copy-bom-btn", "Copy Shop List");
  });
}

renderAll();
