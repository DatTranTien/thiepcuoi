/**
 * Lưu "Lời chúc" và "Danh sách người mừng cưới" vào Google Sheets.
 * Danh sách mừng cưới CHỈ có tên và thời gian — không có số tiền.
 * Cách cài: xem mục "Kết nối Google Sheets" trong README.md
 */
const SHEET_WISH = 'LoiChuc';
const SHEET_GIFT = 'MungCuoi';

function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Chặn công thức độc hại khi ai đó cố gõ "=..." vào ô
function clean_(v, max) {
  return String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, max || 500);
}

function doPost(e) {
  const p = e.parameter || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = new Date();
    if (p.type === 'wish') {
      sheet_(SHEET_WISH, ['Thời gian', 'Tên', 'Lời chúc', 'Hiển thị'])
        .appendRow([now, clean_(p.name, 60), clean_(p.message), true]);
    } else if (p.type === 'gift') {
      sheet_(SHEET_GIFT, ['Thời gian', 'Tên người mừng', 'Ghi chú'])
        .appendRow([now, clean_(p.name, 60), '']);
    }
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Trang thiệp chỉ đọc được lời chúc. Danh sách mừng cưới không bao giờ được trả ra ngoài.
function doGet(e) {
  if ((e.parameter || {}).action !== 'wishes') return json_({ ok: true });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_WISH);
  if (!sh || sh.getLastRow() < 2) return json_([]);
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues();
  const list = rows
    .filter((r) => r[1] && r[2] && r[3] !== false) // đổi cột "Hiển thị" thành FALSE để ẩn lời chúc
    .map((r) => ({ time: new Date(r[0]).toISOString(), name: String(r[1]), message: String(r[2]) }))
    .reverse()
    .slice(0, 200);
  return json_(list);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
