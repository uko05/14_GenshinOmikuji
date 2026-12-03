// gachaBacks.js
// 裏面デザインガチャの画像一覧(99_SharedImage/01_Genshin/Omikuji/GachaBacksに配置、back_Custom_001〜570、JPEG)
export const GACHA_IMG_BASE = 'https://cdn.jsdelivr.net/gh/uko05/99_SharedImage@main/01_Genshin/Omikuji/GachaBacks/';

export const GACHA_DESIGNS = Array.from({ length: 570 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  return {
    id: `custom_${num}`,
    name: `裏面デザイン No.${num}`,
    url: `${GACHA_IMG_BASE}back_Custom_${num}.jpg`,
  };
});

// ===== 最近追加した裏面と追加した日(2026-10-31追加) =====
// UP交換所の「新着裏面の帯」で、みんなの結果の上に並べる(直近30日分)。新しい順。
// tools/add_card_backs.py が裏面を追加するたびに先頭へ足し、60日より前のものは消す。
// スタレ裏面(sr_NNN)も載せられる(2026-11-16から .bat がスタレも自動で行を足し、StarRailBacks/thumbs/ にサムネも作る)。
// 2026-10-09のスタレ初回115枚は数が多すぎるので載せていない。
export const RECENT_BACKS = [
  ['custom_570', '2026-12-03'],
  ['custom_569', '2026-12-02'],
  ['custom_568', '2026-12-01'],
  ['custom_567', '2026-12-01'],
  ['custom_566', '2026-11-26'],
  ['custom_565', '2026-11-25'],
  ['custom_564', '2026-11-25'],
  ['custom_563', '2026-11-23'],
  ['custom_562', '2026-11-20'],
  ['custom_561', '2026-11-20'],
  ['sr_116', '2026-11-16'],
  ['custom_560', '2026-11-16'],
  ['custom_559', '2026-11-11'],
  ['custom_558', '2026-11-05'],
  ['custom_557', '2026-11-02'],
  ['custom_556', '2026-10-31'],
  ['custom_555', '2026-10-31'],
  ['custom_554', '2026-10-31'],
  ['custom_553', '2026-10-30'],
  ['custom_552', '2026-10-29'],
  ['custom_551', '2026-10-27'],
  ['custom_550', '2026-10-27'],
  ['custom_549', '2026-10-25'],
  ['custom_548', '2026-10-20'],
  ['custom_547', '2026-10-14'],
  ['custom_546', '2026-10-14'],
  ['custom_545', '2026-10-14'],
  ['custom_544', '2026-10-14'],
  ['custom_543', '2026-10-14'],
  ['custom_542', '2026-10-14'],
  ['custom_541', '2026-10-14'],
  ['custom_540', '2026-10-09'],
  ['custom_539', '2026-10-04'],
  ['custom_538', '2026-10-04'],
];

// ===== スタレ裏面(2026-10-09追加) =====
// 99_SharedImage/01_Genshin/Omikuji/StarRailBacksに配置、StarRail_Custom_001〜116、JPEG。
// UP交換所の「スタレ裏面ガチャ解放」(sitePerks.omikuji.starRailGachaUnlocked、500UP、一度きり・オフ不可)を
// 交換した人だけ、ガチャの排出対象に入る。オークションには出品できない(自力で引くしかない)。
// tools/add_card_backs.py が原神分・スタレ分の Array.from の枚数を、それぞれ名前で探して書き換える(2026-11-16からスタレにも対応)。
export const STARRAIL_IMG_BASE = 'https://cdn.jsdelivr.net/gh/uko05/99_SharedImage@main/01_Genshin/Omikuji/StarRailBacks/';

export const STARRAIL_DESIGNS = Array.from({ length: 116 }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  return {
    id: `sr_${num}`,
    name: `スタレ裏面 No.${num}`,
    url: `${STARRAIL_IMG_BASE}StarRail_Custom_${num}.jpg`,
  };
});

// スタレ裏面1枚あたりの出やすさ(原神の裏面1枚を1としたときの倍率)
export const STARRAIL_WEIGHT = 0.5; // 2026-10-09に0.7→0.5(スタレの出る割合 約13%→約10%)

// 原神・スタレ両方の裏面(装備中の裏面の表示や、管理画面のサムネ表示用)
export const ALL_CARD_DESIGNS = [...GACHA_DESIGNS, ...STARRAIL_DESIGNS];

export function isStarRailDesign(id) {
  return typeof id === 'string' && id.startsWith('sr_');
}

// ガチャ1回分の抽選。スタレ解放済みなら、スタレ裏面もSTARRAIL_WEIGHTの重みで混ぜる
export function pickGachaDesign(starRailUnlocked) {
  const srTotal = starRailUnlocked ? STARRAIL_DESIGNS.length * STARRAIL_WEIGHT : 0;
  const r = Math.random() * (GACHA_DESIGNS.length + srTotal);
  if (r < GACHA_DESIGNS.length) return GACHA_DESIGNS[Math.floor(r)];
  return STARRAIL_DESIGNS[Math.min(STARRAIL_DESIGNS.length - 1, Math.floor((r - GACHA_DESIGNS.length) / STARRAIL_WEIGHT))];
}
