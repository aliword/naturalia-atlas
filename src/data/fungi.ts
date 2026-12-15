import { make, bio, ref } from "./seed";
const fungus = make("fungi", "fungi"),
  base = "真菌界/Fungi|担子菌门/Basidiomycota|伞菌纲/Agaricomycetes|";
export default [
  fungus({
    id: "agaric",
    name: "毒蝇鹅膏菌",
    aliases: ["毒蝇伞", "毒蝇鹅膏"],
    en: "Fly Agaric",
    tax: bio(
      base +
        "伞菌目/Agaricales|鹅膏科/Amanitaceae|鹅膏属/Amanita|毒蝇鹅膏菌/Amanita muscaria",
    ),
    warning: ["poisonous", "有毒，误食可致严重中毒。禁止食用，误食立即就医。"],
    area: ["亚洲北部、欧洲", "森林、针阔混交林", "温带林地至亚高山林带"],
    season: ["北温带出菇期", [0, 0, 0, 0, 0, 1, 2, 3, 3, 2, 1, 0]],
    text: [
      "红盖上的白点来自幼时包住整个子实体的外菌幕。",
      "雨水能冲掉盖上的碎片，颜色也会随成熟而变淡。地下菌丝与桦树、松树等的细根形成外生菌根。",
    ],
    spec: {
      菌盖: "约 5–20 cm，半球形渐平展，红至橙红",
      产孢结构: "白色菌褶，离生或近离生",
      菌柄与菌托: "白柄具膜质菌环，膨大基部有环带状菌托残片",
      孢子印: "白色",
      伤变: "通常无明显变色",
      气味: "不显著",
      生态型: "外生菌根",
      食用性: "有毒，禁止食用",
    },
    profile: { 辨识要点: "疣状菌幕残片与白色菌褶", 基部: "膨大，带多圈鳞片" },
    similar: ["net"],
    photos: [
      [2, "全身", "菌盖与白色菌柄"],
      [0, "局部特征", "不同成熟阶段的菌盖"],
    ],
    refs: [
      ref("Amanita_muscaria"),
      [
        "Woodland Trust · Fly agaric",
        "https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/fungi-and-lichens/fly-agaric",
      ],
    ],
  }),
  fungus({
    id: "net",
    name: "红托竹荪",
    aliases: ["织金竹荪", "Dictyophora rubrovolvata"],
    en: "Red-volva Stinkhorn",
    tax: bio(
      base +
        "鬼笔目/Phallales|鬼笔科/Phallaceae|鬼笔属/Phallus|红托竹荪/Phallus rubrovolvatus",
    ),
    warning: ["caution", "有栽培食用记录。勿凭图鉴采食野生菌。"],
    area: ["中国西部、中国南方", "竹林、森林", "温暖湿润的林下地表"],
    season: ["西南地区露地出菇期示意", [0, 0, 0, 1, 2, 3, 3, 3, 2, 1, 0, 0]],
    text: [
      "菌裙展开时，白色网眼从钟形的菌盖下一直垂向地面。",
      "成熟后盖上的黏液吸引昆虫，将孢子带往别处。栽培文献也常沿用竹荪属的旧组合名。",
    ],
    spec: {
      菌盖: "钟形，宽约数厘米，表面具网格凹陷",
      产孢结构: "无菌褶或菌管，孢子在盖面黏液内",
      菌柄与菌托: "白色海绵状柄，有网裙，基部粉红至紫红菌托",
      孢子印: "不形成典型干孢子印，孢体橄榄褐",
      伤变: "无典型伤变鉴别依据",
      气味: "成熟孢体有强烈气味",
      生态型: "腐生",
      食用性: "有人工栽培食用记录",
    },
    profile: { 辨识要点: "网状菌裙与粉红色菌托", 基部: "粉红色囊状菌托" },
    similar: ["agaric"],
    photos: [[0, "插图", "AI 示意图 · 网裙与菌托，不能据此鉴定"]],
    refs: [
      [
        "云南省林草技术推广总站 · 竹荪仿野生栽培技术",
        "https://lcj.yn.gov.cn/uploadfile/s37/2025/1015/20251015044916544.pdf",
      ],
      [
        "Phallus 属分类研究",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6785576/",
      ],
    ],
  }),
];
