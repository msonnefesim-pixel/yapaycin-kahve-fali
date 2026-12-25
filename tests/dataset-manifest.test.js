"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const datasetDir = path.join(__dirname, "..", "egitim-gorselleri", "250-dev-fal-sozlugu");
const manifestPath = path.join(datasetDir, "DATASET_MANIFEST.csv");

test("training image manifest matches all 266 local WebP assets", () => {
  const lines = fs.readFileSync(manifestPath, "utf8").trim().split(/\r?\n/);
  assert.equal(lines[0], "filename,symbol_key,surface,format,size_bytes");

  const rows = lines.slice(1).map((line, index) => {
    const fields = line.split(",");
    assert.equal(fields.length, 5, `Manifest row ${index + 2} must have five fields`);
    const [filename, symbolKey, surface, format, sizeText] = fields;
    assert.ok(filename && symbolKey, `Manifest row ${index + 2} needs filename and symbol key`);
    assert.ok(["fincan", "tabak"].includes(surface), `Invalid surface for ${filename}`);
    assert.equal(format, "webp", `Unexpected format for ${filename}`);
    assert.match(sizeText, /^\d+$/, `Invalid byte size for ${filename}`);
    return { filename, symbolKey, surface, size: Number(sizeText) };
  });

  assert.equal(rows.length, 266, "Expected the reviewed 266-image inventory");
  assert.equal(new Set(rows.map(row => row.filename)).size, rows.length, "Filenames must be unique");

  const counts = rows.reduce((result, row) => {
    result[row.surface] = (result[row.surface] || 0) + 1;
    return result;
  }, {});
  assert.equal(counts.fincan, 216);
  assert.equal(counts.tabak, 50);

  const manifestNames = new Set(rows.map(row => row.filename));
  const diskNames = fs.readdirSync(datasetDir).filter(name => name.toLowerCase().endsWith(".webp"));
  assert.equal(diskNames.length, rows.length, "Every WebP asset must be represented in the manifest");
  for (const name of diskNames) {
    assert.ok(manifestNames.has(name), `Unlisted WebP asset: ${name}`);
  }

  for (const row of rows) {
    const imagePath = path.join(datasetDir, row.filename);
    assert.ok(fs.existsSync(imagePath), `Missing image: ${row.filename}`);
    const stat = fs.statSync(imagePath);
    assert.equal(stat.size, row.size, `Manifest byte size mismatch: ${row.filename}`);
    const fd = fs.openSync(imagePath, "r");
    try {
      const header = Buffer.alloc(12);
      const bytesRead = fs.readSync(fd, header, 0, header.length, 0);
      assert.equal(bytesRead, 12, `Truncated image: ${row.filename}`);
      assert.equal(header.toString("ascii", 0, 4), "RIFF", `Invalid RIFF header: ${row.filename}`);
      assert.equal(header.toString("ascii", 8, 12), "WEBP", `Invalid WebP signature: ${row.filename}`);
    } finally {
      fs.closeSync(fd);
    }
  }
});
