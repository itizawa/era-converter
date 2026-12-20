# Era Converter

⛳️ Try it [here]([https://itizawa.github.io/era-converter/](https://itizawa.github.io/era-converter/))

![Group 37](https://user-images.githubusercontent.com/48426654/156869792-da64a0fa-383e-4bad-954c-83a73b7096dd.png)

## 構成

ビルド不要の静的サイトです。`public/` 以下をそのまま GitHub Pages に公開しています。

- `public/index.html` … ページ本体
- `public/main.js` … 変換ロジック
- `public/eras.js` … 元号データ
- `public/style.css` … スタイル

ローカルで確認するときは `public/index.html` をブラウザで開くだけで動きます。

## デプロイ

`master` に push すると `.github/workflows/pages.yml` が `public/` を GitHub Pages にデプロイします。
