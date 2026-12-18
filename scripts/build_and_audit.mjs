import fs from "node:fs";
import path from "node:path";
import {
  SITE_INFO,
  SATELLITE_PLOTS,
  TIERS,
  ADDON_DELTAS,
  WATERPROOF_LAYERS,
  REEL_VS_REALITY,
  VENDORS,
  PLANTS_PALETTE,
} from "../data.js";

const dir = "/Users/ravinderpoonia/Documents/skyplot-sector84";
const files = ["data.js", "terrace-studio.js", "engineering-views.js", "app.js"];
const expectedHtmlPages = ["index.html", "studio.html", "shield.html", "suppliers.html", "guide.html"];
const jargonTerms = [
  "IS 875", "kN/m", "GSM", "LPH", "Pidicrete",
  "Fastflex", "screed", "elastomeric", "geosynthetic", "hydrostatic",
];

const stripped = files.map((f) => {
  let code = fs.readFileSync(path.join(dir, f), "utf8");
  // Remove static import blocks and export keywords for IIFE bundle
  code = code.replace(/import\s+[\s\S]*?from\s+["'][^"']+["'];?\n?/g, "");
  code = code.replace(/\bexport\s+(const|function|let|var)\b/g, "$1");
  return `// === ${f} ===\n${code}`;
});

const bundle = `(function(){\n"use strict";\n${stripped.join("\n\n")}\n})();\n`;
fs.writeFileSync(path.join(dir, "bundle.js"), bundle, "utf8");

// Deterministic Gate Checks
const failures = [];
const vendorIds = new Set(VENDORS.map((v) => v.id));

for (const [id, tier] of Object.entries(TIERS)) {
  const bomSum = tier.bom.reduce((acc, r) => acc + r.cost, 0);
  if (bomSum !== tier.baseCost) {
    failures.push(`BOM sum mismatch in ${id}: sum=${bomSum} vs baseCost=${tier.baseCost}`);
  }
  if (tier.loadKgM2 > SITE_INFO.is875LimitKgM2) {
    failures.push(`Load safety breach in ${id}: ${tier.loadKgM2} > ${SITE_INFO.is875LimitKgM2}`);
  }
  if (!tier.weightLabel || !tier.summary) {
    failures.push(`Missing plain-English weightLabel or summary on tier "${id}"`);
  }
  for (const row of tier.bom) {
    if (!vendorIds.has(row.vendorId)) {
      failures.push(`Missing vendorId "${row.vendorId}" in ${id}`);
    }
  }
}

if (WATERPROOF_LAYERS.length !== 6) failures.push("Expected 6 waterproofing layers");
if (SATELLITE_PLOTS.length < 4) failures.push("Expected >= 4 interactive Sector 84 plots");
if (VENDORS.length !== 9) failures.push(`Expected 9 verified vendors, got ${VENDORS.length}`);
if (REEL_VS_REALITY.length !== 5) failures.push(`Expected 5 Reel vs Reality cards, got ${REEL_VS_REALITY.length}`);
if (PLANTS_PALETTE.length !== 6) failures.push(`Expected 6 summer-hardy plants, got ${PLANTS_PALETTE.length}`);
if (Object.keys(ADDON_DELTAS).length !== 6) failures.push("Expected 6 addon modules in ADDON_DELTAS");

// Check customer-facing data strings for banned technical jargon
function scanDataStrings(val, pathPrefix) {
  if (typeof val === "string") {
    for (const term of jargonTerms) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[-\s]+/g, "[-\\s]+");
      const re = term.includes("/") ? new RegExp(`\\b${escaped}(?![a-z])`, "i") : new RegExp(`\\b${escaped}\\b`, "i");
      if (re.test(val)) {
        failures.push(`Jargon "${term}" in data.js at ${pathPrefix}: "${val}"`);
      }
    }
  } else if (Array.isArray(val)) {
    val.forEach((item, idx) => scanDataStrings(item, `${pathPrefix}[${idx}]`));
  } else if (val && typeof val === "object") {
    for (const [k, v] of Object.entries(val)) {
      scanDataStrings(v, `${pathPrefix}.${k}`);
    }
  }
}

scanDataStrings({ SATELLITE_PLOTS, TIERS, ADDON_DELTAS, WATERPROOF_LAYERS, REEL_VS_REALITY, VENDORS, PLANTS_PALETTE }, "data");

// Validate all 5 HTML pages exist and reference bundle.js cleanly
const htmlStatus = {};
for (const page of expectedHtmlPages) {
  const pagePath = path.join(dir, page);
  if (!fs.existsSync(pagePath)) {
    htmlStatus[page] = "missing";
    failures.push(`Missing HTML page: ${page}`);
    continue;
  }
  const html = fs.readFileSync(pagePath, "utf8");
  const hasBundle = /<script\b[^>]*\bsrc=["'](?:\.\/)?bundle\.js["'][^>]*>/i.test(html);
  const hasStyles = /<link\b[^>]*\bhref=["'](?:\.\/)?styles\.css["'][^>]*>/i.test(html);
  const hasModuleScript = /<script\b[^>]*\btype=["']module["']/i.test(html);
  htmlStatus[page] = { hasBundle, hasStyles, hasModuleScript };
  if (!hasBundle) failures.push(`${page} does not reference bundle.js`);
  if (!hasStyles) failures.push(`${page} does not reference styles.css`);
  if (hasModuleScript) failures.push(`${page} uses type="module" which breaks file:// loading`);
}

const report = {
  bundleBytes: Buffer.byteLength(bundle, "utf8"),
  plots: SATELLITE_PLOTS.length,
  tiers: Object.keys(TIERS).length,
  vendors: VENDORS.length,
  waterproofLayers: WATERPROOF_LAYERS.length,
  plants: PLANTS_PALETTE.length,
  reelCards: REEL_VS_REALITY.length,
  bomTotals: Object.fromEntries(Object.entries(TIERS).map(([k, t]) => [k, t.baseCost])),
  htmlPages: htmlStatus,
  passed: failures.length === 0,
  failures,
};

console.log(JSON.stringify(report, null, 2));
if (failures.length > 0) process.exit(1);
