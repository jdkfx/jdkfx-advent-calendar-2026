# jdkfx Advent Calendar 2026

2026年12月の日記を公開する、Vue 3・TypeScript・Vite製の静的Webアプリです。日曜日始まりのカレンダーと記事一覧から、Markdownの日記を閲覧できます。バックエンドや環境変数は不要です。

## ローカルで起動

Node.js 22.12以降のLTS版を推奨します。

```sh
npm install
npm run dev
```

表示されたローカルURLにアクセスしてください。

## 型チェックとビルド

```sh
npm run typecheck
npm run build
npm run preview
```

`build` は型チェック後に `dist/` を生成します。`preview` はビルド結果のローカル確認用です。

## 記事の追加

`src/posts/2026-12-02.md` のように、`YYYY-MM-DD.md` 形式でMarkdownファイルを追加します。対象は2026年12月1日から31日です。

```md
# 今日の日記

ここに本文を書きます。
```

最初のH1見出しが記事タイトルになります。H1がない場合は日付を表示します。Front Matterは不要です。ファイルの存在だけで公開対象となり、カレンダー・一覧・`/posts/2026-12-02` に自動で反映されます。デプロイ後の追加には再ビルド・再デプロイが必要です。下書きは置かないでください。

見出し、箇条書き、テーブル、コードブロック、引用、画像、リンク、生HTMLに対応します。HTMLはそのまま表示するため、記事には信頼できる内容のみ記述してください。

Xの投稿は埋め込み用の `<blockquote class="twitter-tweet">…</blockquote>` を貼り付けると表示できます。`<script>` の貼り付けは不要です。ウィジェットは自動で読み込みます。外部スクリプトを読み込めない場合は引用とリンクを表示します。

## 画像の使用

画像を `public/images/` に配置し、記事から次のように参照します。

```md
![写真の説明](/images/photo.jpg)
```

## Vercelへのデプロイ

GitHubへリポジトリをpushし、VercelでそのリポジトリをImportします。

- Framework Preset: **Vite**
- Build Command: **npm run build**
- Output Directory: **dist**
- 環境変数: 不要

`vercel.json` のSPAリライトにより、記事URLへの直接アクセスや再読み込みに対応します。以降はGitHubへのpushで再デプロイできます。

## Twitterカード・OGP

`npm run build` は、各記事の最初のH1からタイトルを取得し、Twitterの `summary` カードとOGPのメタタグを含むHTMLを `dist/social/posts/` に生成します。Vercelは `/posts/2026-12-01` へのアクセスに対応するHTMLを返すため、JavaScriptを実行しないクローラーもタイトルを取得できます。記事の追加時に個別の設定は不要です。画像カードは設定していません。

Vercelではシステム環境変数 `VERCEL_PROJECT_PRODUCTION_URL` から `og:url` 用の公開URLを取得します。独自ドメインを使う場合は、Vercelの環境変数に `SITE_URL=https://example.com` を指定して再デプロイしてください。どちらもないローカルビルドでは `og:url` を省略します。

デプロイ後、記事URLの「ページのソースを表示」で `twitter:title` と `og:title` に記事タイトルが入っていることを確認できます。開発サーバーでは生成しないため、確認はビルド・デプロイ後に行ってください。X側のキャッシュや表示仕様によって、再共有してもすぐにカードが更新されない場合があります。

## 主な構成

- `src/components/`: カレンダーとMarkdown本文
- `src/views/`: ホーム・記事・404ページ
- `src/lib/posts.ts`: Markdownの自動読み込みとタイトル抽出
- `src/router/index.ts`: Historyモードのルーティング
- `src/posts/`: 日記
- `public/images/`: 記事用画像
