/**
 * Alpha Edge Academy - Billing backend (Google Apps Script)
 * Paste into script.google.com from inside your Google Sheet:
 * Extensions > Apps Script. Then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone).
 */
const ADMIN_PASSWORD = 'change-this-password';
const SHEET_NAME = 'Bills';
const TZ = 'Asia/Kolkata';
const HEADERS = ['Ref ID', 'Date', 'Student Name', 'Student ID', 'Phone', 'Course',
  'Registration Fee', 'Course Fee', 'Total', 'Paid', 'Due', 'Payment Mode', 'Timestamp'];

let CID = '';

// Replies with a tiny page that posts the result to the parent window (works from any origin)
function out(obj) {
  obj = obj || {};
  obj.cid = CID;
  const json = JSON.stringify(obj).replace(/</g, '\\u003c');
  return HtmlService
    .createHtmlOutput('<script>window.top.postMessage(' + json + ',"*");</script>')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// Run THIS once from the editor (select "authorize" > Run) to grant Sheet permissions.
function authorize() {
  getSheet();
  getStudentSheet();
  Logger.log('Authorized. Sheet "' + SHEET_NAME + '" is ready.');
}

const STUDENT_SHEET = 'Students';
const STUDENT_HEADERS = ['Student ID', 'Registered On', 'Name', 'Phone', 'Email', 'Course', 'Course Fee', 'Address', 'Timestamp'];

function getStudentSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(STUDENT_SHEET);
  if (!sh) sh = ss.insertSheet(STUDENT_SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(STUDENT_HEADERS);
    sh.getRange(1, 1, 1, STUDENT_HEADERS.length).setFontWeight('bold').setBackground('#22a35a').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#12304f').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  try {
    const req = JSON.parse(e.parameter.payload);
    CID = req.cid || '';
    if (req.pass !== ADMIN_PASSWORD) return out({ ok: false, error: 'Unauthorized' });
    if (req.action === 'login') return out({ ok: true });

    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const sh = getSheet();

      if (req.action === 'save') {
        const b = req.bill;
        const now = new Date();
        // Counter that never reuses a number, even after bills are deleted
        const props = PropertiesService.getScriptProperties();
        let seq = Number(props.getProperty('billSeq')) || (sh.getLastRow() - 1);
        seq += 1;
        props.setProperty('billSeq', String(seq));
        const refId = 'AEA-' + Utilities.formatDate(now, TZ, 'yyMM') + '-' + String(seq).padStart(4, '0');
        const date = Utilities.formatDate(now, TZ, 'dd MMM yyyy');
        sh.appendRow([refId, date, b.name, "'" + b.studentId, "'" + b.phone, b.course,
          b.regFee, b.courseFee, b.total, b.paid, b.due, b.mode, now]);
        return out({ ok: true, refId: refId, date: date });
      }

      if (req.action === 'list') {
        const values = sh.getDataRange().getValues().slice(1).reverse(); // newest first
        const rows = values.map(v => ({
          refId: v[0], date: (v[1] instanceof Date ? Utilities.formatDate(v[1], TZ, 'dd MMM yyyy') : v[1]), name: v[2], studentId: String(v[3]), phone: String(v[4]),
          course: v[5], regFee: v[6], courseFee: v[7], total: v[8], paid: v[9], due: v[10], mode: v[11]
        }));
        return out({ ok: true, rows: rows });
      }

      if (req.action === 'deleteBill') {
        const last = sh.getLastRow();
        if (last < 2) return out({ ok: false, error: 'Bill not found.' });
        const ids = sh.getRange(2, 1, last - 1, 1).getValues();
        for (let i = 0; i < ids.length; i++) {
          if (String(ids[i][0]) === String(req.refId)) { sh.deleteRow(i + 2); return out({ ok: true }); }
        }
        return out({ ok: false, error: 'Bill not found. It may already be deleted.' });
      }

      if (req.action === 'addStudent') {
        const x = req.student, st = getStudentSheet(), now = new Date();
        const id = 'AES' + Utilities.formatDate(now, TZ, 'yy') + String(st.getLastRow()).padStart(4, '0');
        const date = Utilities.formatDate(now, TZ, 'dd MMM yyyy');
        st.appendRow([id, date, x.name, "'" + x.phone, x.email, x.course, x.courseFee, x.address, now]);
        return out({ ok: true, student: { studentId: id, date: date, name: x.name, phone: x.phone,
          email: x.email, course: x.course, courseFee: x.courseFee, address: x.address } });
      }

      if (req.action === 'students') {
        const rows = getStudentSheet().getDataRange().getValues().slice(1).reverse().map(v => ({
          studentId: String(v[0]),
          date: (v[1] instanceof Date ? Utilities.formatDate(v[1], TZ, 'dd MMM yyyy') : v[1]),
          name: v[2], phone: String(v[3]), email: v[4], course: v[5], courseFee: v[6], address: v[7]
        }));
        return out({ ok: true, rows: rows });
      }

      return out({ ok: false, error: 'Unknown action' });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}