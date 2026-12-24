# URL 構成(2026-11-08 決定)

方針: 現行と同じく「トップページで総覧し、製品・サービスは個別ページを持つ」。製品は `/products/{slug}/`、サービスは `/services/{slug}/` に置き、一覧ページは持たない(トップが総覧)。末尾スラッシュあり(`trailingSlash: "always"`)。

## 構成

| URL                    | 内容                                                                                  | 状態           |
| ---------------------- | ------------------------------------------------------------------------------------- | -------------- |
| `/`                    | トップ。全画面セクションを sticky で重ねる構成(ヒーロー → 製品 → サービス → 会社情報) | 決定           |
| `/products/`           | 製品一覧ページは持たない(製品はトップで総覧する)                                      | 作らない       |
| `/products/{slug}/`    | 製品シリーズごとの個別ページ                                                          | 決定           |
| `/services/{slug}/`    | サービスごとの個別ページ                                                              | 決定           |
| `/services/`           | サービス一覧。サービスが 2 件以上になるまで作らない                                   | 保留           |
| `/contact/`            | お問い合わせ(フォームを独立ページにするか、各ページ末尾に埋め込むか)                  | 未定           |
| `/documents/k7m4x2q9/` | 資料ダウンロード。資料請求の自動返信だけで案内する(noindex、`request-form.md`)        | 決定           |
| `/privacy/`            | プライバシーポリシー                                                                  | 未定           |
| `/company/`            | 会社情報。当面はトップ内に置き、独立ページは作らない                                  | 作らない(当面) |

## スラッグの規則

- 英小文字とハイフン。製品は `{メーカー}-{シリーズまたは種別}`。
- メーカー名は社名表記に合わせる(`vitzrocell`、`bslbatt`、`xnergy`、`pbm`、`electrovaya`、`enatel`)。
- 現行の `/services/medical-institution/` は URL を変えずにそのまま使う。

## 製品・サービスの個別ページ

掲載中のもの(2026-12-07 に最新カタログで組み直し。`docs/content/inventory.md` §7.1):

| URL                                  | 対象                                         |
| ------------------------------------ | -------------------------------------------- |
| `/products/xnergy-ph/`               | Xnergy ワイヤレス充電器 PH                   |
| `/products/xnergy-be/`               | Xnergy ワイヤレス充電器 BE                   |
| `/products/pbm-onboard-charger/`     | PBM 車載充電器                               |
| `/products/enatel-ecocharge/`        | Enatel EcoCharge 充電器(2026-11-25 保留解除) |
| `/products/bslbatt-lfp/`             | BSL BATTERY LFP バッテリー                   |
| `/products/ess-energy-warehouse/`    | ESS Energy Warehouse(2026-12-24 追加)        |
| `/products/vitzrocell-er/`           | VITZROCELL ER 電池                           |
| `/products/vitzrocell-cr/`           | VITZROCELL CR 電池                           |
| `/products/vitzrocell-lithium-ion/`  | VITZROCELL リチウムイオン電池                |
| `/products/electrovaya-lithium-ion/` | Electrovaya リチウムイオン電池               |
| `/services/medical-institution/`     | 医療機関向けコンサルティング(現行 URL 維持)  |

2026-12-07 に削除・統合したもの(プレビューでしか公開していないため、リダイレクトは作らない):

- `/products/pbm-stationary-charger/`(取り扱いなし)
- `/products/bslbatt-lfp-gse/`、`/products/bslbatt-lfp-forklift/`、`/products/bslbatt-lfp-golf-cart/`(`/products/bslbatt-lfp/` に統合)

内容が決まり次第、同じ規則で追加するもの:

- `/services/it-consulting/`(内容確定後)
- Enatel の EcoCharge 以外(掲載保留): 解除後に同じ規則で追加(DC Power System、屋外キャビネットなど)

## 旧 URL からのリダイレクト

Astro の `redirects` 設定で行う(静的出力では meta refresh の HTML が生成され、GitHub Pages / Cloudflare Pages のどちらでも動く)。

| 旧                               | 新                                | 備考                      |
| -------------------------------- | --------------------------------- | ------------------------- |
| `/services/vitzro-cell/`         | `/products/vitzrocell-er/`        | スラッグ変更              |
| `/services/ecocharge/`           | `/products/enatel-ecocharge/`     | 2026-11-25 保留解除       |
| `/services/dc-power-system/`     | `/`                               | Enatel 掲載保留           |
| `/services/energy-warehouse/`    | `/products/ess-energy-warehouse/` | 2026-12-24 にページを追加 |
| `/services/medical-institution/` | (変更なし)                        |                           |

## その他

- `/sitemap-index.xml` は `@astrojs/sitemap` で生成する(実装時)。
- `/404/` ページを用意する(Cloudflare Pages の SPA フォールバックで全 URL が 200 になるのを防ぐ)。
