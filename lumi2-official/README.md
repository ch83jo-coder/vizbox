# lumi2-official

AI バーチャルデュオ LUMI:2(ルミツー / RIN・YUA)の公式サイト。日本語・韓国語・英語対応(既定は `/ja`)。

Next.js App Router + TypeScript。ページはすべて静的生成。

## ローカル確認

```sh
cd lumi2-official
yarn install
yarn dev
```

## 検証

```sh
yarn typecheck
yarn lint
yarn test        # 公開条件・画像マニフェスト・言語切替
yarn build
yarn test:e2e    # 360/390/768/1440 の画面、メニュー、ライトボックス、動画、404
```

## コンテンツの公開

内容は `src/content/*.json` で管理し、ビルド時に Zod で検証します。

| 環境変数 | 内容 |
| --- | --- |
| `SITE_STAGE` | `production` のときだけ本番扱い。それ以外はプレビュー(noindex・上部に表示・審査中のものも見える) |
| `NEXT_PUBLIC_SITE_URL` | 公式ドメイン。未設定なら canonical・hreflang・sitemap を出さない |
| `GOOGLE_SITE_VERIFICATION` / `NAVER_SITE_VERIFICATION` | Search Console・Naver Search Advisor の確認コード(任意) |

検索用のタイトルと説明は `src/lib/seo/pages.ts`、構造化データは `src/lib/seo/jsonld.ts` にあります。

本番に出るのは `status: "published"`、`published_at` が過去、`rights_status: "cleared"` のものだけです。`draft` と `archived` はプレビューにも出ません。日時指定の公開はビルド時に判定するため、その時刻以降に再デプロイしてください。

**本番公開の前に** `images.json` で使用画像の権利確認を済ませ、`rights_status` を `cleared`、`approved_at` を承認日時(例 `2027-01-15T12:00:00+09:00`)にします。未承認の画像を使うと本番ビルドは失敗します。

- 役割の候補は `members.json` の `roles_proposal`(画面には出ない)。確定したら `roles` に移す
- 公式 SNS は `links.json` に URL を入れるとフッターに出る
- お問い合わせ・プライバシーポリシー・利用規約・ストーリー・グッズ・ファンクラブは、内容が確定するまで作っていない

## 画像

`public/images/` は受領した AI 生成画像から書き出したものです。原本は含めていません。書き出し直す場合は `python3 scripts/build-images.py <原本フォルダ>`(Pillow が必要)。`og-default.jpg` とロゴは別途作成したものです。ロゴの字形は Cormorant Garamond(SIL OFL)です。

## デプロイ

Vercel で Root Directory を `lumi2-official` に設定。Framework Preset は Next.js、Build Command は既定のまま。Node.js は 22.x。
