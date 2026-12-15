import type { Channel, Entry } from "../types/naturalia";
import {
  byId,
  hasLocalParent,
  isSubspecies,
  unique,
} from "../data";
import {
  browse,
  isSpecies,
  titleOf,
  toEntries,
} from "../services/naturaliaApi";
import { useTask, useExtra } from "../services/hooks";
import { GlobeTree, Pager, Loading, NodeLinks } from "../components/Global";
import { useContext, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutGrid, List, X, ListTree } from "lucide-react";
import { entries, matches, pathOf, rankKey, dossier } from "../data";
import {
  displayChannels,
  globalRoots,
  channels,
  domains,
  dangers,
  status,
} from "../data/channels";
import { Card, Finder, Heading, Shelf, Badge } from "../components/common";
import { Tree } from "../components/Tree";
export default function Explore({ fav = false }: { fav?: boolean }) {
  const tree = useRef<HTMLElement>(null);
  const { saved } = useContext(Shelf);
  const [p, set] = useSearchParams(),
    [drawer, show] = useState(false);
  const get = (k: string) => p.get(k) || "";
  function put(k: string, v: string) {
    const n = new URLSearchParams(p);
    if (k !== "batch" && k !== "view") n.delete("batch");
    if (k !== "page" && k !== "view") n.delete("page");
    if (["domain", "channel", "tax", "q"].includes(k)) n.delete("node");
    if (k === "q") n.delete("tax");
    if (k === "tax") n.delete("q");
    if (k === "domain") n.delete("channel");
    if (["channel", "domain"].includes(k)) n.delete("tax");
    if (v) n.set(k, v);
    else n.delete(k);
    set(n);
    if (k === "page" || k === "batch") window.scrollTo(0, 0);
  }

  const node = /^\d+$/.test(get("node")) ? Number(get("node")) : 0,
    q = get("q"),
    page = Math.max(1, parseInt(get("page")) || 1);
  const taxMatches = get("tax")
    ? entries.filter((e) =>
        pathOf(e).some(([k, r]) => rankKey(k, r) === get("tax")),
      )
    : [];
  const earth =
    get("domain") === "earth" ||
    ["minerals-rocks", "fossils"].includes(get("channel")) ||
    /^(category|series|group|variety|era|period|epoch)~/.test(get("tax")) ||
    (taxMatches.length > 0 && taxMatches.every((e) => e.domain === "earth"));
  const extra = useExtra(
    !fav && (earth || q) ? (earth ? get("channel") || "earth" : "query") : "",
  );
  const pool = fav
    ? saved.map((id) => byId[id]).filter(Boolean)
    : unique([...entries, ...(extra.data?.items || [])]);

  const base = pool.filter(
    (e) =>
      (!get("domain") || get("domain") === e.domain) &&
      (!get("channel") || get("channel") === e.channel),
  );
  const tax = get("tax"),
    list = get("view") === "table";

  const roots = Object.hasOwn(globalRoots, get("channel"))
    ? globalRoots[get("channel") as Channel]
    : undefined;
  const enabled = !fav && !earth && !!(node || tax || q);
  const web = useTask(
    enabled ? JSON.stringify([node, tax, q, page]) : "",
    () => browse({ node, tax, q, page }),
    350,
  );
  const remote = web.data;
  const groups =
    remote && !remote.root ? remote.rows.filter((t) => !isSpecies(t)) : [];
  const available = toEntries(remote?.rows || []);
  const passes = (e: Entry) =>
    (!get("domain") || get("domain") === e.domain) &&
    (!get("channel") || get("channel") === e.channel) &&
    (!get("iucn") || get("iucn") === e.conservationStatus.iucn) &&
    (!get("danger") ||
      (e.kind !== "online" && get("danger") === e.safetyWarning.level)) &&
    (!get("area") || e.distribution.regions.includes(get("area"))) &&
    (!get("habitat") || e.distribution.habitat.includes(get("habitat"))) &&
    (!get("sub") || e.subspeciesIds.length > 0);
  const local =
    page === 1
      ? base.filter(
          (e) =>
            (!node
              ? matches(e, q)
              : remote?.root &&
                e.domain !== "earth" &&
                pathOf(e).some(([, r]) => r.latin === remote.root?.name)) &&
            (!tax || pathOf(e).some(([k, r]) => rankKey(k, r) === tax)),
        )
      : [];
  const showAllSub =
    fav || !!get("suball") || !!q || !!tax || !!node;
  const unfiltered = unique([...local, ...available]).filter(passes);
  const foldedCount = showAllSub
    ? 0
    : unfiltered.filter(hasLocalParent).length;
  const combined = showAllSub
    ? unfiltered
    : unfiltered.filter((e) => !hasLocalParent(e));
  const localPage = Math.min(
    Math.max(1, Math.ceil(combined.length / 72)),
    Math.max(1, parseInt(get("batch")) || 1),
  );
  const results = combined.slice((localPage - 1) * 72, localPage * 72);
  function select(k: string, title: string, options: string[][]) {
    return (
      <select
        aria-label={title}
        value={get(k)}
        onChange={(ev) => put(k, ev.target.value)}
      >
        <option value="">{title}</option>
        {options.map(([v, label]) => (
          <option value={v} key={v}>
            {label}
          </option>
        ))}
      </select>
    );
  }
  function fields(k: "regions" | "habitat") {
    return [...new Set(pool.flatMap((e) => e.distribution[k]))].map((v) => [
      v,
      v,
    ]);
  }
  return (
    <section className="wrap section">
      <Heading
        title={fav ? "我的收藏" : "图鉴浏览"}
        en={fav ? "My Collection" : "Taxonomy Atlas"}
      />
      <div className="browser">
        {drawer && (
          <button
            aria-label="关闭抽屉"
            className="scrim"
            onClick={() => show(false)}
          />
        )}
        <aside
          ref={tree}
          onClick={(ev) => {
            if ((ev.target as HTMLElement).closest("a")) show(false);
          }}
          className={drawer ? "drawer" : ""}
        >
          <div className="flex items-center justify-between mb-3">
            <h3>科学分类树</h3>
            <button
              className="mobile"
              aria-label="关闭"
              onClick={() => show(false)}
            >
              <X />
            </button>
          </div>
          <button className="all" onClick={() => put("tax", "")}>
            {fav ? "收藏分类" : "本地分类"}　{base.length}
          </button>
          {!fav && !earth && (
            <GlobeTree
              key={remote?.root?.id || node}
              root={remote?.root}
              children={remote?.children || []}
              total={remote?.childTotal || 0}
            />
          )}
          <Tree pool={base} active={tax} choose={(v) => put("tax", v)} />

          <button className="btn solid mobile mt-5" onClick={() => show(false)}>
            查看 {results.length} 条结果
          </button>
        </aside>
        <div className="min-w-0">
          <Finder
            key={get("q")}
            initial={get("q")}
            submit={(v) => put("q", v)}
          />
          <div className="filters">
            {select(
              "domain",
              "全部领域",
              Object.entries(domains).map(([k, [zh]]) => [k, zh]),
            )}
            {select(
              "channel",
              "全部频道",
              Object.entries(channels)
                .filter(([, c]) => !get("domain") || c[0] === get("domain"))
                .map(([k, v]) => [k, v[1]]),
            )}
            {select(
              "iucn",
              "保护等级",
              Object.entries(status).map(([k, v]) => [k, k + " " + v]),
            )}
            {select("habitat", "栖息环境", fields("habitat"))}
            {select("danger", "安全级别", Object.entries(dangers))}
            {select("area", "分布区域", fields("regions"))}
          </div>
          <div className="flex gap-4 flex-wrap items-center">
            <label>
              <input
                type="checkbox"
                checked={!!get("sub")}
                onChange={(ev) => put("sub", ev.target.checked ? "1" : "")}
              />{" "}
              仅含亚种对比
            </label>
            {!fav && (
              <label>
                <input
                  type="checkbox"
                  checked={!!get("suball")}
                  onChange={(ev) =>
                    put("suball", ev.target.checked ? "1" : "")
                  }
                />{" "}
                显示亚种
              </label>
            )}
            {tax && (
              <button
                className="tag flex items-center"
                onClick={() => put("tax", "")}
              >
                {tax.split("~")[1]}
                <X size={13} />
              </button>
            )}
            <button
              className="link"
              onClick={() => {
                set({});
                tree.current?.scrollTo({ top: 0 });
              }}
            >
              重置筛选
            </button>
          </div>
          {!fav && roots && !q && !tax && (
            <div className="apiHint flex gap-4 flex-wrap">
              本地精编 · {base.length} 条
              {roots.map(([id, name]) => (
                <Link className="link" key={id} to={"/explore?node=" + id}>
                  探索全球{name} →
                </Link>
              ))}
            </div>
          )}
          {extra.data?.failed && (
            <button className="link" onClick={extra.retry}>
              扩展包加载失败，点此重试
            </button>
          )}
          {web.loading && <Loading />}
          {web.error && (
            <div className="apiHint" role="status">
              暂未取得在线分类。可继续浏览本地馆藏。{" "}
              <button className="link" onClick={web.retry}>
                重试
              </button>{" "}
              <Link to="/explore">返回图鉴</Link>
            </div>
          )}
          {remote && (
            <div className="apiHint">
              {remote.partial && (
                <button className="link block" onClick={web.retry}>
                  下属物种加载失败，暂仅显示直接下级。点击重试
                </button>
              )}
              全球检索 ·{" "}
              {remote.root
                ? titleOf(remote.root) + " · 物种与亚种"
                : "名称匹配"}{" "}
              · {remote.total} 条{remote.total === 0 ? "，未找到更多记录" : ""}
              {!!groups.length && <NodeLinks nodes={groups} />}
              {remote.root && !!remote.children.length && (
                <details>
                  <summary>下级分类（{remote.childTotal}）</summary>
                  <NodeLinks nodes={remote.children} />
                </details>
              )}
              {remote.total > 24 && (
                <Pager
                  page={page}
                  total={remote.total}
                  choose={(i) => put("page", String(i))}
                />
              )}
            </div>
          )}
          <div className="results">
            <button className="btn mobile" onClick={() => show(true)}>
              <ListTree size={18} />
              分类树
            </button>
            <span>
              {enabled ? "本页合并后" : "共"} {combined.length} 条
              {foldedCount > 0 && (
                <small>（已折叠 {foldedCount} 个亚种）</small>
              )}
            </span>
            <button
              aria-label="画册视图"
              aria-pressed={!list}
              className="square ml-auto"
              onClick={() => put("view", "")}
            >
              <LayoutGrid size={17} />
            </button>
            <button
              aria-label="索引表视图"
              aria-pressed={list}
              className="square"
              onClick={() => put("view", "table")}
            >
              <List size={18} />
            </button>
          </div>
          {combined.length > 72 && (
            <Pager
              size={72}
              page={localPage}
              total={combined.length}
              choose={(v) => put("batch", String(v))}
            />
          )}{" "}
          {!results.length &&
          (web.loading || groups.length > 0) ? null : !results.length ? (
            <div className="empty">
              {fav && !saved.length
                ? "还没有收藏，点击词条上的书签即可保存。"
                : "没有匹配的馆藏，试试减少筛选条件。"}
              <Link to="/explore" className="link block mt-4">
                浏览全部图鉴
              </Link>
            </div>
          ) : list ? (
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {["名称", "学名 / 化学式", "频道", "辨识要点", "保护"].map(
                      (k) => (
                        <th key={k}>{k}</th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {results.map((e) => (
                    <tr key={e.id}>
                      <td>
                        <Link className="link" to={dossier(e)}>
                          {e.nameZh}
                        </Link>
                        {e.subspeciesIds.length > 0 && (
                          <small>（含 {e.subspeciesIds.length} 亚种）</small>
                        )}
                        {isSubspecies(e) && <small>（亚种）</small>}
                      </td>
                      <td>
                        <i>{e.scientificName}</i>
                      </td>
                      <td>{displayChannels[e.channel][1]}</td>
                      <td>
                        {e.comparisonProfile.辨识要点 ||
                          e.comparisonProfile.分类 ||
                          "—"}
                      </td>
                      <td>
                        <Badge e={e} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="cards">
              {results.map((e) => (
                <Card key={e.id} e={e} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
