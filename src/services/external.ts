import { byId } from "../data";
import type { Entry } from "../types/naturalia";
type Pack = "minerals" | "fossils";
const pending = new Map<Pack, Promise<Entry[]>>();
const safe = (s: string) =>
  typeof s === "string" && /^(https:\/\/|\/(?!\/))/.test(s);
const strings = (v: unknown) =>
  Array.isArray(v) && v.every((a) => typeof a === "string");
// 外部包使用完整 Entry，限制分类、资源地址与引用，避免覆盖精编记录。
export function validate(e: Entry, pack: Pack) {
  const geo = pack === "minerals";
  if (!e) return false;
  const template =
    byId[geo ? (e.kind === "rock" ? "granite" : "amethyst") : "rex"];
  if (
    !e ||
    e.domain !== "earth" ||
    e.channel !== template.channel ||
    e.kind !== template.kind ||
    !new RegExp("^" + pack + "-[a-z0-9-]+$").test(e.id) ||
    e.id !== e.slug
  )
    return false;
  const d = e.distribution,
    range =
      e.kind === "geology"
        ? e.specifics.莫氏硬度
        : e.kind === "fossil"
          ? e.specifics.年代
          : null;
  return (
    [
      e.nameZh,
      e.nameEn,
      e.scientificName,
      e.summary,
      e.season,
      d.range,
      e.conservationStatus.iucn,
      e.safetyWarning.level,
      e.safetyWarning.message,
      e.comparisonProfile.辨识要点,
    ].every((v) => typeof v === "string") &&
    [
      e.aliases,
      e.description,
      e.similarSpeciesIds,
      e.subspeciesIds,
      d.regions,
      d.habitat,
    ].every(strings) &&
    Array.isArray(e.gallery) &&
    e.gallery.length > 0 &&
    e.gallery.every(
      (g) =>
        safe(g.url) &&
        typeof g.caption === "string" &&
        (!g.credit ||
          (safe(g.credit.url) && strings([g.credit.by, g.credit.license]))),
    ) &&
    ["none", "caution", "venomous", "poisonous", "deadly"].includes(
      e.safetyWarning.level,
    ) &&
    Array.isArray(e.references) &&
    e.references.every((r) => safe(r.url) && typeof r.label === "string") &&
    Object.keys(template.taxonomy).every((k) => Object.hasOwn(e.taxonomy, k)) &&
    Object.values(e.taxonomy).every(
      (r) => strings([r.zh, r.latin]) && !r.taxonId,
    ) &&
    (e.kind === "rock" ||
      (Array.isArray(range) &&
        range.length === 2 &&
        range.every((n) => Number.isFinite(n) && n >= 0) &&
        (geo
          ? range[0] <= range[1] && range[1] <= 10
          : range[0] >= range[1]))) &&
    Object.keys(template.specifics).every((k) =>
      Object.hasOwn(e.specifics, k),
    ) &&
    Object.values(e.specifics).every(
      (v) => v === range || typeof v === "string",
    ) &&
    strings(Object.values(e.comparisonProfile)) &&
    Array.isArray(e.phenology) &&
    e.phenology.length === 12 &&
    e.phenology.every((n) => [0, 1, 2, 3].includes(n))
  );
}
export function loadEarth(pack: Pack): Promise<Entry[]> {
  const existing = pending.get(pack);
  if (existing) return existing;
  const job = fetch("/data/" + pack + ".json", {
    signal: AbortSignal.timeout(8000),
  })
    .then(async (r) => {
      if (!r.ok) throw Error(pack);
      const rows: Entry[] = await r.json();
      if (
        !Array.isArray(rows) ||
        !rows.every((e) => validate(e, pack)) ||
        new Set(rows.map((e) => e.id)).size !== rows.length
      )
        throw Error("数据格式错误");
      const result: Entry[] = [];
      for (const row of rows) {
        if (
          row.kind !== "fossil" &&
          row.kind !== "geology" &&
          row.kind !== "rock"
        )
          continue;
        const e = {
          ...row,
          online: undefined,
          metric:
            row.kind === "geology"
              ? {
                  label: "莫氏硬度上限",
                  value: row.specifics.莫氏硬度[1],
                  unit: "级",
                }
              : undefined,
          gallery: row.gallery.map((g) => ({
            ...g,
            thumbnailUrl: safe(g.thumbnailUrl ?? "")
              ? g.thumbnailUrl
              : undefined,
            originalUrl: safe(g.originalUrl ?? "") ? g.originalUrl : undefined,
            annotations: undefined,
          })),
          subspeciesIds: [],
          similarSpeciesIds: [],
          conservationStatus: { iucn: "NA" as const },
          safetyWarning: {
            level: row.safetyWarning.level,
            message: row.safetyWarning.message,
          },
        };
        byId[e.id] = e;
        result.push(e);
      }
      for (const e of rows)
        if (byId[e.id])
          byId[e.id].similarSpeciesIds = e.similarSpeciesIds.filter(
            (id) =>
              id !== e.id &&
              Object.hasOwn(byId, id) &&
              byId[id].channel === e.channel,
          );
      return result;
    })
    .catch((err) => {
      pending.delete(pack);
      throw err;
    });
  pending.set(pack, job);
  return job;
}
export async function extraFor(scope: string) {
  const packs: Pack[] =
    scope === "minerals-rocks"
      ? ["minerals"]
      : scope === "fossils"
        ? ["fossils"]
        : ["minerals", "fossils"];
  const results = await Promise.allSettled(packs.map(loadEarth));
  return {
    items: results.flatMap((r) => (r.status === "fulfilled" ? r.value : [])),
    failed: results.some((r) => r.status === "rejected"),
  };
}
