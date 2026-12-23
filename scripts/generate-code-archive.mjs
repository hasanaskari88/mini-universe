import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, basename } from "node:path";

const commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const branch = process.env.GITHUB_REF_NAME || execFileSync("git", ["branch", "--show-current"], { encoding: "utf8" }).trim() || "main";
const paths = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean)
  .filter((p) => !/(^|\/)(node_modules|\.next|\.git|dist|build|coverage)\//.test(p))
  .filter((p) => !/(^|\/)\.env(?!\.example$)/.test(p))
  .filter((p) => !/\.(pem|key|p12|pfx|png|jpe?g|gif|webp|ico|woff2?|ttf|mp4|mp3|pdf|zip)$/i.test(p))
  .filter((p) => [".ts",".tsx",".js",".jsx",".mjs",".cjs",".css",".scss",".json",".md",".yml",".yaml",".toml",".sql",".html",".svg",".sh",".txt"].includes(extname(p).toLowerCase()) || basename(p) === "Dockerfile")
  .sort();

const escapeHtml = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const files = paths.map((path) => {
  const source = readFileSync(path, "utf8");
  return { path, language: extname(path).slice(1) || "text", source };
});
const payload = JSON.stringify(files).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e").replaceAll("&", "\\u0026");
const generatedAt = new Date().toISOString();
const html = `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Grisan Universe — Arsip Kode</title>
<style>
:root{color-scheme:light dark;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}*{box-sizing:border-box}body{margin:0;background:#101827;color:#e6edf7}header{position:sticky;top:0;background:#172338;border-bottom:1px solid #34445e;padding:14px 18px;z-index:2}h1{font:700 18px system-ui;margin:0 0 6px}.meta{font:12px system-ui;color:#a9bad2;overflow-wrap:anywhere}#search{margin-top:12px;width:min(100%,620px);padding:10px;border-radius:8px;border:1px solid #526783;background:#0c1422;color:#fff}main{display:grid;grid-template-columns:minmax(220px,300px) 1fr;min-height:calc(100vh - 112px)}nav{position:sticky;top:112px;height:calc(100vh - 112px);overflow:auto;border-right:1px solid #34445e;padding:12px}nav button{display:block;width:100%;text-align:left;border:0;background:transparent;color:#c8d8ef;padding:7px;border-radius:5px;cursor:pointer;font:12px ui-monospace;overflow-wrap:anywhere}nav button:hover,nav button.active{background:#263b5b;color:white}#content{padding:18px;min-width:0}.file{border:1px solid #34445e;border-radius:9px;margin:0 0 14px;overflow:hidden}.file[hidden]{display:none}.file h2{font:600 13px ui-monospace;margin:0;padding:10px 12px;background:#1a2a42;overflow-wrap:anywhere}.file .info{font:11px system-ui;color:#9db1cc;padding:5px 12px}.file pre{margin:0;padding:14px;overflow:auto;max-height:75vh;background:#0b1220;color:#d7e2f1;font:12px/1.55 ui-monospace;tab-size:2;white-space:pre}.empty{font:14px system-ui;color:#a9bad2;padding:20px}@media(max-width:760px){main{grid-template-columns:1fr}nav{position:static;height:220px;border-right:0;border-bottom:1px solid #34445e}header{position:static}}
</style></head><body>
<header><h1>Grisan Universe — Arsip Kode Lengkap</h1><div class="meta">Branch: ${escapeHtml(branch)} · Commit: ${commit} · Dibuat: ${generatedAt} · ${files.length} file teks</div><input id="search" type="search" placeholder="Cari nama file atau isi kode…"></header>
<main><nav id="tree" aria-label="Daftar file"></nav><section id="content"><p class="empty">Pilih file di daftar untuk membaca sumber lengkapnya.</p></section></main>
<script>
const files = ${payload};
const tree=document.getElementById("tree"),content=document.getElementById("content"),search=document.getElementById("search");
function render(query=""){tree.replaceChildren();for(const f of files){if(query&&!((f.path+" "+f.source).toLowerCase().includes(query.toLowerCase())))continue;const b=document.createElement("button");b.textContent=f.path;b.onclick=()=>show(f,b);tree.append(b)}}
function show(f,b){for(const x of tree.children)x.classList.remove("active");b.classList.add("active");content.replaceChildren();const card=document.createElement("article");card.className="file";const h=document.createElement("h2");h.textContent=f.path;const info=document.createElement("div");info.className="info";info.textContent=f.language+" · "+f.source.split("\n").length+" baris";const pre=document.createElement("pre"),code=document.createElement("code");code.textContent=f.source;pre.append(code);card.append(h,info,pre);content.append(card)}
search.addEventListener("input",()=>render(search.value));render();
</script></body></html>`;
mkdirSync("artifacts", { recursive: true });
writeFileSync("artifacts/grisan-universe-code-archive.html", html);
console.log(`Generated archive with ${files.length} files at commit ${commit}`);
