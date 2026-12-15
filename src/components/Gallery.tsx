import { useRef, useState, useEffect, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ScanEye,
  EyeOff,
  Maximize2,
  X,
} from "lucide-react";
import type { Entry, Plate } from "../types/naturalia";
import { SpecimenImage } from "./common";
function Original({ plate, name }: { plate: Plate; name: string }) {
  const [src, setSrc] = useState(plate.originalUrl || plate.url);
  const [zoom, setZoom] = useState(false);
  const [ready, setReady] = useState(false);
  const well = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = well.current;
    if (box && zoom)
      box.scrollTo(
        (box.scrollWidth - box.clientWidth) / 2,
        (box.scrollHeight - box.clientHeight) / 2,
      );
  }, [zoom]);
  return (
    <div className="photo-well" ref={well}>
      {src && !ready && <p role="status">正在加载原图…</p>}
      {src ? (
        <button
          hidden={!ready}
          aria-label={zoom ? "还原图片" : "放大图片"}
          aria-pressed={zoom}
          onClick={() => setZoom(!zoom)}
        >
          <img
            src={src}
            alt={name + " · " + plate.caption}
            onLoad={({ currentTarget: img }) => {
              setReady(true);
              img.style.setProperty(
                "--ratio",
                String(img.naturalWidth / img.naturalHeight),
              );
            }}
            onError={() => setSrc(src === plate.url ? "" : plate.url)}
          />
        </button>
      ) : (
        <p role="status">图片暂时无法加载</p>
      )}
    </div>
  );
}
export function Gallery({ e }: { e: Entry }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [n, set] = useState(0),
    [show, toggle] = useState(false),
    [selected, pick] = useState(0),
    start = useRef(0);
  const plate = e.gallery[n] ?? e.gallery[0],
    marks = plate.annotations || [],
    count = e.gallery.length;
  const move = useCallback(
    (i: number) => {
      set((i + count) % count);
      pick(0);
    },
    [count],
  );
  useEffect(() => {
    function key(ev: KeyboardEvent) {
      if (
        ev.defaultPrevented ||
        ev.altKey ||
        ev.ctrlKey ||
        ev.metaKey ||
        ev.shiftKey
      )
        return;
      const el = ev.target;
      if (
        el instanceof HTMLElement &&
        (el.isContentEditable ||
          el.closest('input,textarea,select,[role="textbox"],.scroll'))
      )
        return;
      if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
      ev.preventDefault();
      move(n + (ev.key === "ArrowRight" ? 1 : -1));
    }
    if (count > 1) window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [n, count, move]);
  useEffect(() => {
    const bar = thumbs.current;
    const active = bar?.children[n];
    if (!bar || !active) return;
    const { left, right } = active.getBoundingClientRect(),
      bounds = bar.getBoundingClientRect();
    if (left < bounds.left) bar.scrollLeft += left - bounds.left;
    else if (right > bounds.right) bar.scrollLeft += right - bounds.right;
  }, [n, count]);
  const c = plate.credit;
  const credit = c && (
    <a className="credit" href={c.url} target="_blank" rel="noreferrer">
      图源 · {c.by} /{" "}
      {c.url.includes("inaturalist.org")
        ? "iNaturalist"
        : c.url.includes("wikimedia.org")
          ? "Wikimedia Commons · WebP 转码"
          : "原始记录"}{" "}
      · {c.license} ↗
    </a>
  );
  const arrows = count > 1 && (
    <>
      <button className="prev" aria-label="上一张" onClick={() => move(n - 1)}>
        <ChevronLeft />
      </button>
      <button className="next" aria-label="下一张" onClick={() => move(n + 1)}>
        <ChevronRight />
      </button>
    </>
  );
  return (
    <div className="gallery">
      <div
        className="stage"
        onTouchStart={(ev) => (start.current = ev.touches[0].clientX)}
        onTouchEnd={(ev) => {
          const d = ev.changedTouches[0].clientX - start.current;
          if (Math.abs(d) > 50) move(n - Math.sign(d));
        }}
      >
        <SpecimenImage e={e} plate={plate} key={plate.url + n} eager>
          {show &&
            marks.map((m, i) => (
              <button
                className="pin"
                key={i}
                aria-label={m.label}
                aria-pressed={selected === i}
                onClick={() => pick(i)}
                style={{ left: m.x + "%", top: m.y + "%" }}
              >
                {i + 1}
              </button>
            ))}
        </SpecimenImage>
        {marks.length > 0 && (
          <button
            aria-label={show ? "隐藏辨识标注" : "显示辨识标注"}
            className="switch"
            aria-pressed={show}
            onClick={() => toggle(!show)}
          >
            {show ? <EyeOff size={16} /> : <ScanEye size={16} />}
            <span>{show ? "隐藏" : "显示"}辨识标注</span>
          </button>
        )}
        {arrows}
      </div>
      <div className="caption" aria-live="polite">
        <span>
          {n + 1} / {count}　{plate.caption}
        </span>
        {plate.url && (
          <button
            aria-label="查看原图"
            title="查看原图"
            aria-haspopup="dialog"
            onClick={() => {
              setOpen(true);
              dialog.current?.showModal();
            }}
          >
            <Maximize2 size={16} />
          </button>
        )}
      </div>
      {show && marks.length > 0 && (
        <div className="annotation">
          <div className="chips">
            {marks.map((m, i) => (
              <button
                key={i}
                aria-pressed={selected === i}
                onClick={() => pick(i)}
              >
                {i + 1}　{m.label}
              </button>
            ))}
          </div>
          <p aria-live="polite">{marks[selected].detail}</p>
        </div>
      )}
      <div className="thumbs" ref={thumbs}>
        {e.gallery.map((g, i) => (
          <button
            key={i}
            onClick={() => move(i)}
            aria-label={g.caption}
            aria-pressed={i === n}
          >
            <SpecimenImage e={e} plate={g} />
          </button>
        ))}
      </div>
      {credit}
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label={e.nameZh + " · 原图"}
        onClose={() => setOpen(false)}
        onClick={(ev) => {
          if (
            ev.target === ev.currentTarget ||
            (ev.target instanceof Element &&
              ev.target.classList.contains("photo-well"))
          )
            ev.currentTarget.close();
        }}
      >
        <button
          className="close-photo"
          aria-label="关闭灯箱"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {open && (
          <>
            <Original key={n} plate={plate} name={e.nameZh} />
            <div className="photo-info" aria-live="polite">
              <p>
                {n + 1} / {count}　{plate.caption}
              </p>
              {credit}
            </div>
            {arrows}
          </>
        )}
      </dialog>
    </div>
  );
}
