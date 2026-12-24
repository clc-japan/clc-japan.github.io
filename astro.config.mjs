// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 公開先のURL。canonical・OGP・サイトマップのURLはここから組み立てます。
  site: 'https://clc-japan.github.io',
  // src/pages/2027/privacy.astro → /2027/privacy.html のように、
  // Jekyll 時代と同じURLで出力します。
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // トップ(/)は /2027/ への転送ページなのでサイトマップに入れません。
      filter: (page) => page !== 'https://clc-japan.github.io/',
      // build.format: 'preserve' の出力に合わせて URL を直します。
      //   /2027        → /2027/            (src/pages/[year]/index.astro)
      //   /2027/privacy → /2027/privacy.html(それ以外のページ)
      serialize(item) {
        const url = new URL(item.url);
        if (!/\.[a-z]+$/.test(url.pathname) && !url.pathname.endsWith('/')) {
          url.pathname += /^\/\d{4}$/.test(url.pathname) ? '/' : '.html';
        }
        item.url = url.href;
        return item;
      },
    }),
  ],
});
