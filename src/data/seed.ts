import { sources } from "./sources";
import type {
  BaseEntry,
  Bio,
  Channel,
  Danger,
  Entry,
  Kind,
  Months,
  Plate,
  Profiles,
  Status,
  Tax,
} from "../types/naturalia";
import credits from "./credits.json";
import { channels } from "./channels";
export function rank(v: string) {
  const [zh, latin] = v.split("/");
  return { zh, latin };
}
export const animal = "动物界/Animalia",
  chord = animal + "|脊索动物门/Chordata",
  arth = animal + "|节肢动物门/Arthropoda",
  plant = "植物界/Plantae";
export function bio(path: string): Bio {
  const [kingdom, phylum, cl, order, family, genus, species, subspecies] = path
    .split("|")
    .map(rank);
  if (!species?.latin) throw Error(path);
  return {
    kingdom,
    phylum,
    class: cl,
    order,
    family,
    genus,
    species,
    ...(subspecies ? { subspecies } : {}),
  };
}
export interface Seed<K extends Kind> {
  id: string;
  name: string;
  en: string;
  aliases: string[];
  tax: Tax<K>;
  status?: Status;
  national?: string;
  scope?: string;
  conservationNote?: string;
  warning?: [Danger, string];
  text: [string, string, ...string[]];
  area: [string, string, string];
  season?: [string, Months];
  sub?: string[];
  similar?: string[];
  photos: [number, Plate["type"], string][];
  marks?: [number, number, string, string][];
  profile: Record<string, string>;
  metric?: [string, number, string];
  refs: [string, string][];
  spec: Profiles[K];
}
export const make =
  <K extends Kind>(channel: Channel, kind: K) =>
  (d: Seed<K>): Entry => {
    const [regions, habitat, range] = d.area;
    const scientificName =
      "category" in d.tax
        ? kind === "rock"
          ? d.tax.species.latin
          : (d.spec as Profiles["geology"]).化学式
        : (d.tax.subspecies || d.tax.species).latin;
    const gallery: Plate[] = d.photos.map(([n, type, caption], i) => {
      const key = d.id + n;
      return {
        url: "/" + key + ".webp",
        thumbnailUrl: "/thumbs/" + key + ".webp",
        type,
        caption,
        credit: credits[key as keyof typeof credits],
        annotations: i
          ? []
          : d.marks?.map(([x, y, label, detail]) => ({ x, y, label, detail })),
      };
    });
    if (gallery.length === 1)
      gallery.push({
        ...gallery[0],
        type: "局部特征",
        caption: "中央局部放大 · " + d.profile.辨识要点,
        annotations: [],
      });
    const base: BaseEntry = {
      id: d.id,
      slug: d.id,
      domain: channels[channel][0],
      channel,
      nameZh: d.name,
      nameEn: d.en,
      aliases: d.aliases,
      scientificName,
      taxonomy: d.tax,
      conservationStatus: {
        iucn: d.status || "NA",
        national: d.national,
        scope: d.scope,
        note: d.conservationNote,
      },
      safetyWarning: {
        level: d.warning?.[0] || "none",
        message: d.warning?.[1] || "",
      },
      summary: d.text[0],
      description: d.text.slice(1),
      gallery,
      distribution: {
        regions: regions.split("、"),
        habitat: habitat.split("、"),
        range,
      },
      season: d.season?.[0] || "",
      phenology: d.season?.[1] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      subspeciesIds: d.sub || [],
      similarSpeciesIds: d.similar || [],
      comparisonProfile: d.profile,
      references: d.refs.map(([label, url]) => ({ label, url })),
      metric: d.metric
        ? { label: d.metric[0], value: d.metric[1], unit: d.metric[2] }
        : undefined,
    };
    sources(base);
    return { ...base, kind, taxonomy: d.tax, specifics: d.spec } as Entry;
  };
export const ref = (page: string): [string, string] => [
  "百科资料与文献索引 · " + page.replaceAll("_", " "),
  "https://en.wikipedia.org/wiki/" + page,
];
export const national = "国家一级";
