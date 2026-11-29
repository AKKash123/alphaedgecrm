const LOGO_DATA = 'data:image/png;base64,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';
/* ================= CONFIG ================= */
// Paste the Web App URL you get after deploying Code.gs (ends with /exec)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxZTw5o79AY6SSb_WsYkksY4T5LG9IG4yvMtGWbj6hd6NstuNelfxMTRGP_GT90H9VjqQ/exec';

const INSTITUTE = {
  name: 'Alpha Edge Academy',
  tagline: 'Professional Training Institute',
  // edit these lines to show on the PDF (leave '' to hide)
  address: 'New Alipurduar,Alipurduar',
  contact: '+91-9064121650'
  
};
const $ = id => document.getElementById(id);
const money = n => Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let records = [];
let students = [];
let lastBill = null;

/* ---------- API ---------- */
// Sends a request to the Google Sheet backend.
// 1) direct fetch (clear errors, works on https and localhost)
// 2) fallback: hidden form + iframe + postMessage (works from file:// too)
// The same request id is reused, so a retry never saves a bill twice.
async function api(payload) {
  if (SCRIPT_URL.startsWith('PASTE')) throw new Error('Set SCRIPT_URL in script.js first.');
  const body = { ...payload, pass: sessionStorage.getItem('aea_pass') || '', cid: Date.now() + Math.random().toString(36).slice(2) };
  try {
    const res = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },   // avoids CORS preflight
      body: JSON.stringify({ ...body, mode: 'json' })
    });
    return await res.json();
  } catch (e) {
    return viaFrame(body);
  }
}

function viaFrame(body) {
  return new Promise((resolve, reject) => {
    const cid = body.cid;
    const iframe = document.createElement('iframe');
    iframe.name = 'f' + cid; iframe.hidden = true;
    const form = document.createElement('form');
    form.method = 'POST'; form.action = SCRIPT_URL; form.target = iframe.name;
    const input = document.createElement('input');
    input.type = 'hidden'; input.name = 'payload'; input.value = JSON.stringify(body);
    form.append(input);
    document.body.append(iframe, form);

    const done = () => { window.removeEventListener('message', onMsg); clearTimeout(timer); iframe.remove(); form.remove(); };
    const onMsg = e => { if (e.data && e.data.cid === cid) { done(); resolve(e.data); } };
    const timer = setTimeout(() => {
      done();
      reject(new Error('No response from the server. Open your SCRIPT_URL in a new tab: it should say "Alpha Edge billing API is live." If it does not, redeploy Code.gs (New version) with access set to Anyone.'));
    }, 20000);
    window.addEventListener('message', onMsg);
    form.submit();
  });
}

/* ---------- Login ---------- */
function showApp() { $('login').hidden = true; $('app').hidden = false; loadStudents(); }

$('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  $('loginMsg').textContent = 'Checking…';
  sessionStorage.setItem('aea_pass', $('adminPass').value);
  try {
    const r = await api({ action: 'login' });
    if (r.ok) { showApp(); $('loginMsg').textContent = ''; }
    else { sessionStorage.removeItem('aea_pass'); $('loginMsg').textContent = 'Wrong password. Try again.'; }
  } catch (err) {
    sessionStorage.removeItem('aea_pass');
    $('loginMsg').textContent = err.message || 'Could not reach the server.';
  }
});

$('logout').addEventListener('click', () => { sessionStorage.removeItem('aea_pass'); location.reload(); });

if (sessionStorage.getItem('aea_pass')) showApp();

/* ---------- Tabs ---------- */
document.querySelectorAll('.nav[data-tab]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.nav[data-tab]').forEach(b => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.tab').forEach(t => t.hidden = t.id !== btn.dataset.tab);
  if (btn.dataset.tab === 'records') loadRecords();
  if (btn.dataset.tab === 'students') loadStudents();
  if (btn.dataset.tab === 'students' && stuDT) setTimeout(() => stuDT.columns.adjust(), 0);
  if (btn.dataset.tab === 'ledger') loadLedger();
}));

/* ---------- Live totals ---------- */
function updateLive() {
  const total = (+$('regFee').value || 0) + (+$('courseFee').value || 0);
  $('liveTotal').textContent = '₹' + money(total);
  $('liveDue').textContent = '₹' + money(total - (+$('paidAmount').value || 0));
}
['regFee', 'courseFee', 'paidAmount'].forEach(id => $(id).addEventListener('input', updateLive));

/* ---------- Generate bill ---------- */
$('billForm').addEventListener('submit', async e => {
  e.preventDefault();
  const reg = +$('regFee').value, course = +$('courseFee').value, paid = +$('paidAmount').value;
  const total = reg + course;
  const msg = $('billMsg');
  if (paid > total) { msg.className = 'msg error'; msg.textContent = 'Paid amount cannot be more than the total fee.'; return; }

  const bill = {
    name: $('studentName').value.trim(), studentId: $('studentId').value.trim(),
    phone: $('phone').value.trim(), course: $('courseName').value.trim(),
    regFee: reg, courseFee: course, total, paid, due: total - paid, mode: $('payMode').value
  };

  $('genBtn').disabled = true; msg.className = 'msg'; msg.textContent = 'Saving to Google Sheet…';
  try {
    const r = await api({ action: 'save', bill });
    if (!r.ok) throw new Error(r.error || 'Save failed.');
    bill.refId = r.refId; bill.date = r.date;
    lastBill = bill;
    await makePdf(bill);
    msg.className = 'msg ok'; msg.textContent = 'Saved and PDF downloaded.';
    $('rcRef').textContent = bill.refId;
    $('rcInfo').textContent = `${bill.name} · Total ₹${money(bill.total)} · Paid ₹${money(bill.paid)} · Due ₹${money(bill.due)}`;
    $('receipt').hidden = false;
    $('billForm').reset(); updateLive();
  } catch (err) {
    msg.className = 'msg error'; msg.textContent = err.message || 'Something went wrong. Nothing was saved.';
  } finally { $('genBtn').disabled = false; }
});

$('rcDownload').addEventListener('click', () => lastBill && makePdf(lastBill));

/* ---------- Records ---------- */
async function loadRecords() {
  $('recMsg').className = 'msg'; $('recMsg').textContent = 'Loading…';
  try {
    const r = await api({ action: 'list' });
    if (!r.ok) throw new Error(r.error || 'Could not load records.');
    records = r.rows; $('recMsg').textContent = ''; renderRecords();
  } catch (err) { $('recMsg').className = 'msg error'; $('recMsg').textContent = err.message; }
}

function renderRecords() {
  const q = $('search').value.toLowerCase();
  const rows = records.filter(r => Object.values(r).join(' ').toLowerCase().includes(q));
  $('recBody').innerHTML = rows.length ? rows.map((r, i) => `
    <tr>
      <td data-label="Ref ID">${esc(r.refId)}</td><td data-label="Date">${esc(r.date)}</td>
      <td data-label="Student">${esc(r.name)}<br><small class="muted">${esc(r.studentId)} · ${esc(r.phone)}</small></td>
      <td data-label="Course">${esc(r.course)}</td>
      <td class="num" data-label="Total">₹${money(r.total)}</td><td class="num" data-label="Paid">₹${money(r.paid)}</td>
      <td data-label="Due" class="num ${r.due > 0 ? 'due-pos' : 'due-zero'}">₹${money(r.due)}</td>
      <td class="actions"><button data-ref="${esc(r.refId)}">PDF</button> <button class="danger" data-del="${esc(r.refId)}">Delete</button></td>
    </tr>`).join('') : '<tr><td colspan="8" class="muted">No bills found.</td></tr>';
}
$('search').addEventListener('input', renderRecords);
$('refresh').addEventListener('click', loadRecords);
$('recBody').addEventListener('click', async e => {
  const del = e.target.dataset.del;
  if (del) {
    const r = records.find(x => x.refId === del);
    if (!confirm(`Delete bill ${del}${r ? ' for ' + r.name : ''}?\nThis removes it from the Google Sheet and cannot be undone.`)) return;
    const btn = e.target; btn.disabled = true; btn.textContent = 'Deleting…';
    try {
      const res = await api({ action: 'deleteBill', refId: del });
      if (!res.ok) throw new Error(res.error || 'Delete failed.');
      records = records.filter(x => x.refId !== del); renderRecords();
      $('recMsg').className = 'msg ok'; $('recMsg').textContent = `Deleted ${del}.`;
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Delete';
      $('recMsg').className = 'msg error'; $('recMsg').textContent = err.message;
    }
    return;
  }
  const ref = e.target.dataset.ref; if (!ref) return;
  const r = records.find(x => x.refId === ref);
  if (r) makePdf({ ...r, studentId: String(r.studentId), mode: r.mode });
});
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- PDF ---------- */
function logoData() {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve({ data: LOGO_DATA, w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = LOGO_DATA;
  });
}

async function makePdf(b) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210, L = 15, R = 195;
  const navy = [18, 48, 79], blue = [31, 111, 178], green = [34, 163, 90], grey = [107, 120, 134];
  const rs = n => 'Rs. ' + money(n); // standard PDF fonts have no ₹ glyph

  // Header
  const logo = await logoData();

  // Watermark (drawn first so everything sits on top of it)
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.08 }));
  if (logo) {
    const ww = 130, wh = ww * logo.h / logo.w;
    doc.addImage(logo.data, 'PNG', (W - ww) / 2, 150 - wh / 2, ww, wh);
  } else {
    doc.setFont('helvetica', 'bold').setFontSize(48).setTextColor(...navy);
    doc.text(INSTITUTE.name.toUpperCase(), W / 2, 160, { align: 'center', angle: 40 });
  }
  doc.restoreGraphicsState();
  if (logo) { const h = 28, w = h * logo.w / logo.h; doc.addImage(logo.data, 'PNG', L, 10, w, h); }
  const tx = logo ? L + 34 : L;
  doc.setFont('helvetica', 'bold').setFontSize(20).setTextColor(...navy).text(INSTITUTE.name, tx, 21);
  doc.setFont('helvetica', 'normal').setFontSize(10).setTextColor(...grey).text(INSTITUTE.tagline, tx, 27);
  let hy = 32;
  [INSTITUTE.address, INSTITUTE.contact].filter(Boolean).forEach(t => { doc.setFontSize(9).text(t, tx, hy); hy += 4.5; });
  doc.setFont('helvetica', 'bold').setFontSize(24).setTextColor(...blue).text('INVOICE', R, 21, { align: 'right' });
  doc.setFontSize(10).setTextColor(...navy).text('Ref ID: ' + b.refId, R, 28, { align: 'right' });
  doc.setDrawColor(...green).setLineWidth(0.8).line(L, 44, R, 44);

  // Billed to / invoice details
  doc.setFont('helvetica', 'bold').setFontSize(10).setTextColor(...grey).text('BILLED TO', L, 54);
  doc.setFontSize(12).setTextColor(...navy).text(b.name, L, 61);
  doc.setFont('helvetica', 'normal').setFontSize(10).setTextColor(40, 40, 40);
  doc.text('Student ID: ' + b.studentId, L, 67);
  doc.text('Phone: ' + b.phone, L, 73);
  doc.text('Course: ' + b.course, L, 79);

  const rows = [['Invoice date', b.date], ['Payment mode', b.mode || '-'], ['Status', b.due <= 0 ? 'PAID' : (b.paid > 0 ? 'PARTIALLY PAID' : 'UNPAID')]];
  rows.forEach(([k, v], i) => {
    doc.setFont('helvetica', 'normal').setTextColor(...grey).text(k, 125, 61 + i * 6);
    doc.setFont('helvetica', 'bold').setTextColor(...navy).text(String(v), R, 61 + i * 6, { align: 'right' });
  });

  // Table
  let y = 92;
  doc.setFillColor(...navy).rect(L, y, R - L, 10, 'F');
  doc.setFont('helvetica', 'bold').setFontSize(10).setTextColor(255, 255, 255);
  doc.text('Description', L + 4, y + 6.5); doc.text('Amount', R - 4, y + 6.5, { align: 'right' });
  y += 10;
  const lines = [['Registration Fee', b.regFee], ['Course Fee - ' + b.course, b.courseFee]];
  lines.forEach((ln, i) => {
    doc.setFont('helvetica', 'normal').setTextColor(40, 40, 40).text(String(ln[0]).slice(0, 70), L + 4, y + 6.5);
    doc.text(rs(ln[1]), R - 4, y + 6.5, { align: 'right' });
    y += 10;
    doc.setDrawColor(221, 228, 234).setLineWidth(0.3).line(L, y, R, y);
  });
  doc.setDrawColor(221, 228, 234).setLineWidth(0.3).line(L, y, R, y);

  // Totals
  y += 8;
  const tot = (label, val, bold, color) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(bold ? 12 : 10).setTextColor(...color);
    doc.text(label, 125, y); doc.text(rs(val), R - 4, y, { align: 'right' }); y += 8;
  };
  tot('Total Fee', b.total, false, navy);
  tot('Paid Amount', b.paid, false, green);
  doc.setDrawColor(...navy).line(125, y - 5, R, y - 5);
  tot('Due Amount', b.due, true, b.due > 0 ? [192, 57, 43] : green);

  // Footer
  doc.setDrawColor(...navy).setLineWidth(0.3).line(140, 250, R, 250);
  doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(...grey).text('Authorised Signatory', 167.5, 255, { align: 'center' });
  doc.setDrawColor(...green).setLineWidth(0.8).line(L, 268, R, 268);
  doc.setFont('helvetica', 'bold').setFontSize(11).setTextColor(...navy).text('Thank you for choosing ' + INSTITUTE.name, W / 2, 276, { align: 'center' });
  doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor(...grey).text('This is a computer-generated invoice. Fees once paid are non-refundable unless stated otherwise.', W / 2, 282, { align: 'center' });

  doc.save(`${b.refId}_${b.name.replace(/\s+/g, '_')}.pdf`);
}


/* ---------- Student registration ---------- */
async function loadStudents() {
  try {
    const r = await api({ action: 'students' });
    if (!r.ok) throw new Error(r.error);
    students = r.rows; renderStudents(); fillPicker();
  } catch (err) { $('stuMsg').className = 'msg error'; $('stuMsg').textContent = 'Could not load students: ' + err.message; }
}

let stuDT = null;
const escR = (d, t) => t === 'display' ? esc(d) : d;

// Registered students in DataTables format (entries menu, search, sorting, paging)
function renderStudents() {
  if (!(window.jQuery && jQuery.fn.DataTable)) {   // fallback if the DataTables CDN is blocked
    $('stuTable').innerHTML = '<thead><tr><th>Student ID</th><th>Name</th><th>Phone</th><th>Course</th></tr></thead><tbody>' +
      students.map(s => `<tr><td>${esc(s.studentId)}</td><td>${esc(s.name)}</td><td>${esc(s.phone)}</td><td>${esc(s.course)}</td></tr>`).join('') + '</tbody>';
    return;
  }
  if (!stuDT) {
    stuDT = jQuery('#stuTable').DataTable({
      data: students, scrollX: true, pageLength: 10, lengthMenu: [5, 10, 25, 50, 100], order: [],
      columns: [
        { title: 'Student ID', data: 'studentId', render: escR },
        { title: 'Name', data: 'name', render: escR },
        { title: 'Phone', data: 'phone', render: escR },
        { title: 'Email', data: 'email', defaultContent: '', render: escR },
        { title: 'Course', data: 'course', render: escR },
        { title: 'Course fee', data: 'courseFee', className: 'dt-right', render: (d, t) => t === 'display' ? '₹' + money(d) : d },
        { title: 'Registered on', data: 'date', render: escR },
        { title: '', data: null, orderable: false, searchable: false,
          render: (d, t, row) => `<button data-bill="${esc(row.studentId)}">Create bill</button>` }
      ],
      language: { search: 'Search:', lengthMenu: 'Show _MENU_ entries', emptyTable: 'No students registered yet.',
                  info: 'Showing _START_ to _END_ of _TOTAL_ students', infoEmpty: 'No students' }
    });
  } else {
    stuDT.clear().rows.add(students).draw();
  }
  stuDT.columns.adjust();
}

function fillPicker() {
  const cur = $('studentPick').value;
  $('studentPick').innerHTML = '<option value="">Select a student</option>' +
    students.map(s => `<option value="${esc(s.studentId)}">${esc(s.name)} (${esc(s.studentId)})</option>`).join('');
  $('studentPick').value = cur;
}

function fillFromStudent(id) {
  const s = students.find(x => x.studentId === id);
  $('studentName').value = s ? s.name : '';
  $('studentId').value = s ? s.studentId : '';
  $('phone').value = s ? s.phone : '';
  $('courseName').value = s ? s.course : '';
  $('courseFee').value = s ? s.courseFee : '';
  updateLive();
}
$('studentPick').addEventListener('change', e => fillFromStudent(e.target.value));

$('stuTable').addEventListener('click', e => {
  const id = e.target.dataset.bill; if (!id) return;
  $('studentPick').value = id; fillFromStudent(id);
  document.querySelector('.nav[data-tab="newBill"]').click();
});

$('stuForm').addEventListener('submit', async e => {
  e.preventDefault();
  const m = $('stuMsg');
  const student = {
    name: $('sName').value.trim(), phone: $('sPhone').value.trim(), email: $('sEmail').value.trim(),
    course: $('sCourse').value.trim(), courseFee: +$('sFee').value || 0, address: $('sAddr').value.trim()
  };
  $('stuBtn').disabled = true; m.className = 'msg'; m.textContent = 'Saving…';
  try {
    const r = await api({ action: 'addStudent', student });
    if (!r.ok) throw new Error(r.error || 'Save failed.');
    students.unshift(r.student); renderStudents(); fillPicker();
    m.className = 'msg ok'; m.textContent = `Registered. Student ID: ${r.student.studentId}`;
    $('stuForm').reset();
  } catch (err) { m.className = 'msg error'; m.textContent = err.message; }
  finally { $('stuBtn').disabled = false; }
});


/* ---------- Data tables: students and their bills ---------- */
const ld = { rows: [], filtered: [], key: 'name', dir: 1, page: 1, size: 10, open: new Set() };
const sum = (arr, k) => arr.reduce((t, x) => t + (Number(x[k]) || 0), 0);

async function loadLedger() {
  const m = $('ldMsg'); m.className = 'msg'; m.textContent = 'Loading…';
  try {
    const [s, b] = await Promise.all([api({ action: 'students' }), api({ action: 'list' })]);
    if (!s.ok || !b.ok) throw new Error(s.error || b.error || 'Could not load data.');
    students = s.rows; records = b.rows;
    fillPicker(); renderStudents(); buildLedger(); m.textContent = '';
  } catch (err) { m.className = 'msg error'; m.textContent = err.message; }
}

function buildLedger() {
  const map = new Map();
  students.forEach(s => map.set(String(s.studentId), { studentId: String(s.studentId), name: s.name, phone: s.phone, course: s.course, bills: [] }));
  records.forEach(r => {
    const id = String(r.studentId);
    if (!map.has(id)) map.set(id, { studentId: id, name: r.name, phone: r.phone, course: r.course, bills: [] });
    map.get(id).bills.push(r);
  });
  ld.rows = [...map.values()].map(x => ({ ...x, count: x.bills.length, total: sum(x.bills, 'total'), paid: sum(x.bills, 'paid'), due: sum(x.bills, 'due') }));
  ld.page = 1; renderLedger();
}

function renderLedger() {
  const q = $('ldSearch').value.toLowerCase(), f = $('ldFilter').value;
  ld.filtered = ld.rows.filter(x => {
    if (f === 'due' && !(x.due > 0)) return false;
    if (f === 'paid' && !(x.count > 0 && x.due <= 0)) return false;
    if (f === 'nobills' && x.count > 0) return false;
    return !q || [x.studentId, x.name, x.phone, x.course, ...x.bills.map(b => b.refId)].join(' ').toLowerCase().includes(q);
  }).sort((a, b) => {
    const A = a[ld.key], B = b[ld.key];
    return (typeof A === 'number' ? A - B : String(A).localeCompare(String(B), undefined, { numeric: true })) * ld.dir;
  });

  // summary cards
  const due = sum(ld.rows, 'due');
  $('ldStats').innerHTML = `
    <div class="stat"><span>Students</span><b>${ld.rows.length}</b></div>
    <div class="stat"><span>Total billed</span><b>₹${money(sum(ld.rows, 'total'))}</b></div>
    <div class="stat"><span>Collected</span><b class="good">₹${money(sum(ld.rows, 'paid'))}</b></div>
    <div class="stat"><span>Outstanding</span><b class="${due > 0 ? 'bad' : 'good'}">₹${money(due)}</b></div>`;

  // sort indicator
  document.querySelectorAll('#ldHead th[data-sort]').forEach(th => {
    if (th.dataset.sort === ld.key) th.dataset.dir = ld.dir > 0 ? 'asc' : 'desc'; else th.removeAttribute('data-dir');
  });
  $('ldSort').value = ld.key + ':' + (ld.dir > 0 ? 'asc' : 'desc');

  // paging
  const pages = Math.max(1, Math.ceil(ld.filtered.length / ld.size));
  ld.page = Math.min(ld.page, pages);
  const slice = ld.filtered.slice((ld.page - 1) * ld.size, ld.page * ld.size);
  $('ldPage').textContent = `Page ${ld.page} of ${pages} · ${ld.filtered.length} students`;
  $('ldPrev').disabled = ld.page <= 1; $('ldNext').disabled = ld.page >= pages;

  $('ldBody').innerHTML = slice.length ? slice.map(x => {
    const open = ld.open.has(x.studentId);
    const detail = open ? `<tr class="ld-detail"><td colspan="8">${x.bills.length ? `<div class="bill-list">${x.bills.map(b => `
        <div class="bill-item">
          <span><small>Ref ID</small>${esc(b.refId)}</span>
          <span><small>Date</small>${esc(b.date)}</span>
          <span><small>Total</small>₹${money(b.total)}</span>
          <span><small>Paid</small>₹${money(b.paid)}</span>
          <span><small>Due</small><b class="${b.due > 0 ? 'due-pos' : 'due-zero'}">₹${money(b.due)}</b></span>
          <button data-pdf="${esc(b.refId)}">PDF</button>
        </div>`).join('')}</div>` : '<p class="muted">No bills for this student yet.</p>'}</td></tr>` : '';
    return `<tr>
      <td data-label="Student ID">${esc(x.studentId)}</td>
      <td data-label="Student">${esc(x.name)}<br><small class="muted">${esc(x.phone)}</small></td>
      <td data-label="Course">${esc(x.course)}</td>
      <td class="num" data-label="Bills">${x.count}</td>
      <td class="num" data-label="Total">₹${money(x.total)}</td>
      <td class="num" data-label="Paid">₹${money(x.paid)}</td>
      <td class="num ${x.due > 0 ? 'due-pos' : 'due-zero'}" data-label="Due">₹${money(x.due)}</td>
      <td class="actions"><button data-toggle="${esc(x.studentId)}">${open ? 'Hide bills' : 'View bills'}</button><button data-newbill="${esc(x.studentId)}">New bill</button></td>
    </tr>${detail}`;
  }).join('') : '<tr><td colspan="8" class="muted">No students match.</td></tr>';
}

$('ldHead').addEventListener('click', e => {
  const k = e.target.dataset.sort; if (!k) return;
  ld.dir = ld.key === k ? -ld.dir : 1; ld.key = k; ld.page = 1; renderLedger();
});
$('ldSort').addEventListener('change', e => { const [k, d] = e.target.value.split(':'); ld.key = k; ld.dir = d === 'asc' ? 1 : -1; ld.page = 1; renderLedger(); });
$('ldSearch').addEventListener('input', () => { ld.page = 1; renderLedger(); });
$('ldFilter').addEventListener('change', () => { ld.page = 1; renderLedger(); });
$('ldPrev').addEventListener('click', () => { ld.page--; renderLedger(); });
$('ldNext').addEventListener('click', () => { ld.page++; renderLedger(); });
$('ldRefresh').addEventListener('click', loadLedger);

$('ldBody').addEventListener('click', e => {
  const t = e.target.dataset;
  if (t.toggle) { ld.open.has(t.toggle) ? ld.open.delete(t.toggle) : ld.open.add(t.toggle); renderLedger(); }
  else if (t.newbill) { $('studentPick').value = t.newbill; fillFromStudent(t.newbill); document.querySelector('.nav[data-tab="newBill"]').click(); }
  else if (t.pdf) { const r = records.find(x => x.refId === t.pdf); if (r) makePdf({ ...r, studentId: String(r.studentId) }); }
});

$('ldExport').addEventListener('click', () => {
  const cell = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const head = ['Student ID', 'Name', 'Phone', 'Course', 'Bills', 'Total', 'Paid', 'Due', 'Bill Ref IDs'];
  const lines = [head, ...ld.filtered.map(x => [x.studentId, x.name, x.phone, x.course, x.count, x.total, x.paid, x.due, x.bills.map(b => b.refId).join('; ')])];
  const blob = new Blob(['\ufeff' + lines.map(r => r.map(cell).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'alpha-edge-students-bills-' + new Date().toISOString().slice(0, 10) + '.csv';
  document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(a.href);
});


/* ---------- PWA: service worker, install button, offline notice ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

function installHelp() {
  if (location.protocol === 'file:') return 'Installing needs the site to be opened from a web address (https://), not from a file on your computer.';
  if (location.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(location.hostname)) return 'Installing needs HTTPS. Host the site on an https:// address.';
  if (isIOS) return 'On iPhone or iPad: open this page in Safari, tap the Share button, then choose Add to Home Screen.';
  return 'Open the browser menu and choose Install app (or Add to Home screen). If you do not see it, use Chrome or Edge.';
}

async function doInstall() {
  const ev = window.__installEvt;
  if (!ev) { alert(installHelp()); return; }
  ev.prompt(); await ev.userChoice;
  window.__installEvt = null; refreshInstallUI();
}

function refreshInstallUI() {
  const installed = isStandalone();
  $('installBtn').hidden = installed;
  $('installBanner').hidden = installed || !!sessionStorage.getItem('aea_noinstall') || !(window.__installEvt || isIOS);
}

$('installBtn').addEventListener('click', doInstall);
$('installBtn2').addEventListener('click', doInstall);
$('installClose').addEventListener('click', () => { sessionStorage.setItem('aea_noinstall', '1'); refreshInstallUI(); });
window.addEventListener('installready', refreshInstallUI);
window.addEventListener('appinstalled', refreshInstallUI);
refreshInstallUI();

const syncOffline = () => { $('offline').hidden = navigator.onLine; };
window.addEventListener('online', syncOffline); window.addEventListener('offline', syncOffline); syncOffline();
