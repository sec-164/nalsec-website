import { getCollection, type CollectionEntry } from "astro:content";

// 資料請求の自動返信メールで案内するダウンロードページ(src/pages/documents/k7m4x2q9/)に並べる資料。
// キーは配布時のファイル名、値は references/ からのパス(製品の Markdown の catalog と同じ書き方)。
// PDF の実体は references/catalogs/ だけに置き、ビルド時にこの名前で書き出す(リポジトリ内で二重に持たない)。
export const documentFiles: Record<string, string> = {
  "xnergy-wireless": "catalogs/Xnergy/XNERGY BE SERIES_総合.pdf",
  "pbm-onboard-charger": "catalogs/PBM/PBM車載充電器カタログ.pdf",
  "enatel-ecocharge": "catalogs/Enatel/2024 828 EcoCharge Ws.pdf",
  "ess-energy-warehouse":
    "catalogs/ESS/2018 101 7a　日本語 電機　ESSDatasheet_EnergyWarehouse_V3.pdf",
  "bslbatt-lfp": "catalogs/BSL/BSL4 総合カタログ.pdf",
  "vitzrocell-er": "catalogs/VITZROCELL/VITZROCELL-ERs.pdf",
  "vitzrocell-cr": "catalogs/VITZROCELL/VITZROCELL-CRs.pdf",
  "vitzrocell-lithium-ion":
    "catalogs/VITZROCELL LFP/リチウムイオン電池 総合.pdf",
  "electrovaya-lithium-ion": "catalogs/Electrovaya 日本語/Electovay 総合-2.pdf",
};

export interface DocumentItem {
  name: string;
  source: string;
  products: CollectionEntry<"products">[];
}

/** 資料と、それを出典にしている製品の対応。どちらかに漏れがあればビルドを止める。
 *  catalog の無い製品(資料をまだ受け取っていないもの)は、資料請求の対象にしない。 */
export async function getDocuments(): Promise<DocumentItem[]> {
  const products = (await getCollection("products")).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const items = Object.entries(documentFiles).map(([name, source]) => ({
    name,
    source,
    products: products.filter((p) => p.data.catalog === source),
  }));
  const listed = new Set(Object.values(documentFiles));
  for (const p of products) {
    if (p.data.catalog && !listed.has(p.data.catalog))
      throw new Error(`product "${p.id}": 配布する資料が documents.ts にない`);
  }
  for (const item of items) {
    if (item.products.length === 0)
      throw new Error(`document "${item.name}": 対応する製品がない`);
  }
  // 並びは製品の並び順(トップページと同じ)に合わせる
  return items.sort(
    (a, b) => a.products[0].data.order - b.products[0].data.order,
  );
}
