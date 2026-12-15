import { useEffect, useState } from "react";
import { byId, entries } from "../data";
import { displayChannels } from "../data/channels";
import { extraFor } from "./external";
import { loadDetail, searchTaxa, supplement } from "./naturaliaApi";
import type { Entry } from "../types/naturalia";
// 键变更即隐藏过时结果。共享在途请求只取消订阅，避免影响其他页面。
export function useTask<T>(key: string, run: () => Promise<T>, delay = 0) {
  const [nonce, retry] = useState(0),
    token = key + "#" + nonce;
  const [state, set] = useState<{ token: string; data?: T; error?: boolean }>();
  useEffect(() => {
    if (!key) return;
    let current = true;
    const timer = setTimeout(() => {
      run()
        .then((data) => {
          if (current) set({ token, data });
        })
        .catch(() => {
          if (current) set({ token, error: true });
        });
    }, delay);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [token]);
  const result = key && state?.token === token ? state : undefined;
  return {
    data: result?.data,
    error: result?.error,
    loading: !!key && !result,
    retry: () => retry((n) => n + 1),
  };
}
export const useSearch = (q: string) =>
  useTask(q.trim(), () => searchTaxa(q.trim()), 350);
export const useExtra = (scope: string) =>
  useTask(scope, () => extraFor(scope), scope === "query" ? 350 : 0);
export function useDossier(slug: string) {
  const base = Object.hasOwn(byId, slug)
    ? byId[slug]
    : entries.find((e) => e.slug === slug);
  const id = /^inat-(\d+)$/.exec(slug)?.[1];
  const pack = /^(minerals|fossils)-/.exec(slug)?.[1];
  const task = useTask(
    id || pack || (base && base.domain !== "earth") ? slug : "",
    async () => {
      if (id) return loadDetail(Number(id));
      if (pack) {
        await extraFor(pack === "minerals" ? "minerals-rocks" : pack);
        if (!byId[slug]) throw Error("未收录");
        return byId[slug];
      }
      return supplement(base!);
    },
    base ? 150 : 0,
  );
  useEffect(() => {
    if (task.data) persistEntry(task.data.id);
  }, [task.data]);
  return { ...task, entry: task.data || base };
}

const entryPrefix = "naturalia:entry:";
type ShelfKey = "naturalia:saved" | "naturalia:compare";

function idsFor(key: ShelfKey): string[] {
  const ids: unknown = JSON.parse(localStorage.getItem(key) || "[]");
  if (!Array.isArray(ids)) return [];
  return ids.filter((id) => typeof id === "string");
}

export function readShelf(key: ShelfKey) {
  try {
    return [...new Set(idsFor(key))].filter(restoreEntry);
  } catch {
    return [];
  }
}

function restoreEntry(id: string) {
  if (Object.hasOwn(byId, id)) return true;
  if (!/^(inat-\d+|(minerals|fossils)-[a-z0-9-]+)$/.test(id)) return false;
  try {
    const e: Entry = JSON.parse(
      localStorage.getItem(entryPrefix + id) || "null",
    );
    if (
      e?.id !== id ||
      e.slug !== id ||
      !Object.hasOwn(displayChannels, e.channel) ||
      !Array.isArray(e.gallery) ||
      !e.gallery.length ||
      !e.taxonomy ||
      !e.specifics ||
      !e.conservationStatus ||
      !e.safetyWarning ||
      !e.comparisonProfile ||
      !Array.isArray(e.distribution?.regions) ||
      !Array.isArray(e.distribution?.habitat) ||
      (id.startsWith("inat-") &&
        (e.kind !== "online" || id !== "inat-" + e.online?.taxonId))
    )
      return false;
    byId[id] = e;
    return true;
  } catch {
    return false;
  }
}

// 两份清单共享同一快照。以实际持久化的清单为准，避免误删另一页签的引用。
function references() {
  return new Set([
    ...idsFor("naturalia:saved"),
    ...idsFor("naturalia:compare"),
  ]);
}

export function saveShelf(key: ShelfKey, items: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
    const missing = references();
    const stale: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const name = localStorage.key(i);
      if (
        name?.startsWith(entryPrefix) &&
        !missing.delete(name.slice(entryPrefix.length))
      ) {
        stale.push(name);
      }
    }
    stale.forEach((name) => localStorage.removeItem(name));
    // 仅序列化缺失的快照，不读取整份图库。
    missing.forEach((id) => {
      if (Object.hasOwn(byId, id)) persistEntry(id);
    });
  } catch {
    // 存储受限时仍可在当前会话中使用收藏和对比。
  }
}

export function persistEntry(id: string) {
  const entry = byId[id];
  if (!entry || entries.includes(entry)) return;
  try {
    // 详情请求可能晚于取消收藏或移出对比返回。
    if (references().has(id))
      localStorage.setItem(entryPrefix + id, JSON.stringify(entry));
  } catch {}
}
