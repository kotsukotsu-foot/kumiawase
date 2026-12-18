/**
 * 組み合わせアプリ 公開用スクリプト（スコア受け付けつき） 2026-12-18 版
 * このスプレッドシート（公開用の対戦表）だけを読み書きします。
 * @OnlyCurrentDoc
 */
var SHEET = '公開データ', SCORE_SHEET = 'スコア', CHUNK = 40000;

/** 初回だけ実行：シートを用意して公開キーを作ります（すでにあるキーは変えません） */
function setup() {
  var ss = SpreadsheetApp.getActive();
  if (!ss.getSheetByName(SHEET)) ss.insertSheet(SHEET);
  scoreSheet_();
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('PUBLISH_KEY')) p.setProperty('PUBLISH_KEY', Utilities.getUuid().replace(/-/g, '').slice(0, 16));
  Logger.log('公開キー: ' + p.getProperty('PUBLISH_KEY'));
}

function scoreSheet_() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SCORE_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SCORE_SHEET);
    sh.appendRow(['id', '受付', 'ラウンド', '試合', 'コート', 'rev', 'A', 'B', '点数', '状態']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k) || ''; }

function doGet(e) {
  var q = (e && e.parameter) || {};
  if (q.pull) {                                   // 運営アプリ：届いたスコアを受け取る
    if (!q.k || q.k !== prop_('PUBLISH_KEY')) return out_({ error: 'key' });
    return out_({ ok: true, items: pending_() });
  }
  if (q.st) {                                     // 審判用ページ：送ったスコアが届いたかの確認
    var row = findRow_(String(q.st));
    return out_({ got: !!row, state: row ? row[9] : '' });
  }
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  if (!sh || sh.getLastRow() < 1) return out_({ empty: true });
  var v = sh.getRange(1, 1, sh.getLastRow(), 2).getValues();
  var updatedAt = v[0][1], txt = v.map(function (r) { return r[0]; }).join('');
  if (!txt) return out_({ empty: true });
  return out_({ data: JSON.parse(txt), updatedAt: updatedAt });
}

function doPost(e) {
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return out_({ error: 'json' }); }
  if (b.act === 'score') return score_(b);
  if (!b.key || b.key !== prop_('PUBLISH_KEY')) return out_({ error: 'key' });
  if (b.act === 'done') return done_(b);
  if (b.sk) PropertiesService.getScriptProperties().setProperty('SCORE_KEY', String(b.sk));
  if (b.clear) { clearBoard(); return out_({ ok: true }); }
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET) || SpreadsheetApp.getActive().insertSheet(SHEET);
  var txt = JSON.stringify(b.data), rows = [];
  for (var i = 0; i < txt.length; i += CHUNK) rows.push([txt.slice(i, i + CHUNK), i ? '' : new Date().toISOString()]);
  sh.clearContents();
  sh.getRange(1, 1, rows.length, 2).setValues(rows);
  return out_({ ok: true, rev: b.data && b.data.rev });
}

/** 審判用ページからのスコアを受け付けます（合言葉が合うときだけ） */
function score_(b) {
  var sk = prop_('SCORE_KEY');
  if (!sk || b.sk !== sk) return out_({ error: 'sk' });
  if (!b.id || !(b.s instanceof Array) || b.s.length > 5) return out_({ error: 'bad' });
  var s = b.s.map(function (g) { return [Math.max(0, Math.min(99, parseInt(g[0], 10) || 0)), Math.max(0, Math.min(99, parseInt(g[1], 10) || 0))]; });
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (findRow_(String(b.id))) return out_({ ok: true, dup: true });
    scoreSheet_().appendRow([String(b.id).slice(0, 40), new Date().toISOString(), +b.ri || 0, +b.mi || 0, +b.c || 0, +b.rev || 0,
      String(b.a || '').slice(0, 80), String(b.b || '').slice(0, 80), JSON.stringify(s), '']);
  } finally { lock.releaseLock(); }
  return out_({ ok: true });
}

function findRow_(id) {
  var sh = scoreSheet_(), n = sh.getLastRow();
  if (n < 2) return null;
  var v = sh.getRange(2, 1, n - 1, 10).getValues();
  for (var i = v.length - 1; i >= 0; i--) if (String(v[i][0]) === id) return v[i];
  return null;
}

function pending_() {
  var sh = scoreSheet_(), n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 10).getValues().filter(function (r) { return r[0] && !r[9]; }).slice(-200).map(function (r) {
    return { id: String(r[0]), at: r[1], ri: +r[2], mi: +r[3], c: +r[4], rev: +r[5], a: r[6], b: r[7], s: JSON.parse(r[8] || '[]') };
  });
}

/** 運営アプリで「反映」「捨てる」を押したものに印をつけます */
function done_(b) {
  var ids = {}, sh = scoreSheet_(), n = sh.getLastRow();
  (b.ids || []).forEach(function (x) { ids[String(x)] = 1; });
  if (n < 2) return out_({ ok: true });
  var r = sh.getRange(2, 1, n - 1, 10), v = r.getValues();
  v.forEach(function (row) { if (ids[String(row[0])]) row[9] = b.st === 'discard' ? '捨てた' : '反映'; });
  r.setValues(v);
  return out_({ ok: true });
}

/** 見る用ページと届いたスコアを空にします */
function clearBoard() {
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  if (sh) sh.clearContents();
  var sc = SpreadsheetApp.getActive().getSheetByName(SCORE_SHEET);
  if (sc && sc.getLastRow() > 1) sc.deleteRows(2, sc.getLastRow() - 1);
}
