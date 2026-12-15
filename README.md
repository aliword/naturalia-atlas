# 万象博物志 · NATURALIA ATLAS

个人自然图鉴，包含 4 大领域、14 个频道、62 条内置记录（含 4 个传统虎亚种）和 3 组专题。

## 本地使用

Windows 双击「启动网站.cmd」。脚本先检查本机的 5173 端口是否已运行本项目，未运行时启动 Vite 并打开浏览器。首次在新电脑使用时请安装 Node.js 22.12+ 和 npm。首次安装依赖需要网络。项目开发环境已装好。终端按 Ctrl+C 可停止服务。

也可以在项目目录执行以下命令。

```powershell
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run preview
```

默认访问 http://127.0.0.1:5173/ 。开发版和预览版端口不同，浏览器收藏与对比选择按来源分别保存在 localStorage。没有云同步。进入预设对比会替换当前工作台的选择。

## 目录

- src/types/naturalia.ts 定义基础字段、类型判别和分类阶元。
- src/data/channels.ts 定义导航、颜色、专题与状态名称。14 个频道各有独立数据文件，seed.ts 提供规范化入口，index.ts 聚合并建立搜索索引。
- src/data/credits.json 记录图源与许可，sources.ts 补充评估记录与保护名录。
- src/components 包含分类树、检索、图集、标本图片、科学参数及矩阵。
- src/pages 包含首页与专题、浏览与收藏、详情、对比工作台。
- public 为静态图片和字体许可，src/style.css 为 Tailwind 主题与样式。
- tools/check.js 和 tools/edge.js 是 Playwright CLI 回归脚本。请在独立测试会话中运行，脚本会操作该会话的收藏与对比选择。

## 双引擎数据流

本地有 62 条精编记录，其中 22 条为现生生物相关馆藏、17 条为矿物和宝石、4 条为岩石、19 条为化石。数字只统计内置词条。在线检索按需查询，收藏和工作台会在本浏览器保存所选词条快照。

- 首页或图鉴浏览输入中文、英文或学名。建议框先显示本地匹配，停顿 350 毫秒后请求 [iNaturalist Taxa](https://api.inaturalist.org/v1/docs/)。对中文名和普通英文词补充自动完成结果。提交查询可浏览分页结果。
- 在「图鉴浏览」选择全球分类，或通过本地科学分类树定位一个生物阶元。直接子节点用 parent_id，物种和亚种用 taxon_id 与 rank=species,subspecies，每页 24 条。在线树保留额外阶元。示例入口有 [豹属](http://127.0.0.1:5173/explore?node=41962)、[虎](http://127.0.0.1:5173/explore?q=虎)、[狮](http://127.0.0.1:5173/entry/inat-41964)。
- src/services/naturaliaApi.ts 负责 API、适配与合并。按完整拉丁学名匹配本地，保留本地说明、锚点、物候及保护评估，另附在线图库。iNaturalist 当前接受名和传统分类不一定一致，未找到学名精确对应时不借用近缘种照片。
- 在线记录有独立的 online 类型，复用 BaseEntry、图片、展签、对比表和收藏。点进物种时并行请求分类详情、月度观测和[中文维基百科摘要](https://zh.wikipedia.org/api/rest_v1/)。直接访问只有 ID 的地址时，摘要要等待名称。排除消歧义页，中文标题未匹配学名时再查拉丁名。原文及作者历史通过词条来源链接查阅。
- 只展示注明 IUCN 的全球评估。月度观测量包含不同地区历年记录，按最高月归一化到 0–3 级，不能视作种群数量或当地物候。在线资料没有的体尺、毒性、分布与亚种信息不作推断。仅凭分类不能判断乔木、草本等生长型，未明确映射的种仍可从全球分类和搜索访问。
- API 请求使用 15 分钟内存缓存、在途共享、每页签每分钟最多 60 次 iNaturalist 请求及 429 冷却。单请求超时 9.5 秒。分页、限流和服务端收录范围决定可访问数据。网络不可用时保留本地检索，外部图片不保证离线可用。
- 搜索文字会发送给 iNaturalist，在线物种名称会发送给中文维基百科。照片从原站载入，原始许可逐图列在图集下方。中文百科文字遵循其署名与相同方式共享要求，发布时请保留来源链接。

## 批量扩展地学库

在 examples/minerals.json 和 examples/fossils.json 可查看实际数据结构。它们用现有条目演示格式，无需复制到正式库。正式包默认为空数组。

| 文件 | 记录类型 | ID 与 slug 前缀 |
| --- | --- | --- |
| public/data/minerals.json | geology 或 rock | minerals- |
| public/data/fossils.json | fossil | fossils- |

1. 让脚本输出 UTF-8 JSON 数组，每条记录的 id 与 slug 相同，使用小写英文、数字及连字符。采用适配后的完整记录结构。所有图片路径使用站内绝对路径或 HTTPS。提供已获许可的图片及出处。
2. 按 examples 示例填写 taxonomy。矿物按大类、族、系、种、变种组织，不适用的阶元用 Unspecified。岩石有独立组成和成因字段。化石按代、纪、世及生物分类组织。硬度按低到高、Ma 按早到晚填写。允许 similarSpeciesIds 指向同频道已存在的记录。
3. 运行 npm run check 做结构和引用检查，再执行 npm run build。已部署环境也可以单独更新站点根目录 data 下的 JSON，刷新页面后生效。
4. src/services/external.ts 仅在浏览对应频道、检索或直接访问扩展条目时按包加载。导入包按页显示，内置记录优先。单包内的重复 ID 或格式错误会导致该包拒载，本地内置库仍可正常浏览。内置和外部数据按 ID 区分，批量生成前请先按矿物种、变种或古生物学名去重。

## 测试脚本

tools/check.js 拦截在线分类服务验证离线回归。tools/live.js 验证在线工作台、防抖、缓存、详情补全与分页。tools/hybrid.js 实测中文与英文搜索，模拟离线和 JSON 导入。运行方式与下方 Playwright CLI 示例相同，把文件名换成对应脚本。测试依赖 5173 端口，在线测试会受第三方网络和数据变化影响。

## 添加本地精编词条

1. 在相应频道文件中依照同类记录追加对象。id 全站唯一，使用小写英文短名，也作为路由 slug。生物分类按界、门、纲、目、科、属、种、可选亚种的顺序，用竖线分隔，各级按中文名/拉丁名填写。矿物与化石参照同频道的构造示例。
2. 在 public 放入有许可的 WebP，文件名为 id 加序号，例如 blue0.webp。photos 各项依次为序号、图像类型、图注。将相同文件名去除扩展名作为 credits.json 的键。没有第二张时会显示同一张图的局部放大。首图 marks 使用原图百分比坐标，原点在左上。
3. season 包含观察地域、活动含义和 12 个 0 到 3 的月值。没有可靠季节意义的记录可以省略。profile 至少填写“辨识要点”。metric 使用同一标签和单位才会绘制跨词条长度条。similar 和 sub 引用其他记录的 id。refs 填写来源标题和链接。
4. 执行 npm run build 并在图鉴浏览中查找新增记录，检查图片与分类。新增记录自动进入树、频道计数和搜索。

## 资料边界

- 分类是这批馆藏覆盖的路径。网站频道用于导览，不能等同于严格的系统发育分支。虎采用传统地理亚种名称，EN 表示种级评估，参见 [IUCN 猫科专家组](https://www.catsg.org/living-species-tiger)。NA 表示本站未列该项评估或不适用。
- 体尺为概略范围，物候、观察难度为教学示意，化石年代为近似窗口。参考链接见各条目。部分内容来自百科汇编，尚未逐项经过专业审稿。不能用于食用、医疗、采集或保护执法判断。
- 首页、领域插图及红托竹荪使用 AI 示意图。其余词条图来自 Wikimedia Commons，部分为历史图版，具体作者、许可及来源见图集下方及 [图片署名](public/credits.html)。原有图片许可继续适用。
- 本地精编记录的保护信息和物候不会自动联网更新。更新时请核对 IUCN 评估时间和中国最新名录。

## 发布

将 dist 目录内部所有内容上传到支持单页应用的静态托管服务根目录。使用 BrowserRouter，需将未命中的页面请求重写至 /index.html。内附 _redirects 可用于支持该格式的主机。Nginx 可在 location / 中设置 try_files $uri $uri/ /index.html; 。不要双击 dist/index.html 运行。现有版本没有绑定域名或公开发布。

## 性能与资源维护

静态资源已随源码提供，常规开发、校验和打包只用 Node.js。以下脚本仅在更新资源时手动运行。Windows 可使用 Python 3.10+ 及其启动器，其他平台将命令里的 `py -3` 换成 `python3`。

- 新增或替换图片后运行 `py -3 tools/optimize-images.py`。需提前用 `py -3 -m pip install Pillow` 安装 Pillow。脚本检查 public 根目录的 WebP，超过 180 KiB 或长边超过 1500 像素时，尝试以质量 82、长边上限 1500 像素重新编码。至少节省 5% 才替换，原件按 SHA-256 备份至 cache/original-webp。随源码保留 tools/optimized-webp.json 可避免重复有损编码。public/thumbs 为长边不超过 480 像素的缩略图，列表和图集缩略图加载失败时自动回退到大图。
- 新增中文标题后可运行 `py -3 tools/subset-fonts.py`，需先执行 `npm ci` 和 `py -3 -m pip install fonttools brotli`。脚本从本地 Noto Serif SC 700 生成 src/fonts 下的首页及图鉴 WOFF2 子集。在线数据与扩展包中的其他字形由系统衬线字体补足，许可见 public/font-license.txt。
- 修改资源后执行 `npm run check` 和 `npm run build`，将 dist 完整发布。更新时建议保留上一版本哈希资源一段时间，以便已打开的页面继续加载路由分块。
- 收藏、对比共享 `naturalia:entry:*` 在线及扩展包快照。启动及清单变化时回收两份清单均未引用的快照。禁用浏览器存储时，仍能在当前页面会话内使用收藏和对比。

## 浏览器回归

启动 5173 端口后，在装有 Chrome 的本机执行。

```powershell
New-Item -ItemType Directory -Force output/playwright
npx --yes --package @playwright/cli playwright-cli -s=atlascheck open http://127.0.0.1:5173 --browser chrome
npx --yes --package @playwright/cli playwright-cli -s=atlascheck run-code --filename=tools/check.js
npx --yes --package @playwright/cli playwright-cli -s=atlascheck run-code --filename=tools/edge.js
npx --yes --package @playwright/cli playwright-cli -s=atlascheck close
```

