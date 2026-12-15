import { make, bio, animal, arth, chord, plant, rank } from "./seed";
const fossil = make("fossils", "fossil");
// 年代窗口为代表性化石层位或相近年代，不能等同于所有化石的精确首末出现时间。
export const additionalFossils = [
  fossil({
    id: "opabinia",
    name: "欧巴宾海蝎",
    aliases: ["欧巴宾虫", "Opabinia"],
    en: "Opabinia regalis",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("寒武纪/Cambrian"),
      epoch: rank("苗岭世/Miaolingian"),
      ...bio(
        arth +
          "|奇虾纲/Dinocaridida|欧巴宾虫目/Opabiniida|欧巴宾虫科/Opabiniidae|欧巴宾虫属/Opabinia|欧巴宾海蝎/Opabinia regalis",
      ),
    },
    area: ["加拿大", "陆棚边缘海底", "伯吉斯页岩"],
    text: [
      "眼睛长在头顶，向前伸出的长吻却能弯向腹面的口部。",
      "身体两侧的叶状附肢可能同时帮助游动和换气。它属于节肢动物干群，此处采用传统奇虾纲的展示口径。",
    ],
    spec: {
      年代: [506, 505],
      地层: "伯吉斯页岩",
      保存类型: "软体碳质印痕",
      古生态: "陆棚边缘海底",
      形态: "五眼与末端带钳的长吻",
    },
    profile: {
      辨识要点: "五眼与末端带钳的长吻",
      地质时期: "寒武纪",
      保存方式: "软体碳质印痕",
    },
    photos: [[0, "标本", "正模标本"]],
    refs: [
      [
        "皇家安大略博物馆 · 伯吉斯页岩",
        "https://burgess-shale.rom.on.ca/fossils/opabinia-regalis/",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Opabinia", "https://en.wikipedia.org/wiki/Opabinia"],
    ],
  }),
  fossil({
    id: "anomalocaris",
    name: "加拿大奇虾",
    aliases: ["奇虾", "Anomalocaris"],
    en: "Anomalocaris canadensis",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("寒武纪/Cambrian"),
      epoch: rank("苗岭世/Miaolingian"),
      ...bio(
        arth +
          "|奇虾纲/Dinocaridida|放射齿目/Radiodonta|奇虾科/Anomalocarididae|奇虾属/Anomalocaris|加拿大奇虾/Anomalocaris canadensis",
      ),
    },
    area: ["加拿大", "开阔海水与海底上方", "伯吉斯页岩"],
    text: [
      "口器、前附肢和躯干曾经被当成不同动物，完整标本才把这些部分联系在一起。",
      "可以弯曲的前附肢有一排长刺，适合抓握猎物。它究竟能否稳定咬碎硬壳，仍需结合力学和食痕证据讨论。",
    ],
    spec: {
      年代: [506, 505],
      地层: "伯吉斯页岩",
      保存类型: "软体印痕及附肢化石",
      古生态: "开阔海水与海底上方",
      形态: "成对前附肢、复眼和侧叶",
    },
    profile: {
      辨识要点: "成对前附肢、复眼和侧叶",
      地质时期: "寒武纪",
      保存方式: "软体印痕及附肢化石",
    },
    photos: [[0, "标本", "完整标本翻模"]],
    refs: [
      [
        "皇家安大略博物馆 · 奇虾",
        "https://burgess-shale.rom.on.ca/fossils/anomalocaris-canadensis/",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Anomalocaris", "https://en.wikipedia.org/wiki/Anomalocaris"],
    ],
  }),
  fossil({
    id: "isotelus",
    name: "霸王等称虫",
    aliases: ["巨型三叶虫", "Isotelus"],
    en: "Isotelus rex",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("奥陶纪/Ordovician"),
      epoch: rank("晚奥陶世/Late Ordovician"),
      ...bio(
        arth +
          "|三叶虫纲/Trilobita|栉虫目/Asaphida|栉虫科/Asaphidae|等称虫属/Isotelus|霸王等称虫/Isotelus rex",
      ),
    },
    area: ["加拿大", "浅海碳酸盐台地", "丘吉尔里弗群碳酸盐岩"],
    text: [
      "一件来自加拿大马尼托巴省的标本长约七十厘米，在三叶虫中格外罕见。",
      "宽阔的尾甲由多个体节愈合形成。与早期许多小尾甲的三叶虫相比，它的头尾轮廓接近对称。",
    ],
    spec: {
      年代: [450, 445],
      地层: "丘吉尔里弗群碳酸盐岩",
      保存类型: "外骨骼印模",
      古生态: "浅海碳酸盐台地",
      形态: "头尾甲宽大且轮廓相近",
    },
    profile: {
      辨识要点: "头尾甲宽大且轮廓相近",
      地质时期: "奥陶纪",
      保存方式: "外骨骼印模",
    },
    photos: [[0, "标本", "大型三叶虫翻模"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Isotelus", "https://en.wikipedia.org/wiki/Isotelus"],
    ],
  }),
  fossil({
    id: "eurypterus",
    name: "桨足广翼鲎",
    aliases: ["海蝎", "Eurypterus"],
    en: "Eurypterus remipes",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("志留纪/Silurian"),
      epoch: rank("普里道利世/Pridoli"),
      ...bio(
        arth +
          "|肢口纲/Merostomata|广翅鲎目/Eurypterida|广翅鲎科/Eurypteridae|广翅鲎属/Eurypterus|桨足广翼鲎/Eurypterus remipes",
      ),
    },
    area: ["美国", "受限的滨岸水域", "纽约州贝尔蒂群"],
    text: [
      "这类古老的螯肢动物靠宽扁的后肢划水，其他步足则能支撑身体在底面移动。",
      "贝尔蒂群中的标本还包含蜕皮留下的外骨骼。单凭堆积数量，无法直接还原当时死亡的个体数。",
    ],
    spec: {
      年代: [423, 420],
      地层: "纽约州贝尔蒂群",
      保存类型: "外骨骼压印",
      古生态: "受限的滨岸水域",
      形态: "最后一对步足扩展成桨",
    },
    profile: {
      辨识要点: "最后一对步足扩展成桨",
      地质时期: "志留纪",
      保存方式: "外骨骼压印",
    },
    photos: [[0, "标本", "背面化石"]],
    refs: [
      [
        "自然科学博物馆 · 桨足广翼鲎",
        "https://digicoll.nmns.edu.tw/zh-Hant/stories/eurypterids-sclerophorata",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Eurypterus", "https://en.wikipedia.org/wiki/Eurypterus"],
    ],
  }),
  fossil({
    id: "dunkleosteus",
    name: "特氏邓氏鱼",
    aliases: ["邓氏鱼", "Dunkleosteus"],
    en: "Dunkleosteus terrelli",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("泥盆纪/Devonian"),
      epoch: rank("晚泥盆世/Late Devonian"),
      ...bio(
        chord +
          "|盾皮鱼纲/Placodermi|节甲鱼目/Arthrodira|邓氏鱼科/Dunkleosteidae|邓氏鱼属/Dunkleosteus|特氏邓氏鱼/Dunkleosteus terrelli",
      ),
    },
    area: ["美国", "陆表海", "克利夫兰页岩"],
    text: [
      "巨大的咬合刃来自颌板的边缘，外观与一排独立牙齿截然不同。",
      "头甲和躯甲之间有关节。身体后部保存远不如头甲完整，复原体长时需要说明所用的比例模型。",
    ],
    spec: {
      年代: [365, 359],
      地层: "克利夫兰页岩",
      保存类型: "头部与躯干部骨板",
      古生态: "陆表海",
      形态: "刃状颌板与厚重头甲",
    },
    profile: {
      辨识要点: "刃状颌板与厚重头甲",
      地质时期: "泥盆纪",
      保存方式: "头部与躯干部骨板",
    },
    photos: [[0, "标本", "头甲与躯甲的部分复原"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Dunkleosteus", "https://en.wikipedia.org/wiki/Dunkleosteus"],
    ],
  }),
  fossil({
    id: "meganeura",
    name: "莫氏巨脉蜻蜓",
    aliases: ["巨脉蜻蜓", "Meganeura"],
    en: "Meganeura monyi",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("石炭纪/Carboniferous"),
      epoch: rank("宾夕法尼亚亚纪/Pennsylvanian"),
      ...bio(
        arth +
          "|昆虫纲/Insecta|巨差翅目/Meganisoptera|巨脉科/Meganeuridae|巨脉蜻蜓属/Meganeura|莫氏巨脉蜻蜓/Meganeura monyi",
      ),
    },
    area: ["法国", "煤沼森林上空", "科芒特里煤系"],
    text: [
      "石板上细密的网格，是一只远古飞行昆虫翅脉留下的轮廓。",
      "它是现代蜻蜓的远亲。晚石炭世的大气成分常被用来解释昆虫巨型化，但生态条件同样值得考虑。",
    ],
    spec: {
      年代: [304, 299],
      地层: "科芒特里煤系",
      保存类型: "翅脉及躯干压印",
      古生态: "煤沼森林上空",
      形态: "大型膜质翅与密集翅脉",
    },
    profile: {
      辨识要点: "大型膜质翅与密集翅脉",
      地质时期: "石炭纪",
      保存方式: "翅脉及躯干压印",
    },
    photos: [[0, "标本", "翅脉压印标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Meganeura", "https://en.wikipedia.org/wiki/Meganeura"],
    ],
  }),
  fossil({
    id: "mesosaurus",
    name: "细齿中龙",
    aliases: ["中龙", "Mesosaurus"],
    en: "Mesosaurus tenuidens",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("二叠纪/Permian"),
      epoch: rank("乌拉尔世/Cisuralian"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|中龙目/Mesosauria|中龙科/Mesosauridae|中龙属/Mesosaurus|细齿中龙/Mesosaurus tenuidens",
      ),
    },
    area: ["巴西、南部非洲", "内陆水盆地", "伊拉蒂组与怀特希尔组"],
    text: [
      "大西洋两岸相似岩层中出现了中龙化石，成为大陆曾经相连的经典线索。",
      "细长的颌部排列着许多纤细的牙齿，可能用于捕捉小型水生动物。厚实的肋骨也与水中生活相适应。",
    ],
    spec: {
      年代: [283, 273],
      地层: "伊拉蒂组与怀特希尔组",
      保存类型: "骨骼及印模",
      古生态: "内陆水盆地",
      形态: "长尾、细吻和密集长齿",
    },
    profile: {
      辨识要点: "长尾、细吻和密集长齿",
      地质时期: "二叠纪",
      保存方式: "骨骼及印模",
    },
    photos: [[0, "标本", "骨骼标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Mesosaurus", "https://en.wikipedia.org/wiki/Mesosaurus"],
    ],
  }),
  fossil({
    id: "coelophysis",
    name: "鲍氏腔骨龙",
    aliases: ["腔骨龙", "Coelophysis"],
    en: "Coelophysis bauri",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("三叠纪/Triassic"),
      epoch: rank("晚三叠世/Late Triassic"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|蜥臀目/Saurischia|腔骨龙科/Coelophysidae|腔骨龙属/Coelophysis|鲍氏腔骨龙/Coelophysis bauri",
      ),
    },
    area: ["美国", "季节性河流平原", "钦利组幽灵牧场骨层"],
    text: [
      "新墨西哥州幽灵牧场的一处骨层，保存了大量大小不同的腔骨龙。",
      "轻巧的身体由两条后肢支撑，长尾帮助平衡。骨层中个体密集，既可能有行为原因，也可能与水流搬运有关。",
    ],
    spec: {
      年代: [215, 208],
      地层: "钦利组幽灵牧场骨层",
      保存类型: "骨骼集中埋藏",
      古生态: "季节性河流平原",
      形态: "头骨狭长，四肢细，长尾",
    },
    profile: {
      辨识要点: "头骨狭长，四肢细，长尾",
      地质时期: "三叠纪",
      保存方式: "骨骼集中埋藏",
    },
    photos: [[0, "标本", "装架骨骼"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Coelophysis", "https://en.wikipedia.org/wiki/Coelophysis"],
    ],
  }),
  fossil({
    id: "ichthyosaurus",
    name: "普通鱼龙",
    aliases: ["鱼龙", "Ichthyosaurus"],
    en: "Ichthyosaurus communis",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("侏罗纪/Jurassic"),
      epoch: rank("早侏罗世/Early Jurassic"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|鱼龙目/Ichthyosauria|鱼龙科/Ichthyosauridae|鱼龙属/Ichthyosaurus|普通鱼龙/Ichthyosaurus communis",
      ),
    },
    area: ["英国", "浅海陆棚", "莱阿斯群"],
    text: [
      "流线形轮廓像现代海豚，鳍肢中却保留了陆生脊椎动物的骨骼布局。",
      "鳍肢内排列着许多短小骨块。眼眶内的巩膜环则是认识其视觉系统的重要材料。",
    ],
    spec: {
      年代: [200, 193],
      地层: "莱阿斯群",
      保存类型: "骨骼与关节相连的鳍肢",
      古生态: "浅海陆棚",
      形态: "大眼眶、尖长吻与桨状肢体",
    },
    profile: {
      辨识要点: "大眼眶、尖长吻与桨状肢体",
      地质时期: "侏罗纪",
      保存方式: "骨骼与关节相连的鳍肢",
    },
    photos: [[0, "标本", "鱼龙骨骼"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      [
        "文献索引 · Ichthyosaurus",
        "https://en.wikipedia.org/wiki/Ichthyosaurus",
      ],
    ],
  }),
  fossil({
    id: "archaeopteryx",
    name: "西门子始祖鸟",
    aliases: ["始祖鸟", "Archaeopteryx"],
    en: "Archaeopteryx siemensii",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("侏罗纪/Jurassic"),
      epoch: rank("晚侏罗世/Late Jurassic"),
      ...bio(
        chord +
          "|鸟纲/Aves|始祖鸟目/Archaeopterygiformes|始祖鸟科/Archaeopterygidae|始祖鸟属/Archaeopteryx|西门子始祖鸟/Archaeopteryx siemensii",
      ),
    },
    area: ["德国", "岛屿和潟湖", "索伦霍芬地区细粒石灰岩"],
    text: [
      "柏林标本的翅羽和尾羽像细密的刻线，向骨架两侧展开。",
      "始祖鸟的不同标本应划成几个种仍有分歧。这里按柏林标本常见的独立种处理，年代采用属级近似窗口。",
    ],
    spec: {
      年代: [151, 148.5],
      地层: "索伦霍芬地区细粒石灰岩",
      保存类型: "骨骼与羽毛印痕",
      古生态: "岛屿和潟湖",
      形态: "长骨质尾、带爪前肢和飞羽",
    },
    profile: {
      辨识要点: "长骨质尾、带爪前肢和飞羽",
      地质时期: "侏罗纪",
      保存方式: "骨骼与羽毛印痕",
    },
    photos: [[0, "标本", "柏林标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      [
        "文献索引 · Archaeopteryx",
        "https://en.wikipedia.org/wiki/Archaeopteryx",
      ],
    ],
  }),
  fossil({
    id: "diplodocus",
    name: "卡氏梁龙",
    aliases: ["梁龙", "Diplodocus"],
    en: "Diplodocus carnegii",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("侏罗纪/Jurassic"),
      epoch: rank("晚侏罗世/Late Jurassic"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|蜥臀目/Saurischia|梁龙科/Diplodocidae|梁龙属/Diplodocus|卡氏梁龙/Diplodocus carnegii",
      ),
    },
    area: ["美国", "河流泛滥平原", "莫里森组"],
    text: [
      "在庞大的躯干两端，颈椎和尾椎延伸出两条截然不同的长弧。",
      "梁龙头骨相对很小，牙齿集中于颌前端。标本翻模被送到多个国家，让同一副骨架的轮廓出现在许多博物馆。",
    ],
    spec: {
      年代: [152, 149],
      地层: "莫里森组",
      保存类型: "骨骼实体",
      古生态: "河流泛滥平原",
      形态: "长颈、鞭状尾与前置钉状牙",
    },
    profile: {
      辨识要点: "长颈、鞭状尾与前置钉状牙",
      地质时期: "侏罗纪",
      保存方式: "骨骼实体",
    },
    photos: [[0, "标本", "卡内基博物馆装架"]],
    refs: [
      [
        "美国国家公园管理局 · 莫里森组",
        "https://www.nps.gov/dino/learn/nature/morrison-formation.htm",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Diplodocus", "https://en.wikipedia.org/wiki/Diplodocus"],
    ],
  }),
  fossil({
    id: "stegosaurus",
    name: "狭脸剑龙",
    aliases: ["剑龙", "Stegosaurus"],
    en: "Stegosaurus stenops",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("侏罗纪/Jurassic"),
      epoch: rank("晚侏罗世/Late Jurassic"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|鸟臀目/Ornithischia|剑龙科/Stegosauridae|剑龙属/Stegosaurus|狭脸剑龙/Stegosaurus stenops",
      ),
    },
    area: ["美国", "低地泛滥平原", "莫里森组"],
    text: [
      "从颈部到尾根，大小不同的骨板交错排开，组成剑龙独特的背部轮廓。",
      "骨板在皮肤内形成，内部可见血管通道。展示、物种识别和热交换都是研究者讨论过的功能。",
    ],
    spec: {
      年代: [155, 150],
      地层: "莫里森组",
      保存类型: "骨架、骨板与尾刺",
      古生态: "低地泛滥平原",
      形态: "背部高耸骨板，尾端成对长刺",
    },
    profile: {
      辨识要点: "背部高耸骨板，尾端成对长刺",
      地质时期: "侏罗纪",
      保存方式: "骨架、骨板与尾刺",
    },
    photos: [[0, "标本", "苏菲骨架"]],
    refs: [
      [
        "美国国家公园管理局 · 莫里森组",
        "https://www.nps.gov/dino/learn/nature/morrison-formation.htm",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Stegosaurus", "https://en.wikipedia.org/wiki/Stegosaurus"],
    ],
  }),
  fossil({
    id: "triceratops",
    name: "皱褶三角龙",
    aliases: ["三角龙", "Triceratops"],
    en: "Triceratops horridus",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("白垩纪/Cretaceous"),
      epoch: rank("晚白垩世/Late Cretaceous"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|鸟臀目/Ornithischia|角龙科/Ceratopsidae|三角龙属/Triceratops|皱褶三角龙/Triceratops horridus",
      ),
    },
    area: ["美国", "河流沿岸林地", "地狱溪组"],
    text: [
      "一对眉角向前伸出，颅骨后缘则展开为宽大的骨质颈盾。",
      "角与颈盾会随年龄改变。颌内密集的牙齿组成齿系，持续替换磨损的咀嚼面。",
    ],
    spec: {
      年代: [68, 66],
      地层: "地狱溪组",
      保存类型: "颅骨与骨架",
      古生态: "河流沿岸林地",
      形态: "双眉角、鼻角和实心颈盾",
    },
    profile: {
      辨识要点: "双眉角、鼻角和实心颈盾",
      地质时期: "白垩纪",
      保存方式: "颅骨与骨架",
    },
    photos: [[0, "标本", "三角龙装架群"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Triceratops", "https://en.wikipedia.org/wiki/Triceratops"],
    ],
  }),
  fossil({
    id: "darwinius",
    name: "梅塞尔达尔文猴",
    aliases: ["达尔文猴", "Darwinius"],
    en: "Darwinius masillae",
    tax: {
      era: rank("新生代/Cenozoic"),
      period: rank("古近纪/Paleogene"),
      epoch: rank("始新世/Eocene"),
      ...bio(
        chord +
          "|哺乳纲/Mammalia|灵长目/Primates|兔猴科/Adapidae|达尔文猴属/Darwinius|梅塞尔达尔文猴/Darwinius masillae",
      ),
    },
    area: ["德国", "湖岸森林", "梅塞尔油页岩"],
    text: [
      "一块细密的湖相油页岩，连同骨架一起保存了毛被轮廓和最后一餐的痕迹。",
      "这件幼年个体昵称为艾达。由牙齿发育可以判断生长阶段，不能仅凭保存完整就把它认作人类直系祖先。",
    ],
    spec: {
      年代: [48, 47],
      地层: "梅塞尔油页岩",
      保存类型: "骨骼、体表轮廓与消化道残留",
      古生态: "湖岸森林",
      形态: "长尾与适于抓握的四肢",
    },
    profile: {
      辨识要点: "长尾与适于抓握的四肢",
      地质时期: "古近纪",
      保存方式: "骨骼、体表轮廓与消化道残留",
    },
    photos: [[0, "标本", "正模主板"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Darwinius", "https://en.wikipedia.org/wiki/Darwinius"],
    ],
  }),
  fossil({
    id: "megalodon",
    name: "巨齿鲨",
    aliases: ["大牙鲨", "Otodus"],
    en: "Otodus megalodon",
    tax: {
      era: rank("新生代/Cenozoic"),
      period: rank("新近纪/Neogene"),
      epoch: rank("中新世至上新世/Miocene–Pliocene"),
      ...bio(
        chord +
          "|软骨鱼纲/Chondrichthyes|鼠鲨目/Lamniformes|耳齿鲨科/Otodontidae|耳齿鲨属/Otodus|巨齿鲨/Otodus megalodon",
      ),
    },
    area: ["全球海域", "近岸至大洋", "美国卡尔弗特组等海相地层"],
    text: [
      "巨齿鲨最常留下的化石是牙齿，完整的颌部陈列通常由模型复原。",
      "软骨骨架难以完整保存。牙齿在口中的位置不同，形状也会变化，因此从单颗牙齿反推体长存在误差。",
    ],
    spec: {
      年代: [23, 3.6],
      地层: "美国卡尔弗特组等海相地层",
      保存类型: "牙齿及少量椎体",
      古生态: "近岸至大洋",
      形态: "宽大三角形牙冠，刃缘密布细锯齿",
    },
    profile: {
      辨识要点: "宽大三角形牙冠，刃缘密布细锯齿",
      地质时期: "新近纪",
      保存方式: "牙齿及少量椎体",
    },
    photos: [[0, "标本", "颌部复原模型"]],
    refs: [
      [
        "伦敦自然史博物馆 · 巨齿鲨",
        "https://www.nhm.ac.uk/discover/is-megalodon-still-alive.html",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Otodus", "https://en.wikipedia.org/wiki/Megalodon"],
    ],
  }),
  fossil({
    id: "mammoth",
    name: "真猛犸象",
    aliases: ["长毛猛犸象", "Mammuthus"],
    en: "Mammuthus primigenius",
    tax: {
      era: rank("新生代/Cenozoic"),
      period: rank("第四纪/Quaternary"),
      epoch: rank("更新世至全新世/Pleistocene–Holocene"),
      ...bio(
        chord +
          "|哺乳纲/Mammalia|长鼻目/Proboscidea|象科/Elephantidae|猛犸象属/Mammuthus|真猛犸象/Mammuthus primigenius",
      ),
    },
    area: ["欧亚大陆、北美洲", "寒冷草原", "西伯利亚更新统及北极岛屿沉积"],
    text: [
      "冻土让毛发、皮肤甚至胃内容物得以保存，补足了骨骼无法记录的生活细节。",
      "高冠臼齿有多条平行的釉质脊，适合研磨粗硬草本。少数岛屿种群一直延续到全新世。",
    ],
    spec: {
      年代: [0.4, 0.004],
      地层: "西伯利亚更新统及北极岛屿沉积",
      保存类型: "骨骼、臼齿及冻土遗体",
      古生态: "寒冷草原",
      形态: "向内弯曲的长门齿和高冠板状臼齿",
    },
    profile: {
      辨识要点: "向内弯曲的长门齿和高冠板状臼齿",
      地质时期: "第四纪",
      保存方式: "骨骼、臼齿及冻土遗体",
    },
    photos: [[0, "标本", "装架骨骼"]],
    refs: [
      [
        "史密森尼 · 猛犸象标本",
        "https://naturalhistory.si.edu/object/nmnhpaleobiology_3447777",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Mammuthus", "https://en.wikipedia.org/wiki/Woolly_mammoth"],
    ],
  }),
  fossil({
    id: "smilodon",
    name: "毁灭刃齿虎",
    aliases: ["南美刃齿虎", "Smilodon"],
    en: "Smilodon populator",
    tax: {
      era: rank("新生代/Cenozoic"),
      period: rank("第四纪/Quaternary"),
      epoch: rank("更新世/Pleistocene"),
      ...bio(
        chord +
          "|哺乳纲/Mammalia|食肉目/Carnivora|猫科/Felidae|刃齿虎属/Smilodon|毁灭刃齿虎/Smilodon populator",
      ),
    },
    area: ["南美洲", "草原与疏林", "阿根廷潘帕斯地区更新统"],
    text: [
      "刃齿虎上犬齿扁而长，前肢骨骼上也留有发达肌肉附着的痕迹。",
      "它属于猫科的剑齿虎亚科，和现代豹属的虎分属不同支系。南美种的粗壮体格尤其突出。",
    ],
    spec: {
      年代: [1, 0.01],
      地层: "阿根廷潘帕斯地区更新统",
      保存类型: "头骨、犬齿和四肢骨",
      古生态: "草原与疏林",
      形态: "上犬齿极长，前肢粗壮，尾短",
    },
    profile: {
      辨识要点: "上犬齿极长，前肢粗壮，尾短",
      地质时期: "第四纪",
      保存方式: "头骨、犬齿和四肢骨",
    },
    photos: [[0, "标本", "南美种装架"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Smilodon", "https://en.wikipedia.org/wiki/Smilodon"],
    ],
  }),
  fossil({
    id: "dickinsonia",
    name: "狄更逊水母",
    aliases: ["狄更逊虫", "Dickinsonia"],
    en: "Dickinsonia costata",
    tax: {
      era: rank("新元古代/Neoproterozoic"),
      period: rank("埃迪卡拉纪/Ediacaran"),
      epoch: rank("晚埃迪卡拉期/Late Ediacaran"),
      ...bio(
        animal +
          "|前分节动物门/Proarticulata|双对称纲/Dipleurozoa|未定目/Unspecified|狄更逊科/Dickinsoniidae|狄更逊属/Dickinsonia|狄更逊水母/Dickinsonia costata",
      ),
    },
    area: ["澳大利亚弗林德斯山脉、俄罗斯白海沿岸", "浅海微生物席海底", "埃迪卡拉砂岩"],
    text: [
      "寒武纪生命大爆发前夜的软体扁平生物，体表如绗缝被面般左右错位排列着规则肋条。",
      "尽管中文惯称“水母”，它并无现代水母的伞盖与触手。2018 年在化石有机膜中检出胆固醇类分子，为将其归入早期动物界提供了关键化学证据。",
    ],
    spec: {
      年代: [560, 550],
      地层: "埃迪卡拉段砂岩与白海黏土层",
      保存类型: "砂岩底面软体印痕",
      古生态: "匍匐于浅海微生物席表面吸收营养",
      形态: "椭圆形扁平体，沿中轴呈滑移对称分节",
    },
    profile: {
      辨识要点: "椭圆形绗缝状体节，呈左右错位滑移对称",
      地质时期: "埃迪卡拉纪",
      保存方式: "砂岩底面软体印痕",
    },
    similar: ["opabinia", "trilobite"],
    photos: [[0, "标本", "砂岩上的狄更逊水母印痕"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Dickinsonia", "https://en.wikipedia.org/wiki/Dickinsonia"],
    ],
  }),
  fossil({
    id: "ammonite",
    name: "普通指菊石",
    aliases: ["菊石", "指菊石", "Dactylioceras"],
    en: "Dactylioceras commune",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("侏罗纪/Jurassic"),
      epoch: rank("早侏罗世/Early Jurassic"),
      ...bio(
        animal +
          "|软体动物门/Mollusca|头足纲/Cephalopoda|菊石目/Ammonitida|指菊石科/Dactylioceratidae|指菊石属/Dactylioceras|普通指菊石/Dactylioceras commune",
      ),
    },
    area: ["英国约克郡、德国霍尔茨马登、全球中生代海相地层", "浅海陆棚水体", "早侏罗统惠特比页岩"],
    text: [
      "紧密盘卷的平面螺旋壳上布满细密分叉肋纹，是中生代海洋最具代表性的标准化石之一。",
      "菊石演化迅速、分布广泛，不同种属的壳形与复杂缝合线能把海相地层年代精确标定到百万年级，并在白垩纪末大灭绝中彻底退出历史舞台。",
    ],
    spec: {
      年代: [183, 174],
      地层: "惠特比泥岩组（托阿尔阶）",
      保存类型: "钙化或黄铁矿化外壳实体",
      古生态: "中上层浅海游泳捕食小型无脊椎动物",
      形态: "外卷平面螺旋壳，壳面具密集分叉放射肋",
    },
    profile: {
      辨识要点: "平面紧密螺旋壳与细密分叉放射肋",
      地质时期: "侏罗纪",
      保存方式: "外壳实体化石",
    },
    similar: ["ichthyosaurus", "trilobite"],
    photos: [[0, "标本", "早侏罗世指菊石螺旋壳标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Dactylioceras", "https://en.wikipedia.org/wiki/Dactylioceras"],
    ],
  }),
  fossil({
    id: "tiktaalik",
    name: "玫瑰提塔利克鱼",
    aliases: ["提塔利克鱼", "鱼足动物", "Tiktaalik"],
    en: "Tiktaalik roseae",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("泥盆纪/Devonian"),
      epoch: rank("晚泥盆世/Late Devonian"),
      ...bio(
        chord +
          "|肉鳍鱼纲/Sarcopterygii|希望螈目/Elpistostegalia|希望螈科/Elpistostegidae|提塔利克鱼属/Tiktaalik|玫瑰提塔利克鱼/Tiktaalik roseae",
      ),
    },
    area: ["加拿大努纳武特埃尔斯米尔岛", "热带浅水河道与泛滥平原", "弗拉姆组砂岩"],
    text: [
      "既有鱼类的鳃、鳞片与鳍条，又长出可独立转动的颈部和带腕关节的胸鳍，定格了脊椎动物从水走向陆地的关键瞬间。",
      "扁平如鳄鱼的头骨与头顶双眼便于它在泥盆纪浅水中探头呼吸并伏击猎物，强壮胸鳍则能支撑身体在泥滩或浅滩移动。",
    ],
    spec: {
      年代: [375, 375],
      地层: "弗拉姆组（Fram Formation）",
      保存类型: "三维保存头骨、肩带与胸鳍骨骼",
      古生态: "低氧浅水河漫滩捕食者",
      形态: "扁平三角头骨、活动颈部与含腕骨结构的肉质胸鳍",
    },
    profile: {
      辨识要点: "鱼鳍中出现腕关节与可转动颈部的过渡形态",
      地质时期: "泥盆纪",
      保存方式: "三维骨骼化石",
    },
    similar: ["dunkleosteus", "mesosaurus"],
    photos: [[0, "标本", "玫瑰提塔利克鱼头骨与前躯复原模型"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Tiktaalik", "https://en.wikipedia.org/wiki/Tiktaalik"],
    ],
  }),
  fossil({
    id: "dimetrodon",
    name: "异齿龙",
    aliases: ["长棘龙", "二叠纪帆背兽", "Dimetrodon"],
    en: "Dimetrodon incisivum",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("二叠纪/Permian"),
      epoch: rank("早二叠世/Early Permian"),
      ...bio(
        chord +
          "|合弓纲/Synapsida|盘龙目/Pelycosauria|楔齿龙科/Sphenacodontidae|异齿龙属/Dimetrodon|异齿龙/Dimetrodon incisivum",
      ),
    },
    area: ["美国得克萨斯与俄克拉荷马、德国", "内陆河流与泛滥平原", "红层陆相沉积"],
    text: [
      "背部高耸的骨质神经棘帆极具辨识度，但它并非恐龙，而是生活在恐龙出现前约四千万年的早期合弓纲动物。",
      "上颌分化出尖锐犬齿状大牙与细密切齿，是陆地早期顶级掠食者。从系统发育来看，异齿龙与哺乳动物的亲缘关系远比与恐龙更近。",
    ],
    spec: {
      年代: [295, 272],
      地层: "得克萨斯红层（早二叠统）",
      保存类型: "较完整装架骨骼与神经棘",
      古生态: "早二叠世陆地与河岸顶级掠食者",
      形态: "极长背帆神经棘、异型分化牙齿、四肢外展",
    },
    profile: {
      辨识要点: "高大神经棘背帆与分化犬齿，属合弓纲而非恐龙",
      地质时期: "二叠纪",
      保存方式: "骨骼装架",
    },
    similar: ["mesosaurus", "stegosaurus"],
    photos: [[0, "标本", "异齿龙骨骼装架标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Dimetrodon", "https://en.wikipedia.org/wiki/Dimetrodon"],
    ],
  }),
  fossil({
    id: "lepidodendron",
    name: "鳞木",
    aliases: ["鳞皮木", "Lepidodendron"],
    en: "Lepidodendron",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("石炭纪/Carboniferous"),
      epoch: rank("晚石炭世/Late Carboniferous"),
      ...bio(
        plant +
          "|石松门/Lycopodiophyta|石松纲/Lycopodiopsida|鳞木目/Lepidodendrales|鳞木科/Lepidodendraceae|鳞木属/Lepidodendron|鳞木/Lepidodendron",
      ),
    },
    area: ["欧洲、北美洲、中国华北煤田", "热带沼泽成煤森林", "石炭系含煤页岩与砂岩"],
    text: [
      "树干表面密布斜菱形叶座印痕，宛如巨蟒鳞片，是石炭纪沼泽森林里高达三十余米的乔木状石松植物。",
      "鳞木一生只在生命末期于顶端分叉并结出孢子囊穗，随后迅速枯死倒伏在缺氧沼泽中。大量遗骸埋藏压实，构成了今天世界主要优质煤层的重要原料。",
    ],
    spec: {
      年代: [359, 299],
      地层: "石炭系含煤地层",
      保存类型: "树皮叶座印痕与碳化压型化石",
      古生态: "热带淡水沼泽高大乔木，石炭纪主要成煤植物",
      形态: "直立无侧枝高大树干，表皮密布螺旋排列菱形叶座",
    },
    profile: {
      辨识要点: "螺旋排列的菱形鳞片状叶座印痕",
      地质时期: "石炭纪",
      保存方式: "树皮印痕与压型",
    },
    similar: ["meganeura"],
    photos: [[0, "插图", "石炭纪鳞木复原形态与树干特征"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Lepidodendron", "https://en.wikipedia.org/wiki/Lepidodendron"],
    ],
  }),
  fossil({
    id: "crinoid",
    name: "细柄海百合",
    aliases: ["海百合化石", "Seirocrinus"],
    en: "Seirocrinus subangularis",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("侏罗纪/Jurassic"),
      epoch: rank("早侏罗世/Early Jurassic"),
      ...bio(
        animal +
          "|棘皮动物门/Echinodermata|海百合纲/Crinoidea|等节海百合目/Isocrinida|五角海百合科/Pentacrinitidae|细柄海百合属/Seirocrinus|细柄海百合/Seirocrinus subangularis",
      ),
    },
    area: ["德国霍尔茨马登、英国多塞特", "早侏罗世开阔表层海", "波西多尼亚页岩"],
    text: [
      "如盛放百合般的羽状腕冠连接着长达数米的细长茎干，实则是与海星、海胆同门的棘皮动物。",
      "早侏罗世的细柄海百合常成群附着在漂浮的远古沉木上随洋流漂泊，当沉木吸水坠入缺氧海底泥浆时，整片壮观的群体得以完整保存成巨幅化石板。",
    ],
    spec: {
      年代: [183, 174],
      地层: "波西多尼亚油页岩（Posidonia Shale）",
      保存类型: "钙化与黄铁矿化群体骨骼大板",
      古生态: "附着于漂浮沉木的滤食性海洋棘皮动物",
      形态: "细长五角星横截面茎节与繁茂分叉羽状腕冠",
    },
    profile: {
      辨识要点: "长茎干与繁茂羽状腕冠，属海洋棘皮动物而非植物",
      地质时期: "侏罗纪",
      保存方式: "群体骨骼大板",
    },
    similar: ["ammonite", "ichthyosaurus"],
    photos: [[0, "标本", "早侏罗世细柄海百合群体化石大板"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Seirocrinus", "https://en.wikipedia.org/wiki/Seirocrinus"],
    ],
  }),
  fossil({
    id: "sinosauropteryx",
    name: "中华龙鸟",
    aliases: ["原始中华龙鸟", "Sinosauropteryx"],
    en: "Sinosauropteryx prima",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("白垩纪/Cretaceous"),
      epoch: rank("早白垩世/Early Cretaceous"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|蜥臀目/Saurischia|美颌龙科/Compsognathidae|中华龙鸟属/Sinosauropteryx|中华龙鸟/Sinosauropteryx prima",
      ),
    },
    area: ["中国辽宁北票四合屯", "早白垩世湖泊岸边森林", "义县组火山凝灰质页岩"],
    text: [
      "人类首次在非鸟恐龙化石中发现的原始丝状羽毛印痕，尾巴极长，并保留着清晰的深浅环纹。",
      "通过电镜分析化石中的黑素体，古生物学家复原出它曾拥有红褐色背部、浅色腹部与类似浣熊的环纹长尾，成为恐龙向鸟类演化的里程碑式证据。",
    ],
    spec: {
      年代: [125, 122],
      地层: "义县组（热河生物群）",
      保存类型: "近完整压型骨骼及原始丝状羽毛印痕",
      古生态: "陆地敏捷小型肉食恐龙，捕食蜥蜴与小型哺乳动物",
      形态: "前肢短小、超长尾巴，脊背与尾部覆盖丝状绒羽",
    },
    profile: {
      辨识要点: "首只确证带丝状羽毛的非鸟恐龙，具红白环纹长尾",
      地质时期: "白垩纪",
      保存方式: "压型骨骼与羽毛印痕",
    },
    similar: ["archaeopteryx", "coelophysis"],
    photos: [[0, "标本", "保存丝状羽毛与环纹尾痕的中华龙鸟化石"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      [
        "文献索引 · Sinosauropteryx",
        "https://en.wikipedia.org/wiki/Sinosauropteryx",
      ],
    ],
  }),
  fossil({
    id: "pteranodon",
    name: "无齿翼龙",
    aliases: ["长头无齿翼龙", "Pteranodon"],
    en: "Pteranodon longiceps",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("白垩纪/Cretaceous"),
      epoch: rank("晚白垩世/Late Cretaceous"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|翼龙目/Pterosauria|无齿翼龙科/Pteranodontidae|无齿翼龙属/Pteranodon|无齿翼龙/Pteranodon longiceps",
      ),
    },
    area: ["美国堪萨斯、南达科他与怀俄明", "晚白垩世西部内陆海道上空", "尼奥布拉拉白垩层"],
    text: [
      "脑后向后斜伸的标志性骨质头冠与细长无齿的尖喙构成剪影，展翼超过六米。",
      "翼龙属于与恐龙并列的飞行爬行动物而非恐龙。无齿翼龙高度适应远海滑翔，常在内陆海道上空借助上升气流巡航并俯冲捕食表层鱼类。",
    ],
    spec: {
      年代: [86, 84.5],
      地层: "尼奥布拉拉组（Niobrara Formation）",
      保存类型: "中空轻质骨骼与头骨标本",
      古生态: "远海滑翔食鱼性大型飞行爬行动物",
      形态: "极长无齿尖喙、后伸头冠、极度延长的第四指翼骨",
    },
    profile: {
      辨识要点: "后伸骨质头冠与细长无齿尖喙，展翼达 6–7 米",
      地质时期: "白垩纪",
      保存方式: "中空轻质骨骼",
    },
    similar: ["archaeopteryx", "rex"],
    photos: [[0, "标本", "无齿翼龙展翼装架标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Pteranodon", "https://en.wikipedia.org/wiki/Pteranodon"],
    ],
  }),
  fossil({
    id: "mosasaurus",
    name: "霍夫曼沧龙",
    aliases: ["沧龙", "莫萨龙", "Mosasaurus"],
    en: "Mosasaurus hoffmannii",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("白垩纪/Cretaceous"),
      epoch: rank("晚白垩世/Late Cretaceous"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|有鳞目/Squamata|沧龙科/Mosasauridae|沧龙属/Mosasaurus|霍夫曼沧龙/Mosasaurus hoffmannii",
      ),
    },
    area: ["荷兰马斯特里赫特、比利时、北美与摩洛哥", "晚白垩世浅海与远洋", "马斯特里赫特阶白垩层"],
    text: [
      "体长可达十余米的晚白垩世海洋终极掠食者，腭部还长有第二排倒钩状翼骨齿，牢牢锁住挣扎的猎物。",
      "18 世纪在荷兰默兹河畔发现的沧龙头骨促使居维叶确立了“物种灭绝”概念。它并非恐龙，而是与现代巨蜥和蛇类亲缘极近的巨型海生有鳞类。",
    ],
    spec: {
      年代: [72, 66],
      地层: "马斯特里赫特组白垩岩",
      保存类型: "完整头骨、锥形牙齿与脊椎骨骼",
      古生态: "白垩纪末期全球海洋顶级掠食者",
      形态: "双排齿强壮颌骨、桨状四肢与侧扁推进尾",
    },
    profile: {
      辨识要点: "强壮颌骨配腭部翼骨齿，属海生有鳞类而非恐龙",
      地质时期: "白垩纪",
      保存方式: "骨骼与头骨化石",
    },
    similar: ["ichthyosaurus", "megalodon"],
    photos: [[0, "标本", "霍夫曼沧龙完整骨骼装架"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Mosasaurus", "https://en.wikipedia.org/wiki/Mosasaurus"],
    ],
  }),
  fossil({
    id: "glossopteris",
    name: "舌羊齿",
    aliases: ["舌羊齿属", "Glossopteris"],
    en: "Glossopteris",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("二叠纪/Permian"),
      epoch: rank("二叠纪中晚期/Middle–Late Permian"),
      ...bio(
        plant +
          "|种子蕨门/Pteridospermatophyta|舌羊齿纲/Glossopteridopsida|舌羊齿目/Glossopteridales|舌羊齿科/Glossopteridaceae|舌羊齿属/Glossopteris|舌羊齿/Glossopteris",
      ),
    },
    area: ["南极洲、澳大利亚、印度、南非、南美洲", "高纬度温凉湿地与沼泽", "冈瓦纳含煤岩系"],
    text: [
      "宽大如舌的叶片具粗壮中脉与细密网状侧脉，广泛埋藏在今天相隔万里重洋的五大南半球板块中。",
      "舌羊齿的种子厚重，无法跨越大洋飘散。它在南美、非洲、印度、澳洲与南极洲的同步出现，成为魏格纳提出“大陆漂移学说”与冈瓦纳古陆存在最有力的古生物铁证之一。",
    ],
    spec: {
      年代: [299, 252],
      地层: "冈瓦纳超级大陆二叠系含煤地层",
      保存类型: "叶片碳化压型与印痕化石",
      古生态: "高纬度温凉湿地落叶乔木，二叠纪南方主要成煤植物",
      形态: "舌状至披针形单叶，具明显中脉及网状结脉",
    },
    profile: {
      辨识要点: "舌状叶片配粗中脉与网状脉，大陆漂移关键证据",
      地质时期: "二叠纪",
      保存方式: "叶片压型与印痕",
    },
    similar: ["lepidodendron", "mesosaurus"],
    photos: [[0, "标本", "二叠纪舌羊齿叶片印痕化石"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Glossopteris", "https://en.wikipedia.org/wiki/Glossopteris"],
    ],
  }),
  fossil({
    id: "amber",
    name: "波罗的海琥珀",
    aliases: ["琥珀", "树脂化石", "Baltic Amber"],
    en: "Baltic Amber (Succinite)",
    tax: {
      era: rank("新生代/Cenozoic"),
      period: rank("古近纪/Paleogene"),
      epoch: rank("始新世/Eocene"),
      ...bio(
        plant +
          "|裸子植物门/Pinophyta|松柏纲/Pinopsida|松柏目/Pinales|金松科/Sciadopityaceae|古琥珀树属/Succinifera|波罗的海琥珀/Succinite",
      ),
    },
    area: ["波罗的海沿岸（波兰、立陶宛、加里宁格勒）", "始新世暖温带针叶林", "桑比亚半岛蓝土层"],
    text: [
      "蜜黄至金橙色的透明化石树脂在紫外光下泛着柔和微光，常将四千万年前的蚊蝇、花瓣与蛛丝封存在立体瞬间里。",
      "远古松柏类树木渗出的树脂经历数千万年埋藏聚合与挥发失水，硬化为稳定的有机高分子化石。它是古生物学中唯一能以近乎三维原貌保存微小生物纤毛与气管的特异埋藏介质。",
    ],
    spec: {
      年代: [44, 40],
      地层: "始新统海绿石蓝土层（Blue Earth）",
      保存类型: "石化天然树脂（常含三维生物包裹体）",
      古生态: "始新世北欧湿润松柏森林分泌物，记录微型森林生态",
      形态: "蜜黄至褐红透明或半透明块体，轻质温润、摩擦带静电",
    },
    profile: {
      辨识要点: "轻质透明化石树脂，可三维封存昆虫与植物包裹体",
      地质时期: "古近纪",
      保存方式: "石化树脂包裹",
    },
    similar: ["lepidodendron", "darwinius"],
    photos: [[0, "标本", "蜜黄色波罗的海琥珀原石标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Baltic amber", "https://en.wikipedia.org/wiki/Baltic_amber"],
    ],
  }),
  fossil({
    id: "plesiosaurus",
    name: "长颈蛇颈龙",
    aliases: ["蛇颈龙", "Plesiosaurus"],
    en: "Plesiosaurus dolichodeirus",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("侏罗纪/Jurassic"),
      epoch: rank("早侏罗世/Early Jurassic"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|蛇颈龙目/Plesiosauria|蛇颈龙科/Plesiosauridae|蛇颈龙属/Plesiosaurus|长颈蛇颈龙/Plesiosaurus dolichodeirus",
      ),
    },
    area: ["英国多塞特莱姆里吉斯", "早侏罗世陆棚浅海", "蓝里阿斯泥灰岩"],
    text: [
      "细长如蛇的颈部顶着小巧头骨，宽扁身躯两侧伸出两对近乎等长的翼状巨鳍，宛如在海中“飞翔”。",
      "1823 年由著名化石猎人玛丽·安宁发现首个完整骨架，成为最早被科学命名的大型海生爬行动物之一。它以四鳍交替拍打推进，专门潜近鱼群与菊石捕食。",
    ],
    spec: {
      年代: [199, 175],
      地层: "蓝里阿斯组（Blue Lias）",
      保存类型: "完整关节相连骨骼板",
      古生态: "早侏罗世浅海四鳍水下飞行捕食者",
      形态: "小头、超长颈椎、宽阔桶状躯干与两对等长桨鳍",
    },
    profile: {
      辨识要点: "超长颈部与两对近等长水下翼状桨鳍",
      地质时期: "侏罗纪",
      保存方式: "完整骨骼化石",
    },
    similar: ["ichthyosaurus", "mosasaurus"],
    photos: [[0, "标本", "伦敦自然史博物馆藏长颈蛇颈龙完整骨架"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Plesiosaurus", "https://en.wikipedia.org/wiki/Plesiosaurus"],
    ],
  }),
  fossil({
    id: "velociraptor",
    name: "蒙古伶盗龙",
    aliases: ["伶盗龙", "迅猛龙", "Velociraptor"],
    en: "Velociraptor mongoliensis",
    tax: {
      era: rank("中生代/Mesozoic"),
      period: rank("白垩纪/Cretaceous"),
      epoch: rank("晚白垩世/Late Cretaceous"),
      ...bio(
        chord +
          "|爬行纲/Reptilia|蜥臀目/Saurischia|驰龙科/Dromaeosauridae|伶盗龙属/Velociraptor|蒙古伶盗龙/Velociraptor mongoliensis",
      ),
    },
    area: ["蒙古国戈壁沙漠、中国内蒙古", "晚白垩世干旱沙丘与绿洲", "德加多克塔组红砂岩"],
    text: [
      "真实体型仅如大型火鸡般高挑轻盈，后足第二趾高翘着镰刀状利爪，前臂尺骨留有确凿的羽茎瘤痕迹。",
      "影视作品常将其放大成两米巨兽，实际上成年蒙古伶盗龙全长约两米（其中大半是硬直平衡尾），体表披羽，蒙古著名的“格斗恐龙”标本定格了它与原角龙搏斗瞬间被沙暴掩埋的一幕。",
    ],
    spec: {
      年代: [75, 71],
      地层: "德加多克塔组（Djadokhta Formation）",
      保存类型: "三维保存头骨与完整骨骼",
      古生态: "沙漠绿洲敏捷披羽小型肉食恐龙",
      形态: "狭长微翘吻部、尺骨羽茎瘤、后足镰刀状第二趾爪",
    },
    profile: {
      辨识要点: "火鸡级轻盈体型、后足镰刀爪与前臂羽茎瘤",
      地质时期: "白垩纪",
      保存方式: "三维完整骨骼",
    },
    similar: ["sinosauropteryx", "rex"],
    photos: [[0, "标本", "蒙古伶盗龙完整骨骼装架"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Velociraptor", "https://en.wikipedia.org/wiki/Velociraptor"],
    ],
  }),
  fossil({
    id: "paraceratherium",
    name: "巨犀",
    aliases: ["准噶尔巨犀", "印支巨犀", "Paraceratherium"],
    en: "Paraceratherium",
    tax: {
      era: rank("新生代/Cenozoic"),
      period: rank("古近纪/Paleogene"),
      epoch: rank("渐新世/Oligocene"),
      ...bio(
        chord +
          "|哺乳纲/Mammalia|奇蹄目/Perissodactyla|巨犀科/Paraceratheriidae|巨犀属/Paraceratherium|巨犀/Paraceratherium",
      ),
    },
    area: ["中国新疆与甘肃、蒙古、哈萨克斯坦、巴基斯坦", "渐新世开阔疏林与河谷", "亚洲陆相渐新统红层"],
    text: [
      "肩高近五米、体重可达十五至二十吨，是地球生命史上已知体型最庞大的陆生哺乳动物。",
      "巨犀虽与现代犀牛同属奇蹄目，鼻端却不长角，反而演化出修长颈项与下垂上唇，像远古巨型长颈鹿般采食高大树冠嫩叶，是渐新世亚洲大陆最具代表性的巨兽。",
    ],
    spec: {
      年代: [34, 23],
      地层: "亚洲渐新统陆相碎屑岩",
      保存类型: "巨型头骨、颈椎与柱状四肢骨",
      古生态: "渐新世亚洲疏林树冠层巨型植食哺乳动物",
      形态: "无鼻角长头骨、修长颈部与粗壮柱状三趾四肢",
    },
    profile: {
      辨识要点: "史上最大陆生哺乳动物，无角长颈、肩高近 5 米",
      地质时期: "古近纪",
      保存方式: "巨型骨骼装架",
    },
    similar: ["mammoth", "diplodocus"],
    photos: [[0, "标本", "巨犀完整装架骨骼标本"]],
    refs: [
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      [
        "文献索引 · Paraceratherium",
        "https://en.wikipedia.org/wiki/Paraceratherium",
      ],
    ],
  }),
  fossil({
    id: "hallucigenia",
    name: "怪诞虫",
    aliases: ["微网虫近亲", "Hallucigenia"],
    en: "Hallucigenia sparsa",
    tax: {
      era: rank("古生代/Paleozoic"),
      period: rank("寒武纪/Cambrian"),
      epoch: rank("苗岭世/Miaolingian"),
      ...bio(
        animal +
          "|叶足动物门/Lobopodia|异虫纲/Xenusia|怪诞虫目/Hallucigeniida|怪诞虫科/Hallucigeniidae|怪诞虫属/Hallucigenia|怪诞虫/Hallucigenia sparsa",
      ),
    },
    area: ["加拿大伯吉斯页岩、中国云南澄江", "寒武纪海底泥面", "伯吉斯页岩"],
    text: [
      "细小如火柴棍的躯干背负成对尖锐长刺、腹面长着柔软爪足，最初竟被古生物学家上下倒置、头尾颠倒地复原了十余年。",
      "直到在中国云南澄江发现亲缘物种并结合高倍电镜观察到一对微眼与口环，人类才真正看清它的正反面；它与现代有爪动物（天鹅绒虫）和节肢动物的起源密切相关。",
    ],
    spec: {
      年代: [508, 505],
      地层: "伯吉斯页岩（Burgess Shale）",
      保存类型: "碳质软体压型与背刺标本",
      古生态: "寒武纪海底爬行食腐或摄食海绵的小型叶足动物",
      形态: "体长仅 1–5 厘米，背部成对防御长刺，腹面具带爪软足",
    },
    profile: {
      辨识要点: "背生七对尖锐防御长刺、腹具柔软叶足，曾被上下颠倒复原",
      地质时期: "寒武纪",
      保存方式: "碳质软体压型",
    },
    similar: ["opabinia", "anomalocaris"],
    photos: [[0, "标本", "史密森尼藏怪诞虫化石标本"]],
    refs: [
      [
        "皇家安大略博物馆 · 怪诞虫",
        "https://burgess-shale.rom.on.ca/fossils/hallucigenia-sparsa/",
      ],
      ["国际地层委员会 · 年代表", "https://stratigraphy.org/chart"],
      ["文献索引 · Hallucigenia", "https://en.wikipedia.org/wiki/Hallucigenia"],
    ],
  }),
];
