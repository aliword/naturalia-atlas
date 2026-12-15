import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Entry } from "../types/naturalia";
import { dossier } from "../data";
import { Badge, SpecimenImage } from "./common";
import { Difficulty } from "./Science";

function specificValue(e: Entry, key: string) {
  const fields: Record<string, string | number | [number, number]> =
    e.specifics;
  if (!Object.hasOwn(fields, key)) return "—";
  const value = fields[key];
  return Array.isArray(value)
    ? value.join("–") + (key === "年代" ? " Ma" : "")
    : value;
}

export function Matrix({ items }: { items: Entry[] }) {
  const [differences, setDifferences] = useState(false);
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = scroll.current;
    if (!box) return;
    const update = () =>
      box.classList.toggle(
        "more-right",
        box.scrollLeft + box.clientWidth < box.scrollWidth - 1,
      );
    const observer = new ResizeObserver(update);
    observer.observe(box);
    observer.observe(box.querySelector("table")!);
    box.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      box.removeEventListener("scroll", update);
    };
  }, [items.length]);
  if (items.length < 2)
    return <p className="empty">请选择 2 至 4 个词条开始对比。</p>;
  const labels = [
    ...new Set(items.flatMap((e) => Object.keys(e.comparisonProfile))),
  ];
  const nums = items.every(
    (e) =>
      e.metric &&
      e.metric.label === items[0].metric?.label &&
      e.metric.unit === items[0].metric?.unit,
  );
  const max = Math.max(1, ...items.map((e) => e.metric?.value || 0));
  const specs = [...new Set(items.flatMap((e) => Object.keys(e.specifics)))];

  function row(
    label: string,
    read: (e: Entry) => string | number,
    render?: (e: Entry) => ReactNode,
  ) {
    const values = items.map(read);
    const keyPoint = label === "辨识要点";
    if (differences && !keyPoint && values.every((v) => v === values[0]))
      return null;
    return (
      <tr key={label} className={keyPoint ? "keyrow" : undefined}>
        <th scope="row">{label}</th>
        {items.map((e, i) => (
          <td key={e.id}>{render ? render(e) : values[i]}</td>
        ))}
      </tr>
    );
  }
  return (
    <>
      <label className="diff-toggle">
        <input
          type="checkbox"
          role="switch"
          checked={differences}
          onChange={(ev) => setDifferences(ev.target.checked)}
        />
        仅看差异项
      </label>
      <div
        className="scroll"
        ref={scroll}
        role="region"
        tabIndex={0}
        aria-label="词条对比，可横向滚动"
      >
        <table className="matrix">
          <thead>
            <tr>
              <th scope="col">对比维度</th>
              {items.map((e) => (
                <th key={e.id} scope="col">
                  <Link to={dossier(e)}>
                    <SpecimenImage e={e} />
                    <h3>{e.nameZh}</h3>
                    <i>{e.scientificName}</i>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {nums && (
              <tr>
                <th scope="row">{items[0].metric!.label}</th>
                {items.map(({ id, metric: m }) => (
                  <td key={id}>
                    {m!.value} {m!.unit}
                    <div className="track">
                      <span style={{ width: (m!.value / max) * 100 + "%" }} />
                    </div>
                  </td>
                ))}
              </tr>
            )}
            {labels.map((k) => row(k, (e) => e.comparisonProfile[k] || "—"))}
            {row(
              "分布区域",
              (e) => e.distribution.regions.join("、") || "未提供",
            )}
            {row(
              "保护评估",
              ({ conservationStatus: c }) =>
                [c.iucn, c.scope, c.note].join("|"),
              (e) => (
                <>
                  {e.conservationStatus.iucn === "NA" ? (
                    "未列评估"
                  ) : (
                    <Badge e={e} />
                  )}{" "}
                  {e.conservationStatus.note}
                </>
              ),
            )}
            {specs
              .filter((k) => !labels.includes(k))
              .map((k) =>
                row(
                  k,
                  (e) => specificValue(e, k),
                  k === "观察难度"
                    ? (e) =>
                        e.kind === "bird" ? (
                          <Difficulty value={e.specifics.观察难度} />
                        ) : (
                          "—"
                        )
                    : undefined,
                ),
              )}
          </tbody>
        </table>
      </div>
    </>
  );
}
