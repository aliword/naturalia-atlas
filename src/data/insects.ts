import { make, bio, arth, ref } from "./seed";
export default [
  make(
    "insects",
    "arthropod",
  )({
    id: "butterfly",
    name: "大紫蛱蝶",
    en: "Japanese Emperor",
    aliases: ["大紫斑蛱蝶"],
    tax: bio(
      arth +
        "|昆虫纲/Insecta|鳞翅目/Lepidoptera|蛱蝶科/Nymphalidae|紫蛱蝶属/Sasakia|大紫蛱蝶/Sasakia charonda",
    ),
    area: ["东亚", "森林、林缘", "丘陵至中低山"],
    season: ["日本温带地区成蝶期", [0, 0, 0, 0, 1, 2, 3, 3, 1, 0, 0, 0]],
    text: [
      "从斜侧看去近乎墨黑的翅面，在合适的角度会闪出一大片蓝紫光。",
      "幼虫取食朴属植物。成蝶常停在渗出树液的树干附近，合翅时翅背的闪光便隐没了。",
    ],
    spec: {
      尺度: "翅展约 7–11 cm",
      变态类型: "完全变态",
      寄主或猎物: "朴属植物",
      雌雄差异: "雄蝶具强烈蓝紫色结构色，雌蝶通常较大而暗",
      防御: "静止合翅，翅腹面斑驳，易融入树皮",
    },
    profile: { 辨识要点: "蓝紫翅面、白斑与后翅红斑" },
    photos: [[0, "全身", "雄蝶展翅"]],
    refs: [
      ref("Sasakia_charonda"),
      ["大紫蛱蝶及其生态特性", "https://www.forest.gov.tw/file/205117"],
    ],
  }),
];
