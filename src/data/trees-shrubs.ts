import { make, bio, plant, ref } from "./seed";
export default [
  make(
    "trees-shrubs",
    "plant",
  )({
    id: "ginkgo",
    name: "银杏",
    aliases: ["白果树", "公孙树"],
    en: "Ginkgo",
    tax: bio(
      plant +
        "|银杏门/Ginkgophyta|银杏纲/Ginkgoopsida|银杏目/Ginkgoales|银杏科/Ginkgoaceae|银杏属/Ginkgo|银杏/Ginkgo biloba",
    ),
    status: "EN",
    scope: "野生种群",
    national: "国家一级（野生）",
    area: ["中国东部、中国西部、世界各地栽培", "森林、公园", "平地至中山"],
    season: ["华东叶片可见度", [0, 0, 1, 2, 3, 3, 3, 3, 3, 3, 2, 0]],
    text: [
      "一片银杏叶像展开的折扇，细看每条叶脉，都在向外一分为二。",
      "长枝上叶片互生，短枝上常簇生。银杏属于裸子植物，秋天落下的白果外层是肉质外种皮，植物学上不属于果实。",
    ],
    spec: {
      生活型: "落叶乔木，雌雄异株",
      株高: "可达约 40 m",
      叶序与叶脉: "长枝互生，短枝簇生；扇形叶，二歧分叉脉",
      花序与花色: "无真正的花，雄球花黄绿色，胚珠着生于长柄顶端",
      果实或孢子囊: "核果状种子，外种皮黄橙色",
      土壤与光照: "喜光，适宜深厚、排水良好土壤",
    },
    profile: { 辨识要点: "扇形叶与二歧分叉脉" },
    photos: [
      [0, "全身", "夏季树冠"],
      [1, "局部特征", "老树的枝干结构"],
    ],
    refs: [ref("Ginkgo_biloba")],
  }),
];
