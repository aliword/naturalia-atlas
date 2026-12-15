import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import type { Entry, Rank } from "../types/naturalia";
import { pathOf, rankKey } from "../data";
import { ranks } from "../data/channels";
export function Tree({
  pool,
  active,
  choose,
  depth = 0,
}: {
  pool: Entry[];
  active: string;
  choose: (key: string) => void;
  depth?: number;
}) {
  const groups = new Map<string, { items: Entry[]; rank: string; r: Rank }>();
  for (const e of pool) {
    const next = pathOf(e)[depth];
    if (!next) continue;
    const [rank, r] = next,
      key = rankKey(rank, r);
    if (!groups.has(key)) groups.set(key, { items: [], rank, r });
    groups.get(key)!.items.push(e);
  }
  const [open, set] = useState<Record<string, boolean>>({});
  return (
    <ul>
      {[...groups].map(([key, { items, rank, r }]) => {
        const more = items.some((e) => pathOf(e).length > depth + 1);
        const expand =
          open[key] ??
          items.some((e) =>
            pathOf(e)
              .slice(depth)
              .some(([a, b]) => rankKey(a, b) === active),
          );
        return (
          <li key={key}>
            <div className={key === active ? "selected" : ""}>
              {more ? (
                <button
                  aria-label={"展开或收起" + r.zh}
                  aria-expanded={expand}
                  onClick={() => set({ ...open, [key]: !expand })}
                >
                  {expand ? (
                    <ChevronDown size={14} />
                  ) : (
                    <ChevronRight size={14} />
                  )}
                </button>
              ) : (
                <span className="w-5" />
              )}
              <button
                title={ranks[rank] + " · " + r.latin}
                onClick={() => {
                  set({ ...open, [key]: true });
                  choose(key);
                }}
              >
                {r.zh}
                <small>{items.length}</small>
              </button>
            </div>
            {expand && more && (
              <Tree
                pool={items}
                active={active}
                choose={choose}
                depth={depth + 1}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
