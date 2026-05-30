/**
 * スクリプトプロパティを安全に取得・パースする汎用関数
 * 
 * @param {string} key - プロパティ名
 * @param {*} defaultValue - 取得失敗時や空の場合のデフォルト値 (省略時は空オブジェクト)
 * @return {*} パースされたデータ
 */
function getPropSafely(key, defaultValue = null) {

  const props = PropertiesService.getScriptProperties();

  try {
    const value = props.getProperty(key);
    
    // 値が null または空文字の場合は即座にデフォルト値を返す
    if (value === null || value === "") {
      return defaultValue;
    }

    // JSONとしてパースを試みる
    // 数値や真偽値、JSON文字列などはここを通過する
    try {
      return JSON.parse(value);
    } catch(e) {
      // JSONではない「ただの文字列」の場合はそのまま返す
      return value;   
    }

  } catch(e) {
    console.error(`プロパティ [${key}] の取得中にエラーが発生しました: ${e.message}`);
    return defaultValue;
  }
}

/**
 * スクリプトプロパティを保存する汎用関数
 * 
 * @param {string} key - プロパティ名
 * @param {any} value - 保存する値（オブジェクト、配列、数値、文字列など）
 */
function setPropSafely(key, value) {

  const props = PropertiesService.getScriptProperties();

  try {
    props.setProperty(key, JSON.stringify(value));
  } catch(e) {
    props.setProperty(key, String(value));
  }
}

/**
 * スクリプトプロパティを削除する汎用関数
 * 
 * @param {string} key - プロパティ名
 */
function removeProp(key) {

  const props = PropertiesService.getScriptProperties();
  props.deleteProperty(key);
  
}

/**
 * すべての引数が有効なデータであるかを確認する
 * - 1. null または undefined ではない
 * - 2. 配列の場合：長さがあり、かつ「すべてが空」ではないこと
 * - 3. その他の場合（数値の0や空文字含む）：1のチェックを抜けていれば true
 * @param {...*} args - チェックしたい任意のデータ
 * @returns {boolean}
 */
function isAllValidData(...args) {
  return args.every(arg => {
    // 1. null または undefined なら即座に false
    if (arg === null || arg === undefined) return false;

    // 2. 配列の場合：長さがあり、かつ「すべてが空」ではないこと
    if (Array.isArray(arg)) {
      return arg.length > 0 && arg.some(hasValue);
    }

    // 3. その他の場合（数値の0や空文字含む）：1のチェックを抜けていれば true
    return true;
  });
}

/**
 * カスタムフィルタ関数
 * 
 * null、undefined、空白文字列をブランクと判断します。
 * Array.prototype.filter() のコールバックとして使用することを想定します。
 * 
 * @param {(object|string|number|null|undefined)} item 配列の各要素
 * @returns {boolean}
 */
function hasValue(item) {

  if (item === null || item === undefined) {
    // null(object型) undefined（undefined型）は除外
    return false;
  }

  switch (typeof item) {

    case 'string':
      // 空白文字 を除去した結果が 空文字''でなければ通過
      return item.replace(/[\s\u3000]/g, '') !== '';

    case 'number':
      // NaN は除外
      if (Number.isNaN(item)) {
        return false;
      }
      // 0 以上の数値なら通過
      return item >= 0;

    case 'object':
      // Dateオブジェクトは通過
      if (item instanceof Date) {
        return true;
      }
      // 空オブジェクト{} と空配列[] は除外
      return Object.keys(item).length > 0;

    default:
      // 上記以外は除外
      return false;
  }
  
}
