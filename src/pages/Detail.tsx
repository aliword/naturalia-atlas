import { useDossier } from "../services/hooks";
import { nodeLink, rankName } from "../services/naturaliaApi";
import { compareGroup } from "../data";
import { Loading } from "../components/Global";
import { useEffect } from "react";
import { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  TriangleAlert,
  Columns2,
  ArrowUpRight,
} from "lucide-react";
import {
  byId,
  pathOf,
  rankKey,
  comparison,
  dossier,
  isSubspecies,
  parentSpeciesOf,
} from "../data";
import { displayChannels, dangers } from "../data/channels";
import { Shelf, Save, Badge, Heading } from "../components/common";
import { Gallery } from "../components/Gallery";
import { Science } from "../components/Science";
import { Matrix } from "../components/Matrix";
export default function Detail() {
  const { slug = "" } = useParams();
  const { entry: e, error, loading, retry } = useDossier(slug);
  useEffect(() => {
    if (e) document.title = e.nameZh + " · NATURALIA ATLAS";
  }, [e]);
  const { ids, set } = useContext(Shelf);
  const related = (
    e?.subspeciesIds.length
      ? e.subspeciesIds
      : e
        ? [e.id, ...e.similarSpeciesIds]
        : []
  ).filter((id) => Object.hasOwn(byId, id));
  const [chosen, pick] = useState(related.slice(0, 4)),
    [msg, say] = useState("");
  useEffect(() => {
    if (e) pick(related.slice(0, 4));
  }, [e?.id]);
  if (!e && loading)
    return (
      <section className="wrap section">
        <Loading />
      </section>
    );
  if (!e && error)
    return (
      <section className="wrap section empty">
        暂时无法读取词条。{" "}
        <button className="link" onClick={retry}>
          重新加载
        </button>
        　<Link to="/explore">浏览本地图鉴</Link>
      </section>
    );
  if (!e)
    return (
      <section className="wrap section">
        <Link to="/explore">未找到词条，返回图鉴</Link>
      </section>
    );
  const w = e.safetyWarning,
    inList = ids.includes(e.id),
    parent = parentSpeciesOf(e),
    sub = isSubspecies(e);
  function add() {
    if (!e) return;
    if (inList) {
      set(ids.filter((id) => id !== e.id));
      say("");
      return;
    }
    if (ids.length && compareGroup(byId[ids[0]]) !== compareGroup(e)) {
      say("工作台中已有其他类别。可前往调整，或以本条重新开始。");
      return;
    }
    if (ids.length === 4) {
      say("已选满 4 条，请先移除一条。");
      return;
    }
    set([...ids, e.id]);
    say("");
  }
  return (
    <article className="wrap detail">
      <div className="crumbs">
        <Link
          to={
            e.kind === "online"
              ? nodeLink(e.online.taxonId)
              : "/explore?channel=" + e.channel
          }
        >
          {displayChannels[e.channel][1]}
        </Link>
        {pathOf(e).map(([k, r]) => (
          <Link
            key={k}
            title={rankName(k) + " · " + r.latin}
            to={
              r.taxonId
                ? nodeLink(r.taxonId)
                : "/explore?" +
                  (e.domain === "earth" ? "channel=" + e.channel + "&" : "") +
                  "tax=" +
                  encodeURIComponent(rankKey(k, r))
            }
          >
            <ChevronRight size={13} />
            {r.zh}
          </Link>
        ))}
      </div>
      <div className="dossier">
        <div className="min-w-0">
          <Gallery key={e.id} e={e} />
          {loading && <small>正在补充在线资料…</small>}
          {error && (
            <button className="link mt-3" onClick={retry}>
              在线资料暂不可用，点击重试
            </button>
          )}
          {e.online?.notice && <small>{e.online.notice}</small>}
        </div>
        <section className="label panel">
          <div className="flex justify-between gap-3 items-center">
            <div className="kicker">
              {displayChannels[e.channel][2]}
              {sub ? " · SUBSPECIES" : ""}
            </div>
            <Save e={e} />
          </div>
          <h1>{e.nameZh}</h1>
          <i>{e.scientificName}</i>
          <p className="mt-2 text-sm">
            {[e.nameEn, ...e.aliases].filter(Boolean).join(" · ")}
          </p>
          {parent && (
            <p className="mt-2 text-sm">
              <small>隶属物种：</small>
              <Link className="link" to={dossier(parent)}>
                {parent.nameZh}（<i>{parent.scientificName}</i>） →
              </Link>
            </p>
          )}
          <div className="flex flex-wrap gap-2 mt-5">
            {sub && <span className="tag">亚种</span>}
            {e.subspeciesIds.length > 0 && (
              <a className="tag" href="#subspecies">
                含 {e.subspeciesIds.length} 个亚种 ↓
              </a>
            )}
            <Badge e={e} />
            {e.conservationStatus.national && (
              <span className="tag">{e.conservationStatus.national}</span>
            )}
            {e.conservationStatus.note && (
              <small>{e.conservationStatus.note}</small>
            )}
            {e.conservationStatus.scope && (
              <small>{e.conservationStatus.scope}</small>
            )}
          </div>
          {w.level !== "none" && (
            <div className={"warning " + w.level}>
              <TriangleAlert size={18} />
              <span>
                <strong>{dangers[w.level]}</strong>　{w.message}
              </span>
            </div>
          )}
          <p className="intro">{e.summary}</p>
          <dl>
            {Object.entries(e.specifics)
              .filter(([k], i) =>
                e.kind === "geology"
                  ? ["莫氏硬度", "晶系"].includes(k)
                  : e.kind === "fossil"
                    ? ["年代", "保存类型"].includes(k)
                    : i < 2,
              )
              .map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>
                    {Array.isArray(v)
                      ? [...new Set(v)].join("–") + (k === "年代" ? " Ma" : "")
                      : v}
                  </dd>
                </div>
              ))}
          </dl>
          <div className="flex gap-4 mt-6 items-center flex-wrap">
            <button className="btn solid" onClick={add}>
              <Columns2 size={17} />
              {inList ? "移出对比" : "加入对比"}
            </button>
            <Link className="link" to="/compare">
              工作台（{ids.length}） →
            </Link>
          </div>
          {msg && (
            <div role="status" className="mt-4">
              {msg}{" "}
              <button
                className="link"
                onClick={() => {
                  set([e.id]);
                  say("");
                }}
              >
                重新开始
              </button>
            </div>
          )}
        </section>
      </div>
      <div className="notes">
        <section>
          {e.domain !== "earth" && e.kind !== "online" && (
            <Link
              className="link block mb-3"
              to={"/explore?q=" + encodeURIComponent(e.scientificName)}
            >
              浏览全球分类与亚种 →
            </Link>
          )}
          <h2>{e.kind === "online" ? "资料来源" : "博物笔记"}</h2>
          {e.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {e.kind === "online" ? (
            <>
              <p>在线资料可能不完整，未标记风险不代表安全。</p>
              <Link className="link" to={nodeLink(e.online.taxonId)}>
                浏览下属分类 →
              </Link>
            </>
          ) : (
            <dl>
              {[
                ["分布区域", e.distribution.regions.join("、")],
                ["生境", e.distribution.habitat.join("、")],
                ["海拔 / 环境", e.distribution.range],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
        <Science e={e} />
      </div>
      {related.length >= 2 && (
        <section
          className="section"
          id={e.subspeciesIds.length ? "subspecies" : undefined}
        >
          <Heading
            title={e.subspeciesIds.length ? "亚种对比" : "关联对比"}
            en="Compare"
          >
            {chosen.length > 1 && (
              <Link to={comparison(chosen)}>
                在工作台打开 <ArrowUpRight size={16} />
              </Link>
            )}
          </Heading>
          <div className="chips">
            {related.map((id) => (
              <label key={id}>
                <input
                  type="checkbox"
                  checked={chosen.includes(id)}
                  disabled={chosen.length >= 4 && !chosen.includes(id)}
                  onChange={(ev) =>
                    pick(
                      ev.target.checked
                        ? [...chosen, id]
                        : chosen.filter((x) => x !== id),
                    )
                  }
                />{" "}
                {byId[id].nameZh}
              </label>
            ))}
          </div>
          <Matrix items={chosen.map((id) => byId[id])} />
        </section>
      )}
      <section className="section">
        <Heading title="参考资料" en="References" />
        {e.references.map((r) => (
          <a
            className="link block mb-3"
            key={r.url}
            href={r.url}
            target="_blank"
            rel="noreferrer"
          >
            {r.label} ↗
          </a>
        ))}
      </section>
    </article>
  );
}
