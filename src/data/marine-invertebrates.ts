import { make, bio, animal, ref } from "./seed";
const marine = make("marine-invertebrates", "marine"),
  base = animal + "|软体动物门/Mollusca|头足纲/Cephalopoda|";
export default [
  marine({
    id: "shell",
    national: "国家一级",
    status: "VU",
    name: "鹦鹉螺",
    aliases: ["珍珠鹦鹉螺"],
    en: "Chambered Nautilus",
    tax: bio(
      base +
        "鹦鹉螺目/Nautilida|鹦鹉螺科/Nautilidae|鹦鹉螺属/Nautilus|鹦鹉螺/Nautilus pompilius",
    ),
    area: ["西太平洋、印度洋", "珊瑚礁、海洋", "多在水深约 100–500 m 的礁坡"],
    text: [
      "螺旋形的壳里隔着许多小室，活体只占据最外侧的住室。",
      "贯穿气室的体管参与调节液体比例，帮助维持浮力。夜间鹦鹉螺常沿礁坡向浅水活动。",
    ],
    spec: {
      尺度: "壳径多约 15–20 cm",
      外壳: "平面螺旋状，具褐色放射纹与气室",
      腕足: "数十条无吸盘触腕",
      食性: "甲壳动物和腐肉",
      运动: "漏斗喷水推进",
      防御: "缩回壳内，头罩封口",
    },
    profile: { 辨识要点: "多室外壳，无吸盘触腕" },
    photos: [
      [0, "全身", "壳口与触腕"],
      [2, "插图", "历史图版中的壳形"],
    ],
    refs: [ref("Chambered_nautilus")],
  }),
  marine({
    id: "octopus",
    status: "LC",
    name: "大蓝环章鱼",
    aliases: ["蓝环章鱼", "大蓝圈章鱼"],
    en: "Greater Blue-ringed Octopus",
    tax: bio(
      base +
        "八腕目/Octopoda|章鱼科/Octopodidae|蓝环章鱼属/Hapalochlaena|大蓝环章鱼/Hapalochlaena lunulata",
    ),
    warning: ["deadly", "咬伤可致命。切勿触碰或捡拾，疑似咬伤立即呼叫急救。"],
    area: ["西太平洋、印度洋", "潮池、珊瑚礁", "潮间带至浅海"],
    text: [
      "静息时斑驳的身体几乎隐没在碎珊瑚之间，受扰时蓝环骤然鲜亮。",
      "蓝环的可见度会变化，不能凭颜色暗淡判断安全。观察潮池时请远离藏有小型动物的空壳和石缝。",
    ],
    spec: {
      尺度: "胴长约 5 cm",
      外壳: "无外壳",
      腕足: "八腕，具吸盘",
      食性: "小蟹与虾类",
      运动: "腕足爬行或喷水",
      防御: "高对比蓝环警示，具毒性唾液",
    },
    profile: { 辨识要点: "体表与腕上有亮蓝环" },
    photos: [[0, "全身", "礁石间的蓝环警示色"]],
    refs: [
      ref("Greater_blue-ringed_octopus"),
      [
        "Healthdirect · 海洋动物咬伤",
        "https://www.healthdirect.gov.au/accidents-and-injuries/bites-and-stings/sea-creature-stings",
      ],
    ],
  }),
];
