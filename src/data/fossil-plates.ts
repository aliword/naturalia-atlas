import { make, bio, arth, chord, rank } from "./seed";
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
];
