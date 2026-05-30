/**
 * @fileoverview WTRシステムの扱うデータ構造とグローバル変数
 * 
 * デバッグの一助となるように、データの型定義やスキームを記述します。
 * 今後見込まれるWTRの仕様変更の際にも活用できるでしょう。
 * 私自身のみならず、有志の参加を期待しています。
 * 
 * @author syp50610
 */

// ==========================================================
//   WTRシステム基本データの型定義とスキーマ（デフォルト値）
// ==========================================================
/**
 * WTRが生成するシート枚数(月度数)を設定するデータの型定義
 * 
 * @typedef {object} SPAN_OF_MONTHS_SCHEMA
 * @property {number} PAST_MONTHS - 生成する過去月数
 *            デフォルト: 当年4月度起点
 *            最大値: 12ヶ月
 * @property {number} FUTURE_MONTHS - 生成する未来月数
 *            デフォルト: 1ヶ月(翌月度のみ)
 *            最大値: 3ヶ月
 */
/**
 * ファイル/フォルダ情報アイテムの型定義
 * 
 * @typedef {object} FF_ITEM
 * @property {0|1} TYPE - アイテムの種類
 *            0: フォルダ
 *            1: スプレッドシートファイル
 * @property {string} NAME - アイテム名
 * @property {string} ID - Google Drive ID
 */
/**
 * ファイル/フォルダ情報の型定義
 * 
 * @typedef {object} FF_INFO_SCHEMA
 * @property {FF_ITEM} WTR - WTR本体ファイルの情報
 * @property {FF_ITEM} PARENT - 親フォルダの情報
 * @property {FF_ITEM} LOGO - ロゴフォルダの情報
 * @property {FF_ITEM} WSBK - ワークシートバックアップファイルの情報
 */
/**
 * WTRシステム基本データ全体の型定義とスキーマ（デフォルト値）
 * 
 * @typedef {object} SYS_DATA_SCHEMA
 * @property {SPAN_OF_MONTHS_SCHEMA} SPAN_OF_MONTHS - シート数設定
 *     WTRが生成するシート枚数を、月度数から決定します。
 * @property {FF_INFO_SCHEMA} FF_INFO - ファイルとフォルダの基本情報
 *     ファイルとフォルダの、名前とIDを格納します。
 */
/** @type {SYS_DATA_SCHEMA} 
 */
const SYS_DATA_def = {
  SPAN_OF_MONTHS: {
    PAST_MONTHS: 3,
    FUTURE_MONTHS: 1
  },
  FF_INFO: {
    WTR: {TYPE: 1, NAME: 'Work&Time Recorder', ID: ''},
    PARENT: {TYPE: 0, NAME: 'wtr', ID: ''},
    LOGO:  {TYPE: 0, NAME: 'logo', ID: ''},
    WSBK:  {TYPE: 1, NAME: 'WorkSheets Backup', ID: ''},
  }
};

// ==========================================================
//   リストデータの型定義とスキーマ（デフォルト値）
// ==========================================================
/**
 * 定数リストの型定義
 * 
 * @typedef {object} CONST_LIST_SCHEMA
 * @property {string[]} JOB_LIST        - 作業項目（1行目）
 * @property {number[]} WORKTIME_LIMITS    - 拘束上限時間（AA列）
 * @property {number[]} OVERTIME_LIMITS    - 残業上限時間（AB列）
 *      カッコ内の表示は、参照シートの対応する列を表します。
 */
/**
 * 変数リストの型定義
 * 
 * @typedef {object} VAR_LIST_SCHEMA
 * @property {string[]} LOAD_PTS         - 積み地点（B列）
 * @property {string[]} UNLOAD_PTS       - 卸し地点（C列）
 * @property {string[]} SYP_CL_PTS       - SYP CL地点（G列）
 * @property {string[]} TRUCK_WASH_PTS   - MCカット/洗車地点（H列）
 * @property {string[]} MRO_PTS          - 点検/修理地点（I列）
 * @property {string[]} TANK_MAINTE_PTS  - タンクメンテ地点（J列）
 * @property {string[]} DE_LEARNING_PTS  - De-learning地点（K列）
 * @property {string[]} MEETING_PTS      - 全体会議/班会議地点（L列）
 * @property {string[]} AYUMIKAI_PTS     - あゆみ会/役員会地点（M列）
 * @property {string[]} HEALTH_CHECK_PTS - 健康診断地点（N列）
 * @property {string[]} NASVA_TEST_PTS   - 運転適性診断地点（O列）
 * @property {string[]} START_END_PTS    - 始業/終業地点（Q列）
 * @property {string[]} LOAD_OPT         - 積みオプション（R列）
 * @property {string[]} UNLOAD_OPT       - 卸しオプション（S列）
 * @property {string[]} OILS             - 油種（T列）
 * @property {number[]} QUANTITY         - 数量（U列）
 *      カッコ内の表示は、参照シートの対応する列を表します。
 */
/**
 * リストデータ全体の型定義とスキーマ（デフォルト値）
 * 
 * @typedef {object} LIST_DATA_SCHEMA
 * @property {CONST_LIST_SCHEMA} CONST_LIST - 定数リスト
 *      WTR初期化時に、参照シートより生成されます。
 * @property {VAR_LIST_SCHEMA} VAR_LIST - 変数リスト
 *      毎日深夜0時過ぎに、更新済み参照シートより更新されます。
 */
 /** @type {LIST_DATA_SCHEMA}
 */
const LIST_DATA_def = {
  CONST_LIST: {
    JOB_LIST: ['クリアする', '積み', '卸し', '積み opt.追加', '卸し opt.追加', 
    '油種 数量 追加', 'SYP CL', 'MCカット/洗車', '点検/修理', 'タンクメンテ', 'De-learning', '全体会議/班会議' ,'あゆみ会/役員会', '健康診断', 
    '運転適性診断'],
    WORK_LIMITS: [972000000,1044000000,1008000000,1022400000,1008000000,1022400000,1000800000,972000000,1008000000,1008000000,1087200000,1087200000,12240000000],
    OVER_LIMITS: [288000000,288000000,288000000,288000000,288000000,288000000,288000000,288000000,288000000,288000000,288000000,288000000,3456000000]
  },
  VAR_LIST: {
    LOAD_PTS: ['クリアする', 'J-千葉', 'J-横浜', 'J-静岡', 'アデカ','サミット', 'ボーソー', 'ミヨシ', '昭和', '不二', '日清'],
    UNLOAD_PTS: ['クリアする', '雪印メグミルク', '日ハム 関東','丸和油脂 羽生', 
    '日油 大師', '大東カカオ'],
    SYP_CL_PTS: ['クリアする', '千葉営業所', '京浜事務所', '鹿島営業所'],
    TRUCK_WASH_PTS: ['クリアする', '車庫'],
    MRO_PTS: ['クリアする', 'いづみ自動車', '青木製作所', 'ダンロップ',
    'ブリジストン', 'ヨコハマタイヤ', 'トーヨータイヤ'],
    TANK_MAINTE_PTS: ['クリアする', '千葉営業所'],
    DE_LEARNING_PTS: ['クリアする', '車内', '千葉営業所'],
    MEETING_PTS: ['クリアする', '千葉営業所'],
    AYUMIKAI_PTS: ['クリアする', '千葉営業所'],
    HEALTH_CHECK_PTS: ['クリアする', '五井病院', '柏戸クリニック'],
    NASVA_TEST_PTS: ['クリアする', '千葉営業所'],
    START_END_PTS: ['クリアする', '車庫', '酒々井PA', '守谷PA','蓮田PA', 
    '三芳PA', '石川PA', '海老名PA'],
    LOAD_OPT: ['クリアする', 'ローリー調合', '2種(2回)積み', 'J-千葉 CL',
    'J-横浜 CL', 'J-静岡 CL', '日清 CL', '昭和 CL', '硬化油', '冬季'],
    UNLOAD_OPT: ['クリアする', '2ヶ所卸し', '3ヶ所卸し', 'ホース2本繋ぎ', 
    'ミヨシ卸し', '冬季'],
    OILS: ['クリアする', '精製パーム油', '精製ヤシ油', '大豆サラダ油', 
    '菜種サラダ油'],
    QUANTITY: ['クリアする', 10, 1, 2, 3, 4, 5, 6, 7, 8, 9,11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  }
};

// ==========================================================
//   入力シート編集データの型定義とスキーマ（デフォルト値）
// ==========================================================
/**
 * 入力シート編集データの制御変数1の型定義
 * 
 * @typedef {object} CTRL_SCHEMA
 * 
 * @property {string} DATE - 日付
 * @property {string} DATE_COLOR - 日付の文字カラー
 * @property {number} REST_TIME_COUNT - 休憩回数（0〜7）
 * @property {number|null} REST_TIME_SUM_tmp - 休憩時間の合計の一時変数
 * @property {string} Q_MSG - 登録確認用メッセージ
 * @property {boolean} IS_REGISTERED - 作業登録フラグ
 *     true: 作業登録後
 *     false: 翌日午前０時過ぎ
 * @property {number} LAST_END_TIME - 前回終了時刻（UNUX時間）
 * @property {string} LAST_END_POINT - 前回終了地点（UNUX時間）
 * @property {number} LAST_WORK_DAY_t0 - 前回就業日の午前0時
 */

/**
 * 入力シート編集データのコンテンツの型定義
 * 
 * @typedef {object} CONT_IS_SCHEMA
 * 
 * @property {(string|boolean)[]} HEADER - 1行目の日付等
 * @property {(number|string|null)[]} START_END_TP - 始業/終業データ
 *     始業と終業それぞれの時刻と地点を記録します。
 * @property {number} STAY_TYPE - 車中泊区分
 *     0: 車庫に帰った場合 または 車中泊だが宿泊手当がつかない場合
 *     1: 車中泊だが宿泊手当かどうか不明の場合
 *     2: 車中泊で宿泊手当がつく場合
 * @property {(number|null)[]} REST_TIME_UNIX - 休憩時間（UNUX時間）
 *     開始時刻 終了時刻 休憩時間の小計をUNIX時間で記録します。
 * @property {(number|null)[][]} REST_TIME_UNIX_x8 - 休憩時間✕8回
 *     分割して取った休憩時間を 最大8回分記録します。
 *     休憩時間(REST_TIME_UNIX)を代入して記録します。
 * @property {number} REST_TIME_SUM 休憩時間の合計
 *     休憩時間の各小計を、合計して記録します。
 * @property {(string|number)[][]} JOBS_TODAY - 当日の作業内容詳細
 *     作業内容 作業場所 油種 数量 などを詳細に記録します。
 * @property {number} WORK_TYPE - 作業内容区分
 *     0: 荷役作業のある通常業務(健康診断を含む場合あり)
 *     1: 荷役作業のない移動日(健康診断を含む場合あり)
 *     2: 健康診断のみ受診した場合
 */
/**
 * 入力シート編集データ全体の型定義とスキーマ（デフォルト値）
 * 
 * @typedef {object} IPO_DATA_IS_SCHEMA
 * 
 * @property {CTRL_SCHEMA} CTRL - 制御変数
 * @property {CONT_IS_SCHEMA} CONT - 作業内容
 */
/** @type {IPO_DATA_IS_SCHEMA}
 */
const IPO_DATA_IS_def = {
  CTRL: {
    DATE: '2024年4月16日(火)',
    DATE_COLOR: CLR.FNT.blk,
    REST_TIME_COUNT: 0,
    REST_TIME_SUM_tmp: null,
    Q_MSG: '',
    IS_REGISTERED: false,
    LAST_END_TIME: null,
    LAST_END_POINT: '車庫',
    LAST_WORK_DAY_T0: null
  },
  CONT: {
    START_END_TP: [null, '車庫', null, ''],
    STAY_TYPE: 0,
    REST_TIME_UNIX: [null, null, null],
    REST_TIME_UNIX_x8:
      Array.from({length: 8}, () => Array(3).fill(null)),
    REST_TIME_SUM: 0,
    JOBS_TODAY: Array.from({length: 8}, () => Array(6).fill('')),
    WORK_TYPE: 0
  }
};

// ==========================================================
//   ワークシート編集データ（1要素）の型定義とスキーマ（デフォルト値）
// ==========================================================
/**
 * ワークシート編集データ（1要素）の検索情報の型定義
 * 
 * @typedef {object} MARK_SCHEMA
 * 
 * @property {string} SHEET_NAME - 対象のワークシート名
 * @property {number} DATE_INDEX - 日付インデックス
 *     起算日を0として、締め日までを連続する整数で示します。
 * @property {boolean} CHECK - バックアップ用チェッカー
 */
/**
 * ワークシート編集データ（1要素）のコンテンツの型定義
 * 
 * @typedef {object} CONT_WS_SCHEMA
 * 
 * @property {(number|string|null)[]} START_END_TP - 始業/終業データ
 *     始業と終業それぞれの時刻と地点を記録します。
 * @property {number} STAY_TYPE - 車中泊区分
 *     0: 車庫に帰った場合 または 車中泊だが宿泊手当がつかない場合
 *     1: 車中泊だが宿泊手当かどうか不明の場合
 *     2: 車中泊で宿泊手当がつく場合
 * @property {(number|null)[][]} REST_TIME_UNIX_x8 - 8行x3列の配列
 *     分割して取った休憩時間を 最大8回分記録します。
 *     休憩の開始と終了時刻をUNIX時間で記録し、これより休憩時間小計を求めます。
 * @property {number} REST_TIME_SUM - 休憩時間の合計
 *     休憩時間の各小計を合計して記録します。
 * @property {(string|number)[][]} JOBS - 8行x6列の配列
 *     作業内容 作業場所 油種 数量 などを詳細に記録します。
 * @property {number} WORK_TYPE - 作業区分
 *     0: 荷役作業のある通常業務(健康診断を含む場合あり)
 *     1: 荷役作業のない移動日(健康診断を含む場合あり)
 *     2: 健康診断のみ受診した場合
 */
/**
 * ワークシート編集データ（１要素）全体の型定義とスキーマ（デフォルト値）
 * 
 * @typedef {object} IPO_DATA_WS_SCHEMA
 * 
 * @property {MARK_SCHEMA} MARK - 検索情報
 * @property {CONT_WS_SCHEMA} CONT - 作業内容
 */
/** @type {IPO_DATA_WS_SCHEMA} 
 */
const IPO_DATA_WS_def = {
  MARK: {
    SHEET_NAME: '',
    DATE_INDEX: 0,
    CHECK: false
  },
  CONT: {
    START_END_TP: [null, '', null, ''],
    STAY_TYPE: 0,
    REST_TIME_UNIX_x8: Array.from({length: 8}, () => Array(3).fill(null)),
    REST_TIME_SUM: 0,
    JOBS: Array.from({length: 8}, () => Array(6).fill('')),
    WORK_TYPE: 0
  }
};

// ==========================================================
//   集計データの型定義とスキーマ（デフォルト値）
// ==========================================================
/**
 * @typedef {object} CALC_DATA_SCHEMA
 * @property {(number|null)[]} SUMS_TS - タイムシートの集計データ
 *    当月度タイムシートの集計欄 B-J,AB-AH列から抜粋された要素数10の1次元配列
 * @property {(number|string|null)[]} SUMS_WS - ワークシートの集計データ
 *    当月度ワークシートの集計欄 K-P列から抜粋された要素数12の1次元配列
 * @property {(number|null)[]} YESTERDAY_DATA_TS - タイムシートの前日データ
 */
/** @type {CALC_DATA_SCHEMA}
 */
const CALC_DATA_def = {
    SUMS_TS: Array(10).fill(null),
    SUMS_WS: Array(12).fill(null),
    YESTERDAY_DATA_TS: Array(2).fill(null)
};

// ==========================================================
//   シート管理用日付データの型定義とスキーマ（サンプルデータ）
// ==========================================================
/** 
 * @typedef {object} DateData_SCHEMA 
 * @property {date} TOP - 該当月度の起算日（16日）
 * @property {Date} EOM - 起算日月の末日（28〜31日）
 * @property {Date} SOM - 起算日月の末日の翌日（1日）
 * @property {number} DIM - 該当月度の日数
 * @property {string} YEAR - 西暦年4桁（シート名とタイトルに使用する）
 * @property {string} MTH - 月（1〜12の値をとる）
 * 
 * getDateData関数について。
 * 第1引数は、Dateオブジェクトで、生成するデータの開始月度を指定します。
 * 第2引数は、整数で、生成する月度数を指定します。
 * 返り値は、DateData_SCHEMA で定義したオブジェクトを要素とする配列です。。
 * 第2引数に ｎ を指定すると、(n + 2)組のデータが生成されます、
 * 1つのタイムシートを生成管理するには、前後合わせて3組のデータが必要だからです。
 *
 * 下記の関数を実行することで、実際に使用される日付データを確認することができます。
 */
function showSampleData() {
  /** @type {DateData_SCHEMA[]} */
  const sample = getDateData(new Date(), 1);
  console.log('前月度データ:\n', sample[0]);
  console.log('今月度データ:\n', sample[1]);
  console.log('翌月度データ:\n', sample[2]);
}

// ==========================================================
//   シート名と行番号のセットデータの型定義とスキーマ（サンプルデータ）
// ==========================================================
/** 
 * @typedef {object} DatePoints_SCHEMA 
 * @property {string} WSN - ワークシート名
 * @property {number} WSR - ワークシート上の行番号
 * @property {string} TSN - タイムシート名
 * @property {number} TSR - タイムシート上の行番号
 * 
 *
 * 下記の関数を実行することで、本日のデータを確認することができます。
 */
function showSampleData2() {
  /** @type {DatePoints_SCHEMA} */
  const sample2 = getDatePoints(new Date());
  console.log(`ワークシート名: ${sample2.WSN}`, `ワークシートの行番号: ${sample2.WSR}`);
  console.log(`タイムシート名: ${sample2.TSN}`, `タイムシートの行番号: ${sample2.TSR}`);

}

// ==========================================================
//   ダミー編集イベントの型定義とスキーマ（サンプルデータ）
// ==========================================================
/** 
 * @typedef {Object} DummyEventsOnEdit_SCHEMA
 * @property {SpreadsheetApp.Spreadsheet} source - スプレッドシート
 * @property {SpreadsheetApp.Sheet} sheet - シート
 * @property {SpreadsheetApp.Range} cell - セル範囲
 * @property {number} row - 行番号
 * @property {number} col - 列番号
 * @property {string|number|boolean|Date} value - 入力された値
 */
/** @type {DummyEventsOnEdit_SCHEMA} 
 */
const d = {
  source: SpreadsheetApp.getActiveSpreadsheet(),
  sheet: SpreadsheetApp.getActiveSpreadsheet().getSheetByName('input') ?? null,
  cell: SpreadsheetApp.getActiveSpreadsheet().getSheetByName('input')?.getRange('A3') ?? null,
  row: 3,
  col: 1,
  value: new Date('Sat Dec 30 1899 05:00:00 GMT+0900 (Japan Standard Time)')
};


// =========================================================
//    入力シートデータの型定義とスキーマ
// =========================================================
/**
 * 表示用日付データの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} Date_SCHEMA
 * @property {string} v - 日付
 * @property {string} c - 文字カラー
 */
/** @type {Date_SCHEMA}
 */
const date_sample = {
  v: '2026年1月31日（土）',
  c: '#000000'
}

/**
 * 始業終業データの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} StartEnd_SCHEMA
 * @property {object} S
 * @property {string} S.t
 * @property {string} S.p
 * @property {object} E
 * @property {string} E.t
 * @property {string} E.p
 */
/**　@type {StartEnd_SCHEMA}
 */
const startEnd_sample = {
  S: {
    t: '5:00',
    p: '車庫'
  },
  E: {
    t: '17:00',
    p: '三芳 PA'
  }
}

/**
 * ロゴメッセージオブジェクトの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} LogoMsg_SCHEMA
 * @property {number} TYPE - ロゴの種別を示すコード
 *    - 0: 始業時（日祝）
 *    - 1: 始業時（月）
 *    - 2: 始業時（火）
 *    - 3: 始業時（水）
 *    - 4: 始業時（木）
 *    - 5: 始業時（金）
 *    - 6: 始業時（土）
 *    - 7: 終業時
 *    - 8: 休憩時間入力時
 * @property {string} URL - ロゴ画像のURL
 * @property {string} CLR - ロゴの色（カラーコード等）
 * @property {string} MSG - 表示するメッセージ
 */
/**  @type {LogoMsg_SCHEMA}
 */
const logoObject_sample = {
    TYPE:1,
    URL:'https://drive.google.com/drive?folders/abc123',
    CLR:'#227CCA',
    MSG:'休日出勤\nご苦労さまです'
};

/**
 * 拘束時間と残業時間ごとのヘッダーの型定義
 * 
 * @typedef {object} HeaderPart_SCHEMA
 * @property {string} MTD
 * @property {string} YTD
 */
/**
 * 法定時間全体のヘッダーの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} Header_SCHEMA
 * @property {HeaderPart_SCHEMA} WT
 * @property {HeaderPart_SCHEMA} OT
 */
/** @type {Header_SCHEMA}
 */
const header_sample = {
  WT: {
    MTD: '拘束／月(max290h)',
    YTD: '拘束／年(max3400h)'
  },
  OT: {
    MTD: '残業／月(max80h)',
    YTD: '残業／年(max980h)'
  }
};

/**
 * 週間基本労働時間など（D3,D5,D7）のデータの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} Dcol_SCHEMA
 * @property {string} WEEK - 基本労働時間／週
 * @property {string} REAL - 当日の実労働時間
 * @property {string} REST - 当日の休憩時間
 */
/** @type {Dcol_SCHEMA}
 */
const time_sample = {
  WEEK: '32:00',
  REAL: '10:00',
  REST: '1:00'
}

/**
 * フォントカラー変更予定データの型定義とスキーマ（サンプルデータ）
 * 
 * UNIX時間を要素とする3行x3列配列
 * インデックスごとの意味：
 * [0]: 拘束時間
 * [1]: 残業時間
 * [2]: 給与残業時間
 * [row][0]: 当日 (Today)
 * [row][1]: 月間累計 (MTD)
 * [row][2]: 年間累計 (YTD)
 * 
 * @typedef {(number|null)[][]} ColorTarget_SCHEMA
 */
/** @type {ColorTarget_SCHEMA} 
 */
const colorTarget_sample = [
  [ 36000000, 540000000, 5400000000 ],
  [ 3600000, 144000000, 1440000000 ],
  [ 3600000, 144000000, 1440000000 ]
];

/**
 * フォントカラー変更後の個別データの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} ColoredTime_SCHEMA
 * @property {string|null} v - 表示用時間文字列
 * @property {string|null} c - カラーコード
 * @property {string|null} w - フォントウェイト
 */
/** @type {ColoredTime_SCHEMA} 
 */
const coloredTime_sample = { v: '8:00', c: '#0000FF', w:  null };
/**
 * フォントカラー変更後の拘束時間などによる区分ごとの型定義
 * 
 * @typedef {object} ColoredTimeSet_SCHEMA
 * @property {ColoredTime_SCHEMA} TODAY
 * @property {ColoredTime_SCHEMA} MTD
 * @property {ColoredTime_SCHEMA} YTD
 */
/**
 * フォントカラー変更後のオブジェクト全体の型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} ColoredData_SCHEMA
 * @property {ColoredTimeSet_SCHEMA} WT
 * @property {ColoredTimeSet_SCHEMA} OT
 * @property {ColoredTimeSet_SCHEMA} PT
 */
/** @type {ColoredData_SCHEMA}
 */
const coloredData_sample = {
  WT: {
    TODAY: { v: '9:00', c: '#0000FF', w: null },
    MTD: { v: '100:00', c: '#0000FF', w: null },
    YTD: { v: '1000:00', c: '#0000FF', w: null }  
  },
  OT: {
    TODAY: { v: '0:00', c: '#0000FF', w: null },
    MTD: { v: '50:00', c: '#0000FF', w: null },
    YTD: { v: '250:00', c: '#0000FF', w: null }
  },
  PT: {
    TODAY: { v: '1:00', c: '#0000FF', w: null },
    MTD: { v: '80:00', c: '#0000FF', w: null },
    YTD: { v: '400:00', c: '#0000FF', w: null }
  }
};

/**
 * 作業内容(1行分)の型定義とスキーマ
 * typedef {[string, string, string, string, number, string, string]} Job_SCHEMA 
 */
/** @type {Job_SCHEMA} */
const job_sample = ['積み', 'J-千葉', '', '菜種サラダ油', '10', '', ''];

/** 
 * 荷役回数などの当日カウンターの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} CounterToday_SCHEMA 
 * @property {number} JobRow - 当日の作業行数
 * @property {number} BulkToday - 当日の荷役回数
 * @property {string} StayOrNot - 当日の宿泊手当の有無
 * @property {number} OptionToday - 当日の荷役オプション回数
 */
/** @type {CounterToday_SCHEMA}
 */
const counterToday_sample = {
  JobRow: 2,
  BulkToday: 2, 
  StayOrNot: 'なし',
  OptionToday: 0
};

/**
 * 荷役回数などの月間カウンターの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} CounterMtd_SCHEMA
 * @property {number} Bulk - 荷役回数 
 * @property {number} StayInTruck - 宿泊手当
 * @property {number} HardOil - 硬化油
 * @property {number} Y500 - 500円手当
 * @property {number} PlantCl - 製油所CL
 * @property {number} SypCl - SYP CL
 * @property {number} Miyoshi - ミヨシ卸し
 * @property {number} Winter - 冬季手当
 */
/** @type {CounterMtd_SCHEMA}
 */
const counter_sample = {
  Bulk: 18,
  StayInTruck: 1,
  HardOil: 0,
  Y500: 3,
  PlantCl: 0,
  SypCl: 0,
  Miyoshi: 0,
  Winter: 1
}

/**
 * 入力シートデータの型定義とスキーマ（サンプルデータ）
 * 
 * @typedef {object} InputSheet_ExtraData_SCHEMA
 * @property {boolean} F - 作業完了フラグ（workIsDoneの値）
 * @property {Date_SCHEMA} DT - 日付データ（A1）
 * @property {string} SP - 始業地点（前日終業地点）（A5）
 * @property {StartEnd_SCHEMA} SE - 始業／終業データ（A,B列）
 * @property {LogoMsg_SCHEMA} LGM - ロゴメッセージ（C列）
 * @property {Dcol_SCHEMA} D - 週間基本労働時間など（D列）
 * @property {Header_SCHEMA} HDR - 法定時間のヘッダー（F,G列）
 * @property {ColoredData_SCHEMA} CLD - 色表示データ（E〜G列）
 * @property {(string|number)[][]} JBS - 当日の作業内容[8行x7列]（9〜16行）
 * @property {CounterToday_SCHEMA} C1 - 当日荷役回数など（7行）
 * @property {CounterMtd_SCHEMA} C2 - 月間荷役回数とオプション回数（18,20行）
 */
/**  @type {InputSheet_ExtraData_SCHEMA} 
 */
const extraData_result_sample = { 
  F: true,
  DT: {v: '2026年1月25日（日）', c: '#FF0000'}, 
  SP: '車庫',
  SE: {
    S: {
      t: '5:00',
      p: '車庫'
    },
    E: {
      t: '17:00',
      p: '車庫'
    }
  },
  LGM: {
        TYPE:1,
        URL:'https://drive.google.com/drive?folders/abc123', 
        CLR:'#227CCA',
        MSG:'休日出勤\nご苦労さまです'
  },
  D: {
    WEEK: '32:00',
    REAL: '10:00',
    REST: '1:00'
  },
  HDR: { 
        WT: {
             MTD: '拘束上限 290H／月',
             YTD: '拘束上限 3400H／年'
        },
        OT: {
             MTD: '残業標準 80H／月',
             YTD: '残業上限 960H／年'
        }
  },
  CLD: {
        WT: {
            TODAY: { v: '9:00', c: '#0000FF', w: null },
            MTD: { v: '100:00', c: '#0000FF', w: null },
            YTD: { v: '1000:00', c: '#0000FF', w: null }  
        },
        OT: {
            TODAY: { v: '0:00', c: '#0000FF', w: null },
            MTD: { v: '50:00', c: '#0000FF', w: null },
            YTD: { v: '250:00', c: '#0000FF', w: null }
        },
        PT: {
            TODAY: { v: '1:00', c: '#0000FF', w: null },
            MTD: { v: '80:00', c: '#0000FF', w: null },
            YTD: { v: '400:00', c: '#0000FF', w: null }
        }
  },
  JBS: [
    ['卸し', 'マルエツ 草加',	'', 'Mフライオイル', 10, '', ''],
    ['積み', 'J-千葉', '', '菜種白絞油', 5,	'', ''],
    [,,,,,,,], [,,,,,,,], [,,,,,,,], [,,,,,,,], [,,,,,,,], [,,,,,,,]
  ],
  C1: {
    JobRow: 2,
    BulkToday: 2, 
    StayOrNot: 'なし',
    OptionToday: 0    
  },
  C2: {
    Bulk: 20,
    StayInTruck: 2,
    HardOil: 0,
    Y500: 3,
    PlantCl: 0,
    SypCl: 0,
    Miyoshi: 0,
    Winter: 1
  }
};

/**
 * 入力シートの書式を含むすべてのデータの型定義
 * 
 * @typedef {object} InputSheet_AllData_SCHEMA
 * @property {boolean} flg - 作業登録フラグ
 * @property {(string|number)[][]} values - 入力シート全データ（ヘッダーを含む）
 * @property {string[][]} formats - 表示形式
 * @property {number[][]} sizes - フォントサイズ
 * @property {string[][]} backgrounds - 背景カラー（16進数）
 * @property {string[][]} colors - フォントカラー（16進数）
 * @property {(string|null)[][]} weights - フォントの太さ
 * @property {number} jobRow - 作業内容の行数
 */

/**
 * 法定時間の上限データの型定義
 * 
 * @typedef {object} TimeLimits_SCHEMA
   * @property {number} WORK_MTH  - 当月拘束時間の上限
   * @property {number} WORK_YEAR - 年間拘束時間の上限
   * @property {number} OVER_MTH  - 当月残業時間の上限
   * @property {number} OVER_YEAR - 年間残業時間の上限
*/
