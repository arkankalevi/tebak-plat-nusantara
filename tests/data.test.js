// Jalankan dengan: node --test
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const kode = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
const DATA_PLAT = vm.runInNewContext(`${kode}; DATA_PLAT`);

test("setiap plat punya kode, asal, dan celetukan", () => {
  for (const plat of DATA_PLAT) {
    assert.match(plat.kode, /^[A-Z]{1,2}$/);
    assert.ok(plat.asal, `${plat.kode} belum punya asal`);
    assert.ok(plat.celetukan, `${plat.kode} belum punya celetukan`);
  }
});

test("kode dan asal tidak ada yang kembar", () => {
  for (const kolom of ["kode", "asal"]) {
    const isi = Array.from(DATA_PLAT, (plat) => plat[kolom]);
    assert.strictEqual(new Set(isi).size, isi.length, `ada ${kolom} yang kembar`);
  }
});
