import fs from "node:fs";
const credits = JSON.parse(fs.readFileSync("src/data/credits.json", "utf8"));
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
function license(s) {
  const [prefix, kind, n, country] = s.split(" ");
  if (prefix === "CC0")
    return "https://creativecommons.org/publicdomain/zero/1.0/";
  if (prefix === "CC")
    return (
      "https://creativecommons.org/licenses/" +
      kind.toLowerCase() +
      "/" +
      n +
      "/" +
      (country ? country + "/" : "")
    );
  return "https://creativecommons.org/publicdomain/mark/1.0/";
}
const rows = Object.entries(credits)
  .map(
    ([file, c]) =>
      '<li><a href="' +
      esc(c.url) +
      '">' +
      esc(decodeURIComponent(c.url.split("File:")[1])) +
      "</a> · " +
      esc(c.by) +
      ' · <a href="' +
      license(c.license) +
      '">' +
      esc(c.license) +
      "</a> · " +
      file +
      ".webp</li>",
  )
  .join("\n");
fs.writeFileSync(
  "public/credits.html",
  '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>图片署名 · 万象博物志</title><style>body{max-width:950px;margin:5% auto;padding:18px;line-height:1.8;color:#1b362d;background:#f6f3ec;overflow-wrap:anywhere}a{color:#97432c}li{padding:10px 0;border-bottom:1px solid #dedace}</style><a href="/">返回图鉴</a><h1>图片署名</h1><p>所列图像来自 Wikimedia Commons。本站对图像进行 WebP 转码、尺寸缩放和展示裁切。相同方式共享的图像沿用所列许可。点击文件名查看来源与完整作者记录，点击许可名查看条款。封面、领域插图及红托竹荪为 AI 生成示意图。</p><ol>' +
    rows +
    "</ol></html>",
);
