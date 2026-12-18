// Exploded 6-Layer Waterproofing Cutaway + Sector 84 Gurgaon Supply Radar

export function renderWaterproofCutaway(layers, activeLayerId) {
  // Ordered bottom (1) to top (6) for painter's algorithm isometric stacking
  const ordered = [...layers].sort((a, b) => a.id - b.id);
  const baseY = 330;
  const gap = 36;

  const slabs = ordered.map((layer, idx) => {
    const isActive = layer.id === activeLayerId;
    const lift = isActive ? -10 : 0;
    const y = baseY - idx * gap + lift;
    const thickness = layer.id === 4 ? 16 : layer.id === 1 ? 18 : 12;

    return `
      <g class="wp-slab" data-layer="${layer.id}" style="cursor:pointer; transition: transform 0.2s;">
        <!-- Isometric Top Face -->
        <polygon points="232,${y - 46} 418,${y} 232,${y + 46} 46,${y}"
          fill="${layer.topColor}"
          stroke="${isActive ? "var(--emerald, #059669)" : "var(--border-strong, rgba(20,20,19,0.22))"}"
          stroke-width="${isActive ? "2.4" : "1"}" />
        <!-- Left Extrusion -->
        <polygon points="46,${y} 232,${y + 46} 232,${y + 46 + thickness} 46,${y + thickness}"
          fill="${layer.color}" stroke="var(--border-hairline, rgba(20,20,19,0.16))" stroke-width="0.8" />
        <!-- Right Extrusion -->
        <polygon points="232,${y + 46} 418,${y} 418,${y + thickness} 232,${y + 46 + thickness}"
          fill="${layer.color}" opacity="0.84" stroke="var(--border-hairline, rgba(20,20,19,0.16))" stroke-width="0.8" />
        <!-- Callout Line & Pill -->
        <line x1="418" y1="${y}" x2="454" y2="${y}"
          stroke="${isActive ? "var(--emerald, #059669)" : "var(--text-muted, #8A847C)"}"
          stroke-width="${isActive ? "2" : "1"}" />
        <circle cx="418" cy="${y}" r="3.2"
          fill="${isActive ? "var(--emerald, #059669)" : "var(--text-muted, #8A847C)"}" />
        <rect x="458" y="${y - 13}" width="194" height="26" rx="7"
          fill="${isActive ? "var(--emerald, #059669)" : "var(--bg-surface, #FFFFFF)"}"
          stroke="${isActive ? "var(--emerald, #059669)" : "var(--border-strong, rgba(20,20,19,0.15))"}"
          stroke-width="1" />
        <text x="469" y="${y + 4}" font-family="SF Mono, ui-monospace, monospace" font-size="10.2" font-weight="700"
          fill="${isActive ? "#FFFFFF" : "var(--text-primary, #141413)"}">L${layer.id} · ${layer.name}</text>
      </g>
    `;
  }).join("");

  return `
    <svg viewBox="0 0 665 426" preserveAspectRatio="xMidYMid meet" aria-label="6-Layer Terrace Waterproofing Cutaway">
      <!-- Top Plant Sprout Anchor -->
      <g transform="translate(232, 82)">
        <path d="M 0 18 Q -18 -6 -28 8" fill="none" stroke="#2B8A54" stroke-width="3" stroke-linecap="round" />
        <path d="M 0 18 Q 18 -10 28 6" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
        <path d="M 0 18 Q 0 -16 10 -12" fill="none" stroke="#3FA368" stroke-width="2.6" stroke-linecap="round" />
      </g>
      ${slabs}
      <!-- Bottom Concrete Roof Label -->
      <text x="232" y="414" text-anchor="middle" font-family="SF Mono, ui-monospace, monospace" font-size="10.5" font-weight="700"
        fill="var(--text-secondary, #57534E)">EXISTING CONCRETE ROOF · SAFE LIMIT 153 KG/M²</text>
    </svg>
  `;
}

function shortVendorLabel(name) {
  const first = name.split(" ")[0];
  if (first === "Jain") return name.split(" ").slice(0, 2).join(" ");
  if (first === "R.K.") return "R.K. Hardware";
  return first;
}

export function renderSupplyRadar(vendors, activeVendorId) {
  const cx = 220;
  const cy = 176;
  const maxKm = 28;
  const maxR = 146;
  const distToR = (km) => 38 + Math.sqrt(Math.min(km, maxKm) / maxKm) * (maxR - 38);

  const rings = [5, 15, 26].map((km) => {
    const r = distToR(km);
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-strong, rgba(20,20,19,0.16))" stroke-width="1" stroke-dasharray="4 4" />
      <text x="${cx + 5}" y="${cy - r + 11}" font-family="SF Mono, ui-monospace, monospace" font-size="9" font-weight="600"
        fill="var(--text-muted, #8A847C)">${km} km</text>
    `;
  }).join("");

  const pinLines = vendors.map((v) => {
    const rad = (v.angleDeg * Math.PI) / 180;
    const distR = distToR(v.distanceKm);
    const x = cx + Math.cos(rad) * distR;
    const y = cy + Math.sin(rad) * distR;
    const active = v.id === activeVendorId;
    return `
      <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" pointer-events="none"
        stroke="${active ? "var(--emerald, #059669)" : "var(--border-strong, rgba(20,20,19,0.16))"}"
        stroke-width="${active ? "2" : "1"}" />
    `;
  }).join("");

  const pins = vendors.map((v) => {
    const rad = (v.angleDeg * Math.PI) / 180;
    const distR = distToR(v.distanceKm);
    const x = cx + Math.cos(rad) * distR;
    const y = cy + Math.sin(rad) * distR;
    const active = v.id === activeVendorId;
    const label = shortVendorLabel(v.name);
    const labelY = y < cy ? y - 14 : y + 21;
    const pillW = Math.max(48, label.length * 6.5 + 14);

    return `
      <g class="radar-pin" data-vendor="${v.id}" style="cursor:pointer">
        <circle cx="${x}" cy="${y}" r="${active ? "9.5" : "6.8"}"
          fill="${active ? "var(--emerald, #059669)" : "var(--bg-surface, #FFFFFF)"}"
          stroke="${active ? "var(--text-primary, #141413)" : "var(--emerald, #059669)"}" stroke-width="2" />
        <rect x="${x - pillW / 2}" y="${labelY - 10}" width="${pillW}" height="14" rx="7"
          fill="${active ? "var(--emerald, #059669)" : "var(--bg-surface, #FFFFFF)"}"
          fill-opacity="${active ? "1" : "0.9"}"
          stroke="${active ? "var(--emerald, #059669)" : "var(--border-hairline, rgba(20,20,19,0.1))"}" stroke-width="0.8" />
        <text x="${x}" y="${labelY}" text-anchor="middle"
          font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="9.5" font-weight="${active ? "700" : "600"}"
          fill="${active ? "#FFFFFF" : "var(--text-primary, #141413)"}">${label}</text>
      </g>
    `;
  }).join("");

  return `
    <svg viewBox="0 0 440 360" preserveAspectRatio="xMidYMid meet" aria-label="Sector 84 Gurugram Supplier Radar">
      <rect width="440" height="360" rx="14" fill="var(--bg-subtle, #F3EFEA)" />
      ${rings}
      <!-- Axes -->
      <line x1="${cx - maxR}" y1="${cy}" x2="${cx + maxR}" y2="${cy}" stroke="var(--border-hairline, rgba(20,20,19,0.08))" stroke-width="1" />
      <line x1="${cx}" y1="${cy - maxR}" x2="${cx}" y2="${cy + maxR}" stroke="var(--border-hairline, rgba(20,20,19,0.08))" stroke-width="1" />
      ${pinLines}
      <!-- Center Pin: Sector 84 SS Almeria -->
      <g pointer-events="none">
        <circle cx="${cx}" cy="${cy}" r="18" fill="rgba(232,93,42,0.18)" />
        <circle cx="${cx}" cy="${cy}" r="7.5" fill="var(--accent, #E85D2A)" stroke="var(--bg-surface, #FFFFFF)" stroke-width="2" />
        <rect x="${cx - 38}" y="${cy + 11}" width="76" height="16" rx="8" fill="var(--text-primary, #141413)" />
        <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-family="SF Mono, ui-monospace, monospace" font-size="8.5" font-weight="700"
          fill="var(--bg-surface, #FFFFFF)">SECTOR 84</text>
      </g>
      ${pins}
    </svg>
  `;
}
