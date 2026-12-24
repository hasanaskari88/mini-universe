#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "content-packs");
const SOURCES = new Set(["local-authoring", "cbt-export", "curated"]);
const ID_PATTERN = /^[a-z0-9][a-z0-9._-]{0,99}$/;

export function validateContentPack(pack, fileName = "<memory>") {
  const errors = [];
  const fail = (message) => errors.push(`${fileName}: ${message}`);

  if (!pack || typeof pack !== "object" || Array.isArray(pack)) {
    return [`${fileName}: root must be a JSON object`];
  }

  if (!Number.isInteger(pack.schemaVersion) || pack.schemaVersion < 1) {
    fail("schemaVersion must be a positive integer");
  }
  if (typeof pack.packId !== "string" || !ID_PATTERN.test(pack.packId)) {
    fail("packId must use lowercase letters, numbers, dot, underscore, or hyphen (1–100 chars)");
  }
  if (typeof pack.packVersion !== "string" || !/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(pack.packVersion)) {
    fail("packVersion must be a semantic version (for example 1.0.0)");
  }
  if (typeof pack.updatedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(pack.updatedAt) || Number.isNaN(Date.parse(pack.updatedAt))) {
    fail("updatedAt must be a valid UTC ISO timestamp ending in Z");
  }
  if (!SOURCES.has(pack.source)) {
    fail("source must be local-authoring, cbt-export, or curated");
  }
  if (pack.checksum !== undefined && (typeof pack.checksum !== "string" || pack.checksum.length === 0)) {
    fail("checksum, when provided, must be a non-empty string");
  }
  if (!Array.isArray(pack.items)) {
    fail("items must be an array");
  } else {
    const seen = new Set();
    pack.items.forEach((item, index) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        fail(`items[${index}] must be an object`);
        return;
      }
      if (typeof item.id !== "string" || !ID_PATTERN.test(item.id)) {
        fail(`items[${index}].id must be a stable lowercase ID`);
        return;
      }
      if (seen.has(item.id)) fail(`duplicate item id "${item.id}"`);
      seen.add(item.id);
    });
  }

  return errors;
}

async function collectJsonFiles(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectJsonFiles(fullPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".json")) files.push(fullPath);
  }
  return files.sort();
}

async function main() {
  const files = await collectJsonFiles(ROOT);
  if (files.length === 0) {
    process.stdout.write("Content Pack check: no JSON packs yet; folder structure is valid.\n");
    return;
  }

  let failed = 0;
  for (const file of files) {
    try {
      const pack = JSON.parse(await readFile(file, "utf8"));
      const errors = validateContentPack(pack, path.relative(path.dirname(ROOT), file));
      if (errors.length) {
        failed += errors.length;
        for (const error of errors) process.stderr.write(`✗ ${error}\n`);
      } else {
        process.stdout.write(`✓ ${path.relative(path.dirname(ROOT), file)}\n`);
      }
    } catch (error) {
      failed += 1;
      process.stderr.write(`✗ ${path.relative(path.dirname(ROOT), file)}: ${error.message}\n`);
    }
  }
  if (failed) {
    process.stderr.write(`Content Pack check failed: ${failed} error(s).\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write(`Content Pack check passed: ${files.length} pack(s).\n`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
