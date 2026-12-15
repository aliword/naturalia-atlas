import { make, bio, chord, ref } from "./seed";
export default [
  make(
    "reptiles",
    "herp",
  )({
    id: "cobra",
    name: "舟山眼镜蛇",
    aliases: ["中华眼镜蛇", "饭铲头"],
    en: "Chinese Cobra",
    tax: bio(
      chord +
        "|爬行纲/Reptilia|有鳞目/Squamata|眼镜蛇科/Elapidae|眼镜蛇属/Naja|舟山眼镜蛇/Naja atra",
    ),
    status: "VU",
    warning: ["deadly", "剧毒蛇，切勿靠近或捕捉。疑似咬伤应立即呼叫急救。"],
    area: ["中国南方、东南亚", "农田、林缘、灌丛", "低地至丘陵"],
    text: [
      "当颈部两侧展开，原本细长的身影会突然变宽。",
      "颈肋撑开皮肤形成兜帽，背面常见眼镜样斑纹，形状和完整度因个体而异。静止时颈部可以收拢，缺少兜帽并不能排除危险。",
    ],
    spec: {
      体长: "多约 1–1.5 m",
      体表: "背鳞平滑，深褐至黑色，常有浅横带",
      毒腺与毒牙: "前沟牙，具毒腺",
      繁殖方式: "卵生",
      调温与越冬: "外温，冷季在隐蔽处越冬",
    },
    metric: ["常见体长上限", 150, "cm"],
    profile: { 辨识要点: "颈部可扩展成兜帽" },
    photos: [
      [1, "全身", "颈背浅色环纹"],
      [0, "局部特征", "颈部腹面"],
      [2, "幼体", "幼蛇的浅色横带"],
    ],
    refs: [
      ref("Chinese_cobra"),
      [
        "世界卫生组织 · 蛇咬伤",
        "https://www.who.int/health-topics/snakebite/snakebite",
      ],
    ],
  }),
];
