import { extraMinerals, rocks } from "./minerals";
import { rank, make, ref } from "./seed";
const mineral = make("minerals-rocks", "geology");
function tax(s: string) {
  const [category, group, series, species, variety] = s.split("|").map(rank);
  return { category, group, series, species, variety };
}
const book = (s: string): [string, string] => [
  "Handbook of Mineralogy · " + s,
  "https://www.handbookofmineralogy.org/pdfs/" + s + ".pdf",
];
export default [
  mineral({
    id: "amethyst",
    name: "紫水晶",
    aliases: ["紫晶", "石英"],
    en: "Amethyst",
    tax: tax(
      "硅酸盐/Silicates|石英族/Quartz group|低温石英/α-quartz|石英/Quartz|紫水晶/Amethyst",
    ),
    area: ["南美洲、非洲南部", "晶洞、热液脉", "火山岩孔洞及裂隙"],
    text: [
      "晶洞内壁的石英向着空腔生长，晶尖往往聚集着最浓的紫色。",
      "紫色与微量铁及天然辐照形成的色心有关。按晶体结构可归入架状硅酸盐，按化学成分分类时石英也列入氧化物。",
    ],
    spec: {
      化学式: "SiO₂",
      晶系: "三方晶系",
      晶习: "六方柱状，端面呈菱面体组合",
      莫氏硬度: [7, 7],
      相对密度: "约 2.65",
      光泽: "玻璃光泽",
      透明度: "透明至半透明",
      条痕: "白色",
      解理与断口: "无明显解理，贝壳状断口",
      紫外荧光: "通常惰性",
      伴生矿物: "方解石、玉髓",
      著名产地: "巴西南里奥格兰德、乌拉圭阿蒂加斯",
    },
    profile: {
      辨识要点: "六方柱状外形与紫色色带",
      条痕: "白色",
      光泽: "玻璃光泽",
    },
    metric: ["莫氏硬度上限", 7, "级"],
    photos: [
      [0, "标本", "紫色石英晶簇"],
      [1, "局部特征", "晶尖和色带"],
    ],
    refs: [book("quartz"), ref("Amethyst")],
  }),
  mineral({
    id: "pyrite",
    name: "黄铁矿",
    aliases: ["愚人金"],
    en: "Pyrite",
    tax: tax(
      "硫化物/Sulfides|黄铁矿族/Pyrite group|黄铁矿型/Pyrite type|黄铁矿/Pyrite|未分变种/Unspecified",
    ),
    area: ["南美洲、欧洲", "热液脉、沉积岩", "矿脉及沉积结核"],
    text: [
      "浅黄铜色的立方体上，细密的平行条纹在相邻晶面转过直角。",
      "黄铁矿有金属光泽却性脆。自然金更软、更重，条痕仍呈黄色。对馆藏标本宜先观察晶形，避免破坏表面。",
    ],
    spec: {
      化学式: "FeS₂",
      晶系: "等轴晶系",
      晶习: "立方体、五角十二面体",
      莫氏硬度: [6, 6.5],
      相对密度: "约 5.0",
      光泽: "金属光泽",
      透明度: "不透明",
      条痕: "绿黑至褐黑色",
      解理与断口: "解理不明显，参差至贝壳状断口",
      紫外荧光: "通常无",
      伴生矿物: "石英、黄铜矿、方铅矿",
      著名产地: "秘鲁万萨拉、西班牙纳瓦洪",
    },
    profile: {
      辨识要点: "棱角分明，晶面常见直条纹",
      条痕: "绿黑至褐黑",
      韧性: "性脆",
    },
    metric: ["莫氏硬度上限", 6.5, "级"],
    similar: ["gold"],
    photos: [
      [0, "标本", "聚生的黄铁矿"],
      [1, "局部特征", "围岩上的立方晶体"],
    ],
    refs: [book("pyrite")],
  }),
  mineral({
    id: "gold",
    name: "自然金",
    aliases: ["黄金", "金"],
    en: "Native Gold",
    tax: tax(
      "自然元素/Native elements|铜族/Copper group|金银系列/Gold–silver series|自然金/Gold|未分变种/Unspecified",
    ),
    area: ["大洋洲、北美洲、非洲南部", "热液脉、河流", "石英脉或河流冲积层"],
    text: [
      "河流反复搬运含金碎屑，密度很高的金粒容易在河床凹陷处留下来。",
      "天然金常含不同比例的银。含银量上升时颜色趋浅，相对密度也会下降。",
    ],
    spec: {
      化学式: "Au",
      晶系: "等轴晶系",
      晶习: "枝状、片状、粒状，偶见八面体",
      莫氏硬度: [2.5, 3],
      相对密度: "纯金约 19.3",
      光泽: "金属光泽",
      透明度: "不透明",
      条痕: "金黄色",
      解理与断口: "无解理，钩状断口",
      紫外荧光: "通常无",
      伴生矿物: "石英、黄铁矿",
      著名产地: "澳大利亚维多利亚州、南非维特沃特斯兰德",
    },
    profile: { 辨识要点: "金黄色，延展性强", 条痕: "金黄色", 韧性: "可延展" },
    metric: ["莫氏硬度上限", 3, "级"],
    similar: ["pyrite"],
    photos: [
      [0, "标本", "枝状自然金"],
      [2, "局部特征", "金粒与延展后的薄片"],
    ],
    refs: [book("gold")],
  }),
  ...extraMinerals,
  ...rocks,
];
