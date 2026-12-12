// 管理データ（data/*.json）の読み込みと参照用ヘルパー
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const DATA_DIR = path.join(ROOT, 'data');
export const STATIC_DIR = path.join(ROOT, 'static');
export const OUT_DIR = path.join(ROOT, '_site');

function readJson(name) {
  const file = path.join(DATA_DIR, name);
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    throw new Error(`data/${name} を読み込めません: ${e.message}`);
  }
}

export function loadData() {
  const site = readJson('site.json');
  const mermaid = readJson('mermaid.json');
  const works = readJson('works.json').works ?? [];
  const layout = readJson('layout.json');

  // 環境変数 SITE_URL があれば優先（GitHub Actions で実際の公開URLを渡す）
  let siteUrl = process.env.SITE_URL || site.siteUrl || 'http://localhost:8000/';
  if (!siteUrl.endsWith('/')) siteUrl += '/';
  site.siteUrl = siteUrl;

  const workMap = new Map();
  for (const w of works) if (w && w.id && !workMap.has(w.id)) workMap.set(w.id, w);
  const platformMap = new Map((site.platforms ?? []).map((p) => [p.id, p]));

  return { site, mermaid, works, layout, workMap, platformMap };
}

/** 作品ページのサイト内パス（末尾スラッシュ付き、先頭スラッシュなし） */
export function workPath(work) {
  if (work.category === 'main' && work.series === 'mermaid') return 'mermaid/';
  return `works/${work.id}/`;
}
