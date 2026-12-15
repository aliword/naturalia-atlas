import { make, bio, arth, ref } from "./seed";
export default [
  make(
    "arthropods",
    "arthropod",
  )({
    id: "spider",
    name: "横纹金蛛",
    en: "Wasp Spider",
    aliases: ["黄蜂蛛"],
    tax: bio(
      arth +
        "|蛛形纲/Arachnida|蜘蛛目/Araneae|园蛛科/Araneidae|金蛛属/Argiope|横纹金蛛/Argiope bruennichi",
    ),
    area: ["东亚、欧洲", "草地、灌丛", "低地草丛至山地草甸"],
    season: ["欧洲温带成蛛可见度", [0, 0, 0, 0, 0, 1, 2, 3, 3, 1, 0, 0]],
    text: [
      "草茎之间的圆网中心，常有一道白色锯齿形的丝带。",
      "这种加密的蛛丝称为隐带，功能仍有多种解释。雌蛛把足两两并拢，身体中央黑黄相间的横带格外显眼。",
    ],
    spec: {
      尺度: "雌蛛体长约 14–20 mm，雄蛛约 4–6 mm",
      变态类型: "直接发育，幼蛛多次蜕皮",
      寄主或猎物: "蝗虫等昆虫",
      雌雄差异: "雌蛛显著较大，雄蛛偏褐",
      防御: "醒目斑纹，受扰可振动蛛网",
    },
    profile: { 辨识要点: "黄黑腹纹和网心隐带" },
    photos: [
      [1, "全身", "雌蛛的腹背横带"],
      [0, "全身", "腹面和步足"],
      [2, "局部特征", "悬挂在草丛中的卵囊"],
    ],
    refs: [ref("Argiope_bruennichi")],
  }),
];
