#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const TARGET_EXTENSIONS = new Set([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte"]);
const IGNORE_DIRS = new Set(["node_modules", ".next", "dist", "build", ".git", "coverage", "scripts", "assets"]);

const LIMITS = { h1MaxWords: 6, h2MaxWords: 5, pMaxWords: 14 };

const BANNED_BUZZWORDS = [
  "pipeline", "orchestration", "deterministic", "telemetry", "inference",
  "embeddings", "vectorized", "serverless", "architecture", "multi-agent",
  "multi-modal", "end-to-end", "latency", "seamlessly", "effortlessly",
  "supercharge", "next-generation", "next-gen", "cutting-edge", "leverage",
  "empower", "streamline", "synergy",
];

const TECHNICAL_JARGON = [
  "IS 875", "kN/m", "GSM", "LPH", "Pidicrete",
  "Fastflex", "screed", "elastomeric", "geosynthetic", "hydrostatic",
];

function buildTermRegex(term) {
  const escaped = term
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/[-\s]+/g, "[-\\s]+");
  if (term.includes("/")) {
    return new RegExp(`\\b${escaped}(?![a-z])`, "i");
  }
  return new RegExp(`\\b${escaped}\\b`, "i");
}

function walkFiles(targetPath, found = []) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    if (TARGET_EXTENSIONS.has(path.extname(targetPath).toLowerCase())) found.push(targetPath);
    return found;
  }
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) walkFiles(full, found);
    else if (TARGET_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) found.push(full);
  }
  return found.sort();
}

function stripTagsAndExpressions(raw) {
  return raw
    .replace(/\{[^}]*\}/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function auditFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const issues = [];
  const tagChecks = [
    { tag: "h1", max: LIMITS.h1MaxWords, label: "Long H1 headline" },
    { tag: "h2", max: LIMITS.h2MaxWords, label: "Long H2 heading" },
    { tag: "h3", max: null, label: null },
    { tag: "h4", max: null, label: null },
    { tag: "p", max: LIMITS.pMaxWords, label: "Verbose paragraph / subtext" },
  ];

  for (const check of tagChecks) {
    const regex = new RegExp(`<${check.tag}\\b[^>]*>([\\s\\S]*?)<\\/${check.tag}>`, "gi");
    let match;
    while ((match = regex.exec(content)) !== null) {
      const clean = stripTagsAndExpressions(match[1]);
      const words = clean ? clean.split(/\s+/).filter(Boolean).length : 0;
      const line = content.slice(0, match.index).split("\n").length;

      if (check.max !== null && words > check.max) {
        issues.push({
          file: filePath,
          line,
          severity: "FAIL",
          rule: check.label,
          detail: `${words} words (max ${check.max}): "${clean.slice(0, 90)}"`,
        });
      }

      for (const term of TECHNICAL_JARGON) {
        if (buildTermRegex(term).test(clean)) {
          issues.push({
            file: filePath,
            line,
            severity: "FAIL",
            rule: "Technical jargon leak",
            detail: `Found "${term}" in <${check.tag}>: "${clean.slice(0, 90)}"`,
          });
        }
      }

      for (const term of BANNED_BUZZWORDS) {
        if (buildTermRegex(term).test(clean)) {
          issues.push({
            file: filePath,
            line,
            severity: "WARN",
            rule: "Technical/buzzword leak",
            detail: `Found "${term}" in <${check.tag}>`,
          });
        }
      }
    }
  }
  return issues;
}

const target = process.argv[2] || ".";
const files = walkFiles(path.resolve(target));
const allIssues = files.flatMap(auditFile);
console.log(
  JSON.stringify(
    {
      scannedFiles: files.length,
      files: files.map((f) => path.basename(f)),
      totalIssues: allIssues.length,
      passed: allIssues.length === 0,
      issues: allIssues,
    },
    null,
    2
  )
);
process.exit(allIssues.length === 0 ? 0 : 1);
