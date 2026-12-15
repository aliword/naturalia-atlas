import { make, bio, plant, ref } from "./seed";
export default [
  make(
    "wildflowers-herbs",
    "plant",
  )({
    id: "flower",
    name: "蒲公英",
    en: "Mongolian Dandelion",
    aliases: ["婆婆丁"],
    tax: bio(
      plant +
        "|被子植物门/Magnoliophyta|双子叶植物纲/Magnoliopsida|菊目/Asterales|菊科/Asteraceae|蒲公英属/Taraxacum|蒲公英/Taraxacum mongolicum",
    ),
    area: ["东亚", "草地、路旁", "平原至山地草坡"],
    season: ["华北花期", [0, 0, 1, 3, 3, 2, 1, 1, 1, 0, 0, 0]],
    text: [
      "看上去是一朵的黄色花盘，其实由许多舌状小花紧密排成。",
      "花后每朵小花可形成一枚带长喙的瘦果，顶端冠毛如伞。鉴定到种还需要观察总苞片和成熟果实。",
    ],
    spec: {
      生活型: "多年生草本",
      株高: "花葶约 10–25 cm",
      叶序与叶脉: "基生莲座状，羽状脉，边缘常深裂",
      花序与花色: "黄色头状花序，全部为舌状花",
      果实或孢子囊: "具白色冠毛的瘦果",
      土壤与光照: "喜阳，常见于开阔扰动地",
    },
    profile: { 辨识要点: "中空花葶顶端单生头状花序" },
    photos: [
      [0, "全身", "舌状花组成的花盘"],
      [1, "局部特征", "成熟的果球与冠毛"],
    ],
    refs: [ref("Taraxacum_mongolicum")],
  }),
];
