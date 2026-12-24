// /llms.txt をビルド時に作ります(AIに向けたサイトの案内)。
// ページの一覧は原稿(src/content/)から作るので、手で書き足す必要はありません。
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/consts';

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const byYearDesc = <T extends { id: string }>(a: T, b: T) => b.id.localeCompare(a.id);
  const events = (await getCollection('events')).sort(byYearDesc);
  const policies = (await getCollection('privacy')).sort(byYearDesc);

  const lines = [`# ${SITE.name}`, '', `> ${SITE.description}`, '', '## 開催回', ''];
  for (const { id, data: e } of events) {
    lines.push(`- [${e.title}](${url(`/${id}/`)}): ${e.datetime}、${e.venue}。テーマ「${e.theme_en} ${e.theme_ja}」。${e.lead}`);
  }
  lines.push('', '## その他', '');
  for (const { id, data: p } of policies) {
    lines.push(`- [${p.title}(${id})](${url(`/${id}/privacy.html`)}): ${p.description}`);
  }
  lines.push('');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
