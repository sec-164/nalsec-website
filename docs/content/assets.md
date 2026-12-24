# 画像・ロゴ

割り当ては `src/data/backgrounds.ts`。写真は長辺 2560px に縮小して保存する。

方針(2026-12-16): AI 生成の写真は使わない。1 画面に 1 枚ずつ別の写真にする。ヒーロー(会社情報・404 と共通)はクライアントの意向で世界の都市をときどき入れ替えている(東京 → バンコク → ムンバイ)。医療機関向けコンサルティングは現状の写真のまま。

## ストック写真(`src/assets/backgrounds/`)

Magnific(Freepik のストック)から 2026-12-16 に取得。いずれも登録上 AI 生成ではないもの。

| ファイル                   | 題名 / id                                                                                              | 区分    | 使用箇所                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------ |
| `city-mumbai.jpg`          | High angle shot of Bandra Worli sealink in Mumbai at night time / 43149299                             | premium | トップのヒーロー、会社情報画面(暗幕強め)、404                      |
| `amr-warehouse.jpg`        | Robots efficiently sorting hundreds of parcels per hour, AGV, 3D rendering / 14725820(実写ではなく CG) | premium | Xnergy ワイヤレス充電器の画面と製品ページ                          |
| `tow-tractor.jpg`          | Aircraft tow tractor moves beside to the hangars / 20294121                                            | premium | PBM 車載充電器の画面と製品ページ(明るいので暗幕を追加)             |
| `airport-belt-loaders.jpg` | Airport self-propelled conveyor belt loaders at the evening / 30648352                                 | premium | BSLBATT LFP バッテリーの画面と製品ページ(空が明るいので暗幕を追加) |
| `battery-cells.jpg`        | High angle shot of a group of blue batteries on a surface / 13338884                                   | 無料    | VITZROCELL 電池の画面と製品ページ(明るいので暗幕を追加)            |
| `data-center.jpg`          | Corridor server room data center / 31177856                                                            | 無料    | Electrovaya の画面と製品ページ                                     |

## 現行サイトから引き継いだもの

| ファイル                                   | 元 URL / 出典                                                                            | 使用箇所                                                                                                    |
| ------------------------------------------ | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `src/assets/legacy/ess-container.jpg`      | `…/bb626af41b2b41bbb67db84b2774967d/ESS_Container_location_FINAL_Tall_Revise_Medium.jpg` | ESS の画面と製品ページ(現行の Energy Warehouse ページと同じ写真。ESS 社の製品そのもの。2026-12-24 に戻した) |
| `src/assets/legacy/forklift-warehouse.jpg` | `…/572a53091fd3404dba6a0eb6a0dbcec8/AdobeStock_204797867.jpeg`                           | Enatel の画面と製品ページ(現行の EcoCharge ページと同じ写真)                                                |
| `src/assets/legacy/medical.jpg`            | `…/44ee208fcd9b40c3bb042afdc577dda7/AdobeStock_178585512.jpeg`                           | 医療機関向けコンサルティングの画面とサービスページ(明るいので暗幕を追加)                                    |
| `src/assets/legacy/technalsec.svg`         | 旧リポジトリ `89a58ce:public/TechNalsec.svg`                                             | 技術マガジンのバナー(白い面の上に表示)                                                                      |
| `src/components/Logo.astro`                | 旧リポジトリ `89a58ce:src/components/nalsecLogo.tsx` の SVG                              | ヘッダー、ヒーロー、会社情報、フッター                                                                      |

`…` は `https://images.microcms-assets.io/assets/ad942acfb9d9473589250a884d421446` の省略。
