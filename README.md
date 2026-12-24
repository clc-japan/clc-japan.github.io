# CLCJ 2027 告知ページ

Creative Learning Conference Japan の告知ページです。GitHub Pages で公開しています。

- 2027年版：<https://clc-japan.github.io/2027/>(`2027/` フォルダ)
- サイトのトップ(<https://clc-japan.github.io/>)は 2027年版へ転送します(`index.html`)

- **文章を直したい方** → [`2027/index.md`](2027/index.md) だけを編集します。手順は [編集手順書(CONTRIBUTING.md)](CONTRIBUTING.md) を見てください。
- **見た目を変えたい方** → [`_layouts/default.html`](_layouts/default.html) を編集します(HTML/CSS の知識が必要です)。

| ファイル | 役割 |
| --- | --- |
| `2027/index.md` | ページの中身(日時・会場・趣旨の要約と全文・プログラム・PeatixのURL・動画など) |
| `_layouts/default.html` | ページのデザイン |
| `2027/privacy.md` | プライバシーポリシーの本文(告知ページ下部のリンクから表示) |
| `_layouts/page.html` | プライバシーポリシーなど文章だけのページのデザイン |
| `index.html` | サイトのトップから 2027年版への転送 |
| `favicon.ico`、`assets/icons/` | ファビコン(各年のページで共通) |
| `2027/assets/og.png` | SNSでシェアしたときの画像(OGP画像) |
| `design/` | OGP画像の元データ `og.svg` とロゴ(公開はされません) |
| `_config.yml` | サイト全体の設定(通常は触りません) |
| `CONTRIBUTING.md` | 編集手順書 |

## OGP画像の作り直し方

`design/og.svg` を直してから、PNG を書き出します(PNG を直接編集しないでください)。書体は Google Fonts から読み込むので、ネットにつないだ状態で実行します。

```sh
cd design
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars \
  --window-size=1200,630 --virtual-time-budget=8000 --screenshot=../2027/assets/og.png og.svg
```

文言を変えたときは、`2027/index.md` の `og_image_alt` もあわせて直してください。
