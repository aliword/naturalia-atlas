import { additionalFossils } from "./fossil-plates";
import { make, rank, bio, arth, chord, ref } from "./seed";
const fossil = make("fossils", "fossil");
export default [
  fossil({
    id: "trilobite",
    name: "中华莱德利基虫",
    aliases: ["三叶虫", "莱德利基虫", "中华莱得利基虫"],
    en: "Chinese Redlichia",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("寒武纪/Cambrian"),
      epoch: rank("第二世/Series 2"),
      ...bio(
        arth +
          "|三叶虫纲/Trilobita|莱德利基虫目/Redlichiida|莱德利基虫科/Redlichiidae|莱德利基虫属/Redlichia|中华莱德利基虫/Redlichia chinensis",
      ),
    },
    area: ["中国北方", "海相地层", "华北台地浅海沉积"],
    text: [
      "三叶虫的“三叶”沿身体纵向排列，指中间隆起的轴叶和左右两个肋叶。",
      "莱德利基虫头甲宽，胸节多，尾甲小。化石中常有脱落的外骨骼，因此一件残片也可能记录了一次蜕皮。",
    ],
    spec: {
      年代: [514, 509],
      地层: "华北寒武系馒头组等，年代为所在阶近似窗口",
      保存类型: "矿化外骨骼、印模",
      古生态: "浅海底栖，活动于沉积物表面",
      形态: "头甲宽大，颊刺后伸，尾甲很小",
    },
    profile: { 辨识要点: "分节胸甲与三条纵叶" },
    photos: [[0, "标本", "岩面上的三叶虫外骨骼"]],
    refs: [
      ref("Redlichia"),
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
    ],
  }),
  fossil({
    id: "rex",
    name: "霸王龙",
    aliases: ["暴龙", "雷克斯暴龙"],
    en: "Tyrannosaurus rex",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("白垩纪/Cretaceous"),
      epoch: rank("晚白垩世/Late Cretaceous"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|蜥臀目/Saurischia|暴龙科/Tyrannosauridae|暴龙属/Tyrannosaurus|霸王龙/Tyrannosaurus rex",
      ),
    },
    area: ["北美洲", "陆相地层", "北美西部河流冲积平原"],
    text: [
      "沉重的头骨与长尾在髋部两侧取得平衡，让这只巨大的兽脚类恐龙以双足行走。",
      "牙齿粗壮、边缘有锯齿。带有齿痕的骨骼和愈合的创伤为重建捕食行为提供了证据。",
    ],
    spec: {
      年代: [68, 66],
      地层: "美国地狱溪组、兰斯组等",
      保存类型: "骨骼实体、牙齿及少量皮肤印痕",
      古生态: "森林与河流交错的沿海低地",
      形态: "粗大头骨，短小二指前肢，成体体长可逾 12 m",
    },
    profile: { 辨识要点: "粗壮颌骨和短小二指前肢" },
    photos: [[0, "标本", "霸王龙骨架陈列"]],
    refs: [
      ref("Tyrannosaurus"),
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
    ],
  }),
  ...additionalFossils,
];
