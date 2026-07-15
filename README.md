# YOSHIKI Portfolio

京都を拠点に活動する個人Webデザイナー「YOSHIKI」の営業用ポートフォリオサイトです。  
静的な HTML / CSS / JavaScript のみで構成しており、Cloudflare Pages で公開できます。

## ファイル構成

```
portfolio/
├─ index.html
├─ css/style.css
├─ js/main.js
├─ assets/images/works/
│  ├─ oyagi/
│  ├─ solairo/
│  └─ instagram/
├─ assets/icons/
├─ source-assets/instagram/   # 原本（変更しない）
├─ favicon.svg
├─ og-image.svg
├─ robots.txt
├─ sitemap.xml
├─ 404.html
├─ .gitignore
└─ README.md
```

## ローカル確認方法

任意の静的サーバーで `portfolio` フォルダを配信します。

```bash
# Python がある場合
python -m http.server 8080
```

ブラウザで `http://localhost:8080/` を開いて確認してください。

## 実績情報の変更場所

各実績の担当範囲は、`index.html` 内の次のリストを編集してください。

- OYAGI: `#scopes-oyagi`
- SOLAIRO: `#scopes-solairo`
- Instagram: `#scopes-instagram`

案件タイトル、要約、課題、設計の要点、公開リンクも同じ `article` 内にあります。

## 連絡先の変更場所

`index.html` の Contact セクションと JSON-LD 内:

- Email: `mailto:` と表示テキスト
- Instagram: `href` と表示テキスト

検索用コメント:

- `<!-- TODO: メールアドレスを変更 -->`
- `<!-- TODO: Instagram URLを変更 -->`
- `<!-- TODO: 制作者名・表記を変更 -->`

## 公開URLの変更場所

次のファイル内の `https://yoshiki-portfolio.pages.dev/` を差し替えてください。

- `index.html`（canonical / OGP / Twitter / JSON-LD）
- `robots.txt`
- `sitemap.xml`
- `404.html`（必要なら）

検索用コメント: `<!-- TODO: 公開URLを変更 -->`

## Instagram画像の差し替え方法

1. 原本は `source-assets/instagram/` に置いたままにする
2. サイト表示用は `assets/images/works/instagram/` へコピーする
3. `index.html` の `.ig-mosaic` 内の `src` / `alt` を更新する

再圧縮は不要です（WebPのまま使用）。

## OYAGI / SOLAIRO の実績カバー画像の更新方法

現在は公開アセットを使った PROJECT COVER です（画面キャプチャの代用ではありません）。

- OYAGI: `assets/images/works/oyagi/`
- SOLAIRO: `assets/images/works/solairo/`

サイト画面を取得できた場合のみ、ブラウザモックアップ用に差し替えてください。  
その際は `PROJECT COVER` 表記を外し、誤認しない見せ方にしてください。

## Cloudflare Pages で公開する手順

1. このフォルダを GitHub リポジトリへ push する
2. Cloudflare Dashboard → Workers & Pages → Create → Pages
3. Git リポジトリを接続する
4. Build 設定:
   - Framework preset: None
   - Build command: 空
   - Build output directory: `/`（リポジトリ直下がサイトルートの場合）
5. Deploy

## GitHub へ初回 push する基本手順

GitHub 上で空のリポジトリを作成したあと、ローカルで以下を実行します。

```bash
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

`<USERNAME>` と `<REPO>` は自分の GitHub ユーザー名とリポジトリ名に置き換えてください。  
まだ `git init` / 初回コミットをしていない場合は、先にそれらを完了してから上記を実行します。

## 更新時の注意

- 根拠のない成果数値を追加しない
- 架空のレビュー・案件を掲載しない
- `source-assets/instagram/` の原本を上書きしない
- 外部リンクは `target="_blank"` と `rel="noopener noreferrer"` を維持する
- 画像には `width` / `height`（または CSS の `aspect-ratio`）を維持する

## TODOコメントの検索方法

エディタ検索、または:

```bash
rg "TODO:"
```

主な TODO:

- メールアドレス
- Instagram URL
- 制作者名・表記
- 公開URL
