import { make, bio, chord, national, ref } from "./seed";
export default [
  make(
    "fishes",
    "fish",
  )({
    id: "sturgeon",
    name: "中华鲟",
    aliases: ["鲟鱼"],
    en: "Chinese Sturgeon",
    tax: bio(
      chord +
        "|辐鳍鱼纲/Actinopterygii|鲟形目/Acipenseriformes|鲟科/Acipenseridae|鲟属/Acipenser|中华鲟/Acipenser sinensis",
    ),
    status: "CR",
    national,
    area: ["中国东部、长江流域", "河流、河口、近海", "河床附近至沿岸陆架"],
    text: [
      "尖吻下方的四根触须，帮助中华鲟在昏暗的水底寻找食物。",
      "幼鱼顺江抵达海洋，成熟个体再回到淡水产卵。干流的连通性、水温和河床底质共同影响这一旅程。",
    ],
    spec: {
      体长: "成鱼常达 2–3 m",
      水域: "淡水、咸淡水及海洋",
      栖息水层: "近底层",
      鳍与侧线: "歪尾，上叶较长，体侧具纵列骨板，背鳍后置",
      洄游: "溯河产卵，幼鱼降海",
    },
    profile: { 辨识要点: "吻下四须与五行骨板" },
    metric: ["常见体长上限", 300, "cm"],
    photos: [
      [0, "全身", "歪尾和背部轮廓"],
      [1, "局部特征", "腹位口与触须"],
    ],
    refs: [
      ref("Chinese_sturgeon"),
      ["FishBase · 形态", "https://fishbase.se/physiology/Acipenser_sinensis"],
    ],
  }),
];
