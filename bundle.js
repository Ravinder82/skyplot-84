(function(){
"use strict";
// === data.js ===
// Canonical Ground-Truth Data Contract — SkyPlot 84, Sector 84, Gurugram
// All coordinates, suppliers, specs, and INR prices preserved with plain homeowner language.

const SITE_INFO = {
  brand: "SkyPlot 84",
  cluster: "SS Almeria · Sector 84, Gurugram",
  address: "11b, Sector 84 Rd, Sector 84, Gurugram, HR 122012",
  coords: { lat: 28.409835, lng: 76.962263 },
  rera: "HRERA 381/2017",
  is875LimitKgM2: 153, // Internal roof weight safety cap (kg/m²)
  traditionalSoilKgM2: 350, // Heavy wet garden soil baseline (kg/m²)
};

const SATELLITE_PLOTS = [
  {
    id: "B-14",
    label: "Plot B-14",
    tag: "Featured",
    summary: "Featured · Sun-lit open terrace ready for shade and deck",
    plotSqYd: 250,
    widthFt: 46,
    depthFt: 30,
    grossSqFt: 1380,
    mumtySqFt: 140,
    tankSqFt: 42,
    usableSqFt: 1198,
    parapetRft: 152,
    orientation: "South-East",
    sunHoursSummer: 9.5,
    x: 41,
    y: 26,
    w: 17,
    h: 20,
  },
  {
    id: "A-08",
    label: "Plot A-08",
    tag: "Corner",
    summary: "Corner · Extra-wide roof with bright morning sun",
    plotSqYd: 300,
    widthFt: 52,
    depthFt: 32,
    grossSqFt: 1664,
    mumtySqFt: 156,
    tankSqFt: 48,
    usableSqFt: 1460,
    parapetRft: 168,
    orientation: "East",
    sunHoursSummer: 8.8,
    x: 20,
    y: 26,
    w: 18,
    h: 20,
  },
  {
    id: "C-21",
    label: "Plot C-21",
    tag: "Standard",
    summary: "Standard · Cooler afternoon shade, great for lush greens",
    plotSqYd: 222,
    widthFt: 42,
    depthFt: 28,
    grossSqFt: 1176,
    mumtySqFt: 132,
    tankSqFt: 40,
    usableSqFt: 1004,
    parapetRft: 140,
    orientation: "North-East",
    sunHoursSummer: 7.6,
    x: 61,
    y: 26,
    w: 16,
    h: 20,
  },
  {
    id: "D-04",
    label: "Plot D-04",
    tag: "Standard",
    summary: "Standard · High summer sun suited for pergola and mist",
    plotSqYd: 250,
    widthFt: 45,
    depthFt: 30,
    grossSqFt: 1350,
    mumtySqFt: 140,
    tankSqFt: 42,
    usableSqFt: 1168,
    parapetRft: 150,
    orientation: "South-West",
    sunHoursSummer: 10.2,
    x: 41,
    y: 56,
    w: 17,
    h: 20,
  },
];

const TIERS = {
  essential: {
    id: "essential",
    name: "Essential",
    badge: "Fast Start",
    summary: "Quick 7-day green roof with shade sail, timber deck, and auto drip.",
    weightLabel: "Safe · Light",
    baseCost: 168000,
    days: 7,
    careMinsWeek: 22,
    loadKgM2: 78,
    waterproofLevel: "2-Coat Roof Seal + Raised Planter Feet",
    shadeType: "Sun-Safe Shade Sail (150 sq.ft.)",
    deckSqFt: 160,
    plantersCount: 20,
    plantsCount: 32,
    irrigation: "1-Zone Wi-Fi Auto Drip",
    lighting: "Warm Wall Lights + 2 Solar Posts",
    seating: "4-Seater Outdoor Lounge",
    accentColor: "#2E7D4F",
    modules: {
      waterproofing: true,
      pergola: false,
      decking: true,
      drip: true,
      misting: false,
      lighting: true,
      barCounter: false,
    },
    bom: [
      { item: "2-Coat Roof Seal & Corner Prep", qty: "1,198 sq.ft. roof", cost: 22000, vendorId: "mittal" },
      { item: "Click-Lock Timber Deck Tiles", qty: "160 sq.ft.", cost: 28800, vendorId: "imperial" },
      { item: "Sun-Safe Shade Sail & Steel Hooks", qty: "150 sq.ft.", cost: 19500, vendorId: "rk" },
      { item: "24\" Light Fiber Planters (Edge-Placed)", qty: "20 planters", cost: 34000, vendorId: "aasha" },
      { item: "Light Roof Mix (Airy Potting Media)", qty: "480 kg dry", cost: 14500, vendorId: "ponic" },
      { item: "Summer-Hardy Plants (Areca, Ficus, Bougainvillea)", qty: "32 plants", cost: 11200, vendorId: "chanchal" },
      { item: "Wi-Fi Auto Drip Kit & Timer", qty: "1 full kit", cost: 6800, vendorId: "jainpipe" },
      { item: "4-Seater Lounge Set + Warm Lights + Labor", qty: "Complete setup", cost: 31200, vendorId: "nikunj" },
    ],
    timeline: [
      { day: "Day 1–2", title: "Corner & 2-Coat Roof Seal", gate: "All edges sealed and checked" },
      { day: "Day 3–4", title: "Timber Deck & Shade Sail", gate: "160 sq.ft. deck locked in place" },
      { day: "Day 5–6", title: "Planters, Light Mix & Drip", gate: "20 planters and auto drip tested" },
      { day: "Day 7", title: "Lights & Lounge Handover", gate: "Roof weight check: Safe · Light" },
    ],
  },
  signature: {
    id: "signature",
    name: "Signature",
    badge: "Most Popular",
    summary: "Shaded pergola deck with drainage grid, dusk lights, and rain-smart drip.",
    weightLabel: "Safe · Medium",
    baseCost: 354000,
    days: 16,
    careMinsWeek: 18,
    loadKgM2: 108,
    waterproofLevel: "Full Roof Shield + Drainage Grid + 48h Water Test",
    shadeType: "Timber & Tinted Canopy Pergola (160 sq.ft.)",
    deckSqFt: 360,
    plantersCount: 30,
    plantsCount: 48,
    irrigation: "2-Zone Wi-Fi Drip + Rain Sensor",
    lighting: "4× Dusk Bollards + Under-Step Glow",
    seating: "6-Seater Outdoor L-Lounge",
    accentColor: "#1E5631",
    modules: {
      waterproofing: true,
      pergola: true,
      decking: true,
      drip: true,
      misting: false,
      lighting: true,
      barCounter: false,
    },
    bom: [
      { item: "2-Layer Waterproof Shield + 48h Water Test", qty: "1,198 sq.ft. roof", cost: 52000, vendorId: "jaincement" },
      { item: "Drainage Grid & Root Filter Sheet", qty: "420 sq.ft.", cost: 21000, vendorId: "jaincement" },
      { item: "Timber & Tinted Canopy Pergola", qty: "160 sq.ft.", cost: 108000, vendorId: "imperial" },
      { item: "Stepped Timber Deck + River Pebble Edge", qty: "360 sq.ft.", cost: 64800, vendorId: "imperial" },
      { item: "24\"–36\" Light Architectural Planters", qty: "30 planters", cost: 44000, vendorId: "aasha" },
      { item: "Light Roof Mix (Airy Potting Media)", qty: "760 kg dry", cost: 21500, vendorId: "ponic" },
      { item: "Tall Areca, Champa, Bamboo & Bougainvillea", qty: "48 plants", cost: 19800, vendorId: "nikunj" },
      { item: "2-Zone Wi-Fi Drip + Water Filter + 4× Dusk Lights", qty: "Complete setup", cost: 22900, vendorId: "jainpipe" },
    ],
    timeline: [
      { day: "Day 1–4", title: "Roof Shield & 48h Water Test", gate: "Zero ceiling dampness passed" },
      { day: "Day 5–10", title: "Pergola Frame & Shade Roof", gate: "Anchored safely to outer beams" },
      { day: "Day 11–13", title: "Drainage Grid & Timber Deck", gate: "Fast rain runoff verified" },
      { day: "Day 14–15", title: "Planters, Plants & Wi-Fi Drip", gate: "48 plant lines flow-checked" },
      { day: "Day 16", title: "Dusk Lights & Lounge Staging", gate: "Roof weight check: Safe · Medium" },
    ],
  },
  sanctuary: {
    id: "sanctuary",
    name: "Sanctuary",
    badge: "Resort Grade",
    summary: "Resort rooftop sanctuary with louvre pergola, cooling mist, and pantry bar.",
    weightLabel: "Safe · Medium",
    baseCost: 628000,
    days: 25,
    careMinsWeek: 15,
    loadKgM2: 126,
    waterproofLevel: "Root-Proof Shield + Gentle Rain Slope + Full Drainage Grid + 72h Water Test",
    shadeType: "Louvre Pergola + Cooling Mist (210 sq.ft.)",
    deckSqFt: 540,
    plantersCount: 42,
    plantsCount: 64,
    irrigation: "2-Zone Wi-Fi Drip + Summer Cooling Mist",
    lighting: "8× Dusk Bollards + Staircase Wall Glow",
    seating: "Resort Sectional + Stone Pantry Bar",
    accentColor: "#143D24",
    modules: {
      waterproofing: true,
      pergola: true,
      decking: true,
      drip: true,
      misting: true,
      lighting: true,
      barCounter: true,
    },
    bom: [
      { item: "Root-Proof Membrane + Rain Slope Base + 72h Test", qty: "1,198 sq.ft. roof", cost: 112000, vendorId: "jaincement" },
      { item: "Full Drainage Grid & Root Filter Sheet", qty: "640 sq.ft.", cost: 32000, vendorId: "jaincement" },
      { item: "Louvre Pergola + Privacy Side Screen", qty: "210 sq.ft.", cost: 268000, vendorId: "imperial" },
      { item: "Raised Timber Deck + Stone Walk + Wall Clad", qty: "540 sq.ft.", cost: 96000, vendorId: "imperial" },
      { item: "Custom Light Planters + Tall 6ft Feature Trees", qty: "42 planters / 64 plants", cost: 74000, vendorId: "aasha" },
      { item: "2-Zone Wi-Fi Drip + Fine Summer Cooling Mist", qty: "Full auto system", cost: 22000, vendorId: "jainpipe" },
      { item: "8× Dusk Bollards + Pantry Bar Plumbing + Labor", qty: "Complete setup", cost: 24000, vendorId: "rk" },
    ],
    timeline: [
      { day: "Day 1–6", title: "Root-Proof Seal & 72h Test", gate: "Zero leakage certified" },
      { day: "Day 7–14", title: "Louvre Pergola & Wall Clad", gate: "Beam-anchored shade frame" },
      { day: "Day 15–18", title: "Drainage Grid, Deck & Bar", gate: "Sub-deck water flow checked" },
      { day: "Day 19–22", title: "Tall Plants & Cooling Mist", gate: "Clean water filter + 64 drips" },
      { day: "Day 23–25", title: "Dusk Lighting & Final Check", gate: "Roof weight check: Safe · Medium" },
    ],
  },
};

const ADDON_DELTAS = {
  pergola: { label: "Pergola Shade", cost: 118000, loadKgM2: 18, days: 6, careDelta: -2, weightLabel: "Light frame" },
  decking: { label: "Timber Deck", cost: 48000, loadKgM2: 12, days: 2, careDelta: 0, weightLabel: "Light planks" },
  drip: { label: "Wi-Fi Drip", cost: 6800, loadKgM2: 1, days: 1, careDelta: -65, weightLabel: "Featherweight" },
  misting: { label: "Cooling Mist", cost: 14500, loadKgM2: 1, days: 1, careDelta: -3, weightLabel: "Featherweight" },
  lighting: { label: "Dusk Lights", cost: 18500, loadKgM2: 1, days: 1, careDelta: 0, weightLabel: "Featherweight" },
  barCounter: { label: "Pantry Bar", cost: 38000, loadKgM2: 16, days: 3, careDelta: 2, weightLabel: "Beam-placed" },
};

const WATERPROOF_LAYERS = [
  {
    id: 6,
    name: "Light Roof Mix",
    spec: "Airy root mix · half the weight of wet clay soil",
    summary: "Keeps planters light so the roof slab stays well within safe limits.",
    costSqFt: "₹40–80",
    metric: "Light & airy",
    prevents: "Heavy roof weight & root rot",
    color: "#5C4033",
    topColor: "#7A5745",
  },
  {
    id: 5,
    name: "Root Filter Cloth",
    spec: "Fine breathable sheet · stops mud from washing down",
    summary: "Lets clear rainwater pass while keeping potting mix inside planters.",
    costSqFt: "₹10–20",
    metric: "Clear drains",
    prevents: "Monsoon drain clogs",
    color: "#D8D4CC",
    topColor: "#ECE9E2",
  },
  {
    id: 4,
    name: "Drainage Grid",
    spec: "Raised honeycomb mat · carries rainwater out fast",
    summary: "Creates an open air gap under decks and beds so water never sits.",
    costSqFt: "₹35–55",
    metric: "Fast runoff",
    prevents: "Standing puddles & mosquitoes",
    color: "#222A25",
    topColor: "#333F38",
  },
  {
    id: 3,
    name: "Sloped Floor Base",
    spec: "Gentle rain fall guiding every drop toward roof drains",
    summary: "Prevents flat-slab pooling before water even reaches the shield.",
    costSqFt: "₹55–90",
    metric: "No pooling",
    prevents: "Trapped rainwater pockets",
    color: "#A8A49B",
    topColor: "#BEB9B0",
  },
  {
    id: 2,
    name: "Root-Proof Shield",
    spec: "Flexible waterproof barrier + 48-hour water test",
    summary: "Blocks monsoon water and tough plant roots from reaching ceilings below.",
    costSqFt: "₹90–160",
    metric: "Leak tested",
    prevents: "Ceiling dampness & root breach",
    color: "#1B6B4A",
    topColor: "#268A61",
  },
  {
    id: 1,
    name: "Corner Joint Seal",
    spec: "Rounded wall-to-floor seal around all roof edges",
    summary: "Seals the sharpest leak point where terrace walls meet the floor.",
    costSqFt: "₹15–35",
    metric: "Tight corners",
    prevents: "Side-wall joint leaks",
    color: "#7C807E",
    topColor: "#959A97",
  },
];

const REEL_VS_REALITY = [
  {
    myth: "Soil Straight on Tiles",
    failure: "Ceiling dampness in 1 monsoon",
    fix: "Root-Proof Shield + 48h Water Test",
    metric: "0% Seepage",
    icon: "shield",
  },
  {
    myth: "Flat Concrete Roof",
    failure: "Standing water rots plant roots",
    fix: "Gentle Slope + Drainage Grid",
    metric: "Fast Runoff",
    icon: "drain",
  },
  {
    myth: "Built-In Brick Beds",
    failure: "Heavy wet mud strains the roof",
    fix: "Light Planters + Light Roof Mix",
    metric: "Safe · Light",
    icon: "weight",
  },
  {
    myth: "Indoor Ferns Outdoors",
    failure: "Burn dead in 45°C Gurgaon sun",
    fix: "Areca, Champa & Bougainvillea",
    metric: "45°C Hardy",
    icon: "sun",
  },
  {
    myth: "Daily Hose Watering",
    failure: "Daily chore burns you out fast",
    fix: "Wi-Fi Drip + Rain Sensor",
    metric: "18 min / wk",
    icon: "drop",
  },
];

const VENDORS = [
  {
    id: "chanchal",
    name: "Chanchal Nursery",
    category: "Plants & Pots",
    distanceKm: 3.0,
    driveMin: 11,
    angleDeg: 35,
    address: "Vatika India Next, opp. Sapphire 83, Sector 82, Gurugram",
    items: "Areca Palm, Ficus Panda, Bougainvillea, Repotting",
    priceHint: "₹120–₹450 / plant",
    mapsUrl: "https://maps.google.com/maps?cid=8644537560778312151",
  },
  {
    id: "rk",
    name: "R.K. Hardware & Sanitary",
    category: "Plumbing & Anchors",
    distanceKm: 3.7,
    driveMin: 13,
    angleDeg: 145,
    address: "Village Badha, Sector Rd, opp. Iris Mall, Sector 86, Gurugram",
    items: "Drain collars, steel fasteners, pantry bar plumbing",
    priceHint: "Local retail",
    mapsUrl: "https://maps.google.com/maps?cid=752384748767189915",
  },
  {
    id: "nikunj",
    name: "Nikunj Nursery & Farms",
    category: "Tall Trees & Care",
    distanceKm: 4.0,
    driveMin: 13,
    angleDeg: 75,
    address: "Vatika India Next Chowk, NH-48, opp. AapnoGhar, Sector 83",
    items: "6ft Palms, Champa, Bamboo, Local Gardener (₹3.5k/mo)",
    priceHint: "₹350–₹1,200 / tree",
    mapsUrl: "https://maps.google.com/maps?cid=14253248856812136262",
  },
  {
    id: "aasha",
    name: "Aasha Planters",
    category: "Light Planters",
    distanceKm: 10.5,
    driveMin: 21,
    angleDeg: 315,
    address: "Dwarka Expy, below ATS Triumph, Sector 104, Gurugram",
    items: "24\"–36\" Lightweight Fiberglass Planters",
    priceHint: "₹1,560–₹5,500 / pc",
    mapsUrl: "https://maps.google.com/maps?cid=3979804633559892584",
  },
  {
    id: "mittal",
    name: "Mittal Hardware & Electric",
    category: "Roof Seal & Paint",
    distanceKm: 10.5,
    driveMin: 26,
    angleDeg: 260,
    address: "Khandsa Rd, opp. Anaj Mandi, Sector 10A, Gurugram",
    items: "2-Coat Roof Sealants, Exterior Primers, Raincoat Paint",
    priceHint: "₹80–₹140 / sq.ft.",
    mapsUrl: "https://maps.google.com/maps?cid=14290649207795258059",
  },
  {
    id: "jainpipe",
    name: "Jain Pipe Traders Pvt Ltd",
    category: "Auto Drip & Mist",
    distanceKm: 15.4,
    driveMin: 33,
    angleDeg: 220,
    address: "41-B, New Railway Rd, Lajpat Nagar, Sector 12, Gurugram",
    items: "Drip Tubes, Rain Sensors, Water Filters, Wi-Fi Timers",
    priceHint: "₹4,850–₹22,000 kit",
    mapsUrl: "https://maps.google.com/maps?cid=3733508173737531093",
  },
  {
    id: "ponic",
    name: "Ponic Greens",
    category: "Light Roof Mix",
    distanceKm: 21.2,
    driveMin: 39,
    angleDeg: 110,
    address: "Plot 511, Golf Course Rd, Sector 43, Gurugram",
    items: "Washed Coco-Coir, Airy Mineral & Light Clay Mix",
    priceHint: "₹40–₹80 / sq.ft.",
    mapsUrl: "https://maps.google.com/maps?cid=4877807323185246593",
  },
  {
    id: "jaincement",
    name: "Jain Cement & Iron Traders",
    category: "Waterproofing Hub",
    distanceKm: 22.0,
    driveMin: 35,
    angleDeg: 25,
    address: "Shop 9/10, Rajendera Market, Sikanderpur, Sector 26",
    items: "Root-Proof Roof Membranes, Drainage Grids, Sealants",
    priceHint: "Authorized Dealer",
    mapsUrl: "https://maps.google.com/maps?cid=240259638159226052",
  },
  {
    id: "imperial",
    name: "Imperial Decor",
    category: "Decks & Pergolas",
    distanceKm: 25.9,
    driveMin: 39,
    angleDeg: 350,
    address: "55/12, A Block, DLF Phase 1, Gurugram",
    items: "All-Weather Timber Decks, Louvre Pergolas, Wall Cladding",
    priceHint: "₹180–₹1,500 / sq.ft.",
    mapsUrl: "https://maps.google.com/maps?cid=14482165342665836291",
  },
];

const PLANTS_PALETTE = [
  { name: "Areca Palm", zone: "Pergola Edge", heat: "45°C OK", price: "₹250–₹600", water: "Light daily drip", summary: "Soft tropical screen that filters afternoon glare.", color: "#2D7A4F" },
  { name: "Bougainvillea", zone: "South Parapet", heat: "50°C Hardy", price: "₹180–₹420", water: "Low water", summary: "Thrives in peak Gurgaon heat with bright colour.", color: "#D93B78" },
  { name: "Plumeria (Champa)", zone: "Corner Focal", heat: "48°C Hardy", price: "₹550–₹1,100", water: "Low water", summary: "Sculptural tree with fragrant evening blooms.", color: "#E8B931" },
  { name: "Ficus Panda", zone: "Privacy Hedge", heat: "46°C OK", price: "₹150–₹260", water: "Light daily drip", summary: "Dense green border that hides neighbouring roofs.", color: "#3A8D40" },
  { name: "Clumping Bamboo", zone: "West Screen", heat: "45°C OK", price: "₹450–₹800", water: "Medium drip", summary: "Fast privacy wall that cools west-facing breeze.", color: "#4E9A51" },
  { name: "Star Jasmine", zone: "Pergola Trellis", heat: "44°C OK", price: "₹180–₹320", water: "Light daily drip", summary: "Sweet evening scent climbing pergola posts.", color: "#7CB36B" },
];


// === terrace-studio.js ===
// Interactive Satellite Roof Extractor + Isometric 3D & 2D CAD Terrace Engine

function renderSatelliteMap(plots, activePlotId, scanning) {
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
function renderBareTerraceIso(plot) {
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
function renderGreenTerraceIso(tier, mods, lighting = "day") {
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
function renderCadPlan(plot, tier, mods) {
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


// === engineering-views.js ===
// Exploded 6-Layer Waterproofing Cutaway + Sector 84 Gurgaon Supply Radar

function renderWaterproofCutaway(layers, activeLayerId) {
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

function renderSupplyRadar(vendors, activeVendorId) {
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


// === app.js ===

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

})();
