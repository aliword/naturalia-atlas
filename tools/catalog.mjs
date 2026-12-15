import { createServer } from "vite";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const app = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
try {
  const { entries, byId } = await app.ssrLoadModule("/src/data/index.ts");
  const { validate } = await app.ssrLoadModule("/src/services/external.ts");
  const { mapInatToNaturaliaEntry } = await app.ssrLoadModule(
    "/src/services/naturaliaApi.ts",
  );
  const geo = entries.filter((e) => e.kind === "geology"),
    rocks = entries.filter((e) => e.kind === "rock"),
    fossils = entries.filter((e) => e.kind === "fossil");
  assert.equal(Object.keys(byId).length, entries.length);
  assert.ok(new Set(geo.map((e) => e.taxonomy.category.zh)).size >= 8);
  assert.ok(new Set(rocks.map((e) => e.taxonomy.category.zh)).size >= 3);
  assert.ok(fossils.length >= 15);
  for (const e of entries) {
    assert.equal(e.phenology.length, 12);
    assert.ok(e.gallery.length);
    e.gallery.forEach((g) => assert.ok(existsSync("public" + g.url), g.url));
    for (const rank of Object.values(e.taxonomy))
      assert.ok(rank.zh && rank.latin, e.id);
    for (const id of [...e.similarSpeciesIds, ...e.subspeciesIds])
      assert.ok(byId[id], id);
  }
  for (const [pack, ids] of [
    ["minerals", ["diamond", "granite"]],
    ["fossils", ["mammoth"]],
  ]) {
    const samples = ids.map((id) => ({
      ...byId[id],
      id: pack + "-" + id,
      slug: pack + "-" + id,
      similarSpeciesIds: [],
      gallery: byId[id].gallery.slice(0, 1),
    }));
    const rows = JSON.parse(
      readFileSync("public/data/" + pack + ".json", "utf8").replace(
        /^\uFEFF/,
        "",
      ),
    );
    assert.ok(
      Array.isArray(rows) &&
        new Set(rows.map((e) => e.id)).size === rows.length,
    );
    for (const row of [...samples, ...rows])
      assert.ok(validate(row, pack), row.id);
    if (process.argv.includes("--examples")) {
      mkdirSync("examples", { recursive: true });
      writeFileSync(
        "examples/" + pack + ".json",
        JSON.stringify(samples, null, 2) + "\n",
      );
    }
  }
  const online = mapInatToNaturaliaEntry(
    {
      id: 123,
      rank: "species",
      name: "Test example",
      iconic_taxon_name: "Aves",
      conservation_status: { authority: "Regional", status: "EN" },
      conservation_statuses: [{ authority: "IUCN Red List", status: "lc" }],
    },
    undefined,
    [0, 1, 2, 3, 0, 0, 0, 1, 2, 3, 0, 0],
  );
  assert.equal(online.channel, "birds");
  assert.equal(online.conservationStatus.iucn, "LC");
  assert.equal(online.phenology[3], 3);
  const merged = mapInatToNaturaliaEntry({
    id: 130796,
    rank: "subspecies",
    name: "Panthera tigris altaica",
    default_photo: { id: 999, url: "https://example.org/pic.jpg" },
  });
  assert.equal(merged.id, "amur");
  assert.equal(merged.gallery.length, byId.amur.gallery.length + 1);
  assert.ok(merged.gallery[0].annotations.length);
  console.log({
    entries: entries.length,
    minerals: geo.length,
    rocks: rocks.length,
    fossils: fossils.length,
    periods: new Set(fossils.map((e) => e.taxonomy.period.zh)).size,
  });
} finally {
  await app.close();
}
