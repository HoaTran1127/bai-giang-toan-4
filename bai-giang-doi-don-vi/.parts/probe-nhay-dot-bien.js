/* CỬA ĐỘT BIẾN cho MỤC 1 "VẼ TỪNG CÚ NHẢY" + sơ đồ bước nhảy của BÀI 2.
   Mỗi hàng CẤY MỘT lỗi vào bản sao trong thư mục tạm (không đụng file giao — bài này
   hay bị phiên khác ghi đè giữa vòng), rồi chạy lại probe-nhay.js bằng QC_SRC.
   Luật: lỗi thật ⇒ probe-nhay PHẢI CHÁY và cháy ĐÚNG luật ghi ở cột `luat`;
        hàng ÂM TINH (không đụng luật) ⇒ probe-nhay PHẢI CÒN XANH.
   Chạy: node bai-giang-doi-don-vi/.parts/probe-nhay-dot-bien.js
   Cửa này còn bắt cả "neo không còn trong nguồn" — sửa code mà quên sửa đột biến là báo liền. */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const D = require("./dung-chung.js");

const NGUON = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

const DOT = [
  { ten: "M1 cho phép nhảy tắt 2 cột", luat: "L2",
    neo: "    if (Math.abs(di) > 1) {", thay: "    if (false && Math.abs(di) > 1) {" },
  { ten: "M2 cho phép nhảy ngược hướng", luat: "L2",
    neo: "\n    if (di * huong() <= 0) {", thay: "\n    if (false && di * huong() <= 0) {" },
  { ten: "M3 số lẻ vẫn xoá được (lớp 4 chưa học)", luat: "L4",
    neo: "      if (!chu || !/^0+$/.test(chu)) {", thay: "      if (false) {" },
  { ten: "M4 diện tích chỉ thêm 1 chữ số 0", luat: "L3",
    neo: "  area: { title: '⬜ DIỆN TÍCH', units: AREA, slots: 2,",
    thay: "  area: { title: '⬜ DIỆN TÍCH', units: AREA, slots: 1," },
  { ten: "M5 không đánh dấu ô vừa xoá", luat: "L3",
    neo: "    else ghiO(tu, st.node.o[tu].textContent, 'xoa');",
    thay: "    else ghiO(tu, st.node.o[tu].textContent);" },
  { ten: "M6 viết thêm 0 nhưng không làm nổi bật chữ số mới", luat: "L3",
    neo: "    if (huong() > 0) ghiO(den, zeros(slots), 'moi');",
    thay: "    if (huong() > 0) ghiO(den, zeros(slots));" },
  { ten: "M7 có chỗ sai vẫn báo XANH", luat: "L6",
    neo: "      st.node.dan.className = 'huong-dan sai';\n      st.node.dan.innerHTML = 'Em đổi xong",
    thay: "      st.node.dan.className = 'huong-dan';\n      st.node.dan.innerHTML = 'Em đổi xong" },
  { ten: "M8 thả số lệch cột vẫn được nhận", luat: "L5",
    neo: "      if (cot !== st.src) {", thay: "      if (false) {" },
  { ten: "M9 dải cung không được cấp chiều rộng từ đầu", luat: "L9",
    neo: "    baoRong(lo, st.node.tuan);\n    if (!st.datSo) return;",
    thay: "    if (!st.datSo) return;" },
  { ten: "M10 mất máy đọc màn hình", luat: "L10",
    neo: 'id="keo-tin" role="status" aria-live="polite"',
    thay: 'id="keo-tin" role="status"' },
  { ten: "M11 chấm xong câu mà sơ đồ hàng ô biến mất", luat: "L11",
    neo: "function soDoNhay(qq, loai) {\n  var legs = chanNhay(qq), sai = loai === 'sai' ? ' sai' : '';",
    thay: "function soDoNhay(qq, loai) {\n  var legs = [], sai = loai === 'sai' ? ' sai' : '';" },
  { ten: "M12 hàng ô đếm thiếu một bước so với số cột nó trải", luat: "L11",
    neo: "'\" data-nhay=\"' + (den - tu) + '\"'",
    thay: "'\" data-nhay=\"' + Math.max(0, den - tu - 1) + '\"'" },
  { ten: "M13 cài thêm một mục giảng thứ hai (phá 'một flow')", luat: "L12",
    neo: '  <section id="muc-2" class="card">',
    thay: '  <section id="muc-1b" class="card"></section>\n  <section id="muc-2" class="card">' },
  { ten: "M14 dòng cộng số đo kép quên phần nhỏ", luat: "L13",
    neo: "var tong = Number(doc.noi) + Number(st.kep.v);",
    thay: "var tong = Number(doc.noi);" },
  { ten: "M15 chọn đề thường mà máy còn giữ phần nhỏ của đề kép", luat: "L13",
    neo: "    st.kep = kep || null;", thay: "    st.kep = kep || st.kep;" },
  { ten: "M16 bật chiều ngược mà lược đồ vẫn vẽ nguyên chiều xuôi", luat: "L12",
    neo: "  var tu = de.from, den = de.to, xuong = den >= tu, soBuoc = Math.abs(den - tu);",
    thay: "  var tu = de.from, den = de.to, xuong = true, soBuoc = Math.abs(den - tu);" },
  { ten: "M17 nhảy thêm một bậc quá ô tô xanh (bé tô nhầm chỗ phải dừng)", luat: "L12",
    neo: "  for (i = 0; i < soBuoc; i++) {\n    d = xuong ? tu + i : tu - 1 - i;      /* bậc d ➔ d+1, ngược chiều thì đi từ phải sang trái */",
    thay: "  for (i = 0; i <= soBuoc; i++) {\n    d = xuong ? tu + i : tu - 1 - i;      /* bậc d ➔ d+1, ngược chiều thì đi từ phải sang trái */" },
  { ten: "M18 bấm Kiểm tra xong hàng ô hiện ra nhưng RỖNG không có ô nào", luat: "L14",
    neo: "  for (i = tu; i <= den; i++) {",
    thay: "  for (i = tu; i < tu; i++) {" },
  { ten: "M19 bảng minh hoạ hiện sẵn trước khi bé bấm Kiểm tra", luat: "L14",
    neo: "' + (at ? feedbackHtml(qq, at) : '') + '",
    thay: "' + feedbackHtml(qq, at || { ok: true, val: '' }) + '" },
  { ten: "M20 ô ĐÍCH tô nhầm ô cuối hàng thay vì cột đáp số (đổi ngược hướng là sai)", luat: "L11",
    neo: "    var dau = i === cotDich ? ' data-den=\"1\"' : (nguon[i] ? ' data-tu=\"1\"' : ' data-di=\"1\"');",
    thay: "    var dau = i === den ? ' data-den=\"1\"' : (nguon[i] ? ' data-tu=\"1\"' : ' data-di=\"1\"');" },
  { ten: "M21 hàng ô cho phép rớt dòng — vùng sửa lỗi phình thành ba bốn dòng trên điện thoại", luat: "L14",
    neo: "  .nh-hang { display: inline-flex; flex-wrap: nowrap; gap: 3px; }",
    thay: "  .nh-hang { display: inline-flex; flex-wrap: wrap; gap: 3px; }" },
  { ten: "M22 hàng ô ghi chữ 'thêm chữ số 0' vào trong hình", luat: "L11",
    neo: "      U[i].label + '</span>';\n  }",
    thay: "      U[i].label + (i === cotDich ? ' thêm chữ số 0' : '') + '</span>';\n  }" },
  { ten: "M23 dòng luật ghi cứng '1 chữ số 0' cho mọi cú nhảy", luat: "L11",
    neo: "      '<b>' + (n * slots) + ' chữ số 0</b> ('",
    thay: "      '<b>1 chữ số 0</b> ('" },
  { ten: "M24 nới ô đơn vị đến mức hàng ô tràn khỏi hộp phản hồi trên điện thoại", luat: "L14",
    neo: "  .nh-o { min-width: 30px; padding: 1px 5px 2px;",
    thay: "  .nh-o { min-width: 64px; padding: 1px 5px 2px;" },
  /* ---- L11 (vòng 2): MỘT biểu diễn cho MỘT luật — hàng là HÌNH tô màu, lời gọn một dòng,
         nhãn không được lặp tên, vùng sửa lỗi không được phình thành ba dòng. ---- */
  { ten: "M52 dòng luật chép lại nguyên lời đề — bé đọc hai lần cùng một câu", luat: "L11",
    neo: "    return 'Đi <b>' + (huong > 0 ? 'thuận ' : 'ngược ') + n + ' cột</b> ⇒ '",
    thay: "    return qq.q + ' — Đi <b>' + (huong > 0 ? 'thuận ' : 'ngược ') + n + ' cột</b> ⇒ '" },
  { ten: "M53 dòng luật dài thòng lòng — vùng sửa lỗi thành ba dòng thay vì hai", luat: "L11",
    neo: "    hangOTo(legs, legs[0].den) + '<p>' + chuNhay(qq, legs) + '</p></div>';",
    thay: "    hangOTo(legs, legs[0].den) + '<p>' + chuNhay(qq, legs) + ' Nhớ là mỗi bậc kề nhau thì nhân hoặc chia cho 10, đi ba bậc thì nhân hoặc chia cho 1000 em nhé.</p></div>';" },
  { ten: "M54 hàng ngoài thang chép lời đề thay vì lời cấm nhảy", luat: "L11",
    neo: "      '<p>Ngoài thang <b>' + g.nhip + '</b> — không thêm bớt chữ số 0.</p></div>';",
    thay: "      '<p>' + qq.q + '</p></div>';" },
  { ten: "M55 lời giải chép nguyên chuỗi thang bằng chữ (km→hm→dam…)", luat: "L11",
    neo: "q: '2 tấn = … kg', ans: 2000, exp: '2 × 1 000 = <b>2 000</b>.'",
    thay: "q: '2 tấn = … kg', ans: 2000, exp: 'tấn→tạ→yến→kg 3 bậc thuận → thêm 3 số 0. 2 × 1 000 = <b>2 000</b>.'" },
  { ten: "M56 nhãn 'Bẫy của bạn Mèo' lặp lại tên Mèo ngay trong lời", luat: "L11",
    neo: "' + loiMeo(item.cat) + '",
    thay: "' + item.cat + '" },
  { ten: "M57 lời giải cấp dưới viết tắt '1 số 0' — bé đọc thành một con số không", luat: "L16",
    neo: "hint: 'Ôn — Thuận chiều: mỗi bậc THÊM 1 chữ số 0 (×10).'",
    thay: "hint: 'Ôn — Thuận chiều: mỗi bậc THÊM 1 số 0 (×10).'" },
  { ten: "M58 nút nhảy ghi '+1 số 0' — bé đọc dấu cộng thành phép tính", luat: "L3",
    neo: "? '🐸 Bấm nhảy sang ' + ten(nextC) + ' (thêm ' + slots + ' chữ số 0) →'",
    thay: "? '🐸 Bấm nhảy sang ' + ten(nextC) + ' (+' + slots + ' số 0) →'" },
  /* ---- L12: lược đồ ĐỦ THANG, nhảy dừng ở ô tô xanh ---- */
  { ten: "M25 đích luôn tô xanh ô cuối thang dù đề dừng giữa thang", luat: "L12",
    neo: "    var laDich = i === den, diQua = (i >= diTu && i <= diDen), laNguon = i === tu;",
    thay: "    var laDich = i === (xuong ? n - 1 : 0), diQua = (i >= diTu && i <= diDen), laNguon = i === tu;" },
  { ten: "M26 hàng đơn vị bị lật theo chiều (cái thang không đứng yên)", luat: "L12",
    neo: "      ' fill=\"' + (laDich ? '#166534' : diQua ? '#334155' : '#94A3B8') + '\">' + U[i].label + '</text>';",
    thay: "      ' fill=\"' + (laDich ? '#166534' : diQua ? '#334155' : '#94A3B8') + '\">' + U[n - 1 - i].label + '</text>';" },
  { ten: "M43 bậc đánh số theo vị trí cột chứ không theo chiều ĐI (bé đếm ngược bước)", luat: "L12",
    neo: "    var giua = (c[d] + c[d + 1]) / 2, nhanChip = (i + 1) + ' · ' + (xuong ? '×' : '÷') + t;",
    thay: "    var giua = (c[d] + c[d + 1]) / 2, nhanChip = (d + 1) + ' · ' + (xuong ? '×' : '÷') + t;" },
  { ten: "M44 vòng cung chùng xuống dưới mặt thang thay vì vồng lên", luat: "L12",
    neo: "      ',56 Q' + ((c[d] + c[d + 1]) / 2) + ',14 ' + c[dap] + ',56\" marker-end=\"url(#arr)\"/>';",
    thay: "      ',56 Q' + ((c[d] + c[d + 1]) / 2) + ',78 ' + c[dap] + ',56\" marker-end=\"url(#arr)\"/>';" },
  { ten: "M45 lược đồ chỉ vẽ 4 cột đầu, bỏ mất nửa cái thang", luat: "L12",
    neo: "  var U = UFAM[de.fam].units, slots = UFAM[de.fam].slots, n = U.length;",
    thay: "  var U = UFAM[de.fam].units.slice(0, 4), slots = UFAM[de.fam].slots, n = U.length;" },
  { ten: "M46 mũi cung luôn bay trái sang phải — chiều ngược bay ngược cả mũi lẫn đích", luat: "L12",
    neo: "    var cat = xuong ? d : d + 1, dap = xuong ? d + 1 : d;   /* cột CẤT và cột ĐÁP theo chiều ĐI */",
    thay: "    var cat = d, dap = d + 1;   /* cột CẤT và cột ĐÁP theo chiều ĐI */" },
  { ten: "M47 chữ số 0 bị xoá bị ẩn hẳn — bé không còn thấy chỗ đã bớt", luat: "L12",
    neo: "      return { giu: B.slice(0, B.length - m), them: '', xoa: guot };",
    thay: "      return { giu: B.slice(0, B.length - m), them: '', xoa: '' };" },
  { ten: "M48 số 0 thêm vào in lẫn với chữ số thường (không nhìn ra bậc vừa nhân 10)", luat: "L12",
    neo: "        (tam.them ? '<tspan data-them=\"1\" fill=\"#047857\">' + tam.them + '</tspan>' : '') +",
    thay: "        (tam.them ? '<tspan fill=\"#1E3A8A\">' + tam.them + '</tspan>' : '') +" },
  { ten: "M49 lời kể in nhầm ×10 cho hệ diện tích ×100", luat: "L12",
    neo: "  var t = Math.pow(10, slots);", thay: "  var t = 10;" },
  { ten: "M50 in số vào cả cột chưa đi tới (bé đọc nhầm chỗ phải dừng)", luat: "L12",
    neo: "    var tam = diQua ? choTam(i) : null;", thay: "    var tam = choTam(i);" },
  { ten: "M51 dòng kể bỏ mất chỗ phải dừng trên thang", luat: "L12",
    neo: "    ' ➔ ' + U[den].name + ' · nhảy ' + soBuoc + ' bước, mỗi bước ' + nhan + ', dừng ở ô tô xanh';",
    thay: "    ' ➔ ' + U[den].name + ' · nhảy ' + soBuoc + ' bước, mỗi bước ' + nhan;" },
  /* ---- L4: BẤM NÚT và KÉO THẺ phải chung một luật chặn ---- */
  { ten: "M27 bấm nút ếch đi đường tắt, bỏ được cột còn chữ số thật", luat: "L4",
    neo: "thaVao(moTim(nhayBtn), st.node.o[den]);", thay: "motBuoc(den, false);" },
  /* ---- L11: câu HAI Ô phải khớp máy chấm ở cả hai ô ---- */
  { ten: "M28 máy chấm ghi sai phần đứng lại của câu hai ô", luat: "L11",
    neo: "{ q: '450 cm = … m … cm', ans: 4, ans2: 50, tach: true,",
    thay: "{ q: '450 cm = … m … cm', ans: 4, ans2: 5, tach: true," },
  { ten: "M29 dòng luật dưới cái thang quên nói phần ĐỨNG LẠI (câu hai ô)", luat: "L11",
    neo: "             : x.ten + ': đứng lại';",
    thay: "             : x.ten + ': giữ nguyên tại chỗ';" },
  /* ---- L15: cô giáo đồng bộ bài Tổng–Hiệu ---- */
  { ten: "M30 cô đứng im, không nhảy mừng khi kín một cấp", luat: "L15",
    neo: "  coDongTac('dai-vui');", thay: "  coDongTac('nhin');" },
  { ten: "M31 #keo-tin không còn tường thuật phát pháo bông", luat: "L15",
    neo: "  tin('Cô bắn pháo bông chúc mừng em đã làm xong cấp này!');",
    thay: "  tin('Cô đã ghi điểm cho em nhé.');" },
  { ten: "M32 lớp pháo chặn tay bé kéo thẻ (mất pointer-events:none)", luat: "L15",
    neo: "    pointer-events: none; z-index: 110;", thay: "    pointer-events: auto; z-index: 110;" },
  { ten: "M33 ảnh cô phồng 96px trên điện thoại, che mất bảng", luat: "L15",
    neo: "    .co-avt { width: 80px; height: 80px; border-radius: 24px; }",
    thay: "    .co-avt { width: 96px; height: 96px; border-radius: 28px; }" },
  { ten: "M34 in bài ra giấy kèm cả cô giáo (mất @media print)", luat: "L15",
    neo: "  @media print { .co-dock { display: none !important; } }",
    thay: "  @media print { .khong-co-gi { display: none; } }" },
  { ten: "M35 lời khen quay vòng nhưng vẫn lặp câu vừa nói", luat: "L15",
    neo: "  var i = Math.floor(Math.random() * KHEN.length);\n  if (i === khenCu) i = (i + 1) % KHEN.length;",
    thay: "  var i = Math.floor(0 * KHEN.length);\n  if (i === khenCu) i = khenCu;" },
  { ten: "M36 nộp lại cấp đã nộp gửi thêm một dòng Sheet", luat: "L15",
    neo: "  capDaNop[l] = true;", thay: "  /* chưa đánh dấu đã nộp */;" },
  /* ---- L13 + L16: GHÉP NGƯỢC (hai ô) và CỔNG TRONG TRANG phải tự quảng cáo đủ mạch số ---- */
  { ten: "M37 câu ghép ngược in ô thứ hai sai đơn vị (đáp số vẫn 50, chỉ chữ bị đổi)", luat: "L16",
    neo: "{ q: '450 cm = … m … cm', ans: 4, ans2: 50, tach: true,",
    thay: "{ q: '450 cm = … m … dm', ans: 4, ans2: 50, tach: true," },
  { ten: "M38 phần đứng lại của đề tách to bằng một đơn vị đích (bé còn nhảy được nữa)", luat: "L16",
    neo: "{ fam: 'mass', v: '6000', from: 6, to: 3, giu: { v: 470, unit: 'g' } },",
    thay: "{ fam: 'mass', v: '6000', from: 6, to: 3, giu: { v: 1470, unit: 'g' } }," },
  { ten: "M39 phần đứng lại của đề tách ghi nhầm sang đơn vị khác cột nguồn", luat: "L16",
    neo: "{ fam: 'mass', v: '6000', from: 6, to: 3, giu: { v: 470, unit: 'g' } },",
    thay: "{ fam: 'mass', v: '6000', from: 6, to: 3, giu: { v: 470, unit: 'dag' } }," },
  { ten: "M40 footer thôi quảng cáo số câu ghép ngược — dỡ một khối tự kiểm mà trang vẫn im", luat: "L16",
    neo: "    tachRows + ' câu ghép ngược tách đúng hai ô · ' + giuRows + ' đề tách trên thang · ' + luatTach + ' luật ghép ngược · ' +",
    thay: "    0 + ' câu ghép ngược · ' + giuRows + ' đề tách trên thang · ' + luatTach + ' luật ghép ngược · ' +" },
  { ten: "M41 hai phần của đề tách bị cộng làm MỘT tổng", luat: "L13",
    neo: "fmt(st.giu.v) + ' ' + labelOf(st.giu.unit) + '</b>.';",
    thay: "' = ' + fmt(Number(doc.noi) + st.giu.v) + '</b>.';" },
  { ten: "M42 máy quên mất đây là đề tách — dòng 'đứng lại' không bao giờ hiện", luat: "L13",
    neo: "    st.kep = kep || null; st.giu = giu || null;",
    thay: "    st.kep = kep || null; st.giu = null;" },
  /* ---- L17 (vòng "gọn + tự đi tiếp"): không khoá ô, kín cấp là tự nhảy, điểm tính ngay
         dưới bài, mỗi cấp ĐÚNG MỘT dòng Sheet, hồ sơ từng bạn không ghi đè nhau. ---- */
  { ten: "M58 ghi nhận câu rồi mà nút vẫn là 'Kiểm tra' — em không biết mình sửa được", luat: "L17",
    neo: "(at ? 'Thử lại' : 'Kiểm tra')",
    thay: "(at ? '✓ Đã làm' : 'Kiểm tra')" },
  { ten: "M59 kín cấp mà trang đứng im, em phải tự đi tìm chỗ chuyển cấp", luat: "L17",
    neo: "  if (daXongCap(li)) { sangCapKeTiep(li); return; }",
    thay: "  if (daXongCap(li)) { return; }" },
  { ten: "M60 bấm Kiểm tra xong mà khối điểm dưới bài không vẽ lại", luat: "L17",
    neo: "  renderDiemCap();\n  renderSubmitBar();\n}",
    thay: "  renderSubmitBar();\n}" },
  { ten: "M61 nộp cấp rồi mà cờ đã gửi không bật — làm lại cấp là gửi trùng dòng lên Sheet", luat: "L17",
    neo: "  var rec = payloadCuaCap(l, runState.attempts);\n  capDaNop[l] = true;",
    thay: "  var rec = payloadCuaCap(l, runState.attempts);" },
  { ten: "M62 hồ sơ bạn sau ghi đè mất hồ sơ bạn trước", luat: "L17",
    neo: "  var ds = docHoSo(), sai = [], dung = 0, cham = 0;",
    thay: "  var ds = {}, sai = [], dung = 0, cham = 0;" },
  { ten: "Âm tinh · chỉ đổi chữ câu cô khen, không đụng luật", luat: "", tinh: true,
    /* neo phải là CẢ CÂU CỐ ĐỊNH (từ 4/11 câu này không còn ghép số — số nhường cho #keo-tin).
       Đổi chữ nhưng vẫn đúng luật "bong bóng = câu đã thu clip" ⇒ probe phải còn xanh. */
    neo: "coNoi('m1-xong', 'Giỏi quá! Em đổi đúng đơn vị rồi.', 'ok');",
    thay: "coNoi('m1-xong', 'Chính xác! Em đổi đúng đơn vị rồi.', 'ok');" },
];

const probe = path.join(__dirname, "probe-nhay.js");
/* File giao xuống dòng kiểu nào thì neo phải xuống dòng kiểu đó — nguồn là LF mà ép \r\n
   thì mọi neo nhiều dòng báo "0 lần" dù code còn nguyên. Đo từ chính file giao. */
const CRLF = (NGUON.match(/\r\n/g) || []).length >= (NGUON.match(/\n/g) || []).length / 2;
const ve = t => CRLF ? t.replace(/\r?\n/g, "\r\n") : t.replace(/\r\n/g, "\n");
/* ONLY=M53,M56 → chạy lại đúng mấy hàng vừa sửa (mỗi hàng một lần mở Chrome, cả bảng ~30 phút).
   ONLY=GOC → do probe tren NGUON nguyen ban, chung minh bang chung khong phai do cua hoai. */
const BO_LOC = (process.env.ONLY || "").split(",").map(s => s.trim()).filter(Boolean);
const DANH = BO_LOC.length ? DOT.filter(x => BO_LOC.some(t => x.ten.indexOf(t) === 0)) : DOT;
/* GOC là hàng ẢO (đo nguyên bản, không có `neo` nào trong DOT) ⇒ ONLY=GOC cho bảng rỗng mà
   vẫn phải chạy. Chặn "không khớp hàng nào" chỉ được nổ khi tên lạ KHÔNG PHẢI GOC. */
if (BO_LOC.length && !DANH.length && BO_LOC.indexOf("GOC") < 0) { console.log("✕ ONLY không khớp hàng nào: " + BO_LOC.join(",")); process.exit(1); }
let chet = 0;
if (BO_LOC.indexOf("GOC") >= 0) {
  const r0 = spawnSync(process.execPath, [probe], { encoding: "utf8", maxBuffer: 1 << 26 });
  console.log(r0.status === 0 ? "✓ GỐC — file giao đạt cả cửa" : "✕ GỐC — file giao đang CHÁY:\n" + ((r0.stdout || "") + (r0.stderr || "")).split("\n").filter(l => l.trim()[0] === "•").slice(0, 6).join("\n"));
  if (r0.status !== 0) chet++;
}
DANH.forEach(function (x, i) {
  const neo = ve(x.neo), thay = ve(x.thay);
  const n = NGUON.split(neo).length - 1;
  if (n !== 1) {
    console.log("✕ " + x.ten + " — neo xuất hiện " + n + " lần (cần đúng 1): " + x.neo.slice(0, 56));
    chet++; return;
  }
  const file = path.join(D.TMP, "dot-" + process.pid + "-" + i + ".html");
  fs.writeFileSync(file, NGUON.replace(neo, thay), "utf8");
  const r = spawnSync(process.execPath, [probe], {
    env: Object.assign({}, process.env, { QC_SRC: file }), encoding: "utf8", maxBuffer: 1 << 26
  });
  const out = (r.stdout || "") + (r.stderr || "");
  const loi = (out.match(/• (.+)/g) || []).map(s => s.slice(2).trim());
  const chay = r.status !== 0;
  if (x.tinh) {
    if (chay) { console.log("✕ " + x.ten + " — hàng âm tinh mà probe CHÁY (probe phát nông)"); console.log("     " + loi.slice(0, 3).join("\n     ")); chet++; }
    else console.log("✓ " + x.ten + " → probe vẫn ĐẠT (đúng, không phát nông)");
    return;
  }
  if (!chay) { console.log("✕ " + x.ten + " → probe IM LẶNG ✕ (luật " + x.luat + " không được giữ)"); chet++; return; }
  const dung = loi.some(l => l.indexOf(x.luat + " ✗") === 0);
  console.log((dung ? "✓ " : "△ ") + x.ten + " → cháy " + loi.length + " luật" +
    (dung ? " · đúng luật " + x.luat : " · NHƯNG không phải " + x.luat + ": " + (loi[0] || "").slice(0, 70)));
  if (!dung) chet++;
});
console.log(chet ? "KẾT LUẬN: " + chet + "/" + DANH.length + " hàng đột biến KHÔNG đạt"
                 : "KẾT LUẬN: " + DANH.length + "/" + DANH.length + " hàng đạt — mọi luật Mục 1 đều có người giữ");
process.exit(chet ? 1 : 0);
