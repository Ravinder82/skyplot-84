// Interactive Satellite Roof Extractor + Isometric 3D & 2D CAD Terrace Engine

export function renderSatelliteMap(plots, activePlotId, scanning) {
  const rows = [
    { y: 7, h: 11 },
    { y: 26, h: 20 },
    { y: 56, h: 20 },
    { y: 84, h: 11 },
  ];

  // Background block of Sector 84 independent builder floor roofs
  let bgRoofs = "";
  const cols = [4, 20, 41, 61, 79];
  rows.forEach((r) => {
    cols.forEach((cx, ci) => {
      const w = ci === 0 ? 13 : ci === 4 ? 12 : 16;
      const isInteractive = plots.some((p) => Math.abs(p.x - cx) < 3 && Math.abs(p.y - r.y) < 3);
      if (!isInteractive) {
        bgRoofs += `
          <g opacity="0.88">
            <rect x="${cx}" y="${r.y}" width="${w}" height="${r.h}" rx="0.8" fill="#8C8980" stroke="#4D4B45" stroke-width="0.45" />
            <rect x="${cx + 1.2}" y="${r.y + 1.2}" width="${w - 2.4}" height="${r.h - 2.4}" fill="#A7A39A" />
            <rect x="${cx + 2}" y="${r.y + 2}" width="4.2" height="3.6" fill="#6D6A63" />
            <circle cx="${cx + 7.5}" cy="${r.y + 3.8}" r="1.1" fill="#232624" />
            <circle cx="${cx + 10}" cy="${r.y + 3.8}" r="1.0" fill="#232624" />
          </g>
        `;
      }
    });
  });

  // Interactive clickable Sector 84 roofs
  const plotShapes = plots.map((p) => {
    const active = p.id === activePlotId;
    return `
      <g class="sat-plot" data-plot="${p.id}" style="cursor:pointer">
        <rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="0.8"
          fill="${active ? "#254C35" : "#9E9A90"}"
          stroke="${active ? "#5CE38F" : "#44423C"}"
          stroke-width="${active ? "1.1" : "0.5"}" />
        <rect x="${p.x + 1.1}" y="${p.y + 1.1}" width="${p.w - 2.2}" height="${p.h - 2.2}"
          fill="${active ? "rgba(43,138,84,0.34)" : "#B5B1A7"}" />
        <!-- Mumty shaft -->
        <rect x="${p.x + 1.8}" y="${p.y + 1.8}" width="4.8" height="4.4" fill="${active ? "#183324" : "#76736C"}" stroke="#333" stroke-width="0.3" />
        <!-- Overhead water tanks -->
        <circle cx="${p.x + 8.4}" cy="${p.y + 3.8}" r="1.25" fill="#1E2420" stroke="#777" stroke-width="0.25" />
        <circle cx="${p.x + 11.2}" cy="${p.y + 3.8}" r="1.1" fill="#1E2420" stroke="#777" stroke-width="0.25" />
        <!-- Label pill -->
        <rect x="${p.x + 1.4}" y="${p.y + p.h - 5.2}" width="${p.w - 2.8}" height="3.8" rx="0.8"
          fill="${active ? "#5CE38F" : "rgba(19,32,24,0.82)"}" />
        <text x="${p.x + p.w / 2}" y="${p.y + p.h - 2.6}" text-anchor="middle"
          font-family="SF Mono, ui-monospace, monospace" font-size="2.05" font-weight="700"
          fill="${active ? "#0E2116" : "#FFFFFF"}">${p.label} · ${p.usableSqFt} ft²</text>
      </g>
    `;
  }).join("");

  const activePlot = plots.find((p) => p.id === activePlotId) || plots[0];
  const scanOverlay = scanning
    ? `<rect x="${activePlot.x}" y="${activePlot.y}" width="${activePlot.w}" height="2.2" fill="#5CE38F" opacity="0.85">
         <animate attributeName="y" from="${activePlot.y}" to="${activePlot.y + activePlot.h - 2}" dur="0.7s" repeatCount="1" />
       </rect>`
    : "";

  return `
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-label="Sector 84 Gurugram Satellite Map">
      <!-- Satellite ground & roads -->
      <rect width="100" height="100" fill="#6F746A" />
      <!-- Internal Sector 84 Roads -->
      <rect x="0" y="19" width="100" height="5.5" fill="#545852" />
      <rect x="0" y="48.5" width="100" height="5.5" fill="#545852" />
      <rect x="0" y="77.5" width="100" height="5" fill="#545852" />
      <rect x="92.5" y="0" width="7.5" height="100" fill="#464A45" />
      <line x1="96.2" y1="0" x2="96.2" y2="100" stroke="#D5D2C8" stroke-width="0.35" stroke-dasharray="2 2" />
      <!-- Roadside trees -->
      ${[8, 17, 29, 46, 56, 68, 82].map((tx) => `
        <circle cx="${tx}" cy="24.2" r="1.4" fill="#3B5E38" />
        <circle cx="${tx + 3}" cy="54.2" r="1.5" fill="#345632" />
      `).join("")}
      ${bgRoofs}
      ${plotShapes}
      ${scanOverlay}
      <!-- Sun Path Arc (Gurgaon South Exposure) -->
      <path d="M 8 92 Q 50 76 90 92" fill="none" stroke="#F4C753" stroke-width="0.45" stroke-dasharray="1.2 1.2" opacity="0.8" />
      <circle cx="72" cy="85.8" r="1.8" fill="#F4C753" />
      <!-- Compass -->
      <g transform="translate(8, 10)">
        <circle r="4.2" fill="rgba(19,32,24,0.82)" stroke="rgba(255,255,255,0.28)" stroke-width="0.3" />
        <text y="1.1" text-anchor="middle" font-size="3.2" font-family="SF Mono, ui-monospace, monospace" font-weight="700" fill="#5CE38F">N</text>
      </g>
    </svg>
  `;
}

// Isometric Bare Concrete Terrace SVG (Before State)
export function renderBareTerraceIso(plot) {
  return `
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-label="Bare Concrete Terrace">
      <defs>
        <linearGradient id="skyBare" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#DCE4EA" />
          <stop offset="100%" stop-color="#EFECE4" />
        </linearGradient>
        <linearGradient id="slabBare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#C8C4BA" />
          <stop offset="100%" stop-color="#ACA79C" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#skyBare)" />
      <!-- Gurgaon Distant High-Rise Silhouette -->
      <g fill="#C8CFD4" opacity="0.7">
        <rect x="40" y="65" width="46" height="120" rx="2" />
        <rect x="94" y="45" width="54" height="140" rx="2" />
        <rect x="160" y="80" width="40" height="105" rx="2" />
        <rect x="590" y="55" width="58" height="130" rx="2" />
        <rect x="658" y="75" width="48" height="110" rx="2" />
        <rect x="716" y="40" width="52" height="145" rx="2" />
      </g>
      <!-- Outer Slab Base -->
      <polygon points="400,150 720,285 400,435 80,285" fill="url(#slabBare)" stroke="#8B867C" stroke-width="2" />
      <!-- Concrete Expansion Grid Lines -->
      <g stroke="#9D988E" stroke-width="1" opacity="0.75">
        <line x1="240" y1="217" x2="560" y2="360" />
        <line x1="320" y1="184" x2="640" y2="322" />
        <line x1="160" y1="251" x2="480" y2="397" />
        <line x1="560" y1="217" x2="240" y2="360" />
        <line x1="480" y1="184" x2="160" y2="322" />
        <line x1="640" y1="251" x2="320" y2="397" />
      </g>
      <!-- Hairline Cracks & Damp Patches -->
      <ellipse cx="420" cy="310" rx="68" ry="26" fill="#928D82" opacity="0.45" />
      <path d="M 355 295 L 392 310 L 415 304 L 448 322" fill="none" stroke="#6E6960" stroke-width="1.5" />
      <!-- Back Parapet Walls -->
      <polygon points="80,285 400,150 400,108 80,243" fill="#D8D4CA" stroke="#9B968C" stroke-width="1.5" />
      <polygon points="400,150 720,285 720,243 400,108" fill="#C4BFB5" stroke="#9B968C" stroke-width="1.5" />
      <!-- Staircase Mumty Box -->
      <g>
        <polygon points="285,180 390,136 390,56 285,100" fill="#CFCBC1" stroke="#8E897F" stroke-width="1.5" />
        <polygon points="390,136 458,165 458,85 390,56" fill="#B8B3A9" stroke="#8E897F" stroke-width="1.5" />
        <polygon points="285,100 390,56 458,85 353,129" fill="#E3DFD6" stroke="#8E897F" stroke-width="1.5" />
        <!-- Metal Door -->
        <polygon points="325,163 356,150 356,96 325,109" fill="#7D858C" stroke="#535A60" stroke-width="1.5" />
      </g>
      <!-- Black Overhead Water Tank -->
      <g transform="translate(465, 118)">
        <line x1="0" y1="36" x2="0" y2="60" stroke="#444" stroke-width="3" />
        <line x1="44" y1="36" x2="44" y2="60" stroke="#444" stroke-width="3" />
        <line x1="22" y1="44" x2="22" y2="68" stroke="#444" stroke-width="3" />
        <rect x="2" y="2" width="40" height="36" rx="6" fill="#23272A" stroke="#111" stroke-width="1.5" />
        <ellipse cx="22" cy="4" rx="20" ry="6" fill="#343A3F" />
        <line x1="2" y1="14" x2="42" y2="14" stroke="#3C4348" stroke-width="1.5" />
        <line x1="2" y1="25" x2="42" y2="25" stroke="#3C4348" stroke-width="1.5" />
      </g>
      <!-- Exposed Rainwater Drains -->
      <polygon points="225,332 246,323 262,330 241,339" fill="#4B4D4A" stroke="#222" stroke-width="1" />
      <polygon points="545,332 566,323 582,330 561,339" fill="#4B4D4A" stroke="#222" stroke-width="1" />
      <!-- Front Parapet Lip -->
      <polygon points="80,285 400,435 400,455 80,305" fill="#B5B0A5" stroke="#8A857A" stroke-width="1.2" />
      <polygon points="400,435 720,285 720,305 400,455" fill="#9E998E" stroke="#8A857A" stroke-width="1.2" />
      <!-- Raw Thermal Heat Badge -->
      <g transform="translate(556, 165)">
        <rect width="144" height="28" rx="14" fill="rgba(197,57,41,0.92)" />
        <text x="72" y="18" text-anchor="middle" fill="#fff" font-size="11" font-family="SF Mono, ui-monospace, monospace" font-weight="700">55°C BARE ROOF</text>
      </g>
    </svg>
  `;
}

// Isometric Engineered Green Terrace SVG (After State, Live-Synced to Tier, Modules & Day/Dusk Lighting)
export function renderGreenTerraceIso(tier, mods, lighting = "day") {
  const isSanctuary = tier.id === "sanctuary";
  const isSignature = tier.id === "signature";
  const isDusk = lighting === "dusk";
  const lightsOn = Boolean(mods.lighting);

  const skyTop = isDusk ? "#12182C" : isSanctuary ? "#89B4CC" : isSignature ? "#9CC2D8" : "#B8D6CE";
  const skyMid = isDusk ? "#4A2E4B" : isSanctuary ? "#C7DCE6" : isSignature ? "#D5E5EC" : "#E1EEE6";
  const skyBot = isDusk ? "#D87344" : isSanctuary ? "#F2E9DA" : isSignature ? "#F4ECE0" : "#F6F3EA";

  const floorFill = isDusk
    ? (isSanctuary ? "#2D3332" : isSignature ? "#383D3C" : "#565550")
    : (isSanctuary ? "#4A4E4C" : isSignature ? "#5D6260" : "#D3CFC5");

  const towerFill = isDusk ? "#1A2034" : "#9BAAB4";
  const parapetLeft = isDusk ? "#9C988F" : "#EAE6DC";
  const parapetRight = isDusk ? "#8A857C" : "#DCD7CC";
  const frontLipLeft = isDusk ? "#827E76" : "#D4CFC4";
  const frontLipRight = isDusk ? "#716D66" : "#BFB9AD";

  // Distant lit windows in dusk mode + stars
  const duskSkyDetails = isDusk
    ? `
      <g fill="#FFF5D6" opacity="0.65">
        <circle cx="88" cy="28" r="1.1" />
        <circle cx="174" cy="42" r="0.9" />
        <circle cx="242" cy="22" r="1.2" />
        <circle cx="486" cy="30" r="1.0" />
        <circle cx="552" cy="18" r="1.2" />
        <circle cx="642" cy="36" r="0.9" />
        <circle cx="748" cy="24" r="1.1" />
      </g>
      <g fill="#FFCE73" opacity="0.65">
        <rect x="52" y="80" width="5" height="4" rx="0.5" />
        <rect x="68" y="96" width="5" height="4" rx="0.5" />
        <rect x="108" y="64" width="5" height="4" rx="0.5" />
        <rect x="122" y="82" width="5" height="4" rx="0.5" />
        <rect x="108" y="102" width="5" height="4" rx="0.5" />
        <rect x="606" y="72" width="5" height="4" rx="0.5" />
        <rect x="626" y="88" width="5" height="4" rx="0.5" />
        <rect x="674" y="94" width="5" height="4" rx="0.5" />
        <rect x="730" y="58" width="5" height="4" rx="0.5" />
        <rect x="746" y="78" width="5" height="4" rx="0.5" />
      </g>
    `
    : `
      <!-- Soft daylight sun & breeze -->
      <circle cx="690" cy="68" r="24" fill="#FFF3C4" opacity="0.72" />
      <circle cx="690" cy="68" r="36" fill="#FFF7D6" opacity="0.28" />
    `;

  const deckSvg = mods.decking
    ? `<g>
        <polygon points="395,212 585,295 405,382 215,295" fill="${isDusk ? "#7C4E2C" : "#9B6339"}" stroke="#5A371D" stroke-width="1.6" />
        <!-- Deck Plank Lines -->
        ${[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const t = i / 6;
          const x1 = 395 - 180 * t;
          const y1 = 212 + 83 * t;
          const x2 = 585 - 180 * t;
          const y2 = 295 + 87 * t;
          return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#5D3A1F" stroke-width="1" opacity="0.65" />`;
        }).join("")}
        <!-- River Pebble Drain Border -->
        <polygon points="405,382 585,295 597,301 405,392 203,301 215,295" fill="${isDusk ? "#A9A59B" : "#EFECE4"}" opacity="0.92" />
        ${lightsOn ? `
          ${isDusk ? `
            <line x1="215" y1="297" x2="405" y2="385" stroke="#FFA938" stroke-width="7" opacity="0.32" stroke-linecap="round" />
            <line x1="405" y1="385" x2="585" y2="297" stroke="#FFA938" stroke-width="7" opacity="0.32" stroke-linecap="round" />
          ` : ""}
          <line x1="215" y1="297" x2="405" y2="385" stroke="${isDusk ? "#FFD97D" : "#FFC864"}" stroke-width="${isDusk ? "3.2" : "2.4"}" opacity="${isDusk ? "0.98" : "0.7"}" />
          <line x1="405" y1="385" x2="585" y2="297" stroke="${isDusk ? "#FFD97D" : "#FFC864"}" stroke-width="${isDusk ? "3.2" : "2.4"}" opacity="${isDusk ? "0.98" : "0.7"}" />
        ` : ""}
      </g>`
    : "";

  // Pergola string lights along front-left and front-right eaves
  const stringBulbPoints = [
    [258, 152], [284, 165], [310, 178], [336, 191], [362, 203], [388, 214],
    [414, 210], [440, 198], [466, 186], [492, 174], [518, 161], [540, 150],
  ];

  const pergolaStringLights = lightsOn
    ? `<g>
        <polyline points="248,147 398,219 550,147" fill="none" stroke="#242926" stroke-width="1.2" opacity="0.7" />
        ${stringBulbPoints.map(([sx, sy]) => `
          ${isDusk ? `<circle cx="${sx}" cy="${sy + 2}" r="9" fill="#FFB243" opacity="0.28" />` : ""}
          ${isDusk ? `<circle cx="${sx}" cy="${sy + 2}" r="4.5" fill="#FFD97D" opacity="0.6" />` : ""}
          <circle cx="${sx}" cy="${sy + 2}" r="${isDusk ? "2.4" : "1.8"}" fill="${isDusk ? "#FFF5CF" : "#FFE7A8"}" />
        `).join("")}
      </g>`
    : "";

  const pergolaSvg = mods.pergola
    ? `<g>
        <!-- Posts anchored to perimeter beam -->
        <line x1="255" y1="275" x2="255" y2="148" stroke="#1E2421" stroke-width="7" />
        <line x1="400" y1="208" x2="400" y2="85" stroke="#1E2421" stroke-width="7" />
        <line x1="540" y1="272" x2="540" y2="148" stroke="#1E2421" stroke-width="7" />
        <line x1="398" y1="342" x2="398" y2="215" stroke="#1E2421" stroke-width="7" />
        <!-- Warm ambient under-pergola glow at dusk -->
        ${isDusk && lightsOn ? `<ellipse cx="400" cy="245" rx="115" ry="52" fill="#FFB64D" opacity="0.14" />` : ""}
        <!-- Roof Frame -->
        <polygon points="400,78 552,145 398,218 245,145" fill="${isSanctuary ? "#232B27" : "#3E342D"}" stroke="#141816" stroke-width="2.5" opacity="0.95" />
        <!-- Timber Louver Slats -->
        ${[1, 2, 3, 4, 5, 6, 7].map((i) => {
          const t = i / 8;
          const x1 = 400 - 155 * t;
          const y1 = 78 + 67 * t;
          const x2 = 552 - 154 * t;
          const y2 = 145 + 73 * t;
          return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isSanctuary ? "#4A5952" : "#B07549"}" stroke-width="2.4" />`;
        }).join("")}
        ${pergolaStringLights}
        ${mods.misting ? `
          <g opacity="${isDusk ? "0.42" : "0.55"}">
            <ellipse cx="320" cy="190" rx="22" ry="12" fill="#DDF4FF" />
            <ellipse cx="375" cy="212" rx="24" ry="12" fill="#DDF4FF" />
            <ellipse cx="445" cy="202" rx="24" ry="12" fill="#DDF4FF" />
            <ellipse cx="495" cy="182" rx="20" ry="10" fill="#DDF4FF" />
          </g>
        ` : ""}
      </g>`
    : `<g opacity="0.9">
        <!-- Lightweight Shade Sail (Essential) -->
        <polygon points="275,180 415,130 520,185 385,220" fill="${isDusk ? "#C4BEB3" : "#F2ECE1"}" stroke="#B6AE9F" stroke-width="1.5" />
        ${lightsOn ? `
          <polyline points="275,180 385,220 520,185" fill="none" stroke="#242926" stroke-width="1" opacity="0.6" />
          ${[[295, 187], [325, 198], [355, 209], [385, 220], [420, 211], [455, 202], [490, 193]].map(([sx, sy]) => `
            ${isDusk ? `<circle cx="${sx}" cy="${sy + 2}" r="7.5" fill="#FFB243" opacity="0.28" />` : ""}
            <circle cx="${sx}" cy="${sy + 2}" r="${isDusk ? "2.3" : "1.6"}" fill="${isDusk ? "#FFF3C4" : "#FFE7A8"}" />
          `).join("")}
        ` : ""}
      </g>`;

  const barSvg = mods.barCounter
    ? `<g>
        <polygon points="448,184 532,220 532,248 448,212" fill="#3B403E" stroke="#1E2220" stroke-width="1.2" />
        <polygon points="448,184 472,174 556,210 532,220" fill="${isDusk ? "#B8B2A5" : "#D8D2C5"}" stroke="#8C867A" stroke-width="1.2" />
        ${isDusk && lightsOn ? `<line x1="448" y1="212" x2="532" y2="248" stroke="#FFC766" stroke-width="2.2" opacity="0.85" />` : ""}
      </g>`
    : "";

  // Lush Light Planters + Gurgaon Heat-Hardy Plants
  const planters = [
    { x: 145, y: 270, type: "palm" },
    { x: 195, y: 245, type: "boug" },
    { x: 245, y: 222, type: "ficus" },
    { x: 525, y: 218, type: "bamboo" },
    { x: 580, y: 244, type: "palm" },
    { x: 635, y: 270, type: "boug" },
    { x: 185, y: 318, type: "ficus" },
    { x: 255, y: 352, type: "champa" },
    { x: 545, y: 348, type: "palm" },
    { x: 615, y: 314, type: "ficus" },
  ];

  const plantNodes = planters.map((p) => {
    let foliage = "";
    if (p.type === "palm") {
      foliage = `
        <path d="M ${p.x} ${p.y - 12} Q ${p.x - 26} ${p.y - 46} ${p.x - 36} ${p.y - 24}" fill="none" stroke="#2D7A4F" stroke-width="3.2" stroke-linecap="round" />
        <path d="M ${p.x} ${p.y - 12} Q ${p.x + 26} ${p.y - 48} ${p.x + 36} ${p.y - 22}" fill="none" stroke="#246842" stroke-width="3.2" stroke-linecap="round" />
        <path d="M ${p.x} ${p.y - 12} Q ${p.x - 6} ${p.y - 54} ${p.x + 12} ${p.y - 44}" fill="none" stroke="#3B9662" stroke-width="3" stroke-linecap="round" />
      `;
    } else if (p.type === "boug") {
      foliage = `
        <circle cx="${p.x - 10}" cy="${p.y - 22}" r="14" fill="#2A6E43" />
        <circle cx="${p.x + 10}" cy="${p.y - 20}" r="13" fill="#225D38" />
        <circle cx="${p.x}" cy="${p.y - 30}" r="12" fill="#327F4E" />
        <circle cx="${p.x - 8}" cy="${p.y - 28}" r="4.5" fill="#E04382" />
        <circle cx="${p.x + 9}" cy="${p.y - 24}" r="4" fill="#E04382" />
        <circle cx="${p.x + 1}" cy="${p.y - 35}" r="4.5" fill="#F25C98" />
      `;
    } else if (p.type === "champa") {
      foliage = `
        <line x1="${p.x}" y1="${p.y - 10}" x2="${p.x}" y2="${p.y - 34}" stroke="#786858" stroke-width="4" />
        <circle cx="${p.x - 12}" cy="${p.y - 40}" r="14" fill="#2E7A4B" />
        <circle cx="${p.x + 12}" cy="${p.y - 38}" r="14" fill="#26683F" />
        <circle cx="${p.x}" cy="${p.y - 48}" r="13" fill="#3B8E59" />
        <circle cx="${p.x - 6}" cy="${p.y - 44}" r="3.2" fill="#FFF4C2" />
        <circle cx="${p.x + 8}" cy="${p.y - 42}" r="3.2" fill="#FFF4C2" />
      `;
    } else if (p.type === "bamboo") {
      foliage = `
        <line x1="${p.x - 6}" y1="${p.y - 10}" x2="${p.x - 8}" y2="${p.y - 54}" stroke="#6B9E56" stroke-width="2.5" />
        <line x1="${p.x}" y1="${p.y - 10}" x2="${p.x + 2}" y2="${p.y - 60}" stroke="#578843" stroke-width="2.5" />
        <line x1="${p.x + 7}" y1="${p.y - 10}" x2="${p.x + 10}" y2="${p.y - 50}" stroke="#6B9E56" stroke-width="2.5" />
        <ellipse cx="${p.x}" cy="${p.y - 48}" rx="18" ry="12" fill="#3F8548" opacity="0.92" />
      `;
    } else {
      foliage = `
        <ellipse cx="${p.x}" cy="${p.y - 22}" rx="18" ry="14" fill="#2B7245" />
        <ellipse cx="${p.x + 5}" cy="${p.y - 27}" rx="12" ry="9" fill="#3E8F5B" />
      `;
    }
    return `
      <g>
        <polygon points="${p.x - 16},${p.y - 8} ${p.x + 16},${p.y - 8} ${p.x + 14},${p.y + 8} ${p.x - 14},${p.y + 8}" fill="#2E3532" stroke="#181C1A" stroke-width="1" />
        ${foliage}
      </g>
    `;
  }).join("");

  const bollards = lightsOn
    ? `<g>
        ${[[285, 368], [515, 368], [160, 290], [640, 290]].map(([bx, by]) => `
          ${isDusk ? `
            <ellipse cx="${bx}" cy="${by + 4}" rx="28" ry="12" fill="#FFA834" opacity="0.22" />
            <circle cx="${bx}" cy="${by - 6}" r="18" fill="#FFC960" opacity="0.34" />
          ` : `
            <circle cx="${bx}" cy="${by}" r="12" fill="#FFD06B" opacity="0.22" />
          `}
          <rect x="${bx - 3}" y="${by - 12}" width="6" height="14" rx="1.5" fill="#232825" />
          <rect x="${bx - 2.2}" y="${by - 10}" width="4.4" height="3.8" fill="${isDusk ? "#FFF2B2" : "#FFE28A"}" />
        `).join("")}
      </g>`
    : "";

  const dripGlow = mods.drip
    ? `<polyline points="145,272 245,224 525,220 635,272 545,350 255,354 145,272" fill="none" stroke="#3BB6F0" stroke-width="2" stroke-dasharray="5 4" opacity="${isDusk ? "0.5" : "0.7"}" />`
    : "";

  // Warm interior mumty glow (strong in dusk mode, subtle when lights are on)
  const mumtyGlow = isDusk
    ? `
      <!-- Warm interior glow through mumty doorway glass & spill onto floor -->
      <polygon points="325,163 356,150 388,166 348,184" fill="#FFB84D" opacity="0.28" />
      <polygon points="325,163 356,150 356,96 325,109" fill="#FFBE55" stroke="#E59E34" stroke-width="1.4" opacity="0.92" />
      <polygon points="331,155 350,147 350,104 331,112" fill="#FFE6A3" opacity="0.9" />
      ${lightsOn ? `
        <circle cx="312" cy="128" r="18" fill="#FFB84D" opacity="0.34" />
        <circle cx="312" cy="128" r="5" fill="#FFF2BA" />
        <circle cx="422" cy="122" r="16" fill="#FFB84D" opacity="0.28" />
        <circle cx="422" cy="122" r="4" fill="#FFF2BA" />
      ` : ""}
    `
    : `
      <polygon points="325,163 356,150 356,96 325,109" fill="#1F2422" stroke="#C89228" stroke-width="1.2" />
      ${lightsOn ? `<circle cx="314" cy="126" r="8" fill="#FFD372" opacity="0.4" />` : ""}
    `;

  return `
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-label="Engineered Green Terrace Garden">
      <defs>
        <linearGradient id="skyGreen-${lighting}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skyTop}" />
          <stop offset="55%" stop-color="${skyMid}" />
          <stop offset="100%" stop-color="${skyBot}" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#skyGreen-${lighting})" />
      <!-- Distant Gurgaon Towers -->
      <g fill="${towerFill}" opacity="${isDusk ? "0.86" : "0.52"}">
        <rect x="40" y="65" width="46" height="120" rx="2" />
        <rect x="94" y="45" width="54" height="140" rx="2" />
        <rect x="590" y="55" width="58" height="130" rx="2" />
        <rect x="658" y="75" width="48" height="110" rx="2" />
        <rect x="716" y="40" width="52" height="145" rx="2" />
      </g>
      ${duskSkyDetails}
      <!-- Waterproofed Slab Surface -->
      <polygon points="400,150 720,285 400,435 80,285" fill="${floorFill}" stroke="#383D3B" stroke-width="2" />
      <!-- Back Parapets (Refinished) -->
      <polygon points="80,285 400,150 400,108 80,243" fill="${parapetLeft}" stroke="#A8A297" stroke-width="1.2" />
      <polygon points="400,150 720,285 720,243 400,108" fill="${parapetRight}" stroke="#A8A297" stroke-width="1.2" />
      <!-- Clad Staircase Mumty -->
      <g>
        <polygon points="285,180 390,136 390,56 285,100" fill="${isSanctuary ? "#8D5A35" : isSignature ? "#3C4240" : "#EAE6DD"}" stroke="#59412C" stroke-width="1.3" />
        <polygon points="390,136 458,165 458,85 390,56" fill="${isSanctuary ? "#6E4426" : isSignature ? "#2D3230" : "#DCD7CC"}" stroke="#59412C" stroke-width="1.3" />
        <polygon points="285,100 390,56 458,85 353,129" fill="#444845" />
        ${mumtyGlow}
      </g>
      ${barSvg}
      ${deckSvg}
      <!-- Outdoor Lounge Sofa -->
      <g>
        <polygon points="335,286 410,254 468,280 448,290 408,272 355,295" fill="${isDusk ? "#C9C2B6" : "#F2ECE0"}" stroke="#9E9687" stroke-width="1.4" />
        <polygon points="382,302 418,286 438,296 402,312" fill="${isDusk ? "#ADA595" : "#D5CCB9"}" stroke="#877F70" stroke-width="1.2" />
      </g>
      ${dripGlow}
      ${plantNodes}
      ${pergolaSvg}
      ${bollards}
      <!-- Front Parapet Lip -->
      <polygon points="80,285 400,435 400,455 80,305" fill="${frontLipLeft}" stroke="#8E897E" stroke-width="1.2" />
      <polygon points="400,435 720,285 720,305 400,455" fill="${frontLipRight}" stroke="#8E897E" stroke-width="1.2" />
    </svg>
  `;
}

// 2D Real-Time Architectural Floor Plan (Plain Homeowner English, Theme-Aware)
export function renderCadPlan(plot, tier, mods) {
  return `
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" aria-label="2D Dimensioned Terrace Floor Plan" style="background:var(--bg-stage, #121E18)">
      <defs>
        <pattern id="cadGrid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M 25 0 L 0 0 0 25" fill="none" stroke="var(--emerald, #10B981)" stroke-opacity="0.12" stroke-width="1" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill="url(#cadGrid)" />

      <!-- Outer Terrace Slab -->
      <rect x="110" y="75" width="580" height="350" fill="var(--bg-surface, #182A20)" stroke="var(--emerald, #059669)" stroke-width="2.5" />
      <!-- Perimeter Strong Beam Zone (Safe for Heavy Planters & Pergola Posts) -->
      <rect x="122" y="87" width="556" height="326" fill="none" stroke="#E8A534" stroke-width="2" stroke-dasharray="8 6" opacity="0.9" />

      <!-- Dimension Callouts -->
      <line x1="110" y1="46" x2="690" y2="46" stroke="var(--emerald, #059669)" stroke-width="1.5" />
      <line x1="110" y1="38" x2="110" y2="54" stroke="var(--emerald, #059669)" stroke-width="1.5" />
      <line x1="690" y1="38" x2="690" y2="54" stroke="var(--emerald, #059669)" stroke-width="1.5" />
      <rect x="302" y="33" width="196" height="24" rx="12" fill="var(--bg-surface, #FFFFFF)" stroke="var(--border-strong, rgba(20,20,19,0.16))" stroke-width="1" />
      <text x="400" y="49" text-anchor="middle" fill="var(--text-primary, #141413)" font-family="SF Mono, ui-monospace, monospace" font-size="11.5" font-weight="700">${plot.widthFt} ft · ${plot.grossSqFt} sq.ft.</text>

      <line x1="720" y1="75" x2="720" y2="425" stroke="var(--emerald, #059669)" stroke-width="1.5" />
      <line x1="712" y1="75" x2="728" y2="75" stroke="var(--emerald, #059669)" stroke-width="1.5" />
      <line x1="712" y1="425" x2="728" y2="425" stroke="var(--emerald, #059669)" stroke-width="1.5" />
      <text x="748" y="250" text-anchor="middle" fill="var(--text-primary, #141413)" font-family="SF Mono, ui-monospace, monospace" font-size="11.5" font-weight="700" transform="rotate(90 748 250)">${plot.depthFt} FT DEPTH</text>

      <!-- Mumty & Tank Utility Block -->
      <rect x="110" y="75" width="145" height="105" fill="var(--bg-subtle, #24352C)" stroke="var(--emerald, #059669)" stroke-width="1.8" />
      <text x="182" y="122" text-anchor="middle" fill="var(--text-primary, #141413)" font-family="SF Mono, ui-monospace, monospace" font-size="11" font-weight="700">STAIR MUMTY</text>
      <text x="182" y="139" text-anchor="middle" fill="var(--text-secondary, #57534E)" font-family="SF Mono, ui-monospace, monospace" font-size="10">${plot.mumtySqFt} sq.ft.</text>

      <rect x="255" y="75" width="76" height="62" fill="var(--bg-subtle, #1D2B24)" stroke="var(--border-strong, #6B8A77)" stroke-width="1.4" />
      <circle cx="293" cy="106" r="19" fill="none" stroke="var(--emerald, #059669)" stroke-width="1.4" />
      <text x="293" y="109" text-anchor="middle" fill="var(--text-primary, #141413)" font-family="SF Mono, ui-monospace, monospace" font-size="9" font-weight="700">TANK</text>

      <!-- Timber Deck Zone -->
      ${mods.decking ? `
        <rect x="295" y="168" width="245" height="175" rx="8" fill="rgba(180,118,68,0.22)" stroke="#C87E43" stroke-width="2" />
        <text x="417" y="244" text-anchor="middle" fill="var(--text-primary, #141413)" font-family="SF Mono, ui-monospace, monospace" font-size="11.5" font-weight="700">TIMBER DECK · ${tier.deckSqFt} SQ.FT.</text>
      ` : ""}

      <!-- Shade Pergola Footprint -->
      ${mods.pergola ? `
        <rect x="312" y="184" width="211" height="142" rx="4" fill="none" stroke="var(--text-primary, #141413)" stroke-opacity="0.7" stroke-width="1.8" stroke-dasharray="5 4" />
        <text x="417" y="274" text-anchor="middle" fill="var(--text-secondary, #57534E)" font-family="SF Mono, ui-monospace, monospace" font-size="10.5" font-weight="700">SHADE PERGOLA</text>
      ` : ""}

      <!-- Bar Counter -->
      ${mods.barCounter ? `
        <rect x="355" y="88" width="128" height="34" rx="4" fill="rgba(232,93,42,0.18)" stroke="var(--accent, #E85D2A)" stroke-width="1.5" />
        <text x="419" y="109" text-anchor="middle" fill="var(--text-primary, #141413)" font-family="SF Mono, ui-monospace, monospace" font-size="10" font-weight="700">PANTRY BAR</text>
      ` : ""}

      <!-- Perimeter Light Planters (Over Edge Beams Only) -->
      ${[128, 178, 228, 278, 328, 378].map((py) => `
        <rect x="642" y="${py}" width="32" height="36" rx="4" fill="#2B8A54" stroke="#5CE38F" stroke-width="1.1" />
      `).join("")}
      ${[140, 210, 280, 350, 420, 490, 560].map((px) => `
        <rect x="${px}" y="378" width="52" height="32" rx="4" fill="#2B8A54" stroke="#5CE38F" stroke-width="1.1" />
      `).join("")}
      ${[200, 255, 310].map((py) => `
        <rect x="124" y="${py}" width="32" height="42" rx="4" fill="#2B8A54" stroke="#5CE38F" stroke-width="1.1" />
      `).join("")}

      <!-- Wi-Fi Auto Drip Mainline -->
      ${mods.drip ? `
        <polyline points="293,137 293,155 658,155 658,394 140,394 140,200" fill="none" stroke="#2BA4E0" stroke-width="2.5" stroke-dasharray="6 4" />
      ` : ""}

      <!-- Rainwater Slope Outlets -->
      <circle cx="132" cy="404" r="10" fill="#2BA4E0" />
      <text x="132" y="407.5" text-anchor="middle" fill="#FFFFFF" font-family="SF Mono, ui-monospace, monospace" font-size="8.5" font-weight="800">D1</text>
      <circle cx="668" cy="404" r="10" fill="#2BA4E0" />
      <text x="668" y="407.5" text-anchor="middle" fill="#FFFFFF" font-family="SF Mono, ui-monospace, monospace" font-size="8.5" font-weight="800">D2</text>

      <!-- Clean Bottom Legend Strip -->
      <g transform="translate(110, 450)">
        <rect width="12" height="12" fill="none" stroke="#E8A534" stroke-width="2" stroke-dasharray="3 2" />
        <text x="18" y="10" fill="var(--text-secondary, #57534E)" font-family="SF Mono, ui-monospace, monospace" font-size="10.5" font-weight="600">Strong Edge Zone</text>
        <rect x="158" width="12" height="12" rx="2" fill="#2B8A54" />
        <text x="176" y="10" fill="var(--text-secondary, #57534E)" font-family="SF Mono, ui-monospace, monospace" font-size="10.5" font-weight="600">Light Planters</text>
        <line x1="298" y1="6" x2="318" y2="6" stroke="#2BA4E0" stroke-width="2.5" stroke-dasharray="4 3" />
        <text x="325" y="10" fill="var(--text-secondary, #57534E)" font-family="SF Mono, ui-monospace, monospace" font-size="10.5" font-weight="600">Wi-Fi Auto Drip</text>
        <circle cx="458" cy="6" r="5" fill="#2BA4E0" />
        <text x="469" y="10" fill="var(--text-secondary, #57534E)" font-family="SF Mono, ui-monospace, monospace" font-size="10.5" font-weight="600">Rain Drains</text>
      </g>
    </svg>
  `;
}
