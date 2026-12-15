import { byId, entries, unique } from "../data";
import { ranks, status } from "../data/channels";
import type {
  Entry,
  Months,
  OnlineEntry,
  Plate,
  Status,
} from "../types/naturalia";

interface Photo {
  id: number;
  license_code?: string;
  attribution?: string;
  attribution_name?: string;
  large_url?: string;
  medium_url?: string;
  original_url?: string;
  url?: string;
}
interface Assessment {
  authority?: string;
  status?: string;
  place?: unknown;
  place_id?: number;
  url?: string;
}
export interface Taxon {
  matched_term?: string;
  id: number;
  name: string;
  rank: string;
  preferred_common_name?: string;
  english_common_name?: string;
  iconic_taxon_name?: string;
  ancestor_ids?: number[];
  ancestors?: Taxon[];
  observations_count?: number;
  default_photo?: Photo;
  taxon_photos?: { photo: Photo }[];
  conservation_status?: Assessment;
  conservation_statuses?: Assessment[];
  is_active?: boolean;
}
interface Summary {
  extract: string;
  title: string;
  type?: string;
}
const api = "https://api.inaturalist.org/v1/";
const wiki = "https://zh.wikipedia.org/api/rest_v1/page/summary/";
const pending = new Map<string, Promise<unknown>>();
const cache = new Map<string, { expires: number; value: unknown }>();
const taxa = new Map<number, Taxon>();
const curated = new Map(
  entries
    .filter((e) => e.domain !== "earth")
    .map((e) => [e.scientificName.toLowerCase(), e]),
);
const requests: number[] = [];
let resume = 0;
export function clearExpired() {
  const now = Date.now();
  for (const [k, v] of cache) if (v.expires <= now) cache.delete(k);
}
async function json<T>(url: string): Promise<T> {
  const now = Date.now(),
    hit = cache.get(url);
  if (hit && hit.expires > now) return hit.value as T;
  if (pending.has(url)) return pending.get(url) as Promise<T>;
  const inat = url.startsWith(api);
  if (inat) {
    while (requests.length && requests[0] < now - 60000) requests.shift();
    if (now < resume || requests.length >= 60)
      throw Error("请求较多，请稍后重试");
    requests.push(now);
  }
  const promise = (async () => {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(9500),
      credentials: "omit",
    });
    if (response.status === 429 && inat)
      resume =
        Date.now() + 1000 * (Number(response.headers.get("Retry-After")) || 60);
    if (!response.ok) throw Error("HTTP " + response.status);
    const value = await response.json();
    if (!value || typeof value !== "object" || (inat && !value.results))
      throw Error("无效响应");
    clearExpired();
    if (cache.size >= 180) cache.delete(cache.keys().next().value!);
    cache.set(url, { value, expires: Date.now() + 15 * 60000 });
    return value;
  })();
  pending.set(url, promise);
  try {
    return (await promise) as T;
  } finally {
    pending.delete(url);
  }
}
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const safe = (s: unknown) => (/^https:\/\//.test(text(s)) ? text(s) : "");
const valid = (t: Taxon) =>
  t &&
  Number.isSafeInteger(t.id) &&
  t.id > 0 &&
  !!text(t.name) &&
  !!text(t.rank);
const list = <T>(a: T[] | undefined): T[] => (Array.isArray(a) ? a : []);
function remember(t: Taxon) {
  if (!taxa.get(t.id)?.ancestors || t.ancestors) taxa.set(t.id, t);
  if (taxa.size > 1200) taxa.delete(taxa.keys().next().value!);
}
export const titleOf = (t: Taxon) => text(t.preferred_common_name) || t.name;
export const rankName = (s: string) =>
  ranks[s] ||
  (
    {
      subphylum: "亚门",
      subclass: "亚纲",
      suborder: "亚目",
      superorder: "总目",
      subfamily: "亚科",
      superfamily: "总科",
      tribe: "族",
      subgenus: "亚属",
      complex: "复合群",
      hybrid: "杂交种",
      form: "变型",
    } as Record<string, string>
  )[s] ||
  s;
export const isSpecies = (t: Taxon) =>
  ["species", "subspecies", "variety", "form", "hybrid"].includes(t.rank);
export const localFor = (t: Taxon) =>
  isSpecies(t) ? curated.get(t.name.toLowerCase()) : undefined;
export const nodeLink = (id: number) => "/explore?node=" + id;
export const taxonLink = (t: Taxon) =>
  isSpecies(t)
    ? "/entry/" + (localFor(t)?.slug || "inat-" + t.id)
    : nodeLink(t.id);
const groups: Record<string, [Entry["channel"], string]> = {
  Mammalia: ["mammals", "mammal"],
  Aves: ["birds", "bird"],
  Amphibia: ["amphibians", "herp"],
  Reptilia: ["reptiles", "herp"],
  Actinopterygii: ["fishes", "fish"],
  Chondrichthyes: ["fishes", "fish"],
  Insecta: ["insects", "arthropod"],
  Arachnida: ["arthropods", "arthropod"],
  Arthropoda: ["arthropods", "arthropod"],
  Mollusca: ["marine-invertebrates", "marine"],
  Fungi: ["fungi", "fungi"],
  Polypodiopsida: ["cryptogams", "plant"],
  Bryophyta: ["cryptogams", "plant"],
  Pinopsida: ["trees-shrubs", "plant"],
};
function classify(t: Taxon) {
  const chain = [
    ...list(t.ancestors)
      .filter(valid)
      .map((a) => a.name),
    text(t.iconic_taxon_name),
    t.name,
  ];
  const ids = list(t.ancestor_ids);
  const domain =
    ids.includes(47126) || chain.includes("Plantae")
      ? "plant"
      : ids.includes(47170) || chain.includes("Fungi")
        ? "fungus"
        : ids.includes(1) || chain.includes("Animalia")
          ? "animal"
          : "other";
  const pair = chain.reverse().find((k) => Object.hasOwn(groups, k));
  const [channel, group] = pair
    ? groups[pair]
    : ([
        "world",
        domain === "plant" ? "plant" : text(t.iconic_taxon_name) || domain,
      ] as const);
  return {
    domain:
      group === "plant"
        ? "plant"
        : group === "fungi"
          ? "fungus"
          : channel !== "world"
            ? "animal"
            : domain,
    channel,
    group,
  } as const;
}
function images(t: Taxon): Plate[] {
  const photos = [
    ...list(t.taxon_photos).map((o) => o?.photo),
    t.default_photo,
  ];
  const seen = new Set<number>(),
    result: Plate[] = [];
  for (const p of photos) {
    if (!p || !Number.isSafeInteger(p.id) || seen.has(p.id)) continue;
    const url =
      safe(p.large_url) ||
      safe(p.original_url) ||
      safe(p.medium_url) ||
      safe(p.url);
    if (!url) continue;
    seen.add(p.id);
    result.push({
      url,
      originalUrl: safe(p.original_url) || undefined,
      thumbnailUrl: safe(p.medium_url) || undefined,
      type: "标本",
      caption: "iNaturalist · " + titleOf(t),
      credit: {
        url: "https://www.inaturalist.org/photos/" + p.id,
        by: text(p.attribution_name) || text(p.attribution) || "iNaturalist",
        license: text(p.license_code).toUpperCase() || "保留所有权利",
      },
    });
    if (result.length >= 12) break;
  }
  return result;
}
export function mapInatToNaturaliaEntry(
  t: Taxon,
  summary?: Summary,
  counts?: number[],
): Entry {
  const local = localFor(t),
    photos = images(t);
  const source = {
    label: "iNaturalist · " + t.name,
    url: "https://www.inaturalist.org/taxa/" + t.id,
  };
  if (local)
    return {
      ...local,
      gallery: [...local.gallery, ...photos],
      references: [...local.references, source],
    };
  const { domain, channel, group } = classify(t);
  const lineage = [...list(t.ancestors).filter(valid), t];
  const taxonomy: OnlineEntry["taxonomy"] = {};
  for (const a of lineage)
    taxonomy[a.rank] = { zh: titleOf(a), latin: a.name, taxonId: a.id };
  const assessment = [
    t.conservation_status,
    ...list(t.conservation_statuses),
  ].find(
    (a) => a && !a.place && !a.place_id && /^IUCN/i.test(text(a.authority)),
  );
  const code = text(assessment?.status).toUpperCase();
  const iucn: Status = Object.hasOwn(status, code) ? (code as Status) : "NA";
  const peak = Math.max(0, ...(counts || []));
  const phenology = Array.from({ length: 12 }, (_, i) =>
    peak ? Math.ceil(((counts?.[i] || 0) * 3) / peak) : 0,
  ) as Months;
  const id = "inat-" + t.id;
  const refs = [source];
  if (safe(assessment?.url))
    refs.push({ label: "IUCN · 全球评估", url: safe(assessment?.url) });
  if (summary)
    refs.push({
      label: "中文维基百科 · " + summary.title + "（CC BY-SA 4.0）",
      url: "https://zh.wikipedia.org/wiki/" + encodeURIComponent(summary.title),
    });
  const facts: Record<string, string> = {
    分类阶元: rankName(t.rank),
    全球观测记录: Number.isFinite(t.observations_count)
      ? String(t.observations_count)
      : "未提供",
  };
  for (const [key, r] of Object.entries(taxonomy))
    facts[rankName(key)] = r.zh === r.latin ? r.zh : r.zh + " · " + r.latin;
  const e: OnlineEntry = {
    id,
    slug: id,
    domain,
    channel,
    kind: "online",
    online: { taxonId: t.id, rank: t.rank, group, counts },
    nameZh: titleOf(t),
    nameEn: text(t.english_common_name),
    aliases: [],
    scientificName: t.name,
    taxonomy,
    conservationStatus: {
      iucn,
      scope: assessment ? "IUCN 全球评估" : undefined,
    },
    safetyWarning: { level: "none", message: "" },
    summary:
      summary?.extract ||
      [titleOf(t), t.name, rankName(t.rank)]
        .filter((v, i, a) => a.indexOf(v) === i)
        .join(" · "),
    description: summary
      ? ["简介摘自中文维基百科，作者与版本记录见下方原文链接。"]
      : ["暂无可确认的中文百科摘要，可查阅下方 iNaturalist 原始记录。"],
    gallery: photos.length
      ? photos
      : [{ url: "", type: "标本", caption: "暂无可用照片" }],
    distribution: { regions: [], habitat: [], range: "" },
    phenology,
    season: peak ? "全球观测记录相对数量" : "",
    subspeciesIds: [],
    similarSpeciesIds: [],
    comparisonProfile: {
      学名: t.name,
      分类: taxonomy.family?.zh || taxonomy.class?.zh || rankName(t.rank),
    },
    specifics: facts,
    references: refs,
  };
  return e;
}
async function query(path: string, params: Record<string, string | number>) {
  const u = new URL(api + path);
  for (const [key, v] of Object.entries(params))
    u.searchParams.set(key, String(v));
  const data = await json<{ results: Taxon[]; total_results: number }>(u.href);
  if (!Array.isArray(data.results)) throw Error("无效分类");
  const rows = data.results.filter(valid).filter((t) => t.is_active !== false);
  rows.forEach(remember);
  return { rows, total: Number(data.total_results) || rows.length };
}
const rawTaxa = (q: string, page = 1) =>
  query("taxa", {
    q: q.trim(),
    locale: "zh-CN",
    per_page: 24,
    ...(page > 1 ? { page } : {}),
  });
// 普通搜索按观测热度排列，短中文名容易被包含相同字的高阶分类挤出首页。
export async function searchTaxa(q: string, page = 1) {
  const key = q.trim().toLowerCase();
  const main = rawTaxa(q, page);
  if (page !== 1 || /^[A-Z][a-z]+ [a-z]+(?: [a-z]+)?$/.test(q.trim()))
    return main;
  const [normal, prefix] = await Promise.allSettled([
    main,
    query("taxa/autocomplete", { q: q.trim(), locale: "zh-CN", per_page: 24 }),
  ]);
  if (normal.status === "rejected" && prefix.status === "rejected")
    throw normal.reason;
  const base =
    normal.status === "fulfilled" ? normal.value : { rows: [], total: 0 };
  if (prefix.status === "rejected") return base;
  function score(t: Taxon) {
    const names = [
      t.name,
      titleOf(t),
      text(t.english_common_name),
      text(t.matched_term),
    ].map((n) => n.toLowerCase());
    return (
      (names.includes(key)
        ? 100
        : names.some((n) => n.startsWith(key))
          ? 50
          : names.some((n) => n.includes(key))
            ? 20
            : 0) + (isSpecies(t) ? 5 : 0)
    );
  }
  const rows = [
    ...new Map(
      [...prefix.value.rows, ...base.rows].map((t) => [t.id, t]),
    ).values(),
  ].sort((a, b) => score(b) - score(a));
  return {
    rows: rows.slice(0, 24),
    total: base.total > 24 ? base.total : Math.min(rows.length, 24),
  };
}
export const childrenOf = (id: number, page = 1) =>
  query("taxa", { parent_id: id, locale: "zh-CN", per_page: 24, page });
export const descendantsOf = (id: number, page = 1) =>
  query("taxa", {
    taxon_id: id,
    rank: "species,subspecies",
    locale: "zh-CN",
    per_page: 24,
    page,
  });
export async function getTaxon(id: number) {
  const t = (await query("taxa/" + id, { locale: "zh-CN" })).rows.find(
    (a) => a.id === id,
  );
  if (!t) throw Error("未收录");
  t.ancestors = list(t.ancestors).filter(valid);
  return t;
}
async function exact(name: string, rank?: string) {
  const match = (t: Taxon) =>
    t.name.toLowerCase() === name.toLowerCase() && (!rank || t.rank === rank);
  const t =
    Array.from(taxa.values()).find(match) ||
    (await rawTaxa(name)).rows.find(match);
  if (!t) throw Error("暂无对应分类");
  return t;
}
async function encyclopedia(t: Taxon) {
  const names = [...new Set([titleOf(t), t.name])];
  for (const name of names)
    try {
      const s = await json<Summary>(wiki + encodeURIComponent(name));
      if (
        s.type === "disambiguation" ||
        !text(s.extract) ||
        !text(s.title) ||
        !/[\u3400-\u9fff]/.test(s.extract)
      )
        continue;
      if (
        name !== t.name &&
        !s.extract.toLowerCase().includes(t.name.toLowerCase())
      )
        continue;
      return { title: s.title, extract: s.extract };
    } catch {}
}
async function histogram(id: number) {
  const r = await json<{ results: { month_of_year: Record<string, number> } }>(
    api + "observations/histogram?taxon_id=" + id + "&interval=month_of_year",
  );
  const months = r.results?.month_of_year;
  if (!months) return;
  return Array.from({ length: 12 }, (_, i) =>
    Math.max(0, Number(months[i + 1]) || 0),
  );
}
export async function loadDetail(id: number) {
  const snapshot = taxa.get(id);
  const detail = getTaxon(id).catch((err) => {
    if (snapshot) return snapshot;
    throw err;
  });
  const [t, summary, counts] = await Promise.all([
    detail,
    (snapshot ? Promise.resolve(snapshot) : detail).then(encyclopedia),
    histogram(id).catch(() => undefined),
  ]);
  const e = mapInatToNaturaliaEntry(t, summary, counts);
  if (e.kind === "online") {
    e.online.notice =
      (!t.ancestors ? "完整分类和图库暂不可用。" : "") +
      (!counts ? "月度观测数据暂不可用。" : "");
    byId[e.id] = e;
  }
  return e;
}
export async function supplement(e: Entry) {
  const t = await exact(e.scientificName);
  const full = await getTaxon(t.id);
  if (localFor(full)?.id !== e.id) throw Error("学名不匹配");
  return mapInatToNaturaliaEntry(full);
}
export function toEntries(rows: Taxon[]) {
  return unique(
    rows.filter(isSpecies).map((t) => {
      const local = localFor(t);
      if (local) return local;
      const id = "inat-" + t.id;
      return byId[id] ?? (byId[id] = mapInatToNaturaliaEntry(t));
    }),
  );
}
export function localExact(q: string) {
  const key = q.toLowerCase().trim();
  return entries.find(
    (e) =>
      e.domain !== "earth" &&
      [e.nameZh, e.scientificName, e.nameEn, ...e.aliases].some(
        (v) => v.toLowerCase() === key,
      ),
  );
}
export async function browse({
  node,
  tax,
  q,
  page,
}: {
  node: number;
  tax: string;
  q: string;
  page: number;
}) {
  let root: Taxon | undefined;
  const [rank, latin] = tax.split("~");
  if (node) root = await getTaxon(node);
  else if (latin) root = await exact(latin, rank);
  else if (q) {
    const local = localExact(q);
    if (local) root = await exact(local.scientificName);
    else {
      const data = await searchTaxa(q, 1);
      const match = data.rows.find((t) =>
        [
          t.name,
          titleOf(t),
          text(t.english_common_name),
          text(t.matched_term),
        ].some((n) => n.toLowerCase() === q.toLowerCase()),
      );
      if (!match)
        return {
          ...(page > 1 ? await searchTaxa(q, page) : data),
          partial: false,
          root: undefined,
          children: [] as Taxon[],
          childTotal: 0,
        };
      root = match;
    }
  }
  if (!root) throw Error("没有匹配分类");
  const id = root.id;
  const [data, children, full] = await Promise.all([
    descendantsOf(id, page).catch(() => undefined),
    childrenOf(id).catch(() => undefined),
    root.ancestors ? root : getTaxon(id).catch(() => root),
  ]);
  if (!data && !children) throw Error("分类请求失败");
  return {
    ...(data || { rows: children!.rows.filter(isSpecies), total: 0 }),
    partial: !data,
    root: full,
    children: children?.rows || [],
    childTotal: children?.total ?? -1,
  };
}
