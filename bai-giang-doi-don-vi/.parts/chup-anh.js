// CHUP ẢNH bằng Chrome headless để MẮT NGƯỜI xem được thật (không chỉ đo hộp).
//   node bai-giang-doi-don-vi/.parts/chup-anh.js            -> bộ ảnh mặc định (Mục 1 + phản hồi)
//   node bai-giang-doi-don-vi/.parts/chup-anh.js 5          -> chỉ ảnh số 5 trong danh sách
// Ảnh PNG ghi ra thư mục tạm, KHÔNG nằm trong repo.
const fs = require("fs");
const path = require("path");
const D = require("./dung-chung.js");
const src = fs.readFileSync(D.SRC, "utf8");

const che = muc => `<style>
  body > header, #hero, .hero, nav, footer, #co-dock { display:none !important; }
  body > div > section { display:none !important; }
  body > div > section#${muc} { display:block !important; }
  ${muc === "muc-2" ? "#name-gate, .lvl-head, #level-tabs, #progress-line { display:none !important; }" : ""}
</style>`;

// chạy ĐÚNG máy của bé: bấm thẻ rồi bấm ô / nhập thật rồi chấm — ảnh là thứ bé sẽ thấy
const may = String.raw`
function O(k, i) { return document.querySelector('#bn-' + k + ' .udigit[data-cot="' + i + '"]'); }
function CH(k) { return document.querySelector('#bn-' + k + ' .keo[data-loai="so"]'); }
function NH(k) { return document.querySelector('#bn-' + k + ' .nhay'); }
function keo(c) { var al = document.getElementById('self-test-alert'); if (al) al.style.display = 'none';
  window.scrollTo(0, c.getBoundingClientRect().top + window.scrollY - 6); }
function chay(k, D, tu, den, loi) {
  CO_TAT = true; UTAB[k].set(String(D), tu, den);
  if (loi === 'cot') { CH(k).click(); O(k, den).click(); }
  CH(k).click(); O(k, tu).click();
  if (loi === 'tat') { NH(k).click(); O(k, Math.max(tu, den)).click(); }
  var huong = den > tu ? 1 : -1, vi = tu, n = Math.abs(den - tu) - (loi === 'tat' ? 1 : 0);
  for (var j = 0; j < n; j++) {
    if (loi === 'nguoc' && j === 1) { NH(k).click(); O(k, vi - huong).click(); }
    NH(k).click(); vi += huong; O(k, vi).click();
  }
  keo(document.getElementById('bn-' + k));
}
function chiDat(k, D, tu, den) {
  CO_TAT = true; UTAB[k].set(String(D), tu, den);
  CH(k).click(); O(k, tu).click(); keo(document.getElementById('bn-' + k));
}
/* lược đồ MỘT flow: bật từng chiều rồi chụp — ảnh phải hiện đúng nhãn ×10/÷10 và đường bay của ếch */
function DIR(d) {
  CO_TAT = true;
  var b = document.querySelector('#flow-dir [data-dir="' + d + '"]');
  if (b) b.click();
  keo(document.getElementById('flow-dir'));
}
function chayKep(i) {
  CO_TAT = true;
  document.querySelectorAll('#tabs-1 .demo')[i].click();
  var e = EX1[i], k = e.fam, huong = e.to > e.from ? 1 : -1, vi = e.from;
  CH(k).click(); O(k, e.from).click();
  for (var j = e.from; j !== e.to; j += huong) { NH(k).click(); vi += huong; O(k, vi).click(); }
  keo(document.getElementById('bn-' + k));
}
/* mở MỤC 7: nhập câu thật, bấm Kiểm tra, rồi cuộn tới khung phản hồi có sơ đồ nhảy */
function fb(cap, j, sai) {
  CO_TAT = true;
  document.getElementById('name-gate').classList.add('hidden');
  document.getElementById('practice-wrap').classList.remove('hidden');
  runState = { key: 'qc', label: 'QC', attempts: {} }; nhap = {}; submitted = false; curLevel = cap;
  renderTabs(); renderLevel(cap);
  var qq = LEVELS[cap].qs[j], k = qKey(cap, j);
  var inp = document.getElementById('in-' + k);
  if (!inp) return;
  inp.value = sai ? '999999' : String(qq.ans);
  /* câu HAI Ô: máy chấm đòi CẢ HAI ô mới chịu chấm ⇒ phải đổ ô "đứng lại" nữa,
     nếu không checkAnswer return sớm và ảnh chụp một khung trống. */
  var inp2 = document.getElementById('in-' + k + '-b');
  if (inp2) inp2.value = String(qq.ans2 == null ? '' : qq.ans2);
  checkAnswer(k);
  keo(document.getElementById('fb-' + k).parentNode);
}
/* khối ĐIỂM ĐÃ LƯU cuối bài: dựng thật hai trạng thái (cấp đã nộp + cấp đang làm dở) rồi
   cuộn tới khối — ảnh này là bằng chứng mắt thấy cho lỗi "không thấy phần chấm điểm lưu". */
function diemLuu() {
  CO_TAT = true;
  document.getElementById('name-gate').classList.add('hidden');
  document.getElementById('practice-wrap').classList.remove('hidden');
  var at = {};
  LEVELS[4].qs.forEach(function (q, i) { at[qKey(4, i)] = { val: String(q.ans), ok: true }; });
  LEVELS[5].qs.slice(0, 3).forEach(function (q, i) { at[qKey(5, i)] = { val: '999999', ok: false }; });
  runState = { key: 'qc', label: 'Ban Mai', anh: '', attempts: at }; nhap = {}; submitted = false; curLevel = 5;
  capDaNop[4] = true;
  baoCaoCap[4] = { cap: 4, label: 'Ban Mai', correct: 8, total: 8, stars: 3, phanTram: '100%',
    ngay: '03/11/2026 09:12', sent: true };
  renderTabs(); renderLevel(5); renderDiemLuu();
  keo(document.getElementById('diem-luu'));
}
/* BẢNG ĐIỂM NGAY DƯỚI BÀI (#diem-cap): một cấp đã gửi, cấp em đang đứng có câu sai.
   Ảnh này là bằng chứng mắt thấy cho luật "điểm tính ngay dưới bài + sổ lỗi sai của cấp đó". */
function diemCap(cap) {
  CO_TAT = true;
  document.getElementById('name-gate').classList.add('hidden');
  document.getElementById('practice-wrap').classList.remove('hidden');
  var at = {};
  LEVELS[4].qs.forEach(function (q, i) { at[qKey(4, i)] = { val: String(q.ans), ok: true }; });
  LEVELS[5].qs.slice(0, 4).forEach(function (q, i) {
    at[qKey(5, i)] = { val: i === 1 ? '999999' : String(q.ans), ok: i !== 1 };
  });
  runState = { key: 'qc', label: 'Ban Mai', anh: '', attempts: at }; nhap = {}; submitted = false; curLevel = cap;
  renderTabs(); renderLevel(cap);
  keo(document.getElementById('diem-cap'));
}
/* KÍN CẤP LÀ TỰ NHẢY: đổ sẵn các câu cấp 4, rồi BẤM THẬT câu cuối ⇒ máy chấm chạy nguyên
   mạch (nopCap + sangCapKeTiep). Chặn form.submit để KHÔNG có dòng nào thật lên Sheet của thầy. */
function tuNhay() {
  CO_TAT = true;
  HTMLFormElement.prototype.submit = function () { };
  document.getElementById('name-gate').classList.add('hidden');
  document.getElementById('practice-wrap').classList.remove('hidden');
  var cuoi = LEVELS[4].qs.length - 1, at = {};
  LEVELS[4].qs.forEach(function (q, i) {
    if (i !== cuoi) at[qKey(4, i)] = { val: String(q.ans), ok: true };
  });
  runState = { key: 'qc', label: 'Ban Mai', anh: '', attempts: at }; nhap = {}; submitted = false; curLevel = 4;
  renderTabs(); renderLevel(4);
  var qq = LEVELS[4].qs[cuoi], k = qKey(4, cuoi);
  document.getElementById('in-' + k).value = String(qq.ans);
  if (qq.tach) document.getElementById('in-' + k + '-b').value = String(qq.ans2);
  checkAnswer(k);
  keo(document.getElementById('submit-bar'));
}
`;

const danh_sach = [
  { ten: "1-len-moi-vao", muc: "muc-1", goi: "chiDat('len',5,0,3)", w: 760 },
  { ten: "2-len-3-cunhay", muc: "muc-1", goi: "chay('len',5,0,3,false)", w: 760 },
  { ten: "3-area-2-so-0", muc: "muc-1", goi: "chay('area',4,0,1,false)", w: 760 },
  { ten: "4-len-nguoc-xoa-0", muc: "muc-1", goi: "chay('len',5000,3,0,false)", w: 760 },
  { ten: "5-co-sai-do", muc: "muc-1", goi: "chay('mass',3,0,3,'tat')", w: 760 },
  { ten: "6-dien-thoai-390", muc: "muc-1", goi: "chay('len',5,0,3,'cot')", w: 390 },
  { ten: "7-pb-dung-cap2", muc: "muc-2", goi: "fb(2,0,false)", w: 760 },
  { ten: "8-pb-sai-kep-3kg45g", muc: "muc-2", goi: "fb(5,2,true)", w: 760 },
  { ten: "9-pb-sai-dien-tich", muc: "muc-2", goi: "fb(6,3,true)", w: 390 },
  { ten: "10-flow-xuong", muc: "muc-1", goi: "DIR('xuong')", w: 760 },
  { ten: "11-flow-nguoc", muc: "muc-1", goi: "DIR('nguoc')", w: 760 },
  { ten: "12-kep-cong-dong", muc: "muc-1", goi: "chayKep(5)", w: 760 },
  { ten: "13-hang-o-0-buoc-cap1", muc: "muc-2", goi: "fb(1,2,false)", w: 760 },
  { ten: "14-hang-o-hai-chan-760", muc: "muc-2", goi: "fb(7,0,false)", w: 760 },
  { ten: "15-hang-o-hai-chan-390", muc: "muc-2", goi: "fb(7,0,false)", w: 390 },
  { ten: "16-hang-o-ngoai-thang", muc: "muc-2", goi: "fb(7,2,true)", w: 760 },
  { ten: "17-diem-luu-cuoi-bai", muc: "muc-2", goi: "diemLuu()", w: 760 },
  { ten: "18-diem-cap-duoi-bai", muc: "muc-2", goi: "diemCap(5)", w: 760 },
  { ten: "19-diem-cap-390", muc: "muc-2", goi: "diemCap(5)", w: 390 },
  { ten: "20-tu-nhay-sang-cap-5", muc: "muc-2", goi: "tuNhay()", w: 760 },
];

const chon = process.argv.length > 2 ? +process.argv[2] : 0, ep = +process.argv[3] || 0;
const jobs = chon ? [Object.assign({}, danh_sach[chon - 1], { ten: "chon-" + chon, w: ep || danh_sach[chon - 1].w })] : danh_sach;

jobs.forEach(x => {
  D.ghi(x.ten + "-page.html", src.replace("</body>", che(x.muc) + "<script>window.addEventListener('load',function(){setTimeout(function(){" +
    may + x.goi + ";},600);});</scr" + "ipt></body>"));
  D.ghi(x.ten + ".html", `<!doctype html><meta charset="utf-8"><body style="margin:0">
<iframe style="width:${x.w}px;height:1400px;border:0;display:block" src="${x.ten}-page.html"></iframe></body>`);
  const png = path.join(D.TMP, x.ten + ".png");
  require("child_process").execFileSync(D.chrome(), ["--headless=new", "--disable-gpu", "--allow-file-access-from-files",
    "--hide-scrollbars", "--virtual-time-budget=20000", "--screenshot=" + png,
    "--window-size=" + (x.w + 20) + ",1400", D.url(x.ten + ".html")], { stdio: "ignore" });
  console.log(fs.existsSync(png) ? "✓ " + png + "  " + fs.statSync(png).size + " byte"
                                 : "✕ KHÔNG CHỤP ĐƯỢC " + x.ten);
});
