/* =============================================================================
   probe-hep.js — cửa BỀ RỘNG THẬT của bài 2 (Đổi đơn vị đo lường)
     node bai-giang-doi-don-vi/.parts/probe-hep.js

   Vì sao cửa này tồn tại: mọi probe khác đo bằng cách ép `#practice-wrap` về 300px, nhưng
   quy tắc `@media (max-width: 560px)` của trình duyệt CHỈ chạy theo VIEWPORT THẬT — thu hộp
   giả không bật nó. Ngày 4/11 đúng chỗ này lộ ra: 10 câu GHÉP NGƯỢC (hai ô) tràn khỏi thẻ
   câu, trang buộc bé KÉO NGANG 31–121px trên điện thoại dù mọi probe khác vẫn xanh.
   Cửa này nạp nguyên file giao vào ba iframe 760 / 390 / 320px (máy tính → iPhone 14 →
   iPhone SE) rồi đo trên bố cục thật của từng bề rộng.

   Luật: H0 khối tự kiểm của trang im lặng (không đỏ) ở mọi bề rộng
         H1 không bề rộng nào phải kéo ngang
         H2 hàng trả lời nằm trọn trong thẻ câu
         H3 hàng trả lời ≤ hai dòng và chữ trên nút không bị gấp đôi
         H4 khối giải thích ≤ 72px trên máy tính, ≤ 104px trên điện thoại
         H5 hàng ô tô màu không rớt dòng và nằm trọn trong hộp phản hồi
         H6 bảng điểm dưới bài: mỗi cấp ĐÚNG MỘT dòng, khối nằm trong thẻ bài, và thanh
            trạng thái không được biến phần cuối bài thành bức tường chữ (≤56px máy tính,
            ≤84px điện thoại)
   Đột biến: mỗi hàng cấy một lỗi layout thật ⇒ cửa PHẢI đỏ đúng luật ghi ở cột `luat`;
             hàng ÂM TINH phải còn xanh ⇒ chứng minh cửa không đỏ ăn lung tung.

   Bẫy đã trả giá (5/11): `@media (max-width: 560px)` KHÔNG tăng độ đặc hiệu. Rule thu ô thang
   đặt TRƯỚC rule `.nh-o` gốc thì bị rule gốc đè — trên máy vẫn đúng, chỉ_probe-hep chạy trên
   bề rộng THẬT mới thấy bảy cột tràn hộp. Vì vậy mọi rule điện thoại của khối nằm cuối bài.

   Không có request nào ra ngoài: `form.submit` và `nopCap` bị làm câm trong iframe trước khi
   chấm ⇒ Sheet của thầy không thêm dòng rác.
   ============================================================================= */
const fs = require("fs");
const path = require("path");
const D = require("./dung-chung.js");

const NGUON = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const RONG = [760, 390, 320];

/* ---------------- HÀM ĐO (chạy trong wrapper, đọc sang iframe cùng gốc) ---------------- */
const DO = String.raw`function () {
  var out = {};
  RONGX.forEach(function (w, i) {
    var fw = document.getElementById('f' + i), iw = fw.contentWindow, id = fw.contentDocument;
    /* Làm câm TRƯỚC khi chấm: (1) form.submit — không có dòng thật nào lên Sheet của thầy;
       (2) nopCap — khỏi bắn pháo bông che mất hộp đang đo; (3) sangCapKeTiep — cấp vừa kín
       là trang đổi cấp và #fb- của cấp đó bay khỏi DOM, mọi ô đo hỏng oan. */
    iw.HTMLFormElement.prototype.submit = function () { };
    var gocNop = iw.nopCap, gocSang = iw.sangCapKeTiep;
    iw.nopCap = function () { }; iw.sangCapKeTiep = function () { return false; };
    var loi = [], soCau = 0, soKhoi = 0, caoMax = 0, hangMax = 0, dongMax = 0, sbMax = 0;
    function chk(biet, dung, chiTiet) { if (!dung) loi.push(biet + ' ✗ ' + chiTiet); }
    id.getElementById('name-gate').classList.add('hidden');
    id.getElementById('practice-wrap').classList.remove('hidden');
    iw.runState = { key: 'qc', label: 'QC', anh: '', attempts: {} };
    iw.submitted = false; iw.nhap = {};
    /* H6 — BẢNG ĐIỂM + THANH TRẠNG THÁI ngay dưới bài. Ba điều: mỗi cấp đúng MỘT dòng (bé quét
       bốn dòng là thấy hết điểm của mình), khối nằm trọn trong thẻ bài, và phần CHỮ của thanh
       trạng thái không được thành bức tường chữ. Nhánh có NÚT "Gửi kết quả" không tính: cái
       nút 50px cao là thiết kế để bấm, không phải chữ choán màn. */
    function doDiemVaBar(nhan) {
      var dc = id.getElementById('diem-cap'), sb = id.getElementById('submit-bar');
      if (!dc || !sb) { chk('H6', false, nhan + ': không có khối điểm (#diem-cap) dưới bài'); return; }
      var the = id.getElementById('quiz-container').getBoundingClientRect(), dcr = dc.getBoundingClientRect();
      chk('H6', dcr.right - the.right <= 1 && dcr.left >= the.left - 1,
        nhan + ': bảng điểm dưới bài tràn khỏi thẻ bài ở ' + w + 'px');
      [].slice.call(dc.querySelectorAll('.kq-dong')).forEach(function (p) {
        var h = Math.round(p.getBoundingClientRect().height);
        /* MỘT dòng ở mọi màn, riêng iPhone SE (320px) cho hai dòng: chỗ trống của khối chỉ còn
           221px trong khi dòng dài nhất — "Cấp 7 · 10/10 câu đúng · đã gửi · 3/3 sao" — cần
           ~252px, và xuống chữ dưới 11px là trẻ lớp 4 không đọc nổi nữa. Ba dòng là HỎNG. */
        var hen = w === 320 ? 40 : 24;
        dongMax = Math.max(dongMax, h);
        chk('H6', h <= hen, nhan + ': dòng "' + p.textContent.slice(0, 26).trim() + '" cao ' + h +
          'px (cho phép ≤' + hen + ') ở ' + w + 'px — bảng điểm cấp đang thành đoạn văn, bé không quét nổi bốn dòng');
      });
      if (sb.querySelector('button')) return;
      /* Đếm DÒNG chữ, không đo pixel tuyệt đối: ở 320px một câu ngắn cũng trải 3–4 dòng,
         nên ngưỡng px từng báo đỏ đúng lúc bố cục đang gọn (5/11). Luật thật là lời nhắc
         không được vượt bốn dòng — bản cũ là bảy dòng (năm dòng cam đậm + dải xám trùng). */
      var soDong = 0;
      [].slice.call(sb.querySelectorAll('p')).forEach(function (p) {
        var lh = parseFloat(iw.getComputedStyle(p).lineHeight) || 20;
        soDong += Math.max(1, Math.round(p.getBoundingClientRect().height / lh));
      });
      sbMax = Math.max(sbMax, soDong);
      chk('H6', soDong <= 4, nhan + ': lời nhắc dưới bài trải ' + soDong +
        ' dòng (cho phép ≤4) ở ' + w + 'px — nó choán hết chỗ của bảng điểm');
    }
    Object.keys(iw.LEVELS).forEach(function (Lv) {
      iw.curLevel = +Lv; iw.renderLevel(iw.curLevel);
      var qc = id.getElementById('quiz-container');
      var card = qc.getBoundingClientRect();
      iw.LEVELS[Lv].qs.forEach(function (qq, j) {
        soCau++;
        var k = 'lvl-' + Lv + '-' + j;
        var inp = id.getElementById('in-' + k);
        chk('H2', !!inp, 'câu ' + Lv + '.' + (j + 1) + ': không có ô trả lời');
        if (!inp) return;
        var qi = inp.parentNode, r = qi.getBoundingClientRect();
        var nut = qi.querySelector('.btn').getBoundingClientRect();
        chk('H2', r.right - card.right <= 1, 'câu ' + Lv + '.' + (j + 1) + ' (' + qq.q + '): hàng trả lời tràn ' +
          Math.round(r.right - card.right) + 'px khỏi thẻ câu ở ' + w + 'px');
        chk('H3', r.height <= (qq.tach ? 100 : 52), 'câu ' + Lv + '.' + (j + 1) + ': hàng trả lời cao ' +
          Math.round(r.height) + 'px (' + (qq.tach ? 'hai ô' : 'một ô') + ') ở ' + w + 'px');
        chk('H3', nut.height >= 44 && nut.height <= 52, 'câu ' + Lv + '.' + (j + 1) + ': nút cao ' +
          Math.round(nut.height) + 'px — phải đủ 44px cho ngón tay trẻ con bấm trúng và không được gấp chữ thành hai dòng');
        hangMax = Math.max(hangMax, Math.round(r.height));
        inp.value = String(qq.ans);
        var b = id.getElementById('in-' + k + '-b');
        if (b) b.value = String(qq.ans2);
        iw.checkAnswer(k);
        doDiemVaBar('câu ' + Lv + '.' + (j + 1));
        var fb = id.getElementById('fb-' + k), m = fb.querySelector('.nh-mini');
        if (!m) return;
        soKhoi++;
        var fbr = fb.getBoundingClientRect(), mr = m.getBoundingClientRect();
        var ds = m.querySelectorAll('.nh-o'), hang = m.querySelector('.nh-hang');
        var hangR = hang.getBoundingClientRect();
        var dau = [].map.call(ds, function (x) { return Math.round(x.getBoundingClientRect().top); });
        var lech = dau.length ? Math.max.apply(null, dau) - Math.min.apply(null, dau) : 0;
        chk('H5', lech === 0, 'câu ' + Lv + '.' + (j + 1) + ': hàng ô RỚT DÒNG (lệch ' + lech + 'px giữa các ô) — vùng sửa lỗi thành ba bốn dòng');
        chk('H5', hangR.right - fbr.right <= 1, 'câu ' + Lv + '.' + (j + 1) + ': hàng ô tràn ' +
          Math.round(hangR.right - fbr.right) + 'px ra ngoài hộp phản hồi — phải kéo ngang mới đọc hết cái thang');
        var hen = w === 760 ? 72 : 104;
        caoMax = Math.max(caoMax, Math.round(mr.height));
        chk('H4', mr.height <= hen, 'câu ' + Lv + '.' + (j + 1) + ' ở ' + w + 'px: khối giải thích cao ' +
          Math.round(mr.height) + 'px (cho phép ≤' + hen + ')');
      });
      /* Nhánh "Cấp N đã gửi về bảng điểm" bé chỉ thấy sau cú nộp THẬT. Ở đây nopCap bị câm
         (chống dòng rác trên Sheet của thầy) nên dựng ĐÚNG hình dạng báo cáo rồi đo, xong trả
         lại nguyên trạng — form.submit vẫn câm từ đầu nên không có request nào đi. */
      if (iw.GRADED.indexOf(+Lv) >= 0) {
        var soQ = iw.LEVELS[Lv].qs.length, gocB = iw.baoCaoCap[+Lv], gocD = iw.capDaNop[+Lv];
        iw.capDaNop[+Lv] = true;
        iw.baoCaoCap[+Lv] = { correct: soQ, total: soQ, stars: 3, phanTram: '100%', sent: true };
        iw.curLevel = +Lv; iw.renderLevel(+Lv); iw.renderDiemCap(); iw.renderSubmitBar();
        doDiemVaBar('cấp ' + Lv + ' đã gửi');
        if (gocD) iw.capDaNop[+Lv] = gocD; else delete iw.capDaNop[+Lv];
        if (gocB) iw.baoCaoCap[+Lv] = gocB; else delete iw.baoCaoCap[+Lv];
      }
    });
    iw.nopCap = gocNop; iw.sangCapKeTiep = gocSang;
    var de = id.documentElement;
    chk('H1', de.scrollWidth <= de.clientWidth + 1, 'trang ở ' + w + 'px phải KÉO NGANG ' +
      (de.scrollWidth - de.clientWidth) + 'px');
    var al = id.getElementById('self-test-alert');
    chk('H0', !!(al && al.classList.contains('hidden')),
      'khối tự kiểm của trang đang ĐỎ ở ' + w + 'px: ' + String(al && al.textContent).slice(0, 160));
    out[w] = { loi: loi, soCau: soCau, soKhoi: soKhoi, caoMax: caoMax, hangMax: hangMax,
      dongMax: dongMax, sbMax: sbMax, keoNgang: de.scrollWidth - de.clientWidth };
  });
  return out;
}`;

function dong(ten, noi) {
  const sach = "hep-sach-" + ten + ".html";
  fs.writeFileSync(path.join(D.TMP, sach), noi, "utf8");
  if (fs.readFileSync(path.join(D.TMP, sach), "utf8") !== noi) throw new Error("Bản đo không khớp bộ nhớ — " + ten);
  const u = D.ghi("hep-" + ten + ".html",
    "<!doctype html><meta charset='utf-8'><body style='margin:0'>" +
    RONG.map(function (w, i) {
      return "<iframe id='f" + i + "' style='width:" + w + "px;height:2600px;border:0;display:block' src='" + sach + "'></iframe>";
    }).join("") + "<pre id='qc-out'>…</pre>" +
    "<script>var RONGX=" + JSON.stringify(RONG) + ";</scr" + "ipt>" +
    D.do_probe(DO, 1400) + "</body>");
  return D.ket_qua(D.dump(u, 150000));
}

/* ---------------- BẢNG ĐỘT BIẾN ----------------
   Neo là CSS/JS nguyên văn trong FILE GIAO ⇒ hàng nào neo chết là báo ngay, không đo ảo. */
const DOT_BIEN = [
  { ten: "X1 · ô trả lời của câu hai ô bị nới cứng 260px (hai ô đẩy nhau => trang phải KÉO NGANG)", luat: "H1",
    neo: "    .qinput.tach input { width: 100%; min-width: 0; }",
    thay: "    .qinput.tach input { width: 260px; min-width: 0; }" },
  { ten: "X2 · bỏ layout hai ô trên điện thoại (hàng flex cứng nhắc trở lại)", luat: "H2",
    neo: "    .qinput.tach { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr) auto; gap: 8px 6px; }",
    thay: "    .qinput.tach { display: flex; }" },
  { ten: "X3 · hàng ô cho rớt dòng + bị chặn 150px (thang bảy cột thành hai hàng)", luat: "H5",
    neo: "  .nh-hang { display: inline-flex; flex-wrap: nowrap; gap: 3px; }",
    thay: "  .nh-hang { display: inline-flex; flex-wrap: wrap; gap: 3px; max-width: 150px; }" },
  { ten: "X4 · quên rule thu ô thang: dùng lại bản 30px ở mọi màn (thang bảy cột tràn hộp phản hồi)", luat: "H5",
    neo: "    .nh-mini p { font-size: 12px; line-height: 1.35; }\r\n  }\r\n  /* Màn hẹp nhất còn dùng (320px): bảy cột vẫn phải là MỘT hàng ô, không được kéo ngang. */\r\n  @media (max-width: 340px) {\r\n    .nh-hang { gap: 1px; }\r\n    .nh-o { min-width: 20px; font-size: 11px; padding: 0 1px 1px; border-width: 1.5px; }\r\n  }",
    thay: "    .nh-mini p { font-size: 12px; line-height: 1.35; }\r\n  }" },
  { ten: "X5 · dòng luật dài thòng lòng — khối giải thích phình quá hai dòng", luat: "H4",
    neo: "    hangOTo(legs, legs[0].den) + '<p>' + chuNhay(qq, legs) + '</p></div>';",
    thay: "    hangOTo(legs, legs[0].den) + '<p>' + chuNhay(qq, legs) + 'Nhớ là mỗi bậc kề nhau thì nhân hoặc chia cho 10, đi ba bậc thì nhân hoặc chia cho 1000, em làm chậm lại mà xem cái thang nhé.</p></div>';" },
  { ten: "X6 · nút Kiểm tra bị ép xuống 20px (tay trẻ con bấm không trúng)", luat: "H3",
    neo: "  .btn { min-height: 44px; padding: 8px 16px;",
    thay: "  .btn { min-height: 20px; padding: 2px 4px;" },
  { ten: "X7 · hàng MỘT Ô bỏ lưới (ô 130px + nút không co ⇒ tràn thẻ, nút gập hai dòng ở 320px)", luat: "H3",
    neo: "    .qinput:not(.tach) { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }",
    thay: "    .qinput:not(.tach) { display: flex; }" },
  { ten: "X8 · chữ dòng luật trên điện thoại bị nới 13.5px/1.9 (khối giải thích phình ba bốn dòng)", luat: "H4",
    neo: "    .nh-mini p { font-size: 12px; line-height: 1.35; }",
    thay: "    .nh-mini p { font-size: 13.5px; line-height: 1.9; }" },
  { ten: "X9 · quên thu ô thang ở màn 320px (bảy cột tràn khỏi hộp phản hồi)", luat: "H5",
    neo: "    .nh-o { min-width: 20px; font-size: 11px; padding: 0 1px 1px; border-width: 1.5px; }",
    thay: "    .nh-o { min-width: 34px; font-size: 11px; padding: 0 1px 1px; border-width: 1.5px; }" },
  { ten: "X10 · ép thân trang 900px (bé phải kéo ngang cả trang để đọc đề)", luat: "H1",
    neo: "  .tach-dv { font-size: 17px;",
    thay: "  body { min-width: 900px; }\r\n  .tach-dv { font-size: 17px;" },
  { ten: "X11 · bảng điểm nhét lại ba mệnh đề thừa (mỗi cấp thành hai dòng, thành đoạn văn)", luat: "H6",
    neo: "    var noi = lam.length\r\n      ? '<span class=\"math\">' + dung + '/' + k.length + '</span> câu đúng' +\r\n        (sai ? ' · <span class=\"kq-sai\">' + sai + ' câu sai</span>' : '') +\r\n        (con ? ' · còn ' + con + ' câu' : '')\r\n      : 'còn ' + k.length + ' câu';",
    thay: "    var noi = '<span class=\"math\">' + dung + '/' + k.length + '</span> câu đúng · ' +\r\n      (sai ? '<span class=\"kq-sai\">' + sai + ' câu sai</span>' : 'không sai câu nào') +\r\n      ' · còn ' + con + ' câu · ' + (lam.length ? 'đang làm' : 'chưa làm');" },
  { ten: "X12 · quên thu chữ bảng điểm trên điện thoại (13.5px + dòng rộng gấp đôi)", luat: "H6",
    neo: "    .kq-dong { font-size: 12.5px; line-height: 1.5; }",
    thay: "    .kq-dong { font-size: 13.5px; line-height: 1.9; }" },
  { ten: "Âm tinh · chỉ đổi màu nền của thẻ câu, không đụng bố cục", luat: "", tinh: true,
    neo: "  .qcard { background: #FFFDF9; border: 2px solid var(--line); border-left-width: 6px;",
    thay: "  .qcard { background: #FFFDF7; border: 2px solid var(--line); border-left-width: 6px;" },
];

console.log("— BỀ RỘNG THẬT 760 / 390 / 320px, mỗi bề rộng một iframe cùng gốc nạp đúng file giao —");
let hong = 0, tongCau = 0, tongKhoi = 0;
const goc = dong("goc", NGUON);
Object.keys(goc).forEach(function (w) {
  const x = goc[w];
  tongCau = x.soCau; tongKhoi = x.soKhoi;
  console.log("  " + String(w).padStart(4) + "px · " + x.soCau + " câu · " + x.soKhoi +
    " khối giải thích · khối cao nhất " + x.caoMax + "px · hàng trả lời cao nhất " + x.hangMax +
    "px · dòng cấp cao nhất " + x.dongMax + "px · lời nhắc " + x.sbMax +
    " dòng · kéo ngang " + x.keoNgang + "px · " + (x.loi.length ? "ĐỎ " + x.loi.length + " luật" : "XANH"));
  x.loi.slice(0, 4).forEach(function (l) { console.log("        • " + l); });
  if (x.loi.length) hong++;
});
console.log("KẾT LUẬN BỐ CỤC: " + (hong ? hong + "/3 bề rộng ĐỎ" : "3/3 bề rộng XANH") +
  " · " + tongCau + " câu × 3 bề rộng, " + tongKhoi + " khối giải thích thật được đo mỗi bề rộng");

let mutHong = 0;
console.log("— ĐỘT BIẾN BỐ CỤC (" + (DOT_BIEN.length - 1) + " lỗi layout + 1 hàng âm tinh) —");
DOT_BIEN.forEach(function (x, i) {
  const so = NGUON.split(x.neo).length - 1;
  if (so !== 1) { console.log("  HỎNG ✕ " + x.ten + " → neo khớp " + so + " lần (code đã đổi mà quên sửa đột biến)"); mutHong++; return; }
  const kq = dong("dot" + i, NGUON.replace(x.neo, x.thay));
  const loi = [];
  Object.keys(kq).forEach(function (w) { kq[w].loi.forEach(function (l) { loi.push(l); }); });
  const chay = loi.length > 0;
  const dung = loi.some(function (l) { return l.indexOf(x.luat + " ✗") === 0; });
  if (x.tinh) {
    if (chay) { console.log("  ✕ " + x.ten + " → hàng ÂM TINH mà cửa đỏ (" + loi.length + " luật): " + loi[0].slice(0, 90)); mutHong++; }
    else console.log("  ✓ " + x.ten + " → cửa vẫn XANH (không đỏ ăn lung tung)");
    return;
  }
  if (!chay) { console.log("  ✕ " + x.ten + " → cửa IM LẶNG (luật " + x.luat + " không được giữ)"); mutHong++; return; }
  if (!dung) { console.log("  △ " + x.ten + " → đỏ " + loi.length + " luật nhưng không phải " + x.luat + ": " + loi[0].slice(0, 90)); mutHong++; return; }
  console.log("  ✓ " + x.ten + " → đỏ " + loi.length + " luật, đúng " + x.luat + ": " + loi[0].slice(0, 96));
});
fs.writeFileSync(path.join(D.TMP, "hep-sach-goc.html"), NGUON, "utf8");
console.log("KẾT LUẬN ĐỘT BIẾN: " + (DOT_BIEN.length - mutHong) + "/" + DOT_BIEN.length + " hàng đạt");
process.exit(hong === 0 && mutHong === 0 ? 0 : 1);
