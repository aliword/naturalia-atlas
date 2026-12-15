export type Domain = "animal" | "plant" | "fungus" | "earth";
export type Channel =
  | "mammals"
  | "birds"
  | "reptiles"
  | "amphibians"
  | "fishes"
  | "insects"
  | "arthropods"
  | "marine-invertebrates"
  | "trees-shrubs"
  | "wildflowers-herbs"
  | "cryptogams"
  | "fungi"
  | "minerals-rocks"
  | "fossils";
export interface Rank {
  taxonId?: number;
  zh: string;
  latin: string;
}
export type Bio = Record<
  "kingdom" | "phylum" | "class" | "order" | "family" | "genus" | "species",
  Rank
> & { subspecies?: Rank };
export type Mineral = Record<
  "category" | "group" | "series" | "species" | "variety",
  Rank
>;
export type Fossil = Bio & Record<"era" | "period" | "epoch", Rank>;
export type Status =
  "LC" | "NT" | "VU" | "EN" | "CR" | "EW" | "EX" | "DD" | "NA";
export type Danger = "none" | "caution" | "venomous" | "poisonous" | "deadly";
export interface Mark {
  x: number;
  y: number;
  label: string;
  detail: string;
}
export interface Plate {
  url: string;
  originalUrl?: string;
  thumbnailUrl?: string;
  caption: string;
  type: "全身" | "局部特征" | "生境" | "标本" | "雌雄" | "幼体" | "插图";
  annotations?: Mark[];
  credit?: { url: string; by: string; license: string };
}
type Level = 0 | 1 | 2 | 3;
export type Months = [
  Level,
  Level,
  Level,
  Level,
  Level,
  Level,
  Level,
  Level,
  Level,
  Level,
  Level,
  Level,
];
export interface BaseEntry {
  id: string;
  slug: string;
  domain: Domain | "other";
  channel: Channel | "world";
  nameZh: string;
  aliases: string[];
  nameEn: string;
  scientificName: string;
  taxonomy: Bio | Mineral | Fossil | Record<string, Rank>;
  online?: {
    taxonId: number;
    rank: string;
    group: string;
    counts?: number[];
    notice?: string;
  };
  conservationStatus: {
    iucn: Status;
    national?: string;
    scope?: string;
    note?: string;
  };
  safetyWarning: { level: Danger; message: string };
  summary: string;
  description: string[];
  gallery: Plate[];
  distribution: { regions: string[]; habitat: string[]; range: string };
  phenology: Months;
  season: string;
  subspeciesIds: string[];
  similarSpeciesIds: string[];
  comparisonProfile: Record<string, string>;
  references: { label: string; url: string }[];
  metric?: { label: string; value: number; unit: string };
}
type Fields<K extends string> = Record<K, string>;
export interface Profiles {
  mammal: Fields<
    | "头体长"
    | "尾长"
    | "肩高"
    | "体重"
    | "活动节律"
    | "食性"
    | "社会结构"
    | "繁殖期"
    | "毛色"
    | "野外痕迹"
  >;
  bird: Fields<
    | "体长"
    | "翼展"
    | "居留型"
    | "虹膜"
    | "喙型与喙色"
    | "跗蹠"
    | "雄鸟"
    | "雌鸟"
    | "幼鸟"
    | "繁殖羽"
    | "非繁殖羽"
    | "飞行姿态"
    | "鸣声"
  > & { 观察难度: 1 | 2 | 3 | 4 | 5 };
  herp: Fields<"体长" | "体表" | "毒腺与毒牙" | "繁殖方式" | "调温与越冬">;
  fish: Fields<"体长" | "水域" | "栖息水层" | "鳍与侧线" | "洄游">;
  arthropod: Fields<"尺度" | "变态类型" | "寄主或猎物" | "雌雄差异" | "防御">;
  marine: Fields<"尺度" | "外壳" | "腕足" | "食性" | "运动" | "防御">;
  plant: Fields<
    | "生活型"
    | "株高"
    | "叶序与叶脉"
    | "花序与花色"
    | "果实或孢子囊"
    | "土壤与光照"
  >;
  fungi: Fields<
    | "菌盖"
    | "产孢结构"
    | "菌柄与菌托"
    | "孢子印"
    | "伤变"
    | "气味"
    | "生态型"
    | "食用性"
  >;
  geology: Fields<
    | "化学式"
    | "晶系"
    | "晶习"
    | "相对密度"
    | "光泽"
    | "透明度"
    | "条痕"
    | "解理与断口"
    | "紫外荧光"
    | "伴生矿物"
    | "著名产地"
  > & { 莫氏硬度: [number, number] };
  rock: Fields<"岩类" | "矿物组成" | "结构" | "构造" | "成因" | "典型产地">;
  fossil: Fields<"地层" | "保存类型" | "古生态" | "形态"> & {
    年代: [number, number];
  };
}
export type Kind = keyof Profiles;
export type Tax<K extends Kind> = K extends "geology" | "rock"
  ? Mineral
  : K extends "fossil"
    ? Fossil
    : Bio;
export type CuratedEntry = {
  [K in Kind]: BaseEntry & {
    kind: K;
    specifics: Profiles[K];
    taxonomy: Tax<K>;
  };
}[Kind];

export type OnlineEntry = BaseEntry & {
  kind: "online";
  online: NonNullable<BaseEntry["online"]>;
  specifics: Record<string, string>;
  taxonomy: Record<string, Rank>;
};
export type Entry = CuratedEntry | OnlineEntry;
