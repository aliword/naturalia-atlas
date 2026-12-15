import c0 from "./mammals";
import c1 from "./birds";
import c2 from "./reptiles";
import c3 from "./amphibians";
import c4 from "./fishes";
import c5 from "./insects";
import c6 from "./arthropods";
import c7 from "./marine-invertebrates";
import c8 from "./trees-shrubs";
import c9 from "./wildflowers-herbs";
import c10 from "./cryptogams";
import c11 from "./fungi";
import c12 from "./minerals-rocks";
import c13 from "./fossils";
import { displayChannels, domains } from "./channels";
import type { Entry, Rank } from "../types/naturalia";
export const entries: Entry[] = [
  ...c0,
  ...c1,
  ...c2,
  ...c3,
  ...c4,
  ...c5,
  ...c6,
  ...c7,
  ...c8,
  ...c9,
  ...c10,
  ...c11,
  ...c12,
  ...c13,
];
export const byId: Record<string, Entry> = Object.fromEntries(
  entries.map((e) => [e.id, e]),
);
const parentBySubId = new Map<string, Entry>();
for (const e of entries)
  for (const subId of e.subspeciesIds) parentBySubId.set(subId, e);
export const isSubspecies = (e: Entry) =>
  e.kind === "online"
    ? e.online.rank === "subspecies"
    : "subspecies" in e.taxonomy && !!e.taxonomy.subspecies;
export const parentSpeciesOf = (e: Entry) => parentBySubId.get(e.id);
export const hasLocalParent = (e: Entry) => parentBySubId.has(e.id);
export const primaryEntries = entries.filter((e) => !hasLocalParent(e));
export const pathOf = (e: Entry) =>
  Object.entries(e.taxonomy).filter(([, r]) => r.latin !== "Unspecified") as [
    string,
    Rank,
  ][];
export function rankKey(key: string, r: Rank) {
  return key + "~" + r.latin;
}
const norm = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s·_–-]/g, "");
const index = new WeakMap<Entry, string>();
function searchable(e: Entry) {
  return norm(
    [
      e.nameZh,
      e.nameEn,
      e.scientificName,
      ...e.aliases,
      displayChannels[e.channel][1],
      e.domain === "other" ? "全球生物" : domains[e.domain][0],
      ...pathOf(e).flatMap(([, r]) => [r.zh, r.latin]),
      e.summary,
      ...e.description,
      ...e.distribution.regions,
      ...e.distribution.habitat,
      ...Object.entries(e.specifics).map(([k, v]) => k + v),
      ...Object.values(e.comparisonProfile),
      ...e.gallery.flatMap(
        (g) => g.annotations?.map((a) => a.label + a.detail) ?? [],
      ),
    ].join("|"),
  );
}
export function matches(e: Entry, s: string) {
  if (!s.trim()) return true;
  const data = index.get(e) ?? searchable(e);
  index.set(e, data);
  return s
    .trim()
    .split(/\s+/)
    .every((q) => {
      const token = norm(q);
      if (data.includes(token)) return true;
      return data.split("|").some((field) => {
        let i = 0;
        for (const char of field) if (char === token[i]) i++;
        return i === token.length;
      });
    });
}
export const dossier = (e: Entry) => "/entry/" + e.slug;
export const comparison = (ids: string[]) => "/compare?ids=" + ids.join(",");

export const compareGroup = (e: Entry) =>
  e.kind === "online" ? e.online.group : e.kind === "rock" ? "geology" : e.kind;
export function unique(list: Entry[]) {
  return [...new Map(list.map((e) => [e.id, e])).values()];
}
