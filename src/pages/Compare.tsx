import { useSearch, useExtra, useTask, persistEntry } from "../services/hooks";
import {
  toEntries,
  getTaxon,
  mapInatToNaturaliaEntry,
} from "../services/naturaliaApi";
import { Loading } from "../components/Global";
import { unique, compareGroup } from "../data";
import { useContext, useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { X } from "lucide-react";
import { byId, entries, comparison, matches } from "../data";
import { displayChannels, features } from "../data/channels";
import { Matrix } from "../components/Matrix";
import { Shelf, Heading } from "../components/common";
export default function Compare() {
  const { ids, set } = useContext(Shelf),
    [p, params] = useSearchParams(),
    [q, search] = useState("");
  const preset = p.get("ids");
  useEffect(() => {
    if (preset) {
      const picked = [...new Set(preset.split(","))].filter((id) =>
        Object.hasOwn(byId, id),
      );
      set(
        picked
          .filter(
            (id) => compareGroup(byId[id]) === compareGroup(byId[picked[0]]),
          )
          .slice(0, 4),
      );
      params({}, { replace: true });
      search("");
    }
  }, [preset]);
  const enrich = useTask(
    ids
      .filter(
        (id) =>
          byId[id]?.kind === "online" &&
          !Object.hasOwn(byId[id].taxonomy, "kingdom"),
      )
      .join(","),
    async () => {
      await Promise.all(
        ids.map(async (id) => {
          const e = byId[id];
          if (e.kind !== "online" || "kingdom" in e.taxonomy) return;
          const t = await getTaxon(e.online.taxonId);
          if (byId[id] === e) {
            byId[id] = mapInatToNaturaliaEntry(t);
            persistEntry(id);
          }
        }),
      );
    },
  );
  const web = useSearch(q),
    extra = useExtra(q.trim() ? "query" : "");
  const online = toEntries(web.data?.rows || []);
  const items = ids.map((id) => byId[id]),
    options = unique([
      ...entries,
      ...(extra.data?.items || []),
      ...online,
    ]).filter(
      (e) =>
        !ids.includes(e.id) &&
        (!items.length || compareGroup(items[0]) === compareGroup(e)) &&
        (online.includes(e) || matches(e, q)),
    );
  return (
    <section className="wrap section">
      <Heading title="对比工作台" en="Compare">
        <button
          className="link"
          onClick={() => {
            set([]);
            search("");
          }}
        >
          清空选择
        </button>
      </Heading>
      <p>选择 2 至 4 个同类词条。首个词条决定可比范围，选择会保存在本机。</p>
      <div className="chips">
        {features.map((f) => (
          <Link
            className="btn"
            key={f.title}
            to={comparison(f.ids)}
            aria-current={
              ids.length === f.ids.length &&
              f.ids.every((id) => ids.includes(id))
                ? "true"
                : undefined
            }
          >
            {f.title}
          </Link>
        ))}
      </div>
      <div className="panel bench mb-6">
        <div className="chips">
          {items.map((e) => (
            <button
              key={e.id}
              className="btn solid"
              onClick={() => set(ids.filter((x) => x !== e.id))}
            >
              {e.nameZh}
              <X size={15} />
            </button>
          ))}
          <span>{ids.length} / 4</span>
        </div>
        {ids.length < 4 && (
          <>
            <input
              className="lookup"
              placeholder="搜索可添加的词条…"
              aria-label="检索可比词条"
              value={q}
              onChange={(ev) => search(ev.target.value)}
            />
            {web.loading && <Loading />}
            {web.error && (
              <button className="link" onClick={web.retry}>
                网络不可用，重试
              </button>
            )}
            <div className="chips choices">
              {options.slice(0, 100).map((e) => (
                <button
                  key={e.id}
                  title={displayChannels[e.channel][1]}
                  onClick={() => {
                    set([...ids, e.id]);
                    search("");
                  }}
                >
                  ＋ {e.nameZh}
                </button>
              ))}
              {options.length > 100 && (
                <small>前 100 条，请输入更具体的名称。</small>
              )}
              {!options.length && !web.loading && (
                <p>
                  {q
                    ? "没有匹配项，请更换关键词。"
                    : "该类别暂时没有其他词条。请清空后选择其他类别。"}
                </p>
              )}
            </div>
          </>
        )}
      </div>
      {enrich.loading && <Loading />}
      {enrich.error && (
        <button className="link" onClick={enrich.retry}>
          在线参数加载失败，点击重试
        </button>
      )}
      <Matrix items={items} />
    </section>
  );
}
