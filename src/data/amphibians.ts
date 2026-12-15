import { make, bio, chord, ref } from "./seed";
export default [
  make(
    "amphibians",
    "herp",
  )({
    id: "newt",
    name: "大鲵",
    en: "Chinese Giant Salamander",
    aliases: ["娃娃鱼", "中国大鲵"],
    tax: bio(
      chord +
        "|两栖纲/Amphibia|有尾目/Caudata|隐鳃鲵科/Cryptobranchidae|大鲵属/Andrias|大鲵/Andrias davidianus",
    ),
    status: "CR",
    national: "国家二级（野外种群）",
    area: ["中国中部、中国西部", "溪流、河流", "山地冷水溪谷"],
    text: [
      "水下石缝中，一颗扁宽的头几乎与河床融为一体。",
      "体侧皮肤褶皱增加气体交换面积。过去统称为中国大鲵的群体包含多个遗传谱系，仅靠外观很难确定个体归属。",
    ],
    spec: {
      体长: "大型个体可超过 1 m",
      体表: "湿润无鳞，两侧皮褶明显",
      毒腺与毒牙: "无毒牙，体表有黏液腺",
      繁殖方式: "卵生，雄性护卵",
      调温与越冬: "外温，冬季隐于水下石穴，活动减少",
    },
    profile: { 辨识要点: "扁头、小眼与明显皮褶" },
    photos: [
      [0, "全身", "头部和体侧褶皱"],
      [1, "生境", "水下的保护色"],
      [2, "标本", "骨骼标本"],
    ],
    refs: [ref("Chinese_giant_salamander")],
  }),
];
