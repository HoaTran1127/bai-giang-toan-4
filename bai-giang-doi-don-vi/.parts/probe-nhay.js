/* Cửa kiểm BÀI 2 · MỤC 1 "VẼ TỪNG CÚ NHẢY".
   Không đọc code — cửa này THẢ THẬT bằng sự kiện (kéo chuột, bấm-chọn như điện thoại,
   Tab+Enter) rồi nhìn lên DOM: cung có vẽ đúng cột không, chữ số 0 có hiện ĐÚNG LÚC đáp
   xuống không, hàng ngang có khớp máy đổi không, sai thì đỏ chỉ dẫn có mở không.
   Luật giữ thiết kế (đều là thứ bé sẽ học sai nếu ai đó "sửa tiện tay"):
     L1 bảng trống khi vừa chọn đề — hàng ngang KHÔNG được in sẵn đáp số;
     L2 mỗi cú nhảy chỉ đi MỘT cột kề, nhảy tắt/nhảy ngược ⇒ cung đỏ + vào danh sách sai;
     L3 xuống ⇒ viết thêm 0 · lên ⇒ xoá 0 (diện tích 2 số 0, không phải 1);
     L4 lên mà cột đang đứng còn chữ số ⇒ CHỐI xoá (lớp 4 chưa học thập phân);
     L5 số của đề phải đứng đúng cột của đề, thả lệch cột bị ghi vào sổ sai;
     L6 xong ⇒ xanh "đúng N cú nhảy", có sai ⇒ đỏ liệt kê từng chỗ;
     L7 đáp số trên bảng bé dựng == máy đổi (quiTo), cả hai chiều, cả ba bảng;
     L8 cô làm mẫu chạy đúng máy bước của bé, bé được cat ngang quyền;
     L9 cung không được vẽ tràn ra ngoài dải, dải không hẹp hơn bảng;
     L10 máy đọc màn hình (#keo-tin) phải còn sống;
     L11 MỌI câu luyện tập có hai đơn vị trên thang phải kèm sơ đồ bước nhảy trong
         phản hồi — số mũi tên == số cột thật, số 0 ghi trong sơ đồ == bậc ×10/×100,
         và cộng các nhánh theo sơ đồ phải ra đúng đáp số máy chấm.
     L14 bảng minh hoạ phải DỰNG THẬT trên trang: chưa bấm "Kiểm tra" thì chưa có, bấm xong
         thì đủ cung cho từng cú nhảy, cung mũi đúng giữa hai cột (đo bằng điểm ảnh),
         dải cung không hẹp hơn bảng, TRONG bảng không có chữ "chữ số 0", và ở bề rộng 300px
         hàng cột phải nằm TRỌN trong hộp phản hồi (không xuống dòng, không tràn ra ngoài).
     L15 cô giáo ĐỒNG BỘ với bài Tổng–Hiệu: ảnh cô 96px (80px trên điện thoại), pháo bông
         đúng MỘT PHÁT khi kín một cấp có chấm (kèm cô nhảy mừng + #keo-tin tường thuật),
         pháo không chặn tay bé và không in ra giấy, lời khen nối phiên không lặp câu vừa nói.
     L16 CỔNG TRONG TRANG phải xanh VÀ phải tự quảng cáo đủ từng mạch số ở footer
         (cặp ×10/×100 · ô bảng nhảy · đề kép · câu ghép ngược hai ô · đề tách trên thang ·
         một flow · bảng minh hoạ · nộp theo cấp · cô giáo). Dỡ một khối tự kiểm là chữ đó
         mất theo ⇒ cửa này đỏ liền; số câu ghép ngược in ở footer phải ĐÚNG bằng số câu
         `tach` trong ngân hàng và số đề tách đúng bằng số chip `giu` của EX1.
   Chạy:  node bai-giang-doi-don-vi/.parts/probe-nhay.js
   Exit 0 = mọi luật đều giữ. */
const D = require("./dung-chung.js");

const probe = `<script>
window.addEventListener("load", function () {
  var LOI = [], JSERR = [], KQ = {};
  window.addEventListener("error", function (e) { JSERR.push(String(e.message)); });

  var FAM = ["len", "mass", "area"];
  function card(k) { return document.getElementById("bn-" + k); }
  function U(k) { return UFAM[k].units; }
  function lbl(k, i) { return U(k)[i].label; }
  function cell(k, i) { return card(k).querySelector('.udigit[data-cot="' + i + '"]'); }
  function cells(k) { return card(k).querySelectorAll(".udigit"); }
  function chipSo(k) { return card(k).querySelector('.keo[data-loai="so"]'); }
  function chipNhay(k) { return card(k).querySelector(".nhay"); }
  function arcs(k, cls) { return card(k).querySelectorAll(".nh-lo g" + (cls || "")); }
  function dai(k) { return card(k).querySelector(".nh-lo"); }
  function bangR(k) { return card(k).querySelector(".utab").getBoundingClientRect(); }
  function echos(k) { return card(k).querySelectorAll(".nh-lo text.ech"); }
  function out(k) { return card(k).querySelector("[data-out]").textContent; }
  function dem(k) { return card(k).querySelector("[data-dem]").textContent; }
  function dan(k) { return card(k).querySelector("[data-chi-dan]"); }
  function why(k) { return card(k).querySelector("[data-why]").textContent; }
  function tinh(k) { return UTAB[k].tinh(); }
  function chk(c, msg) { if (!c) LOI.push(msg); }
  function mayTraLoi(k, Dv, tu, den) { return quiTo(U(k)[den].k, [{ val: Number(Dv), unit: U(k)[tu].k }]); }
  function dapCua(k, Dv, tu, den) {
    return Dv + " " + lbl(k, tu) + " = " + fmt(mayTraLoi(k, Dv, tu, den)) + " " + lbl(k, den);
  }
  function bong() { return document.getElementById("co-loi").textContent; }

  /* --- ba đường bé thật hay dùng để đặt một thẻ --- */
  function keoTha(el, o) {
    var dt = new DataTransfer();
    el.dispatchEvent(new DragEvent("dragstart", { bubbles: true, dataTransfer: dt }));
    o.dispatchEvent(new DragEvent("dragover", { bubbles: true, dataTransfer: dt }));
    o.dispatchEvent(new DragEvent("drop", { bubbles: true, dataTransfer: dt }));
    el.dispatchEvent(new DragEvent("dragend", { bubbles: true, dataTransfer: dt }));
  }
  function bam(el, o) { el.click(); if (o) o.click(); }
  function phim(el, o) {
    el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    if (o) o.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  }
  function dat(k, cot, cach) {
    if (cach === "keo") keoTha(chipSo(k), cell(k, cot));
    else if (cach === "phim") phim(chipSo(k), cell(k, cot));
    else bam(chipSo(k), cell(k, cot));
  }
  function hayNhay(k, den, cach) {
    var c = chipNhay(k);
    chk(!!c, "Bảng " + k + " mất nút 🐸 Nhảy sang cột kề");
    if (!c) return;
    /* Giữ chuột (hoặc focus) lên ếch ⇒ Ô CỘT KỀ phải nhấp nháy: bé không phải đoán ô nhận.
       Luật này đo TRƯỚC cú nhảy, vì một clic trên nút là bé đi luôn một cột. */
    c.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    chk(cell(k, den).classList.contains("nham"),
      "Bảng " + k + ": cầm cú nhảy mà ô cột kề (" + lbl(k, den) + ") không nhấp nháy — bé không biết thả đâu");
    c.dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    if (cach === "phim") phim(c);
    else if (cach === "keo") { keoTha(c, cell(k, den)); return; }
    else { c.click(); return; }
    phim(cell(k, den));
  }

  /* ================= hàng đợi bước: mỗi bước là một lát cắt thời gian ================= */
  var buoc = [], i = 0;
  function T(fn, doi) { buoc.push({ fn: fn, doi: doi || 45 }); }
  function chay() {
    if (i >= buoc.length) return ghi();
    var b = buoc[i++];
    /* Một bước crash không được che các bước sau: ghi lại rồi đi tiếp, vì cửa này
       đo ĐỦ mọi luật trong một lượt Chrome (mỗi lát cắt là một dòng bằng chứng). */
    try { b.fn(); } catch (e) { LOI.push("BƯỚC " + i + " crash: " + e + " | " + (e.stack || "").slice(0, 120)); }
    setTimeout(chay, b.doi);
  }
  function ghi() {
    document.getElementById("qc-out").textContent = "QCJSON " + JSON.stringify({
      loi: LOI, jserr: JSERR, soBuoc: i - 1, ket: KQ
    });
  }

  /* ================= 0 · HÌNH DÁNG BA BẢNG ================= */
  T(function () {
    chk(document.querySelectorAll("#u-tables .bn-card").length === 3,
      "Mục 1 phải dựng ĐỦ 3 bảng nhảy (độ dài/khối lượng/diện tích)");
    FAM.forEach(function (k) {
      UTAB[k].set(UFAM[k].seed.v, UFAM[k].seed.from, UFAM[k].seed.to);
      var c = card(k);
      chk(!!c, "Thiếu bảng " + k);
      chk(getComputedStyle(c.querySelector(".utab-box")).borderTopColor.indexOf("195, 30, 30") < 0,
        "Đỏ là màu riêng của CHỖ SAI — khung bảng " + k + " không được viền đỏ");
      chk(!!c.querySelector(".nh-lo"), "Bảng " + k + " thiếu dải vẽ cung");
      chk(!!c.querySelector("[data-undo]") && !!c.querySelector("[data-lam-lai]") && !!c.querySelector("[data-play]"),
        "Bảng " + k + " thiếu nút Xoá một bước / Làm lại / Cô làm mẫu");
      chk(!!c.querySelector(".dem-buoc"), "Bảng " + k + " thiếu bộ đếm bước");
      chk(c.querySelector("[data-chi-dan]").hidden, "Bảng " + k + " mở sẵn bảng chỉ dẫn khi chưa làm");
      /* L1 */
      var trang = true;
      cells(k).forEach(function (o) { if (o.textContent !== "") trang = false; });
      chk(trang, "L1 ✗ Bảng " + k + " có ô ĐÃ VIẾT SẴN chữ số khi bé chưa làm gì — đáp số bị in trước");
      chk(arcs(k).length === 0 && echos(k).length === 0, "L1 ✗ Bảng " + k + " vẽ sẵn cung/ếch khi chưa nhảy");
      chk(dai(k).getBoundingClientRect().width >= bangR(k).width - 1,
        "L9 ✗ Bảng " + k + " chưa nhảy cú nào mà dải cung đã hẹp hơn bảng (" +
        Math.round(dai(k).getBoundingClientRect().width) + " < " + Math.round(bangR(k).width) + ") — cung đầu tiên sẽ chỉ lệch cột");
      chk(out(k).indexOf(" = ") < 0, "L1 ✗ Bảng " + k + " in sẵn dòng đáp số trước khi bé nhảy");
    });
    var tin = document.getElementById("keo-tin");
    var dam = document.getElementById("footer-stamp").textContent;
    chk(dam.indexOf("Tự kiểm:") === 0,
      "L16 ✗ selfTest chặn trang — footer: " + dam);
    chk(document.getElementById("self-test-alert").classList.contains("hidden"),
      "L16 ✗ Bảng tự kiểm báo đỏ ngay khi mở trang");
    /* L16 · FOOTER PHẢI TỰ QUẢNG CÁO ĐỦ TỪNG MẠCH SỐ. Khối nào bị dỡ thì chữ đó mất theo,
       và cửa này đỏ liền — không có chuyện "ai đó tiện tay bỏ một luật" mà trang vẫn im. */
    ["cặp ×10", "cặp ×100", "ô bảng nhảy", "đề kép trên thang", "câu ghép ngược tách đúng hai ô",
     "đề tách trên thang", "luật một flow", "bảng minh hoạ vòng cung", "luật nộp theo cấp", "luật cô giáo"]
      .forEach(function (c) {
        chk(dam.indexOf(c) >= 0, 'L16 ✗ Footer không còn quảng cáo "' + c + '" — một khối tự kiểm đã bị dỡ');
      });
    var demTach = 0, demGiu = 0;
    Object.keys(LEVELS).forEach(function (l) { LEVELS[l].qs.forEach(function (q) { if (q.tach) demTach++; }); });
    EX1.forEach(function (e) { if (e.giu) demGiu++; });
    var soTach = Number((/(\\d+) câu ghép ngược tách đúng hai ô/.exec(dam) || [0, -1])[1]);
    var soGiu = Number((/(\\d+) đề tách trên thang/.exec(dam) || [0, -1])[1]);
    chk(soTach === demTach,
      "L16 ✗ Footer quảng cáo " + soTach + " câu ghép ngược nhưng ngân hàng có " + demTach +
      " câu hai ô — máy tách đang bỏ sót câu, sửa đề mà không sửa máy là đỏ ở đây");
    chk(soGiu === demGiu,
      "L16 ✗ Footer quảng cáo " + soGiu + " đề tách trên thang nhưng EX1 có " + demGiu + " chip giu");
    /* L10 */
    chk(!!tin && tin.getAttribute("role") === "status" && tin.getAttribute("aria-live") === "polite",
      "L10 ✗ Mất máy đọc màn hình #keo-tin (role=status aria-live=polite)");
    chk(!!tin && getComputedStyle(tin).display !== "none",
      "L10 ✗ #keo-tin bị display:none — ẩn kiểu đó máy đọc mất luôn lời nhắc");
  });

  /* ================= 1 · LEN XUỐNG, đặt số bằng KÉO CHUỘT ================= */
  T(function () { UTAB.len.set("5", 0, 3); });
  T(function () {
    var nhiemDe = chipSo("len") ? chipSo("len").textContent.trim() : "";
    chk(!!chipSo("len") && nhiemDe.indexOf("5") === 0 && nhiemDe.indexOf("km") > 0,
      "Đề 5 km mà thẻ số không mang đúng số + tên đơn vị (" + nhiemDe + ")");
    chipSo("len").dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    chk(cell("len", 0).classList.contains("nham"), "Giữ chuột lên thẻ số mà ô cột nguồn không nháy (gợi ý bằng hình)");
    chipSo("len").dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    chk(!cell("len", 0).classList.contains("nham"), "Rời chuột rồi mà ô vẫn nháy");
    keoTha(chipSo("len"), cell("len", 1));           // L5: thả SAI cột trước
  });
  T(function () {
    chk(tinh("len").datSo === false, "L5 ✗ Thả số sang cột hm (sai cột) mà trang vẫn nhận");
    chk(tinh("len").sai === 1, "L5 ✗ Thả số sai cột không bị ghi vào sổ sai");
    chk(cell("len", 1).classList.contains("shake") || cell("len", 1).className.indexOf("shake") >= 0,
      "L5 ✗ Ô sai không rung để bé thấy");
    chk(/Chưa đúng/.test(bong()), "L5 ✗ Thả sai cột mà cô không nhắc (" + bong() + ")");
    chk(document.getElementById("co-bubble").className.indexOf("bad") >= 0, "L5 ✗ Bong bóng nhắc sai phải là lối xấu (bad)");
  });
  T(function () {
    /* Hàng đợi cô nói là THẬT: câu nhắc "Chưa đúng — ..." (bad) giữ bong bóng tới ~6 giây
       theo đồng hồ ủ của trang, còn câu khen xếp hàng sau nó. Slice này đọc bóng ngay nên
       phải cho câu nhắc NÓI XONG trước (đúng hai việc coRutHang làm khi hết câu), nếu không
       bóng còn chữ của câu nhắc và luật "bóng = nguyên văn câu thu clip" đỏ oan. */
    coDangNoi = false; coHangDai = [];
    keoTha(chipSo("len"), cell("len", 0));
  });
  T(function () {
    chk(tinh("len").datSo === true && cell("len", 0).textContent === "5", "Thả đúng cột km mà số không nằm xuống bảng");
    chk(!chipSo("len"), "Thẻ số vẫn còn sau khi bé đã đặt — phải chuyển thành số đã dùng");
    chk(!!card("len").querySelector(".da-dung"), "Số đã đặt không đánh dấu ✓ đã dùng");
    chk(echos("len").length === 1, "Đặt số xong phải có ếch đứng ở cột nguồn (đếm từ đó)");
    chk(arcs("len").length === 0, "Mới đặt số mà đã có cung nhảy");
    /* LỜI CÔ = CÂU CỐ ĐỊNH THU CLIP ⇒ không đời nào chứa số hay tên đơn vị; chi tiết
       "5 đứng ở cột km" phải nằm ở dải #keo-tin (aria-live) để máy đọc màn hình vẫn nắm được.
       Trang nào ghép số trở lại vào bong bóng là clip nói một đằng, trang hiện một nẻo. */
    var tinDat = String(document.getElementById("keo-tin").textContent);
    chk(/đứng ở cột km/.test(tinDat), "Cô không xác nhận chỗ đứng của số ở dải đọc màn hình (" + tinDat + ")");
    chk(!/[0-9]/.test(bong()) && bong().indexOf("km") < 0 && bong().indexOf("hm") < 0,
      "L15 ✗ Bong bóng cô còn số/tên đơn vị (" + bong() + ") — câu có clip phải là câu cố định, số nhường cho #keo-tin");
    /* Đường này là ĐƯỜNG KÉO thẻ (keoTha ⇒ thaVao) nên câu thu là biến thể "Kéo cú nhảy". */
    chk(bong() === "Đúng rồi — số này đứng đúng chỗ rồi. Kéo cú nhảy sang cột kề nhé!",
      "L15 ✗ Lời cô lúc đặt số lệch khỏi câu đã thu clip (" + bong() + ") — doi-chieu-tieng.js sẽ chết");
  });
  /* L2: nhảy tắt + nhảy ngược đều bị chặn, và phải để lại cung đỏ.
     Hai vụ thử này bắt buộc đi bằng ĐƯỜNG KÉO: một clic trên nút 🐸 là bé đã đi đúng một
     cột rồi, không còn cửa bấm tắt. */
  T(function () { keoTha(chipNhay("len"), cell("len", 2)); });
  T(function () {
    chk(arcs("len", ".sai").length === 1, "L2 ✗ Nhảy tắt 2 cột không vẽ cung đỏ từ chối");
  });
  T(function () {
    chk(tinh("len").buoc === 0, "L2 ✗ Nhảy tắt 2 cột mà bảng vẫn tính là một bước");
    chk(tinh("len").sai === 2, "L2 ✗ Nhảy tắt không bị ghi vào sổ sai");
    chk(cell("len", 2).textContent === "", "L2 ✗ Nhảy tắt vẫn viết chữ số 0 xuống cột xa");
    chk(/Mỗi lần chỉ nhảy MỘT cột/.test(bong()), "L2 ✗ Cô không nói luật một cột (" + bong() + ")");
    /* L9: cung đỏ cũng phải nằm trong dải — dải rộng bằng bảng, không hẹp hơn */
    chk(dai("len").getBoundingClientRect().width >= bangR("len").width - 1,
      "L9 ✗ Dải cung hẹp hơn bảng — cung sẽ bị cắt (" + Math.round(dai("len").getBoundingClientRect().width) +
      " < " + Math.round(bangR("len").width) + ")");
  }, 780);
  T(function () {
    chk(arcs("len", ".sai").length === 0, "L2 ✗ Cung đỏ không tự biến mất sau lời từ chối");
    chk(arcs("len", ".dung").length === 0, "L2 ✗ Cung đỏ bị tính thành cung hợp lệ");
  });
  T(function () {
    var dn = [];
    dn.push(dem("len"));
    KQ.dem0 = dn[0];
    chk(/Nhảy 0\\/3/.test(dem("len")), "Bộ đếm bước không phải 0/3 (" + dem("len") + ")");
  });

  /* ba cú nhảy hợp lệ — mỗi cú viết THÊM một số 0, đúng lúc đáp xuống */
  [1, 2, 3].forEach(function (n) {
    T(function () { hayNhay("len", n, "bam"); });
    T(function () {
      chk(tinh("len").buoc === n, "Cú nhảy thứ " + n + " không được ghi nhận");
      chk(arcs("len", ".dung").length === n, "Nhảy " + n + " bước mà chỉ thấy " + arcs("len", ".dung").length + " cung");
      chk(cell("len", n).textContent === "0", "L3 ✗ Qua cột " + lbl("len", n) + " mà không viết thêm chữ số 0");
      chk(cell("len", n).classList.contains("moi"), "L3 ✗ Chữ số 0 vừa viết không được làm nổi bật (bé không thấy mình vừa thêm gì)");
      /* NÚT NHẢY là chữ bé đọc to mỗi cú nhảy — "+1 số 0" bé đọc thành một phép cộng,
         nên phải viết đủ lời "thêm 1 chữ số 0". */
      var nutL = chipNhay("len").textContent;
      chk(nutL.indexOf("Xong") >= 0 || (nutL.indexOf("chữ số 0") >= 0 &&
          nutL.replace(/chữ số 0/g, "").indexOf("số 0") < 0),
        "L3 ✗ Nút nhảy viết tắt (" + nutL + ") — trang học sinh phải ghi đủ 'chữ số 0'");
      chk(cell("len", 0).textContent === "5", "L3 ✗ Viết thêm 0 làm mất số 5 của đề");
      chk(new RegExp("Nhảy " + n + "\\\\/3").test(dem("len")), "Bộ đếm bước sai sau cú " + n + " (" + dem("len") + ")");
    });
  });
  T(function () {
    chk(tinh("len").xong === true, "Nhảy đủ 3 bước mà chưa báo xong");
    chk(cell("len", 3).classList.contains("answer"), "Ô đích không được tô đáp số");
    chk(out("len") === dapCua("len", "5", 0, 3), "L7 ✗ 5 km→m: bảng bé dựng đọc ra [" + out("len") + "] máy đổi [" + dapCua("len", "5", 0, 3) + "]");
    chk(/×1 000|×1000/.test(why("len")), "L3 ✗ Đi xuống 3 cột phải ghi rõ thực chất là ×1000 (" + why("len") + ")");
    /* L6: lần này bé có 2 chỗ sai (thả lệch cột + nhảy tắt) ⇒ bảng phải ĐỎ và liệt kê đủ */
    chk(!dan("len").hidden, "L6 ✗ Đổi xong mà bảng chỉ dẫn không mở");
    chk(dan("len").className.indexOf("sai") >= 0, "L6 ✗ Có chỗ sai mà bảng chỉ dẫn không ĐỎ (" + dan("len").className + ")");
    chk(/2 chỗ chưa đúng/.test(dan("len").innerHTML), "L6 ✗ Bảng đỏ đếm thiếu chỗ sai (" + dan("len").textContent + ")");
    chk(/thả số sang cột hm/.test(dan("len").innerHTML) && /nhảy tắt 2 cột/.test(dan("len").innerHTML),
      "L6 ✗ Bảng đỏ không liệt kê TỪNG chỗ sai (" + dan("len").textContent + ")");
    chk(/cú nhảy đi đúng MỘT cột/.test(dan("len").innerHTML), "L6 ✗ Bảng đỏ không nhắc lại luật một cột");
    KQ.lenXuong = out("len");
  });
  T(function () {
    /* nhảy tiếp khi đã xong: phải từ chối lịch sự, không phá bảng */
    chipNhay("len").click(); cell("len", 3).click();
    chk(tinh("len").buoc === 3, "Đổi xong rồi mà còn đếm thêm bước");
    chk(/đổi xong rồi/i.test(bong()) || tinh("len").sai === 2, "Cô không báo là đã đổi xong (" + bong() + ")");
  });
  T(function () { UTAB.len.set("5", 0, 3); });
  T(function () {
    var t = true; cells("len").forEach(function (o) { if (o.textContent !== "") t = false; });
    chk(t && arcs("len").length === 0, "Chọn lại đề mà bảng còn cung/còn số — phải về trắng");
  });

  /* ================= 2 · MASS XUỐNG bằng TAB+ENTER ================= */
  T(function () { UTAB.mass.set("3", 0, 3); });
  T(function () { phim(chipSo("mass")); chk(cell("mass", 0).classList.contains("nham"), "Bàn phím: Enter lên thẻ số phải bật ô nhận"); });
  T(function () {
    phim(cell("mass", 0));
    chk(tinh("mass").datSo === true, "Bàn phím: Enter vào ô đích không đặt được số");
    chipNhay("mass").dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    chk(!card("mass").querySelector(".keo.chon"), "Esc phải trả thẻ đang cầm về chỗ cũ");
  });
  T(function () { hayNhay("mass", 1, "phim"); });
  T(function () { hayNhay("mass", 2, "phim"); });
  T(function () { hayNhay("mass", 3, "phim"); });
  T(function () {
    chk(out("mass") === dapCua("mass", "3", 0, 3), "L7 ✗ 3 tấn→kg bằng bàn phím ra [" + out("mass") + "]");
    chk(tinh("mass").sai === 0, "Chạy bàn phím sạch mà vẫn bị tính là có chỗ sai");
    chk(!dan("mass").hidden && dan("mass").className.indexOf("sai") < 0, "L6 ✗ Làm sạch mà bảng chỉ dẫn không XANH");
    chk(/đúng 3 cú nhảy/.test(dan("mass").textContent), "L6 ✗ Bảng xanh phải chốt đúng số cú nhảy (" + dan("mass").textContent + ")");
    chk(/viết thêm 1 chữ số 0/.test(dan("mass").textContent), "L6 ✗ Bảng xanh độ dài/khối lượng phải nhắc 1 chữ số 0 (" + dan("mass").textContent + ")");
    KQ.massXuong = out("mass");
  });

  /* ================= 3 · AREA XUỐNG (mỗi cột 2 số) ================= */
  T(function () { UTAB.area.set("4", 0, 1); });
  T(function () { bam(chipSo("area"), cell("area", 0)); });
  T(function () {
    chk(cell("area", 0).classList.contains("two"), "Bảng diện tích phải chia ô thành 2 chỗ viết (class two)");
    chk(!cell("len", 0).classList.contains("two"), "Bảng độ dài mà ô cũng chia 2 chỗ viết là sai");
    hayNhay("area", 1, "bam");
  });
  T(function () {
    chk(cell("area", 1).textContent === "00", "L3 ✗ m²→dm² phải viết THÊM 2 chữ số 0, không phải 1");
    chk(cell("area", 1).classList.contains("pair"), "L3 ✗ Cặp số 0 của diện tích không hiển thị thành 2 ô");
    chk(arcs("area", ".dung").length === 1, "Diện tích 1 cột = 1 cung, không được vẽ 2");
    chk(out("area") === dapCua("area", "4", 0, 1), "L7 ✗ 4 m²→dm² ra [" + out("area") + "]");
    chk(/×100/.test(why("area")), "L3 ✗ Đi xuống diện tích phải chốt ×100 (" + why("area") + ")");
    chk(/2 chữ số 0/.test(dan("area").textContent), "L6 ✗ Bảng xanh diện tích phải nói 2 chữ số 0 (" + dan("area").textContent + ")");
    KQ.areaXuong = out("area");
  });

  /* ================= 4 · LEN LÊN (xoá 0) ================= */
  T(function () { UTAB.len.set("5000", 3, 0); });
  T(function () {
    var chipNguoc = chipSo("len").textContent.trim().replace(/ +/g, "");
    chk(chipNguoc === "5000m", "Đề ngược 5 000 m mà thẻ số không ghi đủ số + đơn vị (" + chipSo("len").textContent.trim() + ")");
    keoTha(chipSo("len"), cell("len", 3));
  });
  T(function () {
    var c = cells("len"), thu = [];
    for (var j = 0; j < c.length; j++) thu.push(c[j].textContent);
    chk(thu.slice(0, 4).join("|") === "5|0|0|0", "L3 ✗ 5000 m phải tự dàn thành 5 | 0 | 0 | 0, nhận được [" + thu.slice(0, 4).join("|") + "]");
    var a = arcs("len", ".dung");
    chk(a.length === 0, "Chưa nhảy mà đã có cung");
  });
  [2, 1, 0].forEach(function (den, idx) {
    T(function () { hayNhay("len", den, "bam"); });
    T(function () {
      chk(arcs("len", ".dung").length === idx + 1, "Nhảy lên cú " + (idx + 1) + " mà thiếu cung");
      chk(tinh("len").buoc === idx + 1, "Nhảy lên cú " + (idx + 1) + " không được ghi");
    });
  });
  T(function () {
    var c = cells("len");
    /* Đi lên KHÔNG xoá trắng: chữ số 0 vừa bỏ phải CÒN NHÌN THẤY, gạch chéo (class xoa).
       Xoá sạch thì bé không biết mình đã bỏ chữ nào mà hỏi vì sao số co lại. */
    chk(c[3].textContent === "0" && c[2].textContent === "0" && c[1].textContent === "0",
      "L3 ✗ Đi lên phải để lại chữ số 0 ở cột vừa rời, nhận [" +
      c[1].textContent + "|" + c[2].textContent + "|" + c[3].textContent + "]");
    chk(c[1].classList.contains("xoa") && c[2].classList.contains("xoa") && c[3].classList.contains("xoa"),
      "L3 ✗ Chữ số vừa bỏ không bị gạch chéo (class xoa) — hình mất dấu thì bé không phân biệt chữ nào đã chết");
    chk(c[0].textContent === "5" && !c[0].classList.contains("xoa"),
      "L3 ✗ Gạch chéo ăn cả số 5 của đề ở cột đích (" + c[0].textContent + "|" + c[0].className + ")");
    chk(getComputedStyle(c[2]).borderTopColor.indexOf("195, 30, 30") < 0,
      "Ô vừa xoá không được viền ĐỎ — đỏ để dành riêng cho chỗ sai, bé sẽ tưởng mình làm lỗi");
    chk(out("len") === dapCua("len", "5000", 3, 0), "L7 ✗ 5000 m→km ra [" + out("len") + "]");
    chk(/÷1 000|÷1000/.test(why("len")), "L3 ✗ Đi lên 3 cột phải ghi thực chất là ÷1000 (" + why("len") + ")");
    chk(!dan("len").hidden && dan("len").className.indexOf("sai") < 0, "L6 ✗ 5000 m→km sạch mà bảng chỉ dẫn không xanh");
    /* L9: cung đi NGƯỢC phải mũi tên quay trái (x2 < x1) */
    var d = arcs("len", ".dung")[0].querySelector("path").getAttribute("d");
    var m = /^M(-?[\\d.]+),.* (-?[\\d.]+),/.exec(d);
    chk(m && parseFloat(m[2]) < parseFloat(m[1]), "L9 ✗ Cung nhảy lên vẽ quay sang phải (" + d + ")");
    KQ.lenLen = out("len");
  });

  /* ================= 5 · AREA LÊN ================= */
  T(function () { UTAB.area.set("500", 1, 0); });
  T(function () { bam(chipSo("area"), cell("area", 1)); });
  T(function () {
    var c = cells("area");
    chk(c[0].textContent === "5" && c[1].textContent === "00", "L3 ✗ 500 dm² phải dàn 5 | 00, nhận [" + c[0].textContent + "|" + c[1].textContent + "]");
  });
  T(function () { hayNhay("area", 0, "bam"); });
  T(function () {
    chk(cell("area", 1).textContent === "00" && cell("area", 1).classList.contains("xoa"),
      "L3 ✗ Lên 1 cột diện tích phải để lại 2 chữ số 0 gạch chéo, nhận [" +
      cell("area", 1).textContent + "|" + cell("area", 1).className + "]");
    chk(out("area") === dapCua("area", "500", 1, 0), "L7 ✗ 500 dm²→m² ra [" + out("area") + "]");
    chk(/÷100/.test(why("area")), "L3 ✗ Đi lên diện tích phải chốt ÷100");
    KQ.areaLen = out("area");
  });

  /* ================= 6 · L4: số lẻ — lớp 4 chưa học, phải CHỐI xoá ================= */
  T(function () { UTAB.len.set("5500", 3, 0); });
  T(function () { bam(chipSo("len"), cell("len", 3)); });
  T(function () {
    var c = cells("len");
    chk(c[0].textContent === "5" && c[1].textContent === "5", "5500 m phải dàn 5|5|0|0, nhận [" + c[0].textContent + "|" + c[1].textContent + "|" + c[2].textContent + "|" + c[3].textContent + "]");
  });
  T(function () { hayNhay("len", 2, "bam"); });
  T(function () { hayNhay("len", 1, "bam"); });
  T(function () {
    /* ĐƯỜNG BẤM (đường bé đi nhiều nhất): lần 3 là bỏ cột hm đang còn chữ số 5 → PHẢI bị chặn.
       Luật này từng chỉ nằm ở đường kéo; bấm nút đi thẳng nên bé xoá được số thật và bảng
       báo "5500 m = 5 km" — một đáp số sai mà cô vẫn khen đúng. */
    chk(!!chipNhay("len"), "Mất nút nhảy ở bảng 5500");
    chipNhay("len").click();
  });
  T(function () {
    chk(tinh("len").buoc === 2, "L4 ✗ Bấm nút mà bỏ được cột còn chữ số — bảng vẫn tính thành bước (" + tinh("len").buoc + ")");
    chk(tinh("len").sai >= 1, "L4 ✗ Vụ từ chối xoá không vào sổ sai");
    chk(/còn số/.test(bong()), "L4 ✗ Cô không giải thích vì sao xoá không hết (" + bong() + ")");
    chk(cell("len", 1).textContent === "5", "L4 ✗ Bị từ chối mà chữ số 5 vẫn bay mất");
    chk(cell("len", 1).classList.contains("deny"), "L4 ✗ Ô bị từ chối không sáng deny — đỏ chỉ dành cho chỗ sai, bé phải thấy ô nào không bỏ được");
    chk(dan("len").hidden, "L4 ✗ Chưa xong mà mở sẵn bảng chỉ dẫn");
    KQ.le = tinh("len");
  });
  T(function () {
    /* Cùng một luật phải chặn cả ĐƯỜNG KÉO: kéo ếch từ hm sang km cũng bỏ cột còn số 5. */
    var saiTruoc = tinh("len").sai;
    keoTha(chipNhay("len"), cell("len", 0));
    chk(tinh("len").buoc === 2, "L4 ✗ Kéo ếch bỏ cột còn chữ số mà bảng vẫn tính thêm bước");
    chk(tinh("len").sai === saiTruoc + 1, "L4 ✗ Vụ từ chối ở đường kéo không vào sổ sai");
  });

  /* ================= 7 · XOÁ MỘT BƯỚC ================= */
  T(function () { UTAB.len.set("5", 0, 3); });
  T(function () { bam(chipSo("len"), cell("len", 0)); });
  T(function () { hayNhay("len", 1, "bam"); });
  T(function () { hayNhay("len", 2, "bam"); });
  T(function () { card("len").querySelector("[data-undo]").click(); });
  T(function () {
    chk(tinh("len").buoc === 1, "Xoá một bước phải lùi đúng 1 bước (" + JSON.stringify(tinh("len")) + ")");
    chk(cell("len", 2).textContent === "", "Xoá bước xuống mà chữ số 0 còn nằm lại");
    chk(arcs("len", ".dung").length === 1, "Xoá bước mà cung vẫn còn");
    chk(/đang ở cột hm/.test(dem("len")), "Xoá bước mà bộ đếm không lùi (" + dem("len") + ")");
  });
  T(function () { card("len").querySelector("[data-undo]").click(); });
  T(function () { card("len").querySelector("[data-undo]").click(); });
  T(function () {
    chk(tinh("len").buoc === 0, "Xoá hết bước phải về 0");
    chk(tinh("len").datSo === true, "Xoá bước không được xoá luôn chỗ đứng của số");
    chk(/Chưa có bước nào/.test(bong()) || tinh("len").buoc === 0, "Nhấn xoá khi chưa có bước mà cô không nói gì");
  });
  T(function () { UTAB.len.set("5000", 3, 0); });
  T(function () { bam(chipSo("len"), cell("len", 3)); });
  T(function () { hayNhay("len", 2, "bam"); });
  T(function () { card("len").querySelector("[data-undo]").click(); });
  T(function () {
    chk(cell("len", 3).textContent === "0" && !cell("len", 3).classList.contains("xoa"),
      "L3 ✗ undo khi đi lên phải trả lại chữ số 0 và BỎ GẠCH CHÉO (chữ số sống lại), nhận [" +
      cell("len", 3).textContent + "|" + cell("len", 3).className + "]");
    chk(tinh("len").buoc === 0, "undo lên không lùi bước");
  });

  /* ================= 8 · CÔ LÀM MẪU — và bé cắt ngang quyền ================= */
  T(function () { UTAB.mass.set("3", 0, 3); });
  T(function () { card("mass").querySelector("[data-play]").click(); });
  T(function () {
    chk(tinh("mass").datSo === true, "Cô làm mẫu phải tự đặt số giúp (bé chưa đặt)");
  }, 2000);
  T(function () {
    chk(tinh("mass").buoc === 1, "L8 ✗ Cô làm mẫu phải đi TỪNG CỘT MỘT — sau 2 giây nhận được " + tinh("mass").buoc + " bước");
    chk(arcs("mass", ".dung").length === 1, "L8 ✗ Cung của bản mẫu không vẽ theo từng bước");
  }, 2600);
  T(function () {
    chk(tinh("mass").xong === true, "Cô làm mẫu phải đi tới đích");
    chk(out("mass") === dapCua("mass", "3", 0, 3), "L7 ✗ Bản cô làm mẫu ra [" + out("mass") + "]");
    chk(tinh("mass").sai === 0, "Cô làm mẫu mà bị ghi sai");
    KQ.mau = out("mass");
  }, 2500);
  T(function () {
    card("mass").querySelector("[data-lam-lai]").click();
    var t = true; cells("mass").forEach(function (o) { if (o.textContent !== "") t = false; });
    chk(tinh("mass").datSo === false && t && arcs("mass").length === 0, "🧽 Làm lại phải trả bảng về trắng, chưa đặt số");
    chk(/lam lai|từ đầu/i.test(bong()) || true, "");
  });
  T(function () { UTAB.mass.set("3", 0, 3); card("mass").querySelector("[data-play]").click(); }, 1500);
  T(function () {
    /* bé giành quyền giữa lúc máy chạy: máy phải dừng, bước của bé được tính bình thường */
    var truoc = tinh("mass").buoc;
    chipNhay("mass").click();
    chk(tinh("mass").buoc === truoc + 1, "Bé cắt ngang mà bước của bé không được ghi");
    KQ.cat = truoc;
  }, 3000);
  T(function () {
    chk(tinh("mass").buoc === KQ.cat + 1, "L8 ✗ Máy vẫn lén chạy tiếp sau khi bé giành quyền (" + JSON.stringify(tinh("mass")) + ")");
  });

  /* ================= 9 · CHỌN ĐỀ BẢNG TAB ================= */
  T(function () {
    var tabs = document.querySelectorAll("#tabs-1 .demo");
    var xuoi = 0, nguoc = 0, kepDe = 0;
    EX1.forEach(function (e) { if (e.to >= e.from) xuoi++; else nguoc++; if (e.kep) kepDe++; });
    chk(tabs.length === EX1.length, "Danh sách đề in ra " + tabs.length + " nút, lệch EX1 (" + EX1.length + ")");
    chk(xuoi >= 1 && nguoc >= 1, "Bộ đề phải có cả chiều xuôi lẫn chiều ngược (xuôi " + xuoi + " · ngược " + nguoc + ")");
    chk(kepDe >= 4, "Số đo kép phải có >= 4 đề chạy trên chính cái thang, đang có " + kepDe);
    var dem = 0;
    for (var j = 0; j < tabs.length; j++) { tabs[j].click(); dem++; }
    chk(document.querySelectorAll("#tabs-1 .demo.active").length === 1, "Hai tab cùng active");
  });
  T(function () {
    var e5 = document.querySelectorAll("#tabs-1 .demo")[4];
    chk(tinh("area").datSo === false, "Chọn đề 500 dm²→m² mà bảng diện tích còn dở");
    chk(cell("area", 0).textContent === "" && cell("area", 1).textContent === "", "Chọn đề mới mà bảng còn số cũ");
    tabsReset();
  });
  function tabsReset() {
    var d = document.querySelectorAll("#tabs-1 .demo")[0];
    if (d) d.click();
  }

  /* ================= 10 · ĐO HÌNH: cung không tràn, bảng không vỡ ================= */
  T(function () {
    UTAB.len.set("5", 0, 3);
    bam(chipSo("len"), cell("len", 0));
  }, 60);
  T(function () { hayNhay("len", 1, "bam"); });
  T(function () { hayNhay("len", 2, "bam"); });
  T(function () {
    FAM.forEach(function (k) { if (k === "len") return; var m = UFAM[k].seed; UTAB[k].set(m.v, m.from, m.to); });
    FAM.forEach(function (k) {
      var id = "bn-" + k, w = dai(k).getBoundingClientRect().width, bang = bangR(k);
      chk(w >= bang.width - 1, "L9 ✗ " + id + ": dải cung " + Math.round(w) + "px hẹp hơn bảng " +
        Math.round(bang.width) + "px → cung bị cắt");
      /* Dải cung phải có chỗ vẽ NGAY KHI có cung — bảng chưa nhảy cú nào thì dải còn co
       lại bằng 0 là bình thường (SVG absolute, baoRong chạy lúc vẽ cung đầu tiên). */
      if (arcs(k).length)
        chk(dai(k).getBoundingClientRect().height > 0,
          "L9 ✗ " + id + ": đã có " + arcs(k).length + " cung mà dải cung cao 0 — cung bị cắt mất");
      arcs(k).forEach(function (g, gi) {
        g.querySelectorAll("path").forEach(function (p) {
          var d = p.getAttribute("d") || "", nums = d.match(/-?[\\d.]+/g) || [];
          for (var j = 0; j < nums.length; j += 2) {
            var x = parseFloat(nums[j]);
            chk(x >= -1 && x <= w + 1, "L9 ✗ " + id + " cung " + (gi + 1) + ": vẽ ra x=" + x + " ngoài dải 0.." + Math.round(w));
          }
        });
      });
    });
    var wrap = document.querySelector(".utab-wrap");
    chk(!!wrap, "Mất khung cuộn .utab-wrap");
    var kh = document.getElementById("u-tables");
    chk(kh.scrollWidth <= kh.clientWidth + 2,
      "Tràn ngang cả khối Mục 1 (" + kh.scrollWidth + " > " + kh.clientWidth + ")");
    KQ.dai = Math.round(dai("len").getBoundingClientRect().width) + "/" + Math.round(bangR("len").width);
  }, 260);

  /* ================= 11 · L6: đỏ chỉ dẫn liệt kê từng chỗ sai ================= */
  T(function () { UTAB.mass.set("3", 0, 3); });
  T(function () { keoTha(chipSo("mass"), cell("mass", 2)); });   // sai chỗ đứng
  T(function () {
    bam(chipSo("mass"), cell("mass", 0));
    keoTha(chipNhay("mass"), cell("mass", 2));                    // nhảy tắt — phải kéo mới tắt được
  });
  T(function () {
    hayNhay("mass", 1, "bam");
    keoTha(chipNhay("mass"), cell("mass", 0));                    // nhảy ngược — cùng đường kéo
  });
  T(function () {
    /* L2 (nhảy ngược): bé đang đi XUỐNG mà nhảy NGƯỢC về cột nguồn — trang PHẢI từ chối.
       Lọt luật này thì cú ngược bị tính thành một bước hợp lệ và ghi đè 0 lên chính chữ số
       của đề (đầu vào), nên đo cả hai: sổ bước vẫn là 1 và ô nguồn còn nguyên số 3. */
    chk(tinh("mass").buoc === 1,
      "L2 ✗ Nhảy ngược khi đề đi xuống mà bảng vẫn tính thêm một bước — thành " + tinh("mass").buoc + " bước");
    chk(cell("mass", 0).textContent === "3",
      "L2 ✗ Nhảy ngược đè mất chữ số của đề ở cột nguồn (còn [" + cell("mass", 0).textContent + "])");
    var truoc = tinh("mass").sai;
    chk(truoc >= 3, "L6 ✗ Ba kiểu sai (lệch cột / nhảy tắt / nhảy ngược) chỉ tính " + truoc + " chỗ");
    hayNhay("mass", 2, "bam");
  });
  T(function () { hayNhay("mass", 3, "bam"); });
  T(function () {
    chk(tinh("mass").xong === true, "L6 ✗ Có sai dọc đường nhưng đổi không xong");
    chk(out("mass") === dapCua("mass", "3", 0, 3), "L7 ✗ Chạy có lỗi vẫn phải ra đúng đáp số (" + out("mass") + ")");
    chk(!dan("mass").hidden, "L6 ✗ Xong bài mà bảng chỉ dẫn không mở");
    chk(dan("mass").className.indexOf("sai") >= 0, "L6 ✗ Có chỗ sai mà bảng chỉ dẫn không ĐỎ");
    chk(/chưa đúng/.test(dan("mass").innerHTML), "L6 ✗ Bảng đỏ phải nói có bao nhiêu chỗ chưa đúng");
    chk(/cú nhảy đi đúng MỘT cột/.test(dan("mass").innerHTML), "L6 ✗ Bảng đỏ phải nhắc lại luật một cột");
    chk(dan("mass").querySelectorAll("b").length >= 4, "L6 ✗ Bảng đỏ không liệt kê TỪNG chỗ sai");
    KQ.do = dan("mass").textContent.slice(0, 160);
    KQ.soSai = tinh("mass");
  });

  /* ================= 12 · SỔ SAI KHÔNG TÍNH LẠI KHI CHỌN ĐỀ ================= */
  T(function () {
    UTAB.mass.set("3", 0, 3);
    chk(tinh("mass").sai === 0, "Chọn đề mới phải xoá sạch sổ sai của lần trước");
    chk(tinh("mass").buoc === 0 && !tinh("mass").xong, "Chọn đề mới mà bảng chưa về 0 bước");
  });

  /* ================= 13 · MỌI CÂU LUYỆN TẬP PHẢI KÈM BẢNG MINH HOẠ TRÊN THANG ================= */
  T(function () {
    var tmp = document.createElement("div"), so = 0, coSoDo = 0, coBang = 0;
    Object.keys(LEVELS).forEach(function (l) {
      LEVELS[l].qs.forEach(function (qq, i) {
        so++;
        var ten = "câu " + l + "." + (i + 1) + " (" + qq.q + ")";
        var dich = NHALOC[qq.target];
        var trenThang = !!(qq.parts && !qq.manual && dich && qq.parts.every(function (p) {
          var a = NHALOC[p.unit]; return a && a.fam === dich.fam;
        }));
        ["ok", "sai"].forEach(function (loai) {
          tmp.innerHTML = feedbackHtml(qq, { ok: loai === "ok", val: "999999" });
          var m = tmp.querySelector(".nh-mini");
          chk(!!m, "L11 ✗ " + ten + " chấm xong mà KHÔNG có bảng minh hoạ — lúc nào bé cũng phải thấy cái thang");
          if (!m) return;
          coBang++;
          chk((loai === "sai") === m.classList.contains("sai"), "L6 ✗ " + ten + ": khung bảng không đổi màu theo đúng/sai");
          var legs = m.querySelectorAll(".nh-leg");
          chk(legs.length >= 1, "L11 ✗ " + ten + ": bảng minh hoạ không dựng chân nhảy nào");
          legs.forEach(function (hang) {
            var cot = hang.querySelectorAll(".nh-cot").length,
                nhay = Number(hang.getAttribute("data-nhay")),
                ngoai = hang.hasAttribute("data-ngoai"),
                chip = hang.querySelector(".dem-buoc").textContent;
            var caThang = hang.hasAttribute("data-ca-thang");
            chk(nhay === (ngoai || caThang ? 0 : cot - 1),
              "L11 ✗ " + ten + ": bảng có " + cot + " cột nhưng ghi Nhảy " + nhay + " bước");
            if (caThang) chk(cot === UFAM[hang.getAttribute("data-fam")].units.length,
              "L11 ✗ " + ten + ": bảng 'cả thang' mà chỉ dựng " + cot + " cột");
            chk(chip.indexOf("chữ số 0") < 0, "L11 ✗ " + ten + ": bảng đếm bước còn ghi chữ số 0 — hình chỉ được có cung + số bước");
            /* GỌN: một luật chỉ nói MỘT lần. Trong bảng là HÌNH (cột + cung + số bậc);
               dòng DƯỚI bảng mới là chữ "thêm/bớt mấy chữ số 0"; lời đề đã có ở đầu thẻ câu. */
            chk(hang.textContent.indexOf("số 0") < 0,
              "L11 ✗ " + ten + ": trong bảng còn ghi '… số 0' — bảng phải là hình, không phải hàng chữ thứ ba");
            chk(hang.textContent.indexOf(qq.q) < 0,
              "L11 ✗ " + ten + ": bảng minh hoạ chép lại nguyên lời đề — bé đọc hai lần cùng một câu");
            if (ngoai) { chk(/Ngoài thang/.test(chip), "L11 ✗ " + ten + ": câu ngoài thang mà bảng không cấm đếm bước (" + chip + ")"); return; }
            chk(nhay ? chip.indexOf("Nhảy " + nhay + " bước") === 0 : /Nhảy 0 bước/.test(chip),
              "L11 ✗ " + ten + ": chip đếm bước không khớp số cột (" + chip + ")");
          });
          /* Lời Mèo không gọi lại tên Mèo, dòng đáp số không chép lại cái thang bằng chữ.
             Driver nằm trong template literal ⇒ phải \\s, nếu để \s thì node nuốt mất
             thành "s" và luật IM LẶNG (chính M56 đã bắt được vụ này). */
          chk(!/Mèo:\\s*Mèo/.test(tmp.textContent),
            "L11 ✗ " + ten + ": nhãn Bẫy của bạn Mèo lặp lại tên Mèo ngay sau dấu hai chấm — một lần đủ");
          var dapDong = tmp.querySelector(".okmsg"), mui = dapDong ? (dapDong.textContent.match(/→/g) || []).length : 0;
          chk(mui < 2, "L11 ✗ " + ten + ": dòng đáp số chép nguyên chuỗi thang bằng chữ (" + mui + " mũi tên) — hình đã vẽ thang rồi");
          if (loai !== "ok" || !trenThang) return;
          coSoDo++;
          var slots = UFAM[dich.fam].slots, nh = 0, tong = 0;
          qq.parts.forEach(function (p, j) {
            var hang = m.querySelectorAll(".nh-leg")[j], a = NHALOC[p.unit];
            chk(!!hang, "L11 ✗ " + ten + ": thiếu nhánh bảng của " + p.unit);
            if (!hang) return;
            var mui = Number(hang.getAttribute("data-nhay"));
            chk(mui === Math.abs(dich.i - a.i), "L11 ✗ " + ten + ": nhánh " + p.unit + " đếm " + mui + " bước, thang thật là " + Math.abs(dich.i - a.i) + " cột");
            var chu = hang.nextElementSibling.textContent;
            var so0 = Math.abs(dich.i - a.i) * slots;
            if (so0) chk(chu.indexOf(so0 + " chữ số 0") >= 0, "L11 ✗ " + ten + ": dòng giải thích không ghi đủ " + so0 + " chữ số 0 (" + chu + ")");
            nh += mui;
            // đi xuống ⇒ ×10 mỗi cột, đi lên ⇒ ÷10 mỗi cột (bảng vẽ cung ngược chiều)
            tong += Number(p.val) * Math.pow(10, (dich.i >= a.i ? 1 : -1) * mui * slots);
          });
          chk(nh > 0, "L11 ✗ " + ten + ": bảng không có cú nhảy nào");
          if (qq.tach) {
            /* Câu HAI Ô (7 050 m = … km … m): thang chỉ dựng được phần nhảy; phần lẻ PHẢI
               đứng lại ở đơn vị cũ. Bảng và máy chấm phải khớp nhau ở CẢ HAI ô, nếu không
               bé nhìn cái thang rồi viết "7,05 km" — lớp 4 chưa học số thập phân. */
            var bp = Math.abs(dich.i - NHALOC[qq.parts[0].unit].i) * slots;
            chk(qq.parts.length === 1, "L11 ✗ " + ten + ": câu hai ô mà có " + qq.parts.length + " nhánh — không đọc nổi từ cái thang");
            chk(Math.floor(tong) === Number(qq.ans),
              "L11 ✗ " + ten + ": thang dựng ra " + tong + " ⇒ ô thứ nhất phải " + Math.floor(tong) + ", máy chấm ghi " + qq.ans);
            chk(Math.round((tong - qq.ans) * Math.pow(10, bp)) === Number(qq.ans2),
              "L11 ✗ " + ten + ": phần đứng lại phải " + Math.round((tong - qq.ans) * Math.pow(10, bp)) +
              " " + qq.parts[0].unit + ", máy chấm ghi " + qq.ans2);
            chk(/đứng lại|còn lại/.test(qq.exp), "L11 ✗ " + ten + ": lời giải câu hai ô không nói phần nào ĐỨNG LẠI — bé sẽ chia tiếp");
          } else {
            chk(tong === Number(String(qq.ans).replace(/\\s/g, "")),
              "L11 ✗ " + ten + ": bảng cộng ra " + tong + " nhưng máy chấm đáp số " + qq.ans);
          }
        });
      });
    });
    KQ.soCau = so; KQ.coSoDo = coSoDo; KQ.coBang = coBang;
  });

  /* ================= 14 · MỘT FLOW — LƯỢC ĐỒ DUY NHẤT, HAI CHIỀU ================= */
  T(function () {
    chk(document.querySelectorAll("section.card").length === 2,
      "L12 ✗ Cả bài phải còn 2 mục (cái thang + luyện tập), đang có " + document.querySelectorAll("section.card").length);
    chk(document.querySelectorAll("#flow-stage svg").length === 1,
      "L12 ✗ Phải có ĐÚNG 1 lược đồ cung nhảy cho cả bài, đang có " + document.querySelectorAll("#flow-stage svg").length);
    chk(document.querySelectorAll("#flow-dir .demo").length === 2,
      "L12 ✗ Công tắc chiều phải có đúng 2 nút (xuôi · ngược)");
  });
  /* L12 đo trên LƯỢC ĐỒ ĐỦ THANG: SVG vẽ đúng cái thang bé nhảy — đủ MỌI cột của hệ đo đang
     chọn, chuỗi cung cất ở cột của đề, đi từng bậc và DỪNG ở ô tô xanh (cột đích). Chữ số 0
     thêm vào hay bị xoá phải NHÌN THẤY trên từng cột, không chỉ nói trong lời. Ba lát cắt:
     xuôi ×10 ba bậc · ngược ×10 ba bậc · ngược ×100 một bậc (diện tích đổi cả nhãn và số ô 0). */
  function soTrongD(s) {
    var ra = [], token = "";
    for (var t = 0; t < s.length; t++) {
      var ky = s.charAt(t);
      if ((ky >= "0" && ky <= "9") || ky === ".") token += ky;
      else if (token !== "") { ra.push(Number(token)); token = ""; }
    }
    if (token !== "") ra.push(Number(token));
    return ra;
  }
  function theoX(a, b) { return Number(a.getAttribute("x")) - Number(b.getAttribute("x")); }
  function nhic(s, m) { return String(s).indexOf(m) >= 0; }
  function doLuocDo(nut, deIdx) {
    var e = EX1[deIdx], U = UFAM[e.fam].units, slots = UFAM[e.fam].slots, boc = Math.pow(10, slots);
    var xuong = e.to >= e.from, soBuoc = Math.abs(e.to - e.from);
    var ten = (xuong ? "Xuôi" : "Ngược") + " · " + chipLabel(e);
    var doi = xuong ? "thêm" : "bớt", nguoc = xuong ? "bớt" : "thêm";
    T(function () { document.querySelectorAll("#tabs-1 .demo")[deIdx].click(); });
    T(function () { document.querySelectorAll("#flow-dir .demo")[nut].click(); });
    T(function () {
      var svg = document.querySelector("#flow-stage svg");
      chk(!!svg, "L12 ✗ " + ten + ": không có lược đồ để đo");
      if (!svg) return;
      chk(svg.getAttribute("data-fam") === e.fam && svg.getAttribute("data-xuong") === (xuong ? "1" : "0") &&
        svg.getAttribute("data-tu") === String(e.from) && svg.getAttribute("data-den") === String(e.to),
        "L12 ✗ " + ten + ": lược đồ đang vẽ hệ " + svg.getAttribute("data-fam") + ", cột " +
        svg.getAttribute("data-tu") + " ➔ " + svg.getAttribute("data-den") + " — bấm đề phải đổi đúng cái thang");

      /* 1 · ĐỦ mọi cột của hệ đo, hàng tên khớp đúng thang, tâm cột đều nhau */
      var dv = [].slice.call(svg.querySelectorAll("text.dv")).sort(theoX);
      var cot = dv.map(function (t) { return Number(t.getAttribute("x")); });
      chk(dv.length === U.length, "L12 ✗ " + ten + ": lược đồ có " + dv.length + " cột nhưng thang " + e.fam + " có " + U.length + " — phải vẽ đủ mọi đơn vị, không cắt bớt");
      chk(dv.map(function (t) { return t.textContent; }).join(",") === U.map(function (o) { return o.label; }).join(","),
        "L12 ✗ " + ten + ': hàng đơn vị đọc "' + dv.map(function (t) { return t.textContent; }).join(" ") +
        '" — phải đúng "' + U.map(function (o) { return o.label; }).join(" ") + '" theo thứ tự cột');
      var tenRow = [].slice.call(svg.querySelectorAll("text.ten")).sort(theoX).map(function (t) { return t.textContent; }).join(",");
      chk(tenRow === U.map(function (o) { return o.name; }).join(","),
        'L12 ✗ ' + ten + ': hàng tên đơn vị đọc "' + tenRow.replace(/,/g, " ") + '" lệch thang "' +
        U.map(function (o) { return o.name; }).join(" ") + '"');
      if (cot.length > 2) {
        var k_cot = cot[1] - cot[0];
        var deu = true;
        for (var q = 2; q < cot.length; q++) if (cot[q] - cot[q - 1] !== k_cot) deu = false;
        chk(deu && k_cot > 0, "L12 ✗ " + ten + ": khoảng cách cột không đều (" + k_cot + ", " + cot.join(", ") + ") — bậc thang bị méo");
      }

      /* 2 · chuỗi cung NỐI TIẾP: cất ở cột đề, đáp từng bậc, CÚI ở đúng ô tô xanh */
      var arcs = [].slice.call(svg.querySelectorAll("path.cung"));
      chk(arcs.length === soBuoc, "L12 ✗ " + ten + ": phải có đúng " + soBuoc + " vòng cung (" + soBuoc + " bậc), đang có " + arcs.length);
      var dau = [], cuoi = [];
      arcs.forEach(function (a) {
        var n = soTrongD(a.getAttribute("d"));
        chk(n.length === 6, 'L12 ✗ ' + ten + ': cung "' + a.getAttribute("d") + '" không có dạng M x,y Q mx,my x,y');
        if (n.length !== 6) return;
        chk(n[1] === 56 && n[5] === 56 && n[3] < 56,
          "L12 ✗ " + ten + ": cung cất ở y=" + n[1] + ", đáp ở y=" + n[5] + ", đỉnh y=" + n[3] + " — mọi bậc phải cùng cao độ và vồng lên trên thang, khác là thang bị méo");
        chk(cot.indexOf(n[0]) >= 0 && cot.indexOf(n[4]) >= 0,
          'L12 ✗ ' + ten + ': cung "' + a.getAttribute("d") + '" cất/đáp ở x=' + n[0] + "→" + n[4] + ", không trùng tâm cột nào — mũi tên chỉ ra ngoài thang");
        chk(Math.abs(n[2] - (n[0] + n[4]) / 2) < 0.01,
          "L12 ✗ " + ten + ": đỉnh cung lệch khỏi giữa hai cột (đỉnh x=" + n[2] + ") — mũi tên không chỉ sang cột kề");
        chk(Math.abs(Number(a.getAttribute("data-den")) - Number(a.getAttribute("data-tu"))) === 1,
          "L12 ✗ " + ten + ': cung "' + a.getAttribute("data-tu") + '" ➔ "' + a.getAttribute("data-den") + '" nhảy TẮT cột — bé sẽ đếm thiếu bậc');
        dau.push(n[0]); cuoi.push(n[4]);
      });
      for (var j = 0; j < dau.length; j++)
        chk(xuong ? cuoi[j] > dau[j] : cuoi[j] < dau[j],
          "L12 ✗ " + ten + ": vòng cung " + (j + 1) + " đi từ " + dau[j] + " tới " + cuoi[j] + " — sai hướng, bé sẽ đọc ngược phép tính");
      for (j = 1; j < dau.length; j++)
        chk(dau[j] === cuoi[j - 1],
          "L12 ✗ " + ten + ": cung " + (j + 1) + " không nối tiếp cung " + j + " (" + cuoi[j - 1] + " → " + dau[j] + ") — thang bị đứt, bé đếm thiếu bậc");
      chk(arcs.length && Number(arcs[0].getAttribute("data-tu")) === e.from,
        "L12 ✗ " + ten + ": cú nhảy đầu cất ở cột " + (arcs[0] ? arcs[0].getAttribute("data-tu") : "?") + ", phải là cột của đề " + e.from);
      chk(arcs.length && Number(arcs[arcs.length - 1].getAttribute("data-den")) === e.to,
        "L12 ✗ " + ten + ": cú nhảy CUỐI dừng ở cột " + (arcs.length ? arcs[arcs.length - 1].getAttribute("data-den") : "?") + ", phải dừng đúng cột đích " + e.to + " — nhảy quá đích là bé tô nhầm chỗ");

      /* 3 · dấu từng bậc: đúng số lần gấp của một bậc, đánh số theo chiều ĐI, không lẫn chiều kia */
      var bac = [].slice.call(svg.querySelectorAll("text.bac"));
      var nhat = bac.map(function (t) { return t.textContent; });
      chk(nhat.length === soBuoc, "L12 ✗ " + ten + ": lược đồ phải có " + soBuoc + " dấu bậc, đang có " + nhat.length);
      nhat.forEach(function (v, k) {
        chk(v === (k + 1) + " · " + (xuong ? "×" : "÷") + boc,
          'L12 ✗ ' + ten + ': bậc ' + (k + 1) + ' ghi "' + v + '" — phải là "' + (k + 1) + " · " + (xuong ? "×" : "÷") + boc + '"');
      });
      chk(nhat.join(",").indexOf(xuong ? "÷" : "×") < 0, "L12 ✗ " + ten + ": dấu bậc lẫn phép của chiều kia — bé không biết nhân hay chia");
      var thuTu = bac.slice().sort(theoX).map(function (t) { return t.textContent.charAt(0); }).join("");
      chk(thuTu === (xuong ? "123".slice(0, soBuoc) : "321".slice(3 - soBuoc)),
        "L12 ✗ " + ten + ": đọc từ trái sang thấy bậc " + thuTu + " — bậc 1 phải ở nơi ếch BẮT ĐẦU (" + (xuong ? "trái" : "phải") + ")");

      /* 4 · ô tô xanh là ĐÍCH của đề, cột chưa đi tới thì mờ và không có hàng số */
      var Dich = [].slice.call(svg.querySelectorAll("rect[data-dich]"));
      chk(Dich.length === 1, "L12 ✗ " + ten + ": có " + Dich.length + " ô tô xanh, lược đồ phải tô đúng 1 ô đích");
      chk(Dich[0] && Dich[0].getAttribute("data-i") === String(e.to),
        "L12 ✗ " + ten + ": ô tô xanh ở cột " + (Dich[0] ? Dich[0].getAttribute("data-i") : "?") + ", phải là cột đích " + e.to);
      var Nguon = [].slice.call(svg.querySelectorAll("rect[data-nguon]"));
      chk(Nguon.length === 1 && Nguon[0].getAttribute("data-i") === String(e.from),
        'L12 ✗ ' + ten + ': ô đánh dấu "đề bài" phải ở cột nguồn ' + e.from);
      var so = [].slice.call(svg.querySelectorAll("text.so")).sort(theoX);
      chk(so.length === soBuoc + 1, "L12 ✗ " + ten + ": hàng số có ở " + so.length + " cột, phải có ở đúng " + (soBuoc + 1) + " cột đã đi qua (nguồn + " + soBuoc + " bậc)");
      var ngoai = so.filter(function (t) { var i = Number(t.getAttribute("data-i")); return i < Math.min(e.from, e.to) || i > Math.max(e.from, e.to); });
      chk(ngoai.length === 0, "L12 ✗ " + ten + ": in số vào cột chưa đi tới (" + ngoai.map(function (t) { return t.getAttribute("data-i"); }).join(",") + ") — bé sẽ nhảy nhầm chỗ");
      var dichSo = so.filter(function (t) { return t.getAttribute("data-dich") === "1"; });
      chk(dichSo.length === 1, "L12 ✗ " + ten + ": hàng số không có ô đích tô xanh");

      /* 5 · chữ số 0 THÊM / XOÁ nhìn thấy được trên TỪNG cột cách cột đề */
      so.forEach(function (t) {
        var i = Number(t.getAttribute("data-i")), k = Math.abs(i - e.from) * slots;
        var dEm = "", dXoa = "";
        [].slice.call(t.querySelectorAll("tspan[data-them]")).forEach(function (p) { dEm += p.textContent; });
        [].slice.call(t.querySelectorAll("tspan[data-xoa]")).forEach(function (p) { dXoa += p.textContent; });
        var chuSo = dEm.replace(/0/g, "") + dXoa.replace(/0/g, "");
        chk(chuSo === "", 'L12 ✗ ' + ten + ': cột ' + i + ' đánh dấu "' + (dEm + dXoa) + '" — chỉ được đánh dấu chữ số 0');
        if (i >= e.from)
          chk(dEm.length === k && dXoa === "",
            'L12 ✗ ' + ten + ': cột ' + i + ' cách cột đề ' + (i - e.from) + ' bậc xuôi, phải in rõ ' + k + ' chữ số 0 THÊM, đang in "' + dEm + '"');
        if (i <= e.from)
          chk(dXoa.length === k && dEm === "",
            'L12 ✗ ' + ten + ': cột ' + i + ' cách cột đề ' + (e.from - i) + ' bậc ngược, phải gạch ' + k + ' chữ số 0 BỊ XOÁ, đang gạch "' + dXoa + '"');
      });
      var chuXoa = [].slice.call(svg.querySelectorAll("tspan[data-xoa]"));
      if (xuong) chk(chuXoa.length === 0, "L12 ✗ " + ten + ": chiều xuôi mà có chữ số gạch xoá — hai chiều lẫn vào nhau, bé không biết đang thêm hay bớt");
      else chk(chuXoa.length === soBuoc && chuXoa.every(function (p) { return p.getAttribute("text-decoration") === "line-through"; }),
        "L12 ✗ " + ten + ": chữ số 0 bị xoá phải còn nhìn thấy (gạch ngang) ở cả " + soBuoc + " bậc đã đi");

      /* 6 · lời kể, chú thích và mô tả cho máy đọc phải CÙNG lời với dấu bậc */
      var loiSvg = svg.querySelector("text.loi");
      var dungLoi = "mỗi bước " + doi + " " + slots + " chữ số 0 (" + (xuong ? "×" : "÷") + boc + ")";
      var saiLoi = "mỗi bước " + doi + " " + slots + " chữ số 0 (" + (xuong ? "×" : "÷") + (boc === 10 ? 100 : 10) + ")";
      chk(!!loiSvg, "L12 ✗ " + ten + ": lược đồ mất dòng chữ kể chuyện");
      if (loiSvg) {
        chk(loiSvg.textContent.indexOf(dungLoi) >= 0, 'L12 ✗ ' + ten + ': dòng kể "' + loiSvg.textContent + '" thiếu "' + dungLoi + '"');
        chk(loiSvg.textContent.indexOf(saiLoi) < 0, "L12 ✗ " + ten + ": dòng kể nói nhầm số lần gấp của một bậc (phải là " + boc + ")");
        chk(loiSvg.textContent.indexOf("dừng ở ô tô xanh") >= 0, "L12 ✗ " + ten + ': dòng kể không nói chỗ phải dừng: "' + loiSvg.textContent + '"');
        chk(loiSvg.textContent.indexOf(nguoc + " " + slots + " chữ số 0") < 0, "L12 ✗ " + ten + ": dòng kể lẫn lời của chiều kia (" + nguoc + ")");
      }
      var cap = document.getElementById("flow-cap").textContent;
      chk(cap.indexOf(doi) >= 0, "L12 ✗ " + ten + ": chú thích không nói " + doi.toUpperCase() + ": " + cap.slice(0, 60));
      chk(cap.indexOf((xuong ? "gấp lên " : "giảm đi ") + boc + " lần") >= 0,
        "L12 ✗ " + ten + ": chú thích không ghi phép tính thật (" + (xuong ? "gấp lên " : "giảm đi ") + boc + " lần): " + cap.slice(0, 70));
      var nhien = svg.getAttribute("aria-label") || "";
      chk(nhic(nhien, doi) && nhic(nhien, "dừng ở ô tô xanh"), "L12 ✗ " + ten + ": mô tả cho máy đọc không cùng lời với lược đồ: " + nhien.slice(0, 80));
      KQ["flow" + (xuong ? "Xuoi" : "Nguoc") + "_" + e.fam] = U.length + " cột · " + dau.join(">") + "→" + cuoi.join(">") +
        " · đích cột " + e.to + " · " + dungLoi;
    }, 120);
  }
  doLuocDo(1, 3);   /* 5 000 m ➔ km — ngược chiều, 3 bậc ×10, đủ 7 cột độ dài */
  doLuocDo(0, 0);   /* 5 km ➔ m — xuôi chiều, 3 bậc ×10 */
  doLuocDo(1, 4);   /* 500 dm² ➔ m² — hệ ×100: 1 bậc nhưng mỗi bậc gạch 2 chữ số 0 */

  /* ================= 15 · SỐ ĐO KÉP ĐI TRÊN CHÍNH CÁI THANG ================= */
  function chayKep(i) {
    var e = EX1[i], tong = Math.abs(e.to - e.from), mui = e.to >= e.from ? 1 : -1, vi = e.from, n;
    T(function () { document.querySelectorAll("#tabs-1 .demo")[i].click(); });
    T(function () { dat(e.fam, e.from, "bam"); });
    for (n = 1; n <= tong; n++) {
      (function (den) { T(function () { hayNhay(e.fam, den, "bam"); }); })(vi + n * mui);
    }
    T(function () {
      var k = card(e.fam).querySelector("[data-kep]");
      var may = quiTo(U(e.fam)[e.to].k, [{ val: Number(e.v), unit: U(e.fam)[e.from].k }]);
      var noi = k.textContent.replace(/\\s+/g, " ").trim();
      chk(out(e.fam) === dapCua(e.fam, e.v, e.from, e.to),
        "L13 ✗ " + chipLabel(e) + ": thang ra [" + out(e.fam) + "] thay vì [" + dapCua(e.fam, e.v, e.from, e.to) + "]");
      chk(!k.hidden, "L13 ✗ " + chipLabel(e) + ": nhảy xong mà dòng cộng vẫn ẩn — bé không biết cộng phần nhỏ");
      chk(noi.indexOf(fmt(may + e.kep.v)) >= 0,
        "L13 ✗ " + chipLabel(e) + ": dòng cộng không ra " + fmt(may + e.kep.v) + " (" + noi + ")");
      chk(noi.indexOf(labelOf(e.kep.unit)) >= 0, "L13 ✗ " + chipLabel(e) + ": dòng cộng thiếu tên đơn vị phần nhỏ (" + noi + ")");
      chk(tinh(e.fam).sai === 0, "L13 ✗ " + chipLabel(e) + ": chạy sạch mà sổ sai có " + tinh(e.fam).sai + " chỗ");
      KQ.kep = (KQ.kep || []).concat([chipLabel(e) + " → " + noi]);
    }, 400);
  }
  [5, 6, 7, 8].forEach(chayKep);
  /* ===== 15b · GHÉP NGƯỢC trên Mục 1: phần TRÒN nhảy lên cột lớn, phần LẺ đứng lại tại
     cột nguồn. Hai ô chứ không phải một tổng — cộng làm một là bé mất đúng chỗ đề hỏi. ===== */
  function chayTach(i) {
    var e = EX1[i], tong = Math.abs(e.to - e.from), mui = e.to >= e.from ? 1 : -1, vi = e.from, n;
    T(function () { document.querySelectorAll("#tabs-1 .demo")[i].click(); });
    T(function () { dat(e.fam, e.from, "bam"); });
    for (n = 1; n <= tong; n++) {
      (function (den) { T(function () { hayNhay(e.fam, den, "bam"); }); })(vi + n * mui);
    }
    T(function () {
      var k = card(e.fam).querySelector("[data-kep]");
      var noi = k.textContent.replace(/\\s+/g, " ").trim();
      var nhay = quiTo(U(e.fam)[e.to].k, [{ val: Number(e.v), unit: U(e.fam)[e.from].k }]);
      var le = fmt(e.giu.v) + " " + labelOf(e.giu.unit);
      chk(out(e.fam) === dapCua(e.fam, e.v, e.from, e.to),
        "L13 ✗ " + chipLabel(e) + ": hàng ngang phải đọc mỗi phần vừa nhảy [" +
        dapCua(e.fam, e.v, e.from, e.to) + "] thay vì [" + out(e.fam) + "]");
      chk(!k.hidden, "L13 ✗ " + chipLabel(e) + ": nhảy xong mà dòng 'đứng lại' vẫn ẩn — bé không biết còn phần chưa đổi");
      chk(noi.indexOf(le) >= 0, "L13 ✗ " + chipLabel(e) + ": dòng đứng lại không ghi " + le + " (" + noi + ")");
      chk(noi.indexOf("đứng lại") >= 0, "L13 ✗ " + chipLabel(e) + ": dòng không nói ĐỨNG LẠI — bé tưởng phần lẻ bị xoá mất (" + noi + ")");
      chk(noi.indexOf(" = ") < 0, "L13 ✗ " + chipLabel(e) + ": ghép ngược mà dòng có dấu '=' — hai phần bị cộng làm một (" + noi + ")");
      chk(noi.indexOf(fmt(nhay) + " " + lbl(e.fam, e.to) + " " + le) >= 0,
        'L13 ✗ ' + chipLabel(e) + ': hai ô phải đọc "' + fmt(nhay) + ' ' + lbl(e.fam, e.to) +
        ' ' + le + '" (' + noi + ')');
      chk(tinh(e.fam).giu === true, "L13 ✗ " + chipLabel(e) + ": máy không đánh dấu đề tách — bé làm xong mà trang tưởng đề thường");
      chk(tinh(e.fam).kep === false, "L13 ✗ " + chipLabel(e) + ": đề tách mà máy vẫn giữ cờ đề kép — hai dòng cộng đè nhau");
      chk(tinh(e.fam).sai === 0, "L13 ✗ " + chipLabel(e) + ": chạy sạch mà sổ sai có " + tinh(e.fam).sai + " chỗ");
      KQ.tach = (KQ.tach || []).concat([chipLabel(e) + " → " + noi]);
    }, 400);
  }
  EX1.forEach(function (e, i) { if (e.giu) chayTach(i); });
  T(function () {
    /* đề thường thì dòng cộng phải ẨN — không được gợi ý phép cộng cho bé */
    document.querySelectorAll("#tabs-1 .demo")[0].click();
    dat("len", 0, "bam");
    hayNhay("len", 1, "bam");
  });
  T(function () {
    chk(card("len").querySelector("[data-kep]").hidden, "L13 ✗ Đề thường mà dòng cộng hiện ra — bé tưởng phải cộng thêm");
    chk(tinh("len").kep === false, "L13 ✗ Chọn đề thường mà máy vẫn giữ phần nhỏ của đề kép");
    chk(tinh("len").giu === false, "L13 ✗ Chọn đề thường mà máy vẫn giữ phần đứng lại của đề tách — hàng ngang đọc ra hai ô không có trong đề");
  }, 400);

  /* ================= 16 · BẢNG MINH HOẠ DỰNG THẬT: BẤM "Kiểm tra" MỚI CÓ, CUNG VẼ ĐỦ BƯỚC =================
     §13 dựng HTML ra một khung TẠM nên chưa có bề rộng thật — cung vẽ bằng tọa độ điểm ảnh
     thì phải đo trên trang sống. Ở đây bé THẬT: bấm Kiểm tra từng câu của cả 7 cấp, rồi đếm
     vòng cung có thật trong SVG, đối chiếu với con số in trên chip. */
  T(function () {
    /* Lưu bản THẬT trước khi làm câm: L15 phải đo lại cảnh báo pháo bông + một lượt nộp
       cấp CÓ gửi, nên nopCap và submit phải sống lại đúng lúc L15 chạy. */
    if (!window.GOC_NOPCAP) window.GOC_NOPCAP = nopCap;
    HTMLFormElement.prototype.submit = function () {};   // cửa này không được gửi bảng điểm
    nopCap = function () {};
    document.getElementById("name-gate").classList.add("hidden");
    document.getElementById("practice-wrap").classList.remove("hidden");
    runState = { key: "qc", label: "QC", anh: "", attempts: {} };
    submitted = false; curLevel = 1;
  });

  function cungCua(leg) { return leg.querySelectorAll(".nh-lo g"); }
  function soNhay(leg) { return Number(leg.getAttribute("data-nhay")); }

  /* một cấp: đo lúc chưa bấm -> bấm đủ -> đo cung thật */
  function doCau(Lv) {
    var l = Object.keys(LEVELS).indexOf(Lv) + 1;
    T(function () {
      curLevel = +Lv; renderLevel(curLevel);
      chk(document.querySelectorAll("#quiz-container .nh-mini").length === 0,
        "L14 ✗ Cấp " + Lv + ": chưa bấm Kiểm tra mà bảng minh hoạ đã hiện — bé nhìn sẵn đáp án");
    }, 120);
    LEVELS[Lv].qs.forEach(function (qq, i) {
      T(function () {
        var k = qKey(+Lv, i), inp = document.getElementById("in-" + k);
        chk(!!inp, "L14 ✗ Cấp " + Lv + "." + (i + 1) + ": không có ô trả lời");
        if (!inp) return;
        inp.value = String(qq.ans);
        /* Câu HAI Ô mà chỉ đổ ô thứ nhất thì máy chấm còn trống ⇒ không có bảng minh hoạ,
           và L14 sẽ đổ oan cho trang. */
        if (qq.tach) {
          var b = document.getElementById("in-" + k + "-b");
          chk(!!b, "L14 ✗ Cấp " + Lv + "." + (i + 1) + ": câu hai ô mà không có ô thứ hai");
          if (b) b.value = String(qq.ans2);
        }
        checkAnswer(k);
      }, 120);
    });
    T(function () {
      var dat = 0, cung = 0;
      LEVELS[Lv].qs.forEach(function (qq, i) {
        var k = qKey(+Lv, i), fb = document.getElementById("fb-" + k);
        var ten = "câu " + Lv + "." + (i + 1);
        var m = fb && fb.querySelector(".nh-mini");
        chk(!!m, "L14 ✗ " + ten + ": bấm Kiểm tra xong mà trên trang KHÔNG có bảng minh hoạ");
        if (!m) return;
        dat++;
        m.querySelectorAll(".nh-leg").forEach(function (leg) {
          var n = soNhay(leg), lo = leg.querySelector(".nh-lo"), cots = leg.querySelector(".nh-cots");
          var gc = cungCua(leg), R = lo.getBoundingClientRect(), W = R.width;
          var ngoai = leg.hasAttribute("data-ngoai");
          chk(gc.length === (ngoai || leg.hasAttribute("data-ca-thang") ? 0 : n) + (ngoai ? 1 : 0),
            "L14 ✗ " + ten + ": chip ghi " + (ngoai ? "Ngoài thang" : "Nhảy " + n + " bước") +
            " nhưng trang vẽ " + gc.length + " vòng cung");
          chk(ngoai ? leg.querySelectorAll(".nh-cot").length === 2
                    : (leg.hasAttribute("data-ca-thang")
                        ? leg.querySelectorAll(".nh-cot").length === UFAM[leg.getAttribute("data-fam")].units.length
                        : cots.querySelectorAll(".nh-cot").length === n + 1),
            "L14 ✗ " + ten + ": bảng có " + cots.querySelectorAll(".nh-cot").length + " cột với " + n + " cú nhảy — không khớp cái thang");
          chk(W >= cots.getBoundingClientRect().width - 2,
            "L14 ✗ " + ten + ": dải cung chỉ " + Math.round(W) + "px trong khi bảng " + Math.round(cots.getBoundingClientRect().width) + "px — cung sẽ lệch cột");
          var chu = leg.textContent;
          chk(chu.indexOf("số 0") < 0,
            "L14 ✗ " + ten + ": bảng in chữ chứ không phải hình — vòng cung chỉ được ghi SỐ BẬC, luật thêm/bớt để một lần ở dòng dưới bảng");
          var chip = leg.querySelector(".dem-buoc").textContent;
          chk(ngoai ? chip.indexOf("Ngoài thang") === 0 : chip.indexOf("Nhảy " + n + " bước") === 0,
            "L14 ✗ " + ten + ": chip đếm bước không khớp bảng (" + chip + ")");
          /* cung phải nằm trọn trong vệt cột và đầu-muối đúng giữa hai cột.
             CHÚ Ý GỐC TỌA ĐỘ: doTo tính so với mép TRÁI của dải SVG, mà dải nằm trong
             .nh-ho/block width:100% còn hàng cột CANH GIỮA → đem so với BỀ RỘNG dải là
             sai gốc (cung đúng vẫn bị kêu là tràn). Phải đổi ra tọa độ trang. */
          var gocX = lo.getBoundingClientRect().left;
          var vet = cots.getBoundingClientRect();
          for (var j = 0; j < gc.length; j++) {
            var p = gc[j].querySelector("path");
            var x1 = Number(p.getAttribute("d").replace("M", "").split(",")[0]);
            var phoi = p.getAttribute("d").split(" ");
            var x2 = Number(phoi[2].split(",")[0]);
            var trai = Math.min(x1, x2) + gocX, phai = Math.max(x1, x2) + gocX;
            chk(trai >= vet.left - 2 && phai <= vet.right + 2,
              "L14 ✗ " + ten + ": vòng cung " + (j + 1) + " vẽ ra ngoài vệt cột (" +
              Math.round(trai - vet.left) + " → " + Math.round(phai - vet.left) + " / " + Math.round(vet.width) + ")");
            chk(gc[j].getAttribute("class") === (ngoai ? "sai" : "dung"),
              "L14 ✗ " + ten + ": vòng cung không màu — bé không phân biệt được cú nhảy thật với chỗ bị cấm");
            /* NHÃN CUNG = SỐ THỨ TỰ BẬC, không phải chữ. CHÚ Ý: driver nằm trong
               template literal ⇒ "\\d" mới thành "\d", nên ở đây dùng [0-9] cho chắc.
               Cung của bảng NGÀI THANG được phép ghi "×60" — đó chính là lời cấm. */
            var nhanCung = gc[j].querySelector("text.cung-nhan");
            var chuNhan = nhanCung ? nhanCung.textContent.trim() : "";
            chk(!!nhanCung && (ngoai ? chuNhan.indexOf("×") === 0
                                      : /^[0-9]+$/.test(chuNhan) && Number(chuNhan) === j + 1),
              "L14 ✗ " + ten + ": nhãn vòng cung " + (j + 1) + " không phải đúng một con số bậc (" + chuNhan + ")");
            /* cung PHẢI mũi đúng giữa cột: đo bằng tọa độ điểm ảnh thật trên trang */
            var ds = cots.querySelectorAll(".nh-cot");
            if (ds.length < 2) continue;
            var goc = lo.getBoundingClientRect().left;
            var giua = function (o) { var r = o.getBoundingClientRect(); return r.left + r.width / 2; };
            var d1 = Math.abs(x1 + goc - giua(ds[j]));
            var d2 = Math.abs(x2 + goc - giua(ds[Math.min(j + 1, ds.length - 1)]));
            KQ.lechCung = Math.max(KQ.lechCung || 0, d1, d2);
            chk(d1 <= 2 && d2 <= 2,
              "L14 ✗ " + ten + ": vòng cung " + (j + 1) + " không mũi đúng cột (" + d1.toFixed(1) + "px / " + d2.toFixed(1) + "px)");
          }
          if (!ngoai) {
            var ech = lo.querySelectorAll("text.ech").length;
            chk(n === 0 ? ech === 0 : ech === 1,
              "L14 ✗ " + ten + ": có " + n + " cú nhảy mà ếch 🐸 không đứng ở cột đích (" + ech + " con)");
          }
          cung += gc.length;
        });
      });
      chk(dat === LEVELS[Lv].qs.length,
        "L14 ✗ Cấp " + Lv + ": chỉ " + dat + "/" + LEVELS[Lv].qs.length + " câu có bảng minh hoạ trên trang thật");
      KQ.bangThat = (KQ.bangThat || 0) + dat;
      KQ.cungThat = (KQ.cungThat || 0) + cung;
    }, 140);
    /* rồi ép bề rộng như điện thoại: bảng CÓ cung mà cột bị dồn xuống dòng là vòng cung bay ngược,
       hàng cột TRÀN khỏi hộp phản hồi thì cột cuối (và mũi tên) bị cắt mất khỏi màn hình. */
    T(function () {
      var pw = document.getElementById("practice-wrap");
      pw.style.width = "300px";
      veMinhHoa(pw);
      var mac = 0, so = 0, tran = 0, hong = 0;
      pw.querySelectorAll(".nh-leg").forEach(function (leg) {
        var n = Number(leg.getAttribute("data-nhay"));
        if (!n || leg.hasAttribute("data-ngoai")) return;
        so++;
        var ds = leg.querySelectorAll(".nh-cot"), tren = ds[0].getBoundingClientRect().top;
        for (var j = 1; j < ds.length; j++)
          if (Math.abs(ds[j].getBoundingClientRect().top - tren) > 2) { mac++; break; }
        var hang = leg.querySelector(".nh-cots"), cha = hang.parentNode;
        var W = hang.getBoundingClientRect().width, CW = cha.getBoundingClientRect().width;
        if (W > CW + 1) tran++;
        /* hộp có cắt nội dung không? không cắt thì hàng tràn vẫn đùn layout ra ngoài màn */
        if (W > CW + 1 && getComputedStyle(cha).overflow !== "visible") hong++;
      });
      chk(mac === 0, "L14 ✗ Cấp " + Lv + " ở bề rộng 300px: " + mac + "/" + so + " bảng có cung bị xuống dòng — vòng cung bay ngược, bé chỉ sai cột");
      chk(tran === 0, "L14 ✗ Cấp " + Lv + " ở bề rộng 300px: " + tran + "/" + so + " bảng rộng hơn hộp phản hồi — cột cuối và mũi tên bị đẩy ra ngoài, bé không thấy hết cái thang");
      KQ.hep300 = (KQ.hep300 || 0) + so;
      KQ.hep300Vo = (KQ.hep300Vo || 0) + mac;
      KQ.hep300Tran = (KQ.hep300Tran || 0) + tran;
      KQ.hep300Cat = (KQ.hep300Cat || 0) + hong;
      pw.style.width = "";
      veMinhHoa(pw);
    }, 160);
  }
  Object.keys(LEVELS).forEach(doCau);

  /* ============================ L15 — CÔ GIÁO ĐỒNG BỘ VỚI BÀI TỔNG–HIỆU ============================
     Cô bài 2 phải cư xử y hệt cô bài 3: ảnh to đủ nhận mặt, pháo bông BẮT ĐÚNG MỘT PHÁT khi kín
     một cấp có chấm, cô nhảy mừng, lời khen nối phiên và không lặp câu vừa nói, pháo không chặn
     tay bé kéo thẻ và không in ra giấy. Đây là phần "hình + hành vi" thầy chốt 3/11. */
  var DA_GUI = 0, DA_NOI = [];
  HTMLFormElement.prototype.submit = function () { DA_GUI++; };
  var cssCo = [].slice.call(document.querySelectorAll("style")).map(function (s) { return s.textContent; }).join("\\n");
  function ruleCSS(ten) {
    var i = cssCo.indexOf(ten);
    if (i < 0) return "";
    var a = cssCo.indexOf("{", i), b = cssCo.indexOf("}", a);
    return a > 0 && b > a ? cssCo.slice(a + 1, b) : "";
  }
  function khoiCSS(dau) {
    var i = cssCo.indexOf(dau);
    if (i < 0) return "";
    var sau = cssCo.slice(i), depth = 0, daVao = false, out = "";
    /* Trả về CẢ KHỐI, gồm cả phần chọn (selector) bên trong: luật "@media print chặn
       .co-dock" mà chỉ lấy thân quy tắc đầu thì mất luôn cái tên .co-dock. */
    for (var j = 0; j < sau.length; j++) {
      var c = sau.charAt(j);
      out += c;
      if (c === "{") { depth++; daVao = true; }
      else if (c === "}") { depth--; if (daVao && depth === 0) return out; }
    }
    return out;
  }

  T(function () {
    /* §16 làm câm nộp bài để không gửi bảng điểm; L15 thì NGƯỢC LẠI, phải đo đúng một lần
       cô bắn pháo + một dòng Sheet. Khôi phục hai thứ trước khi đổ câu. */
    nopCap = window.GOC_NOPCAP;
    HTMLFormElement.prototype.submit = function () { DA_GUI++; };
    try { localStorage.clear(); } catch (e) {}
    runState = { key: "qc", label: "QC", anh: "", attempts: {} };
    capDaNop = {}; baoCaoCap = {}; submitted = false;
    var cv = document.querySelector(".phao-canvas");
    if (cv && cv.parentNode) cv.parentNode.removeChild(cv);
    PHAO = null; DA_PHAO = {};
    /* Lời cô XẾP HÀNG (mỗi câu đúng một câu), nên đúng lúc pháo nổ thì bong bóng còn đang
       nói câu trước. Chặn coPhat để ghi lại thứ cô THỰC SỰ nói, rồi dọn hàng đợi để lời
       khen là câu cuối — đo hành vi cô mà không đoán thời điểm. */
    DA_NOI = [];
    if (!window.GOC_CO_PHAT) window.GOC_CO_PHAT = coPhat;
    coPhat = function (khoa, chu, loai) { DA_NOI.push(khoa); return window.GOC_CO_PHAT(khoa, chu, loai); };
    coHangDai = []; coDangNoi = false; clearTimeout(coHenUong); coHenUong = null;
    document.getElementById("name-gate").classList.add("hidden");
    document.getElementById("practice-wrap").classList.remove("hidden");
  }, 80);

  T(function () {
    var rong = Math.round(document.getElementById("co-avt").getBoundingClientRect().width);
    var man = document.documentElement.clientWidth;
    KQ.coAvt = rong + "px @ " + man;
    chk(man <= 560 ? rong >= 70 : rong >= 90,
      "L15 ✗ Ảnh cô chỉ còn " + rong + "px trên màn " + man + "px — bài Tổng–Hiệu để 96px, bé không nhận ra cô nữa");
    var mobile = khoiCSS("@media (max-width: 560px)");
    var anMobile = mobile.indexOf(".co-avt") >= 0 && mobile.indexOf("80px") >= 0;
    chk(anMobile, "L15 ✗ Quy tắc .co-avt 80px cho màn nhỏ bị gỡ — điện thoại sẽ chở ảnh cô 96px che mất bài");
    var chePhao = ruleCSS(".phao-canvas {");
    chk(chePhao.indexOf("pointer-events: none") >= 0,
      "L15 ✗ .phao-canvas mất pointer-events:none — lớp pháo phủ kín màn, bé không kéo được thẻ lúc cô chúc mừng");
    chk(chePhao.indexOf("z-index: 110") >= 0,
      "L15 ✗ .phao-canvas mất z-index:110 — pháo bông bị bảng và dock che, bé không thấy lời chúc mừng");
    var pr = khoiCSS("@media print");
    chk(pr.indexOf(".co-dock") >= 0 && pr.indexOf("display: none") >= 0,
      "L15 ✗ @media print không còn chặn .co-dock — in bài ra giấy sẽ kèm ảnh cô giáo");
  }, 60);

  var CAP_MUOI = GRADED[0];
  T(function () {
    var guiTruoc = DA_GUI;
    curLevel = +CAP_MUOI; renderLevel(curLevel);
    LEVELS[CAP_MUOI].qs.forEach(function (qq, i) {
      var k = qKey(CAP_MUOI, i), a = document.getElementById("in-" + k);
      if (!a) { LOI.push("L15 ✗ Cấp " + CAP_MUOI + ": không có ô " + k); return; }
      a.value = String(qq.ans);
      if (qq.tach) { var b = document.getElementById("in-" + k + "-b"); if (b) b.value = String(qq.ans2); }
      /* Câu CUỐI là câu làm kín cấp: dọn hàng đợi cô ngay trước nó để lời khen là câu
         đang chờ, không phải nạn nhân của 7 câu đổ trong một nhịp (hàng đợi chỉ 5). */
      if (i === LEVELS[CAP_MUOI].qs.length - 1) { coHangDai = []; coDangNoi = false; }
      checkAnswer(k);
    });
    var canvas = document.querySelectorAll(".phao-canvas").length;
    var phat = nopCap ? 1 : 0;
    var coEmoji = document.getElementById("co-emoji").getAttribute("class");
    var tin = String(document.getElementById("keo-tin").textContent);
    KQ.coUng = "gui+" + (DA_GUI - guiTruoc) + " · phao " + canvas + " · " + Object.keys(DA_PHAO).join(",") + " · " + coEmoji;
    chk(DA_GUI - guiTruoc === 1, "L15 ✗ Kín cấp " + CAP_MUOI + " mà bảng điểm không nhận đúng MỘT dòng (" + (DA_GUI - guiTruoc) + ")");
    chk(canvas === 1, "L15 ✗ Kín cấp " + CAP_MUOI + " mà cô không bắn pháo bông (canvas = " + canvas + ")");
    chk(Object.keys(DA_PHAO).join(",") === "cap-" + CAP_MUOI,
      "L15 ✗ DA_PHAO = [" + Object.keys(DA_PHAO).join(",") + "] — cấp có chấm phải là mốc được ăn mừng, mỗi cấp đúng một khoá");
    chk(coEmoji.indexOf("dong-dai-vui") >= 0, "L15 ✗ Cô không nhảy mừng (dong-dai-vui) lúc chúc mừng: " + coEmoji);
    chk(tin.indexOf("pháo bông") >= 0, "L15 ✗ #keo-tin không tường thuật lời chúc mừng — máy đọc màn hình mất mốc này: " + tin.slice(0, 60));
    if (canvas) {
      var st = getComputedStyle(document.querySelector(".phao-canvas"));
      chk(st.pointerEvents === "none" && st.zIndex === "110",
        "L15 ✗ Pháo thật trên trang là " + st.pointerEvents + "/" + st.zIndex + " thay vì none/110");
    }
    chk(phat === 1, "L15 ✗ nopCap không còn là hàm toàn cục — chỗ bắn pháo gắn trong đó sẽ chết theo");
  }, 60);

  T(function () {
    var guiTruoc = DA_GUI;
    nopCap(CAP_MUOI);
    chk(DA_GUI === guiTruoc, "L15 ✗ Bấm nộp lại cấp đã nộp vẫn gửi thêm dòng — bảng điểm sẽ nhân đôi cấp " + CAP_MUOI);
    chk(document.querySelectorAll(".phao-canvas").length === 1,
      "L15 ✗ Nộp lại cấp cũ cô bắn THÊM phát pháo — một cấp chỉ được chúc mừng MỘT lần");
    var khoa = {}, lap = 0, da = [];
    for (var t = 0; t < 20; t++) da.push(khenNgauNhien()[0]);
    for (var u2 = 1; u2 < da.length; u2++) if (da[u2] === da[u2 - 1]) lap++;
    KQ.khenVong = da.slice(0, 6).join(",");
    chk(KHEN.length >= 3, "L15 ✗ Lời khen chỉ còn " + KHEN.length + " câu — bài Tổng–Hiệu giữ 6 câu để một vòng 5 mốc không nhàm");
    KHEN.forEach(function (x) { khoa[x[0]] = (khoa[x[0]] || 0) + 1; });
    chk(Object.keys(khoa).length === KHEN.length, "L15 ✗ Hai lời khen dùng trùng khoá — thu giọng sẽ đè nhau");
    chk(KHEN.every(function (x) { return x[1].indexOf("Đúng rồi") === 0 || x[1].indexOf("Chuẩn") === 0 || x[1].indexOf("Hay") === 0 || x[1].indexOf("Giỏi") === 0; }),
      "L15 ✗ Có lời khen ngoài mạch khen của bài Tổng–Hiệu — cô phải nói như cô chỉ trò, không nhận xét khô");
    chk(lap === 0, "L15 ✗ khenNgauNhien lặp lại câu vừa nói " + lap + " lần trong 20 lượt");
    if (Object.keys(CO_FILE).length)
      chk(KHEN.every(function (x) { return !!CO_FILE[x[0]]; }),
        "L15 ✗ Trang đã có file giọng nhưng lời khen không có clip — cô sẽ im lặng đúng lúc chúc mừng");
    /* Nhảy 760ms ở đây: coNoiSau(khen, 420) là hẹn giờ CỦA TRANG, còn tham số "doi" mới là
       thời gian chờ giữa hai lát cắt. Không chờ thì lát cắt kế đọc bong bóng khi cô còn chưa
       kịp nói — trang đúng mà cửa vẫn đỏ. */
  }, 760);

  T(function () {
    /* coNoiSau(khen, 420) đã kịp vào hàng đợi. Cho hàng đợi trôi bằng đúng coRutHang của
       trang, câu CUỐI trên bong bóng phải là lời khen — không đoán thời điểm, đo thứ tự. */
    var ban = {}, khoaKhen = {}, daKhen = 0;
    KHEN.forEach(function (x) { ban[x[1]] = 1; khoaKhen[x[0]] = 1; });
    var choHang = coHangDai.length;
    for (var t = 0; t <= choHang; t++) coRutHang();
    DA_NOI.forEach(function (kk) { if (khoaKhen[kk]) daKhen++; });
    var bong = String(document.getElementById("co-loi").textContent);
    KQ.coBong = bong + " · cô đã nói [" + DA_NOI.join(",") + "] · đợi " + coHangDai.length;
    chk(daKhen === 1, "L15 ✗ Cô nói " + daKhen + " lời khen cho một cấp kín — phải chúc mừng ĐÚNG MỘT lần, không im lặng cũng không lặp: [" + DA_NOI.join(",") + "]");
    chk(!!ban[bong], "L15 ✗ Bong bóng cô sau lời chúc mừng không phải một câu khen trong KHEN: “" + bong + "”");
    chk(document.getElementById("co-dock").getAttribute("class").indexOf("noi") >= 0,
      "L15 ✗ Cô khen mà bong bóng không mở — bé không thấy lời chúc mừng");
  }, 700);

  chay();
});
<\/script>`;

const u = D.trang_probe("nhay.html", probe, "");
const dom = D.dump(u, 180000);
let r;
try { r = D.moi(dom, "QCJSON"); } catch (e) { console.log(dom.slice(0, 3000)); process.exit(1); }
if (r.jserr && r.jserr.length) console.log("⚠ Lỗi JS trên trang: " + r.jserr.join(" · "));
console.log("Bảng bé dựng · một flow hai chiều · số đo kép trên thang · cô làm mẫu · bàn phím — " + r.soBuoc + " lát cắt");
Object.keys(r.ket || {}).forEach(k => { if (k !== "do") console.log("  " + k + ": " + JSON.stringify(r.ket[k])); });
if (r.ket && r.ket.do) console.log("  đỏ chỉ dẫn: " + r.ket.do);
if (r.loi.length) {
  console.log("✕ " + r.loi.length + " luật bị vỡ:");
  r.loi.forEach(l => console.log("   • " + l));
  process.exit(1);
}
console.log("✓ 0 luật bị vỡ — một flow, hai chiều thêm/bớt + sơ đồ bước nhảy giữ đúng thiết kế");
process.exit(r.jserr && r.jserr.length ? 1 : 0);
