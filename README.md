# vizbox

小さな可視化プロジェクト集。各フォルダは完全に独立していて、それぞれ単体で Vercel にデプロイできます。

| プロジェクト | 内容 |
| --- | --- |
| [japan-density](./japan-density) | 日本の人口密度 3D マップ |
| [travel](./travel) | 写真で探す世界旅行 TOP10・14の国・地域260スポット（韓・日・英） |
| [fire-ready](./fire-ready) | FIRE 資産シミュレーター（Next.js） |
| [tesla-care](./tesla-care) | テスラ モデル3・モデルY 初心者向けセルフ整備ガイドと用品紹介（韓・日・英） |
| [php-security](./php-security) | PHP セキュリティ対応・50サービス一覧（韓・日・英、外部リンクなし） |
| [seat-view](./seat-view) | 予約前に座席からのスクリーンの見え方を 3D で確認できる映画館シートビュー |
| [changhee-umma](./changhee-umma) | 浦項・竹島市場の活魚店「창희엄마」紹介ページ（韓国語、電話注文用） |
| [lumi2-official](./lumi2-official) | AI バーチャルデュオ LUMI:2 の公式サイト（日・韓・英、Next.js） |

## 構成ルール

- 1プロジェクト = 1フォルダ。フォルダ間で共有コードを持たない
- 各フォルダに `index.html`(またはフレームワーク一式)と `README.md` を置く
- データ生成スクリプトはそのフォルダの `scripts/` に置く

## Vercel へのデプロイ

1. Vercel で New Project から このリポジトリを選択
2. Root Directory にプロジェクトのフォルダ(例: `japan-density`)を指定
3. 静的サイトなら Framework Preset は Other、Build Command は空欄
4. Next.js のプロジェクト(`fire-ready`、`lumi2-official`)は Framework Preset を Next.js にし、Build Command は既定のまま

プロジェクトごとに Vercel プロジェクトを1つ作る形になります。関係ないフォルダの変更で再デプロイされないよう、各プロジェクトの Settings → Git で "Ignored Build Step" に次を設定しておくと便利です。

```
git diff HEAD^ HEAD --quiet -- .
```
