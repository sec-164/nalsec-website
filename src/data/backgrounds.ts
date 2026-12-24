// 背景写真の割り当て(出典は docs/content/assets.md)。AI 生成の写真は使わない。1 画面に 1 枚ずつ別の写真にする。
// bright: 空や白衣など明るい写真。暗幕を 1 枚足して白文字のコントラスト(4.5:1)を確保する。
import type { ImageMetadata } from "astro";
import city from "../assets/backgrounds/city-mumbai.jpg";
import amrWarehouse from "../assets/backgrounds/amr-warehouse.jpg";
import towTractor from "../assets/backgrounds/tow-tractor.jpg";
import airportBeltLoaders from "../assets/backgrounds/airport-belt-loaders.jpg";
import batteryCells from "../assets/backgrounds/battery-cells.jpg";
import dataCenter from "../assets/backgrounds/data-center.jpg";
import essContainer from "../assets/legacy/ess-container.jpg";
import forkliftWarehouse from "../assets/legacy/forklift-warehouse.jpg";
import medical from "../assets/legacy/medical.jpg";

export interface Background {
  src: ImageMetadata;
  bright?: boolean;
}

// ヒーロー・会社情報・404。世界の都市をときどき入れ替えている(東京 → バンコク → ムンバイ。次の都市は import を差し替える)。
export const heroBackground: Background = { src: city };
export const serviceBackground: Background = { src: medical, bright: true };

// series コレクションの id → 背景写真。未登録はヒーロー写真で代用する。
const seriesBackgrounds: Record<string, Background> = {
  "xnergy-wireless": { src: amrWarehouse },
  "pbm-chargers": { src: towTractor, bright: true },
  enatel: { src: forkliftWarehouse },
  "bslbatt-lfp": { src: airportBeltLoaders, bright: true },
  vitzrocell: { src: batteryCells, bright: true },
  electrovaya: { src: dataCenter },
  // 現行サイトの ESS のページで使っている写真(ESS 社の Energy Warehouse そのもの)
  ess: { src: essContainer, bright: true },
};

export const seriesBackground = (id: string): Background =>
  seriesBackgrounds[id] ?? heroBackground;
