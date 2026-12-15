import type { Entry } from "../types/naturalia";
import { AudioLines } from "lucide-react";
export function Difficulty({ value }: { value: number }) {
  return (
    <span role="img" aria-label={value + " 星，满分 5 星"}>
      {"★".repeat(value)}
      {"☆".repeat(5 - value)}
    </span>
  );
}
export function Science({ e }: { e: Entry }) {
  const bird = e.kind === "bird" ? e.specifics : null,
    hard = e.kind === "geology" ? e.specifics.莫氏硬度 : null,
    time = e.kind === "fossil" ? e.specifics.年代 : null;
  const feathers = ["雄鸟", "雌鸟", "幼鸟", "繁殖羽", "非繁殖羽"] as const;
  const fields = Object.entries(e.specifics).filter(
    ([k, v]) =>
      !Array.isArray(v) &&
      !(bird && [...feathers, "鸣声", "观察难度", "居留型"].includes(k)),
  );
  return (
    <section className="panel science">
      <h3>
        {bird
          ? "鸟类观察手册"
          : hard
            ? "矿物鉴定"
            : time
              ? "地质档案"
              : e.kind === "rock"
                ? "岩石鉴定"
                : e.online
                  ? "分类与观测"
                  : "形态与生态"}
      </h3>
      {bird && (
        <>
          <div className="my-4 flex gap-3 flex-wrap items-center">
            <span className="tag">{bird.居留型}</span>
            <small>
              观察难度　
              <Difficulty value={bird.观察难度} />
            </small>
          </div>
          <div className="feathers">
            {feathers.map((k) => (
              <div key={k}>
                <strong>{k}</strong>
                <p>{bird[k]}</p>
              </div>
            ))}
          </div>
          <p className="song">
            <AudioLines size={18} /> {bird.鸣声}
          </p>
        </>
      )}
      {hard && (
        <div className="my-6">
          <b>莫氏硬度　{[...new Set(hard)].join("–")}</b>
          <div className="scale">
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                style={{
                  background:
                    "linear-gradient(to right,#78668a " +
                    Math.max(0, Math.min(1, hard[1] - i)) * 100 +
                    "%,#e8e4dc 0%)",
                  color: i + 1 <= hard[1] ? "white" : "",
                }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <div className="flex justify-between text-xs">
            <span>滑石</span>
            <span>金刚石</span>
          </div>
        </div>
      )}
      {time && (
        <div className="my-6">
          <b>约 {time.join("–")} Ma · 百万年前</b>
          <p>
            <small>代表性地层或类群的近似年代窗口</small>
          </p>
          <div className="geotime">
            <span
              style={{
                left:
                  "min(calc(100% - 4px)," +
                  Math.max(0, (540 - time[0]) / 5.4) +
                  "%)",
                width: (time[0] - time[1]) / 5.4 + "%",
              }}
            />
          </div>
          <div className="flex justify-between text-xs">
            <span>540 Ma</span>
            <span>古生代</span>
            <span>中生代</span>
            <span>今</span>
          </div>
        </div>
      )}
      <dl>
        {fields.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {e.season && (
        <div className="my-6">
          <b>年度物候 · {e.season}</b>
          <div className="scale">
            {e.phenology.map((v, i) => (
              <span
                key={i}
                title={
                  i +
                  1 +
                  "月 · " +
                  (e.online?.counts ? e.online.counts[i] + " 条观测" : v + "/3")
                }
                style={{
                  background: ["#ebe8df", "#c7d5b9", "#709270", "#234e3d"][v],
                  color: v > 1 ? "white" : "",
                }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <small>
            {e.online
              ? "1–12 月 · 颜色越深表示全球观测记录越多，受地区与采样影响，不能直接推断生物活动期。"
              : "1–12 月 · 颜色越深越常见。为地区性季节示意，实际随气候与海拔变化。"}
          </small>
        </div>
      )}
    </section>
  );
}
