// ==========================================================
//   グローバル変数
// ==========================================================
/**
 * システム定数グループ
 * @namespace Constants
 */

const SSN = 'Work&Time Recoder ζ.0.0';

/**
 * GSSとUNIX時間の差分（ミリ秒）
 * 
 * 計算根拠:
 * GSS 時間起点  1899/12/30 0:00
 * UNIX時間起点  1970/01/01 9:00 (JST)
 * offset = (new Date('1970/1/1 9:00').getTime() 
 *        - new Date('1899/12/30 0:00').getTime())
 * 
 * @memberof Constants
 * @type {number}
 */
const GSS_UNIX_OFFSET = 2209194000000;

/**
 * 1時間のミリ秒数
 * 
 * @memberof Constants
 * @type {number}
 */
const MS_PER_HOUR = 3600000;

/** 0時間 @memberof Constants @type {number}*/
const T_0 = 0;
/** 0.75時間 @memberof Constants @type {number}*/
const T_3Q = 3/4 * MS_PER_HOUR;
/** 1時間 @memberof Constants @type {number}*/
const T_1 = MS_PER_HOUR;
/** 2時間 @memberof Constants @type {number}*/
const T_2 = 2 * MS_PER_HOUR;
/** 3時間 @memberof Constants @type {number}*/
const T_3 = 3 * MS_PER_HOUR;
/** 4時間 @memberof Constants @type {number}*/
const T_4 = 4 * MS_PER_HOUR;
/** 5時間 @memberof Constants @type {number}*/
const T_5 = 5 * MS_PER_HOUR;
/** 6時間 @memberof Constants @type {number}*/
const T_6 = 6 * MS_PER_HOUR;
/** 7時間 @memberof Constants @type {number}*/
const T_7 = 7 * MS_PER_HOUR;
/** 8時間 @memberof Constants @type {number}*/
const T_8 = 8 * MS_PER_HOUR;
/** 9時間 @memberof Constants @type {number}*/
const T_9 = 9 * MS_PER_HOUR;
/** 10時間 @memberof Constants @type {number}*/
const T_10 = 10 * MS_PER_HOUR;
/** 11時間 @memberof Constants @type {number}*/
const T_11 = 11 * MS_PER_HOUR;
/** 12時間 @memberof Constants @type {number}*/
const T_12 = 12 * MS_PER_HOUR;
/** 13時間 @memberof Constants @type {number}*/
const T_13 = 13 * MS_PER_HOUR;
/** 14時間 @memberof Constants @type {number}*/
const T_14 = 14 * MS_PER_HOUR;
/** 15時間 @memberof Constants @type {number}*/
const T_15 = 15 * MS_PER_HOUR;
/** 16時間 @memberof Constants @type {number}*/
const T_16 = 16 * MS_PER_HOUR;
/** 17時間 @memberof Constants @type {number}*/
const T_17 = 17 * MS_PER_HOUR;
/** 24時間 @memberof Constants @type {number}*/
const T_24 = 24 * MS_PER_HOUR;
/** 29時間 @memberof Constants @type {number}*/
const T_29 = 29 * MS_PER_HOUR;
/** 40時間 @memberof Constants @type {number}*/
const T_40 = 40 * MS_PER_HOUR;

/** 集計データのインデックス @memberof Constants @type {object} */
const IS_IDX = {
  PAY_MTD: 1,
  PAY_YTD: 2,
  WORK_MTD: 3,
  WORK_YTD: 4,
  BASIC_WTD: 6,
  OVER_MTD: 7,
  OVER_YTD: 9
};
const WS_IDX = {
  BULK: 0,
  STAY_IN_TRUCK: 1,
  HARD_OIL: 6,
  Y500: 7,
  PLANT_CL:8,
  SYP_CL: 9,
  MIYOSHI: 10,
  WINTER: 11
};

/** 色の定数 @memberof Constants @type {object} */
const CLR = {
  FNT: {
      blk: '#333333',     // ブラック
      wht: '#ffffff',     // ホワイト
      gry: '#a2a2a2',     // グレー
      ppl: '#800080',     // パープル
      blu: '#4169e1',     // ブルー
      grn: '#118200',     // グリーン
      org: '#ee8c00',     // オレンジ
      red: '#cc0000',     // レッド
      drd: '#800000',     // ダークレッド
      brn: '#734e30'      // ブラウン
  },
  BG: {
      wht: '#ffffff',     // ホワイト
      gry: '#fcfcfc',     // ライトグレー(ヘッダー背景)
      blu: '#e1edfe',     // ライトブルー(始業背景)
      pnk: '#feedfe',     // ライトピンク(終業背景)
      grn: '#eafbe8',     // ライトグリーン(休憩背景)
      ylw: '#fcfce0',     // クリームイエロー（給与関連背景）
      grg: '#e1edee',     // グリーングレー(法律関連背景)
      ppl: '#efe5fc',     // ライトパープル（始業終業背景）

      spl_ppl: '#fefcff', // スーパーペイルパープル（日付データ背景）
      spl_red: '#fffcfc', // スーパーペイルレッド（日付データ背景）
      spl_grn: '#fdfffb'  // スーパーペイルグリーン（日付データ背景）
  }
};
