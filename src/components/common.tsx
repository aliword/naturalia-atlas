import { Suggestions } from "./Global";
import { useExtra } from "../services/hooks";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ArrowRight, Bookmark, X, Leaf } from "lucide-react";
import type { Entry, Plate } from "../types/naturalia";
import {
  dossier,
  entries,
  isSubspecies,
  matches,
  parentSpeciesOf,
} from "../data";
import { status, displayChannels } from "../data/channels";
export const Shelf = createContext<{
  saved: string[];
  like: (id: string) => void;
  ids: string[];
  set: (ids: string[]) => void;
}>({ saved: [], ids: [], like: () => {}, set: () => {} });
export function SpecimenImage({
  e,
  plate = e.gallery[0],
  children,
  eager = false,
}: {
  e: Entry;
  plate?: Plate;
  children?: ReactNode;
  eager?: boolean;
}) {
  const [state, update] = useState("loading");
  const [failedThumb, setFailedThumb] = useState<string>();
  const thumb =
    !eager && plate?.thumbnailUrl !== failedThumb && plate?.thumbnailUrl;
  return (
    <div className={"spec " + (plate?.url ? state : "error")}>
      {!plate?.url || state === "error" ? (
        <div className="fallback">
          <Leaf size={58} />
          <small>{displayChannels[e.channel][1]}</small>
          <i>{e.scientificName}</i>
        </div>
      ) : (
        <>
          <img
            alt={e.nameZh + " · " + plate.caption}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            decoding="async"
            src={thumb || plate.url}
            style={{
              transform: plate.caption.startsWith("中央局部")
                ? "scale(1.7)"
                : undefined,
            }}
            onError={() => (thumb ? setFailedThumb(thumb) : update("error"))}
            onLoad={() => update("ready")}
          />
          {state === "ready" && children}
        </>
      )}
    </div>
  );
}
export function Badge({ e }: { e: Entry }) {
  const k = e.conservationStatus.iucn;
  return k === "NA" ? null : (
    <span title={e.conservationStatus.scope} className={"tag " + k}>
      {k} · {status[k]}
      {e.kind !== "online" && "subspecies" in e.taxonomy ? "（种）" : ""}
    </span>
  );
}
export function Save({ e }: { e: Entry }) {
  const { saved, like } = useContext(Shelf);
  const on = saved.includes(e.id);
  return (
    <button
      aria-label={on ? "取消收藏" : "收藏"}
      aria-pressed={on}
      className="square"
      onClick={() => like(e.id)}
    >
      <Bookmark size={18} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function Finder({
  initial = "",
  submit,
}: {
  initial?: string;
  submit?: (s: string) => void;
}) {
  const [q, change] = useState(initial),
    [open, toggle] = useState(false);
  const nav = useNavigate();
  const extra = useExtra(open && q.trim() ? "query" : "");
  const hits = [...entries, ...(extra.data?.items || [])]
    .filter((e) => matches(e, q))
    .sort((a, b) => Number(b.nameZh === q) - Number(a.nameZh === q));
  function go() {
    toggle(false);
    if (submit) submit(q.trim());
    else nav("/explore?q=" + encodeURIComponent(q.trim()));
  }
  return (
    <form
      role="search"
      className="finder"
      onSubmit={(ev) => {
        ev.preventDefault();
        go();
      }}
      onBlur={(ev) => {
        if (!ev.currentTarget.contains(ev.relatedTarget)) toggle(false);
      }}
      onKeyDown={(ev) => {
        if (ev.key === "Escape") toggle(false);
      }}
    >
      <Search size={21} />
      <input
        aria-label="检索图鉴"
        placeholder="搜索全球物种、学名、科属或特征…"
        value={q}
        onChange={(ev) => {
          change(ev.target.value);
          toggle(true);
        }}
        onFocus={() => toggle(true)}
      />
      {q && (
        <button
          type="button"
          aria-label="清空搜索"
          onClick={() => {
            change("");
            submit?.("");
          }}
        >
          <X size={18} />
        </button>
      )}
      <button className="searchGo" aria-label="搜索">
        <ArrowRight size={22} />
      </button>
      {open && q.trim() && (
        <div className="suggest">
          {hits.slice(0, 5).map((e) => (
            <Link key={e.id} to={dossier(e)}>
              <b>{e.nameZh}</b>
              <i>{e.scientificName}</i>
              <ArrowRight size={15} />
            </Link>
          ))}
          <Suggestions q={q} />
          <button>查看全部搜索结果 →</button>
        </div>
      )}
    </form>
  );
}
export function Card({ e }: { e: Entry }) {
  const parent = parentSpeciesOf(e);
  return (
    <article className="card">
      <Link to={dossier(e)}>
        <SpecimenImage e={e} />
        <div className="p-4">
          <h3>{e.nameZh}</h3>
          <i>{e.scientificName}</i>
          <div className="flex flex-wrap gap-2 mt-3">
            <span
              className="tag"
              style={{ color: displayChannels[e.channel][3] }}
            >
              {displayChannels[e.channel][1]}
            </span>
            {e.subspeciesIds.length > 0 && (
              <span className="tag">含 {e.subspeciesIds.length} 亚种</span>
            )}
            {isSubspecies(e) && (
              <span
                className="tag"
                title={parent ? "隶属物种 · " + parent.nameZh : undefined}
              >
                {parent ? parent.nameZh + " · 亚种" : "亚种"}
              </span>
            )}
            <Badge e={e} />
            {e.kind === "online" && <span className="tag">iNaturalist</span>}
            {e.safetyWarning.level !== "none" && (
              <span className="tag EN">注意安全</span>
            )}
          </div>
        </div>
      </Link>
      <Save e={e} />
    </article>
  );
}
export function Heading({
  title,
  en,
  children,
}: {
  title: string;
  en: string;
  children?: ReactNode;
}) {
  return (
    <div className="sectiontitle">
      <h2>{title}</h2>
      <i>{en}</i>
      <span />
      {children}
    </div>
  );
}
