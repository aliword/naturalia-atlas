import { readShelf, saveShelf } from "./services/hooks";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import { Shuffle, Bookmark, Menu, X } from "lucide-react";
import { entries, primaryEntries, dossier } from "./data";
import { Shelf } from "./components/common";
import { Home } from "./pages/Home";
import { Loading } from "./components/Global";
import "./style.css";

const Explore = lazy(() => import("./pages/Explore"));
const Detail = lazy(() => import("./pages/Detail"));
const Compare = lazy(() => import("./pages/Compare"));
const Topics = lazy(() => import("./pages/Topics"));
const loading = (
  <div className="wrap section" aria-busy="true">
    <Loading label="正在载入页面" />
  </div>
);
function useStore(key: "naturalia:saved" | "naturalia:compare") {
  const [items, set] = useState(() => readShelf(key));
  useEffect(() => saveShelf(key, items), [key, items]);
  return [items, set] as const;
}
const pageTitles: Record<string, string> = {
  "/explore": "图鉴浏览",
  "/topics": "专题策划",
  "/compare": "对比工作台",
  "/favorites": "我的收藏",
};
function App() {
  const [saved, save] = useStore("naturalia:saved"),
    [ids, set] = useStore("naturalia:compare"),
    [open, toggle] = useState(false);
  const loc = useLocation(),
    nav = useNavigate();
  useEffect(() => {
    toggle(false);
    window.scrollTo(0, 0);
    document.title =
      (pageTitles[loc.pathname] ||
        entries.find((e) => dossier(e) === loc.pathname)?.nameZh ||
        "万象博物志") + " · NATURALIA ATLAS";
  }, [loc.pathname]);
  function random() {
    const pool = entries.filter((e) => dossier(e) !== loc.pathname);
    nav(dossier(pool[Math.floor(Math.random() * pool.length)]));
  }
  return (
    <Shelf.Provider
      value={{
        saved,
        like: (id) =>
          save(
            saved.includes(id) ? saved.filter((x) => x !== id) : [id, ...saved],
          ),
        ids,
        set,
      }}
    >
      <header>
        <div className="wrap bar">
          <Link to="/" className="brand">
            <img src="/mark.svg" alt="" />
            <div>
              万象博物志<small>NATURALIA ATLAS</small>
            </div>
          </Link>
          <nav className={open ? "opened" : ""} onClick={() => toggle(false)}>
            <NavLink to="/">首页</NavLink>
            <NavLink to="/explore">图鉴浏览</NavLink>
            <NavLink to="/topics">专题策划</NavLink>
            <NavLink to="/compare">
              对比工作台{ids.length ? " · " + ids.length : ""}
            </NavLink>
          </nav>
          <div className="actions">
            <button onClick={random} aria-label="随机发现">
              <Shuffle size={18} />
              <span>随机发现</span>
            </button>
            <NavLink to="/favorites" aria-label="我的收藏">
              <Bookmark size={18} />
              <span>我的收藏</span>
            </NavLink>
            <button
              className="menu"
              aria-label="菜单"
              aria-expanded={open}
              onClick={() => toggle(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <Suspense fallback={loading}>
          <Routes>
            <Route
              path="/"
              element={
                <Home>
                  <Suspense fallback={loading}>
                    <Topics />
                  </Suspense>
                </Home>
              }
            />
            <Route path="/topics" element={<Topics />} />
            <Route path="/explore" element={<Explore key="all" />} />
            <Route path="/favorites" element={<Explore key="saved" fav />} />
            <Route path="/compare" element={<Compare />} />
            <Route
              path="/entry/:slug"
              element={<Detail key={loc.pathname} />}
            />
            <Route
              path="*"
              element={
                <div className="wrap section">
                  <Link to="/">没有这个页面，返回首页</Link>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <div className="wrap flex justify-between gap-4 flex-wrap">
          <Link to="/">万象博物志 · NATURALIA ATLAS</Link>
          <span>
            4 大领域　14 个频道　{primaryEntries.length} 项主馆藏（含{" "}
            {entries.length - primaryEntries.length} 个亚种，共 {entries.length}{" "}
            条）
          </span>
        </div>
        <div className="wrap mt-3">
          <a href="/credits.html">图片署名 ↗</a>　个人自然图鉴 · 封面为 AI
          绘制的示意插图。请勿凭图鉴采食或接触野生生物。
        </div>
      </footer>
    </Shelf.Provider>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter useTransitions={false}>
    <App />
  </BrowserRouter>,
);
