# 本番公開(2026-12-25)

リニューアル版を https://nalsec.com/ に公開したときの手順と、元に戻す方法、公開後の作業。

## 配信の仕組み

| 対象                                         | 起動                       | ワークフロー                   |
| -------------------------------------------- | -------------------------- | ------------------------------ |
| 本番 https://nalsec.com/(GitHub Pages)       | `main` への push、手動実行 | `.github/workflows/deploy.yml` |
| プレビュー https://nalsec-renewal.pages.dev/ | `renewal` への push        | `.github/workflows/site.yml`   |

- 本番の配信先(GitHub の `github-pages` 環境)は、`main` からの実行しか受け付けない。
- 独自ドメインは GitHub Pages の設定に入っている(`public/CNAME` も同じ値)。DNS は変えていない。
- プレビューは検索に出さない(`site.yml` が配信の直前に `_headers` を書く)。本番には `_headers` を置かない。
- 今後の更新は、`renewal` で作業してプレビューで確認し、`main` に取り込む(早送りできる状態を保つ)と本番に出る。

## 公開時にしたこと

1. 旧サイトの控えを取った。
   - タグ `pre-renewal`: 旧サイト(Next.js + microCMS)のソースの最後のコミット。
   - ブランチ `archive/legacy-site`: 公開直前に nalsec.com から取得した、ビルド済みの公開ファイル一式。
2. 本番用の配信設定を `nextjs.yml`(Next.js 用)から `deploy.yml`(Astro 用)に差し替えた。
3. `renewal` を `main` に取り込んだ(早送り)。

## 元に戻す方法

旧サイトに戻す必要が出たときは、GitHub の Actions で「Deploy (GitHub Pages)」を手動実行し、`static_ref` に `archive/legacy-site` を入れる。控えのファイルがビルドなしでそのまま配信される。

- この経路は公開時点では実行していない(実行すると本番が旧サイトに戻るため)。
- 旧サイトの写真は microCMS の配信サーバーを参照している。microCMS を解約すると、控えの写真は表示されなくなる。
- 新サイトに戻すときは、同じワークフローを `static_ref` を空にして手動実行する。

## 公開後の作業

- [ ] HyperForm: 自動返信の文面の URL を `https://nalsec.com/documents/k7m4x2q9/` に変える
- [ ] HyperForm: 通知先をクライアントのアドレスに切り替える
- [ ] HyperForm: 必須項目に `company`、`tel` を追加する
- [ ] HyperForm: 送信元の Microsoft 365 連携を済ませる
- [ ] 本番から 1 件送信して、自動返信と通知を確認する
- [ ] HyperForm: 許可ドメインから `https://nalsec-renewal.pages.dev` を外す(プレビューで送信テストをしなくなったら)
- [ ] microCMS の `update_microcms` webhook を止める(受け取るワークフローはもう無いので、残っていても何も起きない)
- [ ] リポジトリの Variables `MICROCMS_API_KEY_DEFAULT`、`MICROCMS_SERVICE_DOMAIN` を消す(旧サイトのビルドにしか使わない)
- [ ] 旧サイトのお問い合わせフォーム(HyperForm の別フォーム)は、新サイトからは使っていない。受信箱の扱いを決める
