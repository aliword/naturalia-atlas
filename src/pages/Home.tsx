import { useState, useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, ChevronRight } from "lucide-react";
import { channels, domains } from "../data/channels";
import { entries, hasLocalParent } from "../data";
import type { Channel, Domain } from "../types/naturalia";
import { Finder, Heading } from "../components/common";
export function Home({ children }: { children: ReactNode }) {
  const anchor = useRef<HTMLDivElement>(null);
  const [nearTopics, reveal] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      reveal(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(anchor.current!);
    return () => observer.disconnect();
  }, []);
  const [chosen, pick] = useState<Domain | null>(null);
  return (
    <>
      <section className="hero">
        <div className="heroart">
          <img
            loading="eager"
            fetchPriority="high"
            src="/blue.webp"
            alt="红胁蓝尾鸲雄鸟博物插画"
          />
        </div>
        <div className="wrap inner">
          <div className="copy">
            <div className="kicker">
              <span />
              NATURALIA ATLAS
            </div>
            <h1>
              万象博物志
              <span className="seal" aria-hidden="true">
                博<br />物
              </span>
            </h1>
            <p>观万物之形，探自然之理。</p>
            <Finder />
            <div className="popular">
              <span>热门检索</span>
              {["东北虎", "红胁蓝尾鸲", "银杏", "紫水晶"].map((t) => (
                <Link key={t} to={"/explore?q=" + t}>
                  {t}
                </Link>
              ))}
            </div>
          </div>
          <Link className="plate" to="/entry/blue">
            <em>Fig. 01</em>
            <span />
            红胁蓝尾鸲<i>Tarsiger cyanurus</i>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      <section className="wrap section realms">
        <Heading title="探索自然" en="Explore Nature">
          <Link to="/explore">
            全部图鉴
            <ArrowRight size={17} />
          </Link>
        </Heading>
        <div className="domains">
          {(Object.keys(domains) as Domain[]).map((k, i) => {
            const [zh, en, color] = domains[k];
            return (
              <button
                key={k}
                className={"realm r" + i}
                style={{ color }}
                aria-pressed={chosen === k}
                aria-controls="channels"
                onClick={() => {
                  pick(chosen === k ? null : k);
                  if (chosen !== k)
                    requestAnimationFrame(() =>
                      document.querySelector(".domains")?.scrollIntoView({
                        block: "start",
                        behavior: window.matchMedia(
                          "(prefers-reduced-motion:reduce)",
                        ).matches
                          ? "instant"
                          : "smooth",
                      }),
                    );
                }}
              >
                <img loading="lazy" src={"/art" + i + ".webp"} alt="" />
                <div>
                  <h3>{zh}</h3>
                  <i>{en}</i>
                  <small>
                    {Object.values(channels).filter((c) => c[0] === k).length}{" "}
                    个频道
                  </small>
                </div>
                <span>
                  <ArrowRight size={17} />
                </span>
              </button>
            );
          })}
        </div>
        <div id="channels">
          {(Object.keys(domains) as Domain[])
            .filter((k) => !chosen || k === chosen)
            .map((k) => (
              <div key={k} className="channelGroup">
                <Link
                  to={"/explore?domain=" + k}
                  style={{ color: domains[k][2] }}
                >
                  {domains[k][0]}
                  <ChevronRight size={15} />
                </Link>
                <div>
                  {(Object.keys(channels) as Channel[])
                    .filter((c) => channels[c][0] === k)
                    .map((c) => {
                      const [, zh, en, col, Icon] = channels[c];
                      const items = entries.filter((e) => e.channel === c);
                      const subs = items.filter(hasLocalParent).length;
                      const mainCount = items.length - subs;
                      return (
                        <Link key={c} to={"/explore?channel=" + c}>
                          <Icon color={col} size={23} />
                          <div>
                            <b>{zh}</b>
                            <i>{en}</i>
                          </div>
                          <small>
                            {subs
                              ? mainCount + " 种 · " + subs + " 亚种"
                              : items.length + " 条"}
                          </small>
                        </Link>
                      );
                    })}
                </div>
              </div>
            ))}
        </div>
        {chosen && (
          <button className="btn mt-4" onClick={() => pick(null)}>
            显示全部 14 个频道
          </button>
        )}
      </section>
      <div ref={anchor}>{nearTopics && children}</div>
    </>
  );
}
