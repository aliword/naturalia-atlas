import { make, bio, plant, ref } from "./seed";
export default [
  make(
    "cryptogams",
    "plant",
  )({
    id: "fern",
    name: "肾蕨",
    en: "Tuberous Sword Fern",
    aliases: ["蜈蚣草（地方俗称）"],
    tax: bio(
      plant +
        "|蕨类植物门/Polypodiophyta|水龙骨纲/Polypodiopsida|水龙骨目/Polypodiales|肾蕨科/Nephrolepidaceae|肾蕨属/Nephrolepis|肾蕨/Nephrolepis cordifolia",
    ),
    area: ["中国南方、热带亚洲", "森林、岩壁", "低地至山坡石隙"],
    season: ["华南常绿叶可见度", [2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2]],
    text: [
      "细长的羽叶从石缝向外弯垂，叶背排列着整齐的孢子囊群。",
      "肾蕨的匍匐茎能形成储水的块茎。翻看成熟叶片时，可以在两侧边缘附近寻找肾形囊群盖。",
    ],
    spec: {
      生活型: "常绿蕨类",
      株高: "约 30–80 cm",
      叶序与叶脉: "叶簇生，一回羽状，侧脉分叉",
      花序与花色: "不开花，以孢子繁殖",
      果实或孢子囊: "圆形囊群，囊群盖肾形",
      土壤与光照: "半阴，喜湿润、透气基质",
    },
    profile: { 辨识要点: "一回羽状叶，匍匐茎常具块茎" },
    photos: [
      [0, "全身", "羽片沿叶轴排列"],
      [2, "局部特征", "根际块茎"],
    ],
    refs: [ref("Nephrolepis_cordifolia")],
  }),
];
