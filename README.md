# CLCJ 2027 告知ページ

Creative Learning Conference Japan の告知ページです。[Astro](https://astro.build/) で作り、GitHub Actions で GitHub Pages に公開しています。

- 2027年版：<https://clc-japan.github.io/2027/>(原稿は `src/content/2027/`)
- サイトのトップ(<https://clc-japan.github.io/>)は最新の年の告知ページへ転送します(`src/pages/index.astro`。転送先は `src/consts.ts` の `latestYear`)

- **文章を直したい方** → [`src/content/2027/index.md`](src/content/2027/index.md) だけを編集します。手順は [編集手順書(CONTRIBUTING.md)](CONTRIBUTING.md) を見てください。
- **見た目を変えたい方** → [`src/layouts/EventLayout.astro`](src/layouts/EventLayout.astro) を編集します(HTML/CSS の知識が必要です)。

| ファイル | 役割 |
| --- | --- |
| `src/content/2027/index.md` | ページの中身(日時・会場・趣旨の要約と全文・プログラム・PeatixのURL・動画など) |
| `src/content/2027/privacy.md` | プライバシーポリシーの本文(告知ページ下部のリンクから表示) |
| `src/layouts/EventLayout.astro` | 告知ページのデザイン |
| `src/layouts/PageLayout.astro` | プライバシーポリシーなど文章だけのページのデザイン |
| `src/layouts/BaseLayout.astro` | 全ページ共通の `<head>`(メタ情報・OGP・構造化データ) |
| `src/styles/global.css` | 全ページ共通の色と基本の書式 |
| `src/content.config.ts` | 原稿の項目と、書き方のチェック内容 |
| `src/consts.ts` | サイト名・転送先の年など、サイト全体の値 |
| `src/pages/` | ページのURLの定義(トップの転送、各年のページ、404、`robots.txt`、`llms.txt`) |
| `public/favicon.ico`、`public/assets/icons/` | ファビコン(各年のページで共通) |
| `public/2027/assets/` | 2027年版の OGP画像(`og.png`)と動画 |
| `design/` | OGP画像の元データ `og.svg` とロゴ(公開はされません) |
| `astro.config.mjs` | サイト全体の設定(公開URL・サイトマップ。通常は触りません) |
| `.github/workflows/deploy.yml` | ビルドと公開の自動化 |
| `CONTRIBUTING.md` | 編集手順書 |

## 手元で動かす

Node.js 22.12 以上が必要です。

```sh
npm install
npm run dev      # http://localhost:4321/2027/ で確認しながら編集
npm run build    # 型チェック(astro check)のあと dist/ に書き出し
npm run preview  # 書き出した dist/ を確認
```

## 次の年のページを作るとき

1. `src/content/2027/` をコピーして `src/content/2028/` を作り、中身を書き換えます。
2. OGP画像や動画は `public/2028/assets/` に置きます。
3. トップの転送先を変えるときは、`src/consts.ts` の `latestYear` を書き換えます。

ページ・サイトマップ・`llms.txt` は原稿から自動で作られます。

## OGP画像の作り直し方

`design/og.svg` を直してから、PNG を書き出します(PNG を直接編集しないでください)。書体は Google Fonts から読み込むので、ネットにつないだ状態で実行します。

```sh
cd design
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars \
  --window-size=1200,630 --virtual-time-budget=8000 --screenshot=../public/2027/assets/og.png og.svg
```

文言を変えたときは、`src/content/2027/index.md` の `og_image_alt` もあわせて直してください。
