// Bộ kiểm định độc lập bài giảng Cộng trừ nhẩm qua 10.
// Chạy:  node kiem-dinh.js   (hoặc: node kiem-dinh.js duong/dan/index.html)
// Làm gì: nạp <script> của trang bằng vm (không cần trình duyệt), rồi TÍNH LẠI mọi đáp số,
//         đối chiếu từng bước của 3 mẫu đặt tính, dựng bảng chẩn đoán cho 11 bài cột dọc,
//         kiểm thang sao, cổng tên, 9 field gửi về Google Form, và MÁY NỘP THEO TỪNG CẤP
//         (mỗi cấp 4·5·6·7 đúng MỘT dòng, gửi ngay khi câu cuối của cấp được ghi nhận).
// Exit code 0 = sạch, khác 0 = in ra danh sách lỗi.
const fs = require('fs');
const vm = require('vm');

const FILE = process.argv[2] || require('path').join(__dirname, 'bai-giang-cong-tru-nham', 'index.html');
const html = fs.readFileSync(FILE, 'utf8');

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (scripts.length !== 1) throw new Error('expected 1 inline script, got ' + scripts.length);
const src = scripts[0] + '\n;globalThis.__X = {levelData, colProblems, colNames, buildSubtractionDiagnostic, ROSTER, GRADED_LEVELS, normalizeName, findRoster, starsFor, gradedKeys, isGradedLevel, TOTAL_GRADED, MAX_SAO, keysCuaCap, conCauCuaCap, daXongCap, daDuBonCap, soCapDaGui, capStripHtml, payloadCuaCap, evaluateAnswer, nopCap, sangCap, updateSubmitBar, updateProgressLine, starsHtmlN, saoCuaCap, deBang, mistakeLines, answerLines, ENTRY, FORM_ENDPOINT, SEND_READY, ngayLamBai, draftStore, captureDrafts, clearDrafts, answerRowHtml, pressEnter, luuBai, xoaBai, moLaiBai, renderDiemLuu, diemLuuHomNay, startPractice, backToGate, recordedCount, hienGhiChuPhucHoi, KHO_PHUC_HOI, get runState() { return runState; }, set runState(v) { runState = v; }, get submitted() { return submitted; }, get activeLevelIndex() { return activeLevelIndex; }, set activeLevelIndex(v) { activeLevelIndex = v; }, get capDaNop() { return capDaNop; }, get baoCaoCap() { return baoCaoCap; }, layBaoCao() { return baoCaoDaNop; }};';

function el() {
  return {
    innerText: '', innerHTML: '', className: '', value: '', id: '', name: '', type: '',
    classList: { add() {}, remove() {}, contains() { return false; } },
    appendChild() {}, remove() {}, querySelectorAll() { return []; }, scrollIntoView() {},
  };
}
const STUB = {}; // id -> element giả, cho phép test từng hàm theo DOM dựng sẵn

// localStorage giả có thật: ghi được, đọc được, và bật chế độ "trình duyệt chặn" để
// test xem trang có sống sót khi setItem ném lỗi (ẩn danh / file://) hay không.
const LS = {
  map: new Map(), blocked: false,
  getItem(k) { if (this.blocked) throw new Error('blocked'); return this.map.has(k) ? this.map.get(k) : null; },
  setItem(k, v) { if (this.blocked) throw new Error('blocked'); this.map.set(k, String(v)); },
  removeItem(k) { if (this.blocked) throw new Error('blocked'); this.map.delete(k); }
};

// Mỗi lần trang gọi <form>.submit() là một DÒNG Sheet thật: ghi lại hết, không phát mạng.
const POSTS = [];
function mkGui() {
  const e = el();
  e.children = [];
  e.appendChild = (c) => { e.children.push(c); };
  e.submit = () => { POSTS.push(e); };
  return e;
}

const sandbox = {
  console, Math, JSON, String, Number, Object, Array, parseInt, parseFloat, isNaN, Date, RegExp, Error, Set,
  localStorage: LS,
  document: { getElementById: id => STUB[id] || el(), createElement: mkGui, body: { appendChild() {} } },
  window: { addEventListener() {} },
};
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const X = sandbox.__X;

const fails = [];
const notes = [];
const check = (name, ok, detail) => { if (!ok) fails.push(name + (detail ? ' :: ' + detail : '')); };
const deacc = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const stripTags = s => String(s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ');
// "1 000" -> "1000"
const tight = s => { let t = s; while (/(\d)[ \u00a0]+(\d{3})(\b)/.test(t)) t = t.replace(/(\d)[ \u00a0]+(\d{3})(\b)/g, '$1$2$3'); return t; };
const plain = s => tight(deacc(stripTags(s)).replace(/[−–]/g, '-')).replace(/\s+/g, ' ');
const digitsToInt = arr => Number(arr.filter(x => x !== '').join(''));
function exprValue(str) {
  const s = String(str).replace(/\s+/g, '');
  if (!/^\d+([+\-]\d+)+$/.test(s)) return null;
  const tk = s.match(/\d+|[+\-]/g);
  let acc = Number(tk[0]);
  for (let i = 1; i < tk.length; i += 2) acc = tk[i] === '+' ? acc + Number(tk[i + 1]) : acc - Number(tk[i + 1]);
  return acc;
}

console.log('File: ' + FILE + '  (' + Buffer.byteLength(html) + ' bytes)');

// ============ 1. DOC LAI TOAN BO DAM SO ============
const parsers = [
  { re: /^(\d+)\s*\+\s*\?\s*=\s*(\d+)$/, calc: (a, b) => b - a },
  { re: /^(\d+)\s*\+\s*(\d+)\s*=\s*\?$/, calc: (a, b) => a + b },
  { re: /^(\d+)\s*[−–-]\s*(\d+)\s*=\s*\?$/, calc: (a, b) => a - b },
  { re: /^(.*?)\s*=\s*\?$/, calc: v => exprValue(v) },
];
let total = 0, graded = 0, ungradable = 0;
for (const lvl of Object.keys(X.levelData)) {
  X.levelData[lvl].questions.forEach((q, i) => {
    total++;
    if (X.isGradedLevel(Number(lvl))) graded++;
    const tag = 'L' + lvl + '.' + (i + 1);
    let expected;
    if (q.type === 'column') {
      expected = Number(q.top.replace(/\s+/g, '')) - Number(q.bot.replace(/\s+/g, ''));
      check(tag + ' so bi tru <= so tru', expected > 0);
    } else {
      const text = q.q.replace(/[−–]/g, '-').replace(/\s+/g, ' ').trim();
      let found = null;
      for (const p of parsers) {
        const m = text.match(p.re);
        if (m) { found = p.calc(...m.slice(1).map(v => (/^\d+$/.test(v) ? Number(v) : v))); if (found !== null) break; }
      }
      expected = found;
    }
    if (expected === null || expected === undefined || Number.isNaN(expected)) {
      ungradable++;
      check(tag + ' KHONG DOC DUOC PHEP TINH de doi chieu', false, JSON.stringify(q.q || (q.top + ' - ' + q.bot)));
      return;
    }
    check(tag + ' DAP SO SAI (ans=' + q.ans + ', tinh lai=' + expected + ')', expected === q.ans);
  });
}
notes.push('So cau: ' + total + ' | duoc cham: ' + graded + ' | doc duoc phep tinh: ' + (total - ungradable));

// ============ 2. LOI GIANG expText CUA CAP 1-3 (tai lap co che) ============
for (const lvl of ['1', '2', '3']) {
  X.levelData[lvl].questions.forEach((q, i) => {
    const tag = 'L' + lvl + '.' + (i + 1);
    const t = plain(q.expText);
    check(tag + ' expText khonh chua dap so ' + q.ans, new RegExp('(^|[^\\d])' + q.ans + '([^\\d]|$)').test(t));
    [...t.matchAll(/ban (?:than )?cua (\d+) la (\d+)/g)].forEach(m =>
      check(tag + ' "ban cua ' + m[1] + ' la ' + m[2] + '" KHONG TRON 10', Number(m[1]) + Number(m[2]) === 10));
    [...t.matchAll(/(?:can|bu) (\d+) (?![\d])/g)].forEach(m => { });
    [...t.matchAll(/so (\d+) can (\d+)/g)].forEach(m =>
      check(tag + ' "so ' + m[1] + ' can ' + m[2] + '" KHONG TRON 10', Number(m[1]) + Number(m[2]) === 10));
    [...t.matchAll(/tach (?:so )?(\d+) = (\d+) \+ (\d+)/g)].forEach(m =>
      check(tag + ' "tach ' + m[1] + ' = ' + m[2] + ' + ' + m[3] + '" SAI', Number(m[1]) === Number(m[2]) + Number(m[3])));
    [...t.matchAll(/(?:lay |them )?(\d+) ([+\-]) (\d+) = (\d+)/g)].forEach(m => {
      const a = +m[1], b = +m[3], c = +m[4];
      check(tag + ' phuong trinh loi giai sai: ' + m[0], (m[2] === '+' ? a + b : a - b) === c);
    });
  });
}
// cap 2: kiem tra dung mo hinh "ban than + so le"
X.levelData[2].questions.forEach((q, i) => {
  const m = q.q.match(/(\d+)\s*[−-]\s*(\d+)/);
  const tail = +m[1] - 10, buddy = 10 - (+m[2]);
  check('L2.' + (i + 1) + ' co che ban-than+so-le khong ra ' + q.ans, buddy + tail === q.ans, 'buddy=' + buddy + ' tail=' + tail);
});
// cap 3: mo hinh "tach so nho bu tron 10"
X.levelData[3].questions.forEach((q, i) => {
  const m = q.q.match(/(\d+)\s*\+\s*(\d+)/);
  const big = Math.max(+m[1], +m[2]), small = Math.min(+m[1], +m[2]);
  const buddy = 10 - big, remain = small - buddy;
  check('L3.' + (i + 1) + ' co che bo 10 + phan con lai khong ra ' + q.ans, 10 + remain === q.ans, 'big=' + big + ' buddy=' + buddy + ' remain=' + remain);
  check('L3.' + (i + 1) + ' so nho ' + small + ' khong du bu ' + buddy, small >= buddy);
});
// cap 7: moi cap nhom trong loi giai phai la so that cua phep tinh
X.levelData[7].questions.forEach((q, i) => {
  const t = plain(q.expText);
  const terms = (q.q.match(/\d+/g) || []).map(Number);
  check('L7.' + (i + 1) + ' loi giai khong chua dap so ' + q.ans, t.includes(String(q.ans)));
  [...t.matchAll(/\( (\d+) \+ (\d+) \) = (\d+)/g)].forEach(m => {
    check('L7.' + (i + 1) + ' nhom ( ' + m[1] + ' + ' + m[2] + ' ) khong phai 2 so trong de bai',
      terms.includes(+m[1]) && terms.includes(+m[2]));
    check('L7.' + (i + 1) + ' nhom ' + m[1] + ' + ' + m[2] + ' = ' + m[3] + ' SAI', +m[1] + +m[2] === +m[3]);
  });
});

// ============ 3. BA MAU DAT TINH MUC 4 ============
function dotsAtStep(topStr, botStr, activeCol) {
  const t = topStr.replace(/\s+/g, ''), b = botStr.replace(/\s+/g, '');
  const n = Math.max(t.length, b.length);
  const T = t.padStart(n, '0').split('').map(Number);
  const B = b.padStart(n, '0').split('').map(Number);
  const dots = [];
  let carry = false;
  for (let i = n - 1; i >= activeCol; i--) {
    const eff = B[i] + (carry ? 1 : 0);
    if (T[i] < eff) { carry = true; if (i - 1 >= 0) dots.push(i - 1); } else carry = false;
  }
  return dots.sort((x, y) => x - y);
}
for (const key of Object.keys(X.colProblems)) {
  const p = X.colProblems[key];
  const topS = p.top.join(''), botS = p.bot.join('').trim();
  const diff = Number(topS) - Number(botS);
  const n = p.top.length;
  check('MAU ' + key + ' so bi tru <= so tru', diff > 0);
  p.steps.forEach((st, si) => {
    const tag = 'MAU ' + key + ' buoc ' + (si + 1);
    const full = String(diff).padStart(n, '0');
    const lead = n - String(diff).length;
    const want = full.split('').map((d, i) => (i >= st.activeCol && !(i < lead)) ? d : '');
    check(tag + ' dang so khong khop (' + st.result.join('') + ' vs ' + want.join('') + ')',
      st.result.join('|') === want.join('|'), JSON.stringify(st.result));
    const expDots = dotsAtStep(topS, botS, st.activeCol);
    check(tag + ' DAU CHAM LECH: hien ' + JSON.stringify(st.dotCols) + ' - dang ly ' + JSON.stringify(expDots),
      JSON.stringify(st.dotCols.slice().sort((a, b) => a - b)) === JSON.stringify(expDots));
    const lineTxt = plain(st.lines.join(' '));
    [...lineTxt.matchAll(/ban than cua (\d+) la (\d+)/g)].forEach(m =>
      check(tag + ' ban than sai: ' + m[0], +m[1] + +m[2] === 10));
    [...lineTxt.matchAll(/(\d+) ([+\-]) (\d+) = (\d+)/g)].forEach(m =>
      check(tag + ' phep tinh trong loi giai sai: ' + m[0], (m[2] === '+' ? +m[1] + +m[3] : +m[1] - +m[3]) === +m[4]));
    [...lineTxt.matchAll(/so (\d+) co cham o chan thanh (\d+)/g)].forEach(m =>
      check(tag + ' "so ' + m[1] + ' co cham thanh ' + m[2] + '" SAI (phai +1)', +m[2] === +m[1] + 1));
    [...lineTxt.matchAll(/[Kk]et qua chung: (\d+)/g)].forEach(m =>
      check(tag + ' ket qua chung ' + m[1] + ' != ' + diff, +m[1] === diff));
    if (si === p.steps.length - 1) check(tag + ' buoc cuoi khong noi ket qua chung', /[Kk]et qua chung/.test(lineTxt));
  });
}

// ============ 4. BANG CHAN DOAN TU DONG ============
function diagCells(boardHtml) {
  return boardHtml.split('<div class="flex flex-col items-center px-0.5">').slice(1).map(col => {
    const cells = [...col.matchAll(/<div class="math-cell[^"]*">([\s\S]*?)<\/div>/g)].map(m => stripTags(m[1]).trim());
    return { top: cells[0], bot: cells[1], res: cells[cells.length - 1] };
  });
}
let diagN = 0;
for (const lvl of X.GRADED_LEVELS) {
  X.levelData[lvl].questions.forEach((q, i) => {
    if (q.type !== 'column') return;
    diagN++;
    const tag = 'CHAN DOAN L' + lvl + '.' + (i + 1) + ' (' + q.top + ' - ' + q.bot + ')';
    const d = X.buildSubtractionDiagnostic(q.top, q.bot);
    const cells = diagCells(d.boardHtml);
    const shown = digitsToInt(cells.map(c => c.res));
    check(tag + ' hien ra ' + shown + ' != ' + q.ans, shown === q.ans, cells.map(c => c.res).join(''));
    const n = cells.length;
    check(tag + ' so cot khong bang so chu so', n === Math.max(q.top.length, q.bot.length), n + '');
    check(tag + ' thieu log theo cot', d.stepLogs.length === n, d.stepLogs.length + '/' + n);
    check(tag + ' THU TU LOG DAO NGUOC (log dau tien = "' + plain(d.stepLogs[0]).slice(0, 16) + '")',
      /Cot .on vi/.test(plain(d.stepLogs[0])));
    // chu so tren/duoi phan hien dung de bai
    const tExp = q.top.padStart(n, '').split('');
    const bExp = q.bot.padStart(n, ' ').split('');
    cells.forEach((c, ci) => {
      if (tExp[ci].trim()) check(tag + ' chu so bi tru cot ' + ci + ' hien "' + c.top + '"', c.top === tExp[ci].trim());
      if (bExp[ci].trim()) check(tag + ' chu so tru cot ' + ci + ' hien "' + c.bot + '"', c.bot === bExp[ci].trim());
    });
    // moi lan muon phai co dung 1 dau cham o cot ben trai
    const t = q.top.padStart(n, '0').split('').map(Number);
    const b = q.bot.padStart(n, '0').split('').map(Number);
    let carry = false, expDots = 0;
    for (let k = n - 1; k >= 0; k--) {
      const eff = b[k] + (carry ? 1 : 0);
      if (t[k] < eff) { carry = true; if (k - 1 >= 0) expDots++; } else carry = false;
    }
    const gotDots = (d.boardHtml.match(/foot-dot/g) || []).length;
    check(tag + ' so dau cham ' + gotDots + ' != so lan muon ' + expDots, gotDots === expDots);
    // loi giai trong bang chan doan phai khop che ban-than-10
    [...d.stepLogs.map(plain).join(' ').matchAll(/ban than cua (\d+) la (\d+)/g)].forEach(m =>
      check(tag + ' ban than sai trong loi giai: ' + m[0], +m[1] + +m[2] === 10));
  });
}
const dz1000 = X.buildSubtractionDiagnostic('1000', '347');
check('CHAN DOAN 1000-347 khong hien chu 0 mo o cot nghin', /text-slate-300">0</.test(dz1000.boardHtml));
check('CHAN DOAN 1000-347 thieu gia thich dau cham roi vao o trong', /o trong/.test(plain(dz1000.stepLogs.join(' '))));
notes.push('So bai dat tinh co bang chan doan: ' + diagN);

// ============ 5. THANG SAO ============
const starRows = [];
for (let c = 0; c <= 16; c++) starRows.push(c + '->' + X.starsFor(c, 16) + '*');
notes.push('Thang sao x/16: ' + starRows.join(' '));
check('NGUONG 3 SAI: 14/16 phai 3sao', X.starsFor(14, 16) === 3 && X.starsFor(13, 16) === 2);
check('NGUONG 2 SAI: 10/16 phai 2sao', X.starsFor(10, 16) === 2 && X.starsFor(9, 16) === 1);
check('NGUONG 1 SAI: 5/16 phai 1sao', X.starsFor(5, 16) === 1 && X.starsFor(4, 16) === 0);
check(' toi da 3 sao', X.starsFor(16, 16) === 3);
check('diem 0 -> 0 sao', X.starsFor(0, 16) === 0);

// ============ 6. CONG TEN ============
[['Ban Mai', 'Ban Mai'], ['Mai', 'Ban Mai'], ['mai', 'Ban Mai'], [' MAI ', 'Ban Mai'], ['maI', 'Ban Mai'], ['Mai ', 'Ban Mai'],
['ban mai', 'Ban Mai'], ['BanMai', 'Ban Mai'], ['BAN MAI', 'Ban Mai'],
['Gia Linh', 'Gia Linh'], ['gialinh', 'Gia Linh'], ['Linh', 'Gia Linh'], ['linh', 'Gia Linh'],
['GIA LINH', 'Gia Linh'], ['Trà Giang', 'Trà Giang'], ['tra giang', 'Trà Giang'],
['TrA GIANG', 'Trà Giang'], ['giang', 'Trà Giang'], ['Giang', 'Trà Giang'], ['TraGiang', 'Trà Giang'],
].forEach(([inp, want]) => {
  const r = X.findRoster(inp);
  check('CONG TEN tu choi "' + inp + '" (mong: ' + want + ')', !!r && r.label === want, r ? r.label : 'null');
});
['', '   ', 'An', 'Trang', 'Mai Linh', 'Giang Mai', 'Linh Giang', 'thay', 'Co Mai', 'abc', 'Mia', 'GiNg', 'tra', 'gi', 'mi']
  .forEach(inp => check('CONG TEN lech: chap nhan "' + inp + '" -> ' + (X.findRoster(inp) || {}).label, !X.findRoster(inp)));
check('Danh sach ten = 3 ban', X.ROSTER.length === 3);
notes.push('Ty le % khi 13/16 = ' + Math.round(13 / 16 * 100) + '% (3sao tu 14 cau)');

// ============ 7. CO CAU CHAM DIEM ============
check('TONG CAU DUOC CHAM = 16', X.TOTAL_GRADED === 16 && X.gradedKeys().length === 16, 'duoc ' + X.TOTAL_GRADED);
check('key cham diem khong trung', new Set(X.gradedKeys()).size === 16);
check('cap 1-3 la on luyen', [1, 2, 3].every(l => !X.isGradedLevel(l)));
check('du 4 cap cham diem', X.GRADED_LEVELS.join() === '4,5,6,7');
notes.push('So cau tung cap: ' + Object.keys(X.levelData).map(l => 'L' + l + '=' + X.levelData[l].questions.length).join(' '));
notes.push('Cap 5-6-7 co muon lien hoan: ' + X.levelData[5].questions.concat(X.levelData[6].questions).every(q => {
  const n = Math.max(q.top.length, q.bot.length);
  const t = q.top.padStart(n, '0').split('').map(Number), b = q.bot.padStart(n, '0').split('').map(Number);
  let carry = false, borrows = 0;
  for (let k = n - 1; k >= 0; k--) { const e = b[k] + (carry ? 1 : 0); if (t[k] < e) { carry = true; borrows++; } else carry = false; }
  return borrows >= 2;
}));

// ============ 8. NOI DUNG GUI VE SHEET ============
const attempts = {
  'lvl-4-0': { val: 23, ok: false }, 'lvl-4-1': { val: 257, ok: true }, 'lvl-4-2': { val: 258, ok: true },
  'lvl-5-0': { val: 33656, ok: true }, 'lvl-5-1': { val: 35656, ok: true }, 'lvl-5-2': { val: 33715, ok: true }, 'lvl-5-3': { val: 264569, ok: true },
  'lvl-6-0': { val: 5673, ok: true }, 'lvl-6-1': { val: 26316, ok: true }, 'lvl-6-2': { val: 44386, ok: true }, 'lvl-6-3': { val: 53725, ok: true },
  'lvl-7-0': { val: 2000, ok: true }, 'lvl-7-1': { val: 2000, ok: true }, 'lvl-7-2': { val: 1497, ok: true }, 'lvl-7-3': { val: 3466, ok: true }, 'lvl-7-4': { val: 4800, ok: false },
};
const ml = X.mistakeLines(attempts);
notes.push('loiSai -> ' + ml.join(' | '));
check('loiSai phai co 2 dong', ml.length === 2);
ml.forEach(l => {
  check('loiSai de dinh dau "=" roi ("' + l + '")', !/=\s*em ghi/.test(l));
  check('loiSai thieu dap an dung: ' + l, /, dap an dung \d+$/.test(deacc(l)));
  check('loiSai phai co ten bai dang "Bai 4.1": ' + l, /^Bai [4567]\.\d+: /.test(deacc(l)));
});
const al = X.answerLines(attempts);
check('dapAnCuaEm du 16 dong', al.length === 16);
check('dapAnCuaEm co danh bai', al.every(s => /^Bai [4567]\.\d+ = /.test(deacc(s))));
check('dapAnCuaEm ghi ro dung/sai bang tieng Viet', al.every(s => /\((dung|sai)\)$/.test(deacc(s))));
check('dapAnCuaEm khong con chu cai D/S tron', !al.some(s => / \([DS]\)$/.test(s)));
notes.push('dapAnCuaEm 2 dong dau -> ' + al.slice(0, 2).join(' | '));
const keysNeeded = ['ten', 'ngay', 'dung', 'tong', 'sao', 'phanTram', 'loiSai', 'dapAnCuaEm', 'cap'];
check('9 khoa payload = 9 khoa ENTRY (thêm cột Cấp)', keysNeeded.slice().sort().join() === Object.keys(X.ENTRY).slice().sort().join(), Object.keys(X.ENTRY).join());
check('FORM_ENDPOINT gan that', X.SEND_READY === true && /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/formResponse$/.test(X.FORM_ENDPOINT));
check('entry.* khong trung lap', new Set(Object.values(X.ENTRY)).size === 9);
check('cot Cap tro dung cau "Cap duoc cham" cua Form bai 1', X.ENTRY.cap === 'entry.1137339408', X.ENTRY.cap);
check('moi field dang ky entry.<so>', Object.values(X.ENTRY).every(v => /^entry\.\d+$/.test(v)));
// chu trong source khong duoc con placeholder
check('van dang con cho placeholder form', !/DAN_LINK_FORM_VAO_DAY|forms\/d\/e\/XXXX/.test(html));

// ============ 8b. GIU BAO CAU DA GO + NGAY THANG ============
// Tinh huong that: be go 4 o cap 4, bam Kiem tra cau 1 -> renderQuizList() dung lại
// entire danh sách. Nếu không có kho nháp thì 3 ô còn mất sạch.
for (const k of ['lvl-4-0', 'lvl-4-1', 'lvl-4-2']) delete X.draftStore[k];
const o1 = el(), o2 = el(), o3 = el();
o1.id = 'input-lvl-4-0'; o1.value = '23';
o2.id = 'input-lvl-4-1'; o2.value = '257';
o3.id = 'input-lvl-4-2'; o3.value = '';
const khung = el();
khung.querySelectorAll = () => [o1, o2, o3];
STUB['quiz-container'] = khung;
X.captureDrafts();
check('captureDrafts luu so da go cua cau 1', X.draftStore['lvl-4-0'] === '23', JSON.stringify(X.draftStore));
check('captureDrafts luu so da go cua cau 2', X.draftStore['lvl-4-1'] === '257');
check('captureDrafts khong luu o trong', !('lvl-4-2' in X.draftStore));
const rowHtml = X.answerRowHtml('lvl-4-0', 4, 0, false);
check('o tra loi phai duoc phat lai so be da go', /value="23"/.test(rowHtml), rowHtml.slice(0, 220));
check('o tra loi phai co Enter bam vao', /onkeydown="pressEnter\(event, 4, 0\)"/.test(rowHtml));
const rowHtmlRong = X.answerRowHtml('lvl-4-2', 4, 2, false);
check('o chua go khong bi gan gia tri lang can', /value=""/.test(rowHtmlRong), rowHtmlRong.slice(0, 220));
check('renderQuizList go captureDrafts truoc khi dung lai danh sach',
  /function renderQuizList\(\)\s*\{\s*captureDrafts\(\)/.test(src));
check('evaluateAnswer xoa nhap cua cau da ghi nhan', /delete draftStore\[qKey\]/.test(src));
check('startPractice lam sach kho nhap khi sang ban khac', /function startPractice\(\)[\s\S]{0,400}?clearDrafts\(\)/.test(src));
check('backToGate cung lam sach khi quay lai cong ten', /function backToGate\(\)[\s\S]{0,160}?clearDrafts\(\)/.test(src));

// Ro nhap giua hai ban (tai that trong trinh duyet): Mai go 123 roi quay lai cong,
// Gia Linh mo len phai khong con thay 123.
X.draftStore['lvl-1-0'] = '123';
khung.innerHTML = '<input id="input-lvl-1-0" value="123">';
X.clearDrafts();
check('clearDrafts xoa het kho nhap', Object.keys(X.draftStore).length === 0, JSON.stringify(X.draftStore));
check('clearDrafts xoa ca o dang hien tren man hinh', khung.innerHTML === '', khung.innerHTML);
check('keo phan hoi vao tam mat sau khi ghi nhan (khong trjot focus sang o khac)',
  /keoVaoTamai\('feedback-' \+ qKey\)/.test(src) && !/focusOtTraLoi/.test(src));

// gia tri nhap vao o bi loc ky tu la (o la type=number nhung van khong nen noi chu)
const oRac = el(); oRac.id = 'input-lvl-4-1'; oRac.value = '"><img src=x>';
khung.querySelectorAll = () => [oRac];
X.captureDrafts();
check('captureDrafts loc ky tu lac va khong luu chuoi rong', !('lvl-4-1' in X.draftStore), JSON.stringify(X.draftStore));
const oSo = el(); oSo.id = 'input-lvl-4-1'; oSo.value = '257';
khung.querySelectorAll = () => [oSo];
X.captureDrafts();
check('captureDrafts van luu so hop le sau khi loc', X.draftStore['lvl-4-1'] === '257');

// ngay thang: must be fixed dd/MM/yyyy HH:mm, not browser-locale dependent
const d = new Date(2026, 9, 13, 8, 5);
check('ngayLamBai ra dd/MM/yyyy HH:mm', X.ngayLamBai(d) === '13/10/2026 08:05', X.ngayLamBai(d));
check('payload ngay van dung toLocaleString (ph thuoc ngon ngu trinh duyet)', !/toLocaleString/.test(src));
check('loiSai van dung chu thieu dau', !/'Khong sai cau nao'|'bo trong'|'Bai '/.test(src));
notes.push('ngayLamBai mau -> ' + X.ngayLamBai(d));

// ============ 8c. GIU BAI DO - CHONG "LAM XONG BI VANG RA" ============
// Ben that cua hoc sinh: lam den cap 6 roi trinh duyet nap lai trang (tab bi giai phong,
// keo de tai lai, bam nham nut lam moi) -> toan bo 11 cau da cham mat, trang quay ve cong
// ghi ten. Trang phai giu ho bai lam do va mo lai dung cho.
LS.map.clear();
X.clearDrafts();
X.runState = null;
check('luuBai khi chua lam thi khong de lai gi', X.luuBai() === false && LS.map.size === 0);

X.runState = { key: 'mai', label: 'Ban Mai', attempts: { 'lvl-4-0': { val: '27', ok: true } } };
X.activeLevelIndex = 4;
check('luuBai thanh cong khi dang co bai lam', X.luuBai() === true);
const saved = JSON.parse(LS.map.get(X.KHO_PHUC_HOI));
check('luuBai ghi dung ten', saved.ten === 'Ban Mai', JSON.stringify(saved).slice(0, 120));
check('luuBai ghi dung cau da cham', Object.keys(saved.attempts).length === 1 && saved.attempts['lvl-4-0'].ok === true);
check('luuBai ghi dung cap dang dung', saved.cap === 4);
check('luuBai ghi ca trang thai chua nop', saved.nop === false);
X.xoaBai();
check('xoaBai lam sach kho', LS.map.size === 0);

STUB['resume-note'] = el();
LS.map.set(X.KHO_PHUC_HOI, JSON.stringify({
  ten: 'gialinh',
  attempts: { 'lvl-6-1': { val: '1', ok: false }, 'lvl-6-2': { val: '2', ok: true } },
  cap: 6, nhap: { 'lvl-6-3': '42', 'lvl-5-0': '"><img src=x>' }, nop: false
}));
X.runState = null;
check('moLaiBai dung duoc bai lam do', X.moLaiBai() === true);
check('phuc hoi dung ban', X.runState && X.runState.label === 'Gia Linh', JSON.stringify(X.runState && X.runState.label));
check('phuc hoi dung so cau da ghi nhan', Object.keys(X.runState.attempts).length === 2);
check('recordedCount dem lai dung 2', X.recordedCount() === 2);
check('phuc hoi dung cap 6 dang dung', X.activeLevelIndex === 6);
check('phuc hoi ca so em dang go', X.draftStore['lvl-6-3'] === '42', JSON.stringify(X.draftStore));
check('nhap doc trong kho luu bi chan lai', !('lvl-5-0' in X.draftStore));
check('chua nop thi khong bi danh dau la nop', X.submitted === false);
check('co chu cho em biet la bai duoc giu ho', /2 cau da ghi nhan/.test(deacc(STUB['resume-note'].innerText)), STUB['resume-note'].innerText.slice(0, 90));

LS.map.set(X.KHO_PHUC_HOI, JSON.stringify({ ten: 'An', attempts: { 'lvl-4-0': { val: '1', ok: true } }, cap: 4 }));
check('ten khong con trong danh sach thi bo bai luu', X.moLaiBai() === false);
check('bai cua ten la cung bi xoa khoi may', LS.map.size === 0);

STUB['report-wrap'] = el();
LS.map.set(X.KHO_PHUC_HOI, JSON.stringify({
  ten: 'mai', attempts: { 'lvl-4-0': { val: '27', ok: true } }, cap: 4, nop: true,
  baoCao: { label: 'Ban Mai', correct: 1, total: 16, stars: 0, ngay: '14/10/2026 09:00', attempts: { 'lvl-4-0': { val: '27', ok: true } }, sent: true, lines: [] }
}));
check('nop roi mo lai van thay bao cao', X.moLaiBai() === true && X.submitted === true);
check('bao cao du dung vao khung', STUB['report-wrap'].innerHTML.length > 50, 'dai=' + STUB['report-wrap'].innerHTML.length);

LS.map.set(X.KHO_PHUC_HOI, '{"attempts":');
check('JSON lang khong lam hong trang', X.moLaiBai() === false);
check('JSON lang cung bi xoa', LS.map.size === 0);

// trinh duyet chan localStorage (an danh / file://): trang phai song sot
LS.blocked = true;
X.runState = { key: 'mai', label: 'Ban Mai', attempts: { 'lvl-4-0': { val: '27', ok: true } } };
let nemRaNgoai = false;
try { X.luuBai(); X.captureDrafts(); } catch (e) { nemRaNgoai = true; }
check('localStorage bi chan: khong nem loi ra ngoai', nemRaNgoai === false);
check('localStorage bi chan: luuBai bao that bai chu khong hung', X.luuBai() === false);
check('localStorage bi chan: van gom duoc nhap', X.draftStore['lvl-4-1'] === '257', JSON.stringify(X.draftStore));
LS.blocked = false;
X.runState = null;
LS.map.clear();

// duong noi day (wiring) - thieu 1 trong 5 moc nay la bai do van mat
check('captureDrafts cung luu bai do', /function captureDrafts\(\)[\s\S]{0,400}?luuBai\(\);/.test(src));
check('startPractice luu bai ngay khi bat dau', /function startPractice\(\)[\s\S]{0,1400}?luuBai\(\);\s*\}/.test(src));
check('startPractice xoa bao cao cua lan truoc', /runState = \{ key: kid\.key[\s\S]{0,200}?baoCaoDaNop = null;/.test(src));
check('backToGate xoa sach bai luu (doi ban khong ke plan nhau)', /function backToGate\(\)[\s\S]{0,400}?xoaBai\(\);/.test(src));
check('mo trang len la thu phuc hoi', /DOMContentLoaded[\s\S]{0,300}?moLaiBai\(\)/.test(src));
check('nop bai roi luu ca bao cao (mo lai khong phai lam lai)', /baoCaoDaNop = rec;\s*\n\s*showReport\(kid, rec\);\s*\n\s*luuBai\(\);/.test(src));
check('co cho hien chu phuc hoi trong HTML', /id="resume-note"/.test(html));
notes.push('KHO_PHUC_HOI -> ' + X.KHO_PHUC_HOI);

// ============ 8c2. KHỐI ĐIỂM ĐÃ LƯU CUỐI BÀI ============
// Dùng chung một hàm đo để đột biến THỬ LẠI được trên bản HTML đã đổi vị trí khối.
const htmlN = html.replace(/\r\n/g, '\n'); // file giao là CRLF: neo nhiều dòng phải so trên bản LF
function luatDiemLuu(h) {
  const cuoiSan = h.indexOf('<div id="submit-bar"></div>\n      </div>');
  const vLuu = h.indexOf('id="diem-luu"');
  return [
    ['cuối bài có khối ĐIỂM ĐÃ LƯU với #diem-luu-body', vLuu >= 0 && h.indexOf('id="diem-luu-body"') > vLuu],
    ['khối ĐIỂM ĐÃ LƯU đứng NGOÀI sân luyện tập — mở trang lên chưa bấm tên là đã thấy điểm', cuoiSan >= 0 && vLuu > cuoiSan],
    ['khối ĐIỂM ĐÃ LƯU nằm SAU khung báo cáo, đúng chỗ "cuối bài"', vLuu > h.indexOf('id="report-wrap"')],
    ['khối ĐIỂM ĐÃ LƯU không bị ẩn sẵn', /<div class="luu" id="diem-luu">/.test(h)],
  ];
}
luatDiemLuu(htmlN).forEach(r => check('ĐIỂM ĐÃ LƯU · ' + r[0], r[1]));

// ============ 9. NAM NOI HTML <-> JS ============
const subIds = [...html.matchAll(/id="btn-sub-demo-([\d-]+)"/g)].map(m => m[1]);
const addIds = [...html.matchAll(/id="btn-add-demo-([\d-]+)"/g)].map(m => m[1]);
const subKeys = (src.match(/\['16-8', '15-7', '13-9', '14-6'\]/) || [null])[0];
const addKeys = (src.match(/\['6-8', '7-9', '5-8', '8-7'\]/) || [null])[0];
check('4 nut vi du tru co id dung voi mang key', subIds.sort().join() === ['13-9', '14-6', '15-7', '16-8'].join(), subIds.join());
check('4 nut vi du cong co id dung voi mang key', addIds.sort().join() === ['5-8', '6-8', '7-9', '8-7'].join(), addIds.join());
check('mang key phep tru thieu du 4 vi du', subKeys !== null);
check('mang key phep cong thieu du 4 vi du', addKeys !== null);
check('mo mac trang: sub-card-step3-math = "2 + 6 = 8"', /id="sub-card-step3-math">2 \+ 6 = 8</.test(html));
check('mo mac trang: add-card-step3-math = "10 + 4 = 14"', /id="add-card-step3-math">10 \+ 4 = 14</.test(html));
check('mo mac trang: sub-card-step3-final = 8 (16-8)', /id="sub-card-step3-final">8</.test(html));
check('mo mac trang: add-card-step3-final = 14 (6+8)', /id="add-card-step3-final">14</.test(html));
check('mo mac trang: sub-card-step2-math = "10 - 8 = 2"', /id="sub-card-step2-math">10 − 8 = 2</.test(html));
check('mo mac trang: add-card-step2-remain = 4', /id="add-card-step2-remain">4</.test(html));
// 5 cap ban than 10 trong Muc 1
const pairs = [...html.matchAll(/(\d) \+ (\d) = 10<\/div>/g)].map(m => [+m[1], +m[2]]);
check('MUC 1 co du 5 cap ban than', pairs.length === 5, JSON.stringify(pairs));
pairs.forEach(p => check('MUC 1 cap ' + p[0] + '+' + p[1] + ' != 10', p[0] + p[1] === 10));
// nguoi dung la thay Giao duc, khong con tu "co" chi nguoi dung
const coRefs = [...html.matchAll(/(?:^|\s)([Cc]ô)\s/g)].map(m => m[0]);
notes.push('Chu "Co" con trong file: ' + (coRefs.length ? coRefs.join(' ') : 'khong'));


// ============ 8d. MAY NOP THEO TUNG CAP (4·5·6·7 = 4 DONG RIENG) ============
// Cat nghia cua phe thay: ban cu doi be ngoi lam het 16 cau thuoc 4 cap thi ket qua moi di.
// Doan nay chay canh "lam den cau cuoi cua cap la gui" trong vm, bat lai tung POST.
function napTrang(srcText) {
  const ST = {}, lsl = new Map(), posts = [];
  function mkel() {
    const n = {
      innerText: '', innerHTML: '', className: '', value: '', id: '', name: '', type: '',
      children: [],
      classList: { add() {}, remove() {}, contains() { return false; } },
      appendChild(c) { n.children.push(c); }, remove() {}, querySelectorAll() { return []; },
      scrollIntoView() {}, submit() { posts.push(n); },
    };
    return n;
  }
  const sb = {
    console, Math, JSON, String, Number, Object, Array, parseInt, parseFloat, isNaN, Date, RegExp, Error, Set,
    localStorage: {
      getItem: k => (lsl.has(k) ? lsl.get(k) : null),
      setItem: (k, v) => { lsl.set(k, String(v)); },
      removeItem: k => { lsl.delete(k); },
    },
    document: {
      getElementById: id => (ST[id] || (ST[id] = mkel())),
      createElement: () => mkel(),
      body: { appendChild() {} },
    },
    window: { addEventListener() {} },
  };
  vm.runInContext(srcText, vm.createContext(sb));
  return { X: sb.__X, ST, lsl, posts };
}

function doanNopCap(srcText) {
  const rows = [];
  const R = (ten, ok) => rows.push([ten, !!ok]);
  const g = napTrang(srcText);
  const X = g.X, ST = g.ST, posts = g.posts;
  let err = '';
  const tryg = fn => { try { return fn(); } catch (e) { err = String((e && e.message) || e); return null; } };
  const dong = i => {
    const p = posts[i === undefined ? posts.length - 1 : i];
    if (!p) return {};
    const o = {};
    (p.children || []).forEach(c => { if (c.name) o[c.name] = c.value; });
    return o;
  };
  const f = ten => dong()[X.ENTRY[ten]];
  const dk = l => X.keysCuaCap(l);
  const ghi = (l, i, sai) => {
    const q = X.levelData[l].questions[i];
    X.activeLevelIndex = l; // bé phải ĐỨNG ở cấp đang làm thì màn trạng thái mới nói chuyện của cấp đó
    ST['input-' + dk(l)[i]] = { value: String(sai ? q.ans + 1 : q.ans) };
    tryg(() => X.evaluateAnswer(l, i));
  };
  const lamCap = l => dk(l).forEach((k, i) => ghi(l, i, false));
  const dB = () => String(ST['diem-luu-body'].innerHTML);
  const demHang = () => (dB().match(/class="luu-dong/g) || []).length;

  // --- Khối ĐIỂM ĐÃ LƯU cuối bài: em CHƯA bấm tên vẫn phải thấy điểm của mình ---
  tryg(() => X.renderDiemLuu());
  R('máy còn trống: khối điểm nói thẳng là chưa có kết quả nào', /Chưa có kết quả nào lưu trong máy em/.test(dB()));

  ST['name-input'] = { value: 'mai' };
  tryg(() => X.startPractice());

  // --- Cấp 4 có 3 câu: mới 2 câu thì im lặng, câu thứ 3 mới gửi ---
  ghi(4, 0, true); ghi(4, 1, true);
  R('Cấp 4 mới 2/3 câu: CHƯA gửi dòng nào', posts.length === 0 && err === '');
  ghi(4, 2, false);
  R('câu CUỐI của Cấp 4 vừa ghi nhận: đúng MỘT dòng đi ngay', posts.length === 1);
  R('dòng Cấp 4: cột Tổng = số câu của cấp (3), không phải 16', f('tong') === '3');
  R('dòng Cấp 4: Cấp=4 · đúng=1 · 1★ · 33%',
    f('cap') === '4' && f('dung') === '1' && f('sao') === '1' && f('phanTram') === '33%');
  R('dòng Cấp 4: tên em + ngày tháng dd/MM/yyyy HH:mm',
    f('ten') === 'Ban Mai' && /^\d\d\/\d\d\/\d{4} \d\d:\d\d$/.test(String(f('ngay'))));
  R('lời sai cấp 4 chỉ kê Bài 4.x', /^Bài 4\.1: .*\| Bài 4\.2: /.test(String(f('loiSai'))));
  R('đáp án cấp 4 đúng 3 dòng, không trộn cấp khác',
    String(f('dapAnCuaEm')).split(' | ').length === 3 && !/Bài [567]\./.test(String(f('dapAnCuaEm'))));
  R('thanh trạng thái báo Cấp 4 đã gửi về thầy', /đã gửi về bảng điểm/.test(ST['submit-bar'].innerHTML));
  R('dải biên lai 4 cấp hiện ở mọi màn', /Cấp 4 ·/.test(ST['submit-bar'].innerHTML) && /Cấp 7 ·/.test(ST['submit-bar'].innerHTML));
  R('gọi lại nopCap(4): KHÔNG nhân thêm dòng', tryg(() => X.nopCap(4)) === false && posts.length === 1);

  // --- khối điểm cuối bài TỰ vẽ lại: cấp vừa gửi là hàng cấp đó đổi ngay ---
  R('khối điểm vẽ lại khi nộp kín Cấp 4, không chờ em bấm gì thêm', /đã nộp 1\/4 cấp · tổng 1\/12 sao/.test(dB()));
  R('khối điểm: hàng Cấp 4 đúng 1/3 câu · 1★ · đã về bảng điểm của thầy',
    /Cấp 4 · đã nộp · <span class="math-font">1\/3<\/span> câu đúng · 1★ · đã về bảng điểm của thầy/.test(dB()));
  R('khối điểm: Cấp 5·6·7 chưa làm nhưng vẫn đếm đủ số câu của từng cấp',
    /Cấp 5 · chưa làm · 4 câu/.test(dB()) && /Cấp 6 · chưa làm · 4 câu/.test(dB()) && /Cấp 7 · chưa làm · 5 câu/.test(dB()));
  R('khối điểm: đúng 4 hàng cấp, không thừa hàng nào', demHang() === 4);

  // --- Cấp 5·6·7: mỗi cấp thêm đúng MỘT dòng ---
  lamCap(5);
  R('Cấp 5 đủ câu: dòng thứ 2, Cấp=5 · Tổng=4', posts.length === 2 && f('cap') === '5' && f('tong') === '4');
  lamCap(6);
  R('Cấp 6: dòng thứ 3, 3★ · 100%', posts.length === 3 && f('cap') === '6' && f('sao') === '3' && f('phanTram') === '100%');
  lamCap(7);
  R('Cấp 7 (5 câu): dòng thứ 4, Tổng=5', posts.length === 4 && f('cap') === '7' && f('tong') === '5');
  R('đủ 4 cấp: tổng kết hiện ra mà KHÔNG có POST thứ 5', X.submitted === true && posts.length === 4);
  R('mỗi dòng POST mang đủ 9 cột + _charset_',
    [0, 1, 2, 3].every(i => Object.values(X.ENTRY).every(n => dong(i)[n] !== undefined) && dong(i)._charset_ === 'utf-8'));
  R('màn tổng kết: đúng 4 dòng biên lai, mỗi cấp một dòng',
    (ST['report-wrap'].innerHTML.match(/<span>\d+\/\d+ câu đúng<\/span>/g) || []).length === 4);
  R('tổng kết cộng 4 cấp: 14/16 câu · 10★ trên 12 ô',
    ST['report-wrap'].innerHTML.indexOf('14 / 16 câu đúng') >= 0 &&
    ST['report-wrap'].innerHTML.indexOf('10 sao trên tối đa 12 sao') >= 0 &&
    (ST['report-wrap'].innerHTML.match(/text-amber-400">★/g) || []).length === 10 &&
    (ST['report-wrap'].innerHTML.match(/text-slate-300">☆/g) || []).length === 2);
  R('màn tổng kết có avatar của em (không vỡ ảnh)',
    ST['report-wrap'].innerHTML.indexOf('src="undefined"') < 0 && /mai-rua\.png/.test(ST['report-wrap'].innerHTML));
  R('tổng kết nói rõ mỗi cấp một dòng', /Mỗi cấp đã gửi riêng một dòng/.test(ST['report-wrap'].innerHTML));
  R('liết kê 4 cấp: có chữ "Đã nộp 4 cấp"', /Đã nộp 4 cấp/.test(ST['report-wrap'].innerHTML));
  R('khối điểm sau 4 cấp: đã nộp 4/4 · tổng 10/12 sao · cả 4 hàng đều "đã nộp"',
    /đã nộp 4\/4 cấp · tổng 10\/12 sao/.test(dB()) && (dB().match(/luu-da/g) || []).length === 4);

  // --- mở lại trang: không được gửi trùng ---
  const saved = JSON.parse(g.lsl.get(X.KHO_PHUC_HOI) || '{}');
  R('kho giữ bài cất dấu đã gửi của cả 4 cấp', [4, 5, 6, 7].every(l => saved.nopCap && saved.nopCap[l] === true));
  R('kho giữ bài cất 4 biên lai cấp', [4, 5, 6, 7].every(l => saved.baoCaoCap && saved.baoCaoCap[l] && saved.baoCaoCap[l].cap === l));
  const g2 = napTrang(srcText);
  g2.lsl.set(g2.X.KHO_PHUC_HOI, JSON.stringify(saved));
  g2.ST['name-input'] = { value: 'mai' };
  // trang vừa mở: runState còn null — khối điểm phải đọc THẲNG kho trong máy em
  tryg(() => g2.X.renderDiemLuu());
  const dB2 = () => String(g2.ST['diem-luu-body'].innerHTML);
  R('mở lại trang (chưa bấm tên): đủ 4 hàng cấp lấy từ kho, vẫn 4/4 · 10 sao',
    (dB2().match(/class="luu-dong/g) || []).length === 4 && /đã nộp 4\/4 cấp · tổng 10\/12 sao/.test(dB2()));
  R('mở lại trang: khối điểm ghi tên bạn trong kho, không phải tên ô nhập', /<b>Ban Mai<\/b>/.test(dB2()));
  R('mở lại: dựng tiếp được bài đã nộp', tryg(() => g2.X.moLaiBai()) === true);
  R('mở lại: KHÔNG gửi thêm dòng nào', g2.posts.length === 0);
  R('mở lại: hiện lại đúng màn tổng kết 4 dòng', /Mỗi cấp đã gửi riêng một dòng/.test(g2.ST['report-wrap'].innerHTML));

  // --- luật cấu trúc trên nguồn ---
  R('nopCap là nơi DUY NHẤT gọi sendResult',
    /function nopCap\(lvlIdx\)[\s\S]{0,700}?sendResult\(rec\)/.test(srcText) &&
    !/function submitPractice\(\)[\s\S]{0,1400}?sendResult\(/.test(srcText) &&
    !/function evaluateAnswer[\s\S]{0,1200}?sendResult\(/.test(srcText));
  R('evaluateAnswer kích nộp khi cấp đủ câu', /if \(daXongCap\(levelIdx\)\) nopCap\(levelIdx\)/.test(srcText));
  R('luuBai cất nopCap + baoCaoCap', /nopCap: capDaNop,\s*\n\s*baoCaoCap: baoCaoCap/.test(srcText));
  R('startPractice xoá dấu đã gửi khi sang bạn khác', /function startPractice\(\)[\s\S]{0,500}?capDaNop = \[\];\s*\n\s*baoCaoCap = \[\];/.test(srcText));
  R('JS không ném suốt 16 câu + mở lại', err === '');
  R('mở trang lên: init gọi renderDiemLuu ngay sau moLaiBai', /moLaiBai\(\); \/\/[^\n]*\n\s*renderDiemLuu\(\);/.test(srcText));
  R('luuBai vẽ lại khối điểm trước khi báo đã cất bài', /function luuBai\(\)[\s\S]{0,700}?renderDiemLuu\(\);\s*\n\s*return true;/.test(srcText));
  R('xoaBai vẽ lại khối điểm — đổi bạn là điểm bạn cũ phải hết', /function xoaBai\(\)[\s\S]{0,200}?renderDiemLuu\(\);/.test(srcText));

  // --- sang bạn khác: điểm bạn cũ không được nằm lại cuối bài ---
  const errTruocDoiBan = err;
  tryg(() => X.backToGate());
  R('đổi bạn: JS không ném khi đưa em về cổng tên', err === errTruocDoiBan);
  R('đổi bạn: khối điểm cuối bài xóa trắng, hết số của bạn cũ',
    /Chưa có kết quả nào lưu trong máy em/.test(dB()) && !/đã nộp/.test(dB()));
  return { rows, posts: posts.length, err };
}

const srcN = src.replace(/\r\n/g, '\n'); // file giao là CRLF: neo nhiều dòng phải so trên bản LF
const doanCo = doanNopCap(srcN);
doanCo.rows.forEach(r => check('8d · ' + r[0], r[1], doanCo.err ? '[lỗi JS: ' + doanCo.err + ']' : ''));
notes.push('8d: ' + doanCo.posts + ' POST bắt được cho 4 cấp · ' + doanCo.rows.filter(r => r[1]).length + '/' + doanCo.rows.length + ' hàng đạt');
const xanh = doanCo.rows.filter(r => r[1]).map(r => r[0]);

// Mỗi đột biến phải làm HỎNG ít nhất một hàng đang xanh.
const DOT_BIEN = [
  ['cấp đủ câu nhưng không tự gửi', 'if (daXongCap(levelIdx)) nopCap(levelIdx); // đủ câu cấp này là gửi ngay, không chờ 4 cấp', ''],
  ['dòng Sheet quên cột Cấp', 'cap: String(lvlIdx)', "cap: ''"],
  ['mất dấu chống gửi trùng', 'if (!runState || !isGradedLevel(lvlIdx) || capDaNop[lvlIdx] || !daXongCap(lvlIdx)) return false;', 'if (!runState || !isGradedLevel(lvlIdx) || !daXongCap(lvlIdx)) return false;'],
  ['kho không lưu dấu đã gửi', '          nopCap: capDaNop,\n          baoCaoCap: baoCaoCap\n', ''],
  ['màn tổng kết lén gửi thêm một dòng', 'function submitPractice() {\n      if (submitted) return;', 'function submitPractice() {\n      if (submitted) return;\n      sendResult(payloadCuaCap(4, runState.attempts));'],
  ['đủ 4 cấp mà không dựng màn tổng kết', 'if (daDuBonCap()) submitPractice(); // màn tổng kết chỉ hiển thị, không gửi dòng thứ 5', ''],
  ['nộp xong mà khối điểm cuối bài vẫn là số của lúc trước', '        renderDiemLuu();\n        return true;', '        return true;'],
  ['đổi bạn xong điểm bạn cũ vẫn nằm cuối bài', '      try { localStorage.removeItem(KHO_PHUC_HOI); } catch (e) {}\n      renderDiemLuu();', '      try { localStorage.removeItem(KHO_PHUC_HOI); } catch (e) {}'],
  ['mở trang lên mà khối điểm cuối bài còn trống', '      moLaiBai(); // có bài làm dở (trang vừa bị nạp lại) thì dựng tiếp, không bắt ghi tên lại\n      renderDiemLuu();', '      moLaiBai(); // có bài làm dở (trang vừa bị nạp lại) thì dựng tiếp, không bắt ghi tên lại'],
];
DOT_BIEN.forEach(d => {
  if (srcN.indexOf(d[1]) < 0) { check('8d · đột biến "' + d[0] + '" có neo thật', false, 'khong tim thay neo trong nguon'); return; }
  const mm = doanNopCap(srcN.split(d[1]).join(d[2]));
  const hong = mm.rows.filter(r => !r[1]).map(r => r[0]);
  check('8d · ĐỘT BIẾN "' + d[0] + '" phải bị bắt',
    hong.length > 0 && hong.some(t => xanh.indexOf(t) >= 0),
    hong.length ? 'hong: ' + hong.slice(0, 2).join(' / ') : (mm.err ? 'nem loi ' + mm.err : 'KHONG HANG NAO HONG'));
  const chay = hong.filter(t => xanh.indexOf(t) >= 0).slice(0, 3).join(' / ');
  notes.push('8d · đột biến "' + d[0] + '" ⇒ ' + (chay ? 'cháy ' + chay : 'KHONG HANG NAO HONG'));
});

// đột biến VỊ TRÍ khối điểm: đổi chỗ trong HTML phải làm hỏng đúng luật đang xanh
const DOT_BIEN_HTML = [
  ['khối điểm bị nhét vào sân luyện tập — chưa bấm tên là chưa thấy điểm',
    '<div id="submit-bar"></div>\n      </div>',
    '<div id="submit-bar"></div>\n        <div class="luu" id="diem-luu"><h3>ĐIỂM ĐÃ LƯU Ở CUỐI BÀI</h3><div id="diem-luu-body"></div></div>\n      </div>'],
  ['khối điểm bị ẩn sẵn tới lúc nộp bài', '<div class="luu" id="diem-luu">', '<div class="luu hidden" id="diem-luu">'],
];
const xanhLuu = luatDiemLuu(htmlN).filter(r => r[1]).map(r => r[0]);
DOT_BIEN_HTML.forEach(d => {
  if (htmlN.indexOf(d[1]) < 0) { check('ĐIỂM ĐÃ LƯU · đột biến "' + d[0] + '" có neo thật', false, 'khong tim thay neo trong html'); return; }
  const hong = luatDiemLuu(htmlN.split(d[1]).join(d[2])).filter(r => !r[1]).map(r => r[0]);
  check('ĐIỂM ĐÃ LƯU · ĐỘT BIẾN "' + d[0] + '" phải bị bắt',
    hong.length > 0 && hong.some(t => xanhLuu.indexOf(t) >= 0),
    hong.length ? 'hong: ' + hong.join(' / ') : 'KHONG LUAT NAO HONG');
  notes.push('ĐIỂM ĐÃ LƯU · đột biến "' + d[0] + '" ⇒ ' + (hong.length ? 'cháy ' + hong.join(' / ') : 'KHONG LUAT NAO HONG'));
});

// hàng ÂM TINH: chỉ đổi màu nền, máy nộp không việc gì ⇒ mọi hàng phải im lặng
const amTinh = doanNopCap(srcN.split('bg-emerald-800').join('bg-emerald-801'));
check('8d · ÂM TINH (chỉ đổi màu nền dải biên lai) phải im lặng',
  amTinh.rows.every(r => r[1]), amTinh.rows.filter(r => !r[1]).map(r => r[0]).join(' / ') || amTinh.err);

console.log('=== GHI CHU ===');
notes.forEach(n => console.log('  - ' + n));
console.log('=== ' + (fails.length ? 'LOI (' + fails.length + ')' : 'KHONG PHAT HIEN LOI') + ' ===');
fails.forEach(f => console.log('  ! ' + f));
process.exitCode = fails.length ? 1 : 0;
