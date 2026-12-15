import type { Domain, Channel } from "../types/naturalia";
import {
  PawPrint,
  Bird,
  Turtle,
  Droplets,
  Fish,
  Bug,
  Orbit,
  Shell,
  Trees,
  Flower2,
  Leaf,
  CloudRain,
  Gem,
  Bone,
  type LucideIcon,
} from "lucide-react";
export const domains: Record<Domain, [string, string, string]> = {
  animal: ["动物界", "Animalia", "#996039"],
  plant: ["植物界", "Plantae", "#4b6b42"],
  fungus: ["真菌界", "Fungi", "#a74d34"],
  earth: ["地球与古生物", "Earth & Deep Time", "#695578"],
};
export const channels: Record<
  Channel,
  [Domain, string, string, string, LucideIcon]
> = {
  mammals: ["animal", "哺乳动物", "Mammals", "#94562e", PawPrint],
  birds: ["animal", "鸟类", "Birds", "#356589", Bird],
  reptiles: ["animal", "爬行动物", "Reptiles", "#767339", Turtle],
  amphibians: ["animal", "两栖动物", "Amphibians", "#327769", Droplets],
  fishes: ["animal", "鱼类", "Fishes", "#215875", Fish],
  insects: ["animal", "昆虫", "Insects", "#a97721", Bug],
  arthropods: [
    "animal",
    "蛛形与其他节肢动物",
    "Other Arthropods",
    "#87463c",
    Orbit,
  ],
  "marine-invertebrates": [
    "animal",
    "软体与海洋无脊椎动物",
    "Marine Invertebrates",
    "#23676d",
    Shell,
  ],
  "trees-shrubs": ["plant", "乔木与灌木", "Trees & Shrubs", "#285339", Trees],
  "wildflowers-herbs": [
    "plant",
    "野花与草本",
    "Wildflowers & Herbs",
    "#6d812c",
    Flower2,
  ],
  cryptogams: ["plant", "蕨类、苔藓与地衣", "Cryptogams", "#637445", Leaf],
  fungi: [
    "fungus",
    "大型真菌与黏菌",
    "Fungi & Slime Molds",
    "#a54530",
    CloudRain,
  ],
  "minerals-rocks": [
    "earth",
    "矿物、岩石与宝石",
    "Minerals & Rocks",
    "#635079",
    Gem,
  ],
  fossils: ["earth", "古生物与化石", "Fossils", "#895d30", Bone],
};
export const features = [
  {
    title: "虎的四个传统亚种",
    detail: "从东北雪原到苏门答腊雨林",
    ids: ["amur", "bengal", "south", "sumatra"],
  },
  {
    title: "林下双鸲辨识",
    detail: "看清尾色与翼上的白斑",
    ids: ["blue", "red"],
  },
  {
    title: "金色的迷惑",
    detail: "黄铁矿与自然金的条痕和硬度",
    ids: ["pyrite", "gold"],
  },
];
export const status = {
  LC: "无危",
  NT: "近危",
  VU: "易危",
  EN: "濒危",
  CR: "极危",
  EW: "野外灭绝",
  EX: "灭绝",
  DD: "数据缺乏",
  NA: "未列评估",
};
export const dangers = {
  none: "无特别提示",
  caution: "注意",
  venomous: "有毒腺",
  poisonous: "有毒",
  deadly: "致命危险",
};
export const ranks: Record<string, string> = {
  kingdom: "界",
  phylum: "门",
  class: "纲",
  order: "目",
  family: "科",
  genus: "属",
  species: "种",
  subspecies: "亚种",
  category: "大类",
  group: "族",
  series: "系",
  variety: "变种",
  era: "代",
  period: "纪",
  epoch: "世",
};

export const displayChannels = {
  ...channels,
  world: ["other", "全球生物", "iNaturalist", "#32665e", Leaf] as const,
};

// 导览频道和分类单元并非一一对应，入口标明实际查询范围。
export const globalRoots: Partial<Record<Channel, [number, string][]>> = {
  mammals: [[40151, "哺乳纲"]],
  birds: [[3, "鸟纲"]],
  amphibians: [[20978, "两栖纲"]],
  reptiles: [[26036, "爬行纲"]],
  insects: [[47158, "昆虫纲"]],
  fishes: [[47178, "辐鳍鱼纲"]],
  arthropods: [
    [47119, "蛛形纲"],
    [85493, "甲壳亚门"],
  ],
  "marine-invertebrates": [[47115, "软体动物门"]],
  "wildflowers-herbs": [[47125, "被子植物"]],
  "trees-shrubs": [[47126, "植物界"]],
  cryptogams: [[47126, "植物界"]],
  fungi: [[47170, "真菌界"]],
};
