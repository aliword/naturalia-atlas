import { Link } from "react-router-dom";
import { useState } from "react";
import { Globe2, ChevronRight } from "lucide-react";
import {
  childrenOf,
  localFor,
  nodeLink,
  rankName,
  taxonLink,
  titleOf,
  type Taxon,
} from "../services/naturaliaApi";
import { useTask, useSearch } from "../services/hooks";
export function Loading({ label = "正在查询全球图鉴" }: { label?: string }) {
  return (
    <div className="wave" role="status" aria-label={label}>
      <span />
      <span />
    </div>
  );
}
export function Suggestions({ q }: { q: string }) {
  const { data, error, loading, retry } = useSearch(q);
  const rows = data?.rows.filter((t) => !localFor(t)).slice(0, 6);
  return (
    <>
      <small className="source">
        <Globe2 size={14} /> 全球分类 · iNaturalist
      </small>
      {loading ? (
        <Loading />
      ) : error ? (
        <button type="button" onClick={retry}>
          在线检索暂不可用，点击重试
        </button>
      ) : rows?.length ? (
        rows.map((t) => (
          <Link key={t.id} to={taxonLink(t)}>
            <b>{titleOf(t)}</b>
            {titleOf(t) !== t.name && <i>{t.name}</i>}
            <small>{rankName(t.rank)}</small>
          </Link>
        ))
      ) : (
        <p>{data?.rows.length ? "匹配项已收录在本地" : "没有更多在线结果"}</p>
      )}
    </>
  );
}
export function NodeLinks({ nodes }: { nodes: Taxon[] }) {
  return (
    <div className="nodeList">
      {nodes.map((t) => (
        <Link title={t.name} key={t.id} to={nodeLink(t.id)}>
          {titleOf(t)} <small>{rankName(t.rank)}</small>
          <ChevronRight size={13} />
        </Link>
      ))}
    </div>
  );
}
export function GlobeTree({
  root,
  children,
  total,
}: {
  root?: Taxon;
  children: Taxon[];
  total: number;
}) {
  const [page, set] = useState(1);
  const more = useTask(root && page > 1 ? root.id + "-" + page : "", () =>
    childrenOf(root!.id, page),
  );
  return (
    <section className="globe">
      <h4>
        <Globe2 size={16} /> 全球分类
      </h4>
      {!root ? (
        <div className="nodeList roots">
          {[
            [1, "动物界"],
            [47126, "植物界"],
            [47170, "真菌界"],
          ].map(([id, label]) => (
            <Link key={id} to={nodeLink(Number(id))}>
              {label}
              <ChevronRight size={14} />
            </Link>
          ))}
        </div>
      ) : (
        <>
          <div className="lineage">
            {root.ancestors?.map((a) => (
              <Link key={a.id} to={nodeLink(a.id)}>
                {titleOf(a)} /{" "}
              </Link>
            ))}
            <strong>{titleOf(root)}</strong>
          </div>
          <small>
            {total < 0
              ? "子分类加载失败"
              : total
                ? "直接下级 · " + total
                : "暂无更细分类"}
          </small>
          {more.loading ? (
            <Loading />
          ) : more.error ? (
            <button onClick={more.retry}>重新加载</button>
          ) : (
            <NodeLinks nodes={page === 1 ? children : more.data?.rows || []} />
          )}
          {total > 24 && <Pager page={page} total={total} choose={set} />}
        </>
      )}
    </section>
  );
}
export function Pager({
  page,
  total,
  choose,
  size = 24,
}: {
  page: number;
  total: number;
  size?: number;
  choose: (n: number) => void;
}) {
  return (
    <div className="pager">
      <button disabled={page <= 1} onClick={() => choose(page - 1)}>
        上一页
      </button>
      <small>
        {page} / {Math.ceil(total / size)}
      </small>
      <button disabled={page * size >= total} onClick={() => choose(page + 1)}>
        下一页
      </button>
    </div>
  );
}
