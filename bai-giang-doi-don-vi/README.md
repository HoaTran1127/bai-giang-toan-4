# Bài giảng "Thang 10 và Thang 100" — Đổi đơn vị đo lường, Toán lớp 4–5

Một file HTML độc lập + thư mục `anh-avatar/` (3 PNG avatar của học sinh): double-click là chạy, **không CDN, không build, không cần mạng** (font dùng hệ thống).

Nguồn: gộp thiết kế bài do Gemini Canvas xuất (`thang_10_v_thang_100_i_n_v_o.html`) với bộ máy chấm của
phiên bản trước. Từ 2/11 bài được **dựng lại thành MỘT flow**: mọi cách đổi đơn vị trong bài đều đi trên
**cùng một cái thang** và chỉ bằng **hai thao tác** — chiều xuôi THÊM chữ số 0, chiều ngược BỚT chữ số 0.

## Hai mục của bài — MỘT flow, HAI chiều

| Mục | Nội dung | Cơ chế trực quan |
|---|---|---|
| 1 | **Thang đơn vị** — cả bài chỉ đi trên MỘT cái thang | Đầu trang là **lược đồ cung nhảy dựng đúng cái thang bé sẽ nhảy: ĐỦ mọi cột đơn vị của hệ đang chọn** (độ dài · khối lượng 7 cột km · hm · dam · m · dm · cm · mm; diện tích 4 cột m² · dm² · cm² · mm²), số của đề đứng ở cột của nó, chuỗi cung đi TỪNG BẬC và **dừng ở Ô TÔ XANH đúng cột đích**; cột chưa đi tới đứng mờ, không in số. Mỗi cột in rõ chữ số 0 **vừa thêm vào** (xanh lục) hoặc **vừa bị xoá** (gạch ngang, còn nhìn thấy). **Công tắc hai chiều**: chiều **xuôi ⇒ THÊM chữ số 0**, chiều **ngược ⇒ BỚT chữ số 0**; dấu bậc ghi `1 · ×10` (diện tích `1 · ×100`), đánh số theo chiều ĐI, và một **dòng kể** dưới thang đọc to cả câu chuyện ("5 ki-lô-mét ➔ mét · nhảy 3 bước, mỗi bước thêm 1 chữ số 0 (×10), dừng ở ô tô xanh"). **Bấm chíp đề nào là lược đồ vẽ đúng đề đó** (cùng hệ, cùng chiều), nên hình trên đầu và bảng bé làm bên dưới không bao giờ kể hai chuyện khác nhau. Dưới là **ba bảng bé tự dựng** (độ dài · khối lượng · diện tích): bảng mở ra **TRẮNG**, bé thả thẻ số của đề vào đúng cột, rồi cầm ếch 🐸 **kéo từng cú nhảy sang cột kề** — mỗi lần qua một cột: đi xuôi viết THÊM `slots` chữ số 0, đi ngược XOÁ `slots` chữ số 0 (độ dài/khối lượng 1 số, **diện tích 2 số**). Đi lên mà cột còn chữ số khác 0 ⇒ trang **từ chối** (cung đỏ + vào sổ sai), vì lớp 4 chưa học số thập phân. **Số đo kép** (`4 m 25 cm → cm`) không có mục riêng: vẫn chính cái thang đó nhảy phần lớn xuống cột đích, xong hiện một dòng **cộng** `400 cm + 25 cm = 425 cm`. **Số ghép ngược** (`6 470 g → kg, g`) cũng thế: nhảy phần chẵn xuống cột đích rồi **dừng**, dòng dưới ghi `6 kg còn 470 g đứng lại ở cột g` — KHÔNG cộng hai phần làm một. Có `Nhảy 2/3 bước`, **↩ Xoá một bước**, **👀 Cô làm mẫu**, **🧽 Làm lại**. Ba lối điều khiển ngang nhau: kéo–thả · bấm-chạm · bàn phím (`Enter`/`Escape`), kèm `aria-live`. Chíp đề **sinh từ `EX1`** nên HTML không thể lệch danh sách đề (**11 đề: 3 xuôi · 2 ngược · 4 kép · 2 ghép ngược**). |
| 2 | **Luyện tập 7 cấp · 60 câu** | Cổng ghi tên → Cấp 1·2·3 ôn, **Cấp 4·5·6·7 = 36 câu chấm** (8 + 10 + 8 + 10) → sao tính trong cấp → mỗi cấp tự gửi một dòng Sheet. **14 câu ghép xuôi** (`2 km 5 hm = … hm`) và **10 câu ghép ngược** (`6 470 g = … kg … g`, hai ô điền). **Mọi câu vừa bấm "Kiểm tra" đều hiện một KHỐI GIẢI THÍCH NGAY DƯỚI phản hồi, gọn trong 1–2 dòng** (luật H4/H5 của `.parts/probe-hep.js` đo trên viewport thật 760/390/320px): MỘT hàng ô đơn vị — đúng cái thang bé vừa đi qua, ô nguồn · ô đã đi · ô đích tô màu **nhấp nháy lần lượt theo thứ tự nhảy** (`animation-delay` = số bậc tính từ ô nguồn) — rồi MỘT dòng chữ nói luật (`Đi thuận 3 cột ⇒ thêm 3 chữ số 0 (×1 000).`). **Không còn vòng cung, không còn ếch bay, không ghi chữ số 0 vào hình**: hình chỉ còn đúng một việc là cho thấy bé đã đi qua những cột nào. Hàng ô **không được rớt dòng và không được tràn khỏi hộp phản hồi** (H5). Câu hai đơn vị in MỘT hàng ô + một dòng liệt kê từng phần (`3 kg: thêm 3 chữ số 0 · 45 g: đứng lại — cộng ở cột g`); câu đề tách (`6 470 g = … kg … g`) dòng đó phải nói ĐỦ HAI điều — phần nào ĐỨNG LẠI và đáp số là HAI SỐ ở hai cột (luật L11 của `probe-nhay.js`), vì thiếu một trong hai là bé chia tiếp phần đứng lại. Câu ghi nhớ tên đơn vị dựng nguyên cái thang, 0 bước, tô cột đích; câu `2 giờ = … phút` ngoài hệ 10 nhận hai ô + dòng "Ngoài thang 60 — không thêm bớt chữ số 0." Khối chỉ hiện SAU khi bấm, chưa bấm thì chưa có gì để nhìn. |

## Đã bỏ gì so với bản bảy mục (28/10 → 2/11)

Bản cũ dạy **sáu cơ chế hình ảnh khác nhau** cho cùng một quy tắc, bé phải học sáu cách đọc hình.
Giữ lại đúng một cơ chế — **cái thang với hai chiều thêm/bớt** — và bỏ:

- **Mục 2 cũ**: hàng ngang kẻ khung "bấm 2 cột để đếm" + máy nhân/chia 10 (ô 0 rơi, ô gạch bỏ) + máy đổi nhanh.
- **Mục 3 cũ**: ếch 3 cung ×10 chạy lặp (nay chính là lược đồ đầu trang, có công tắc chiều).
- **Mục 4 cũ**: vuông trong vuông — lưới 10×10 tô từng ô. Ý "thấy ² là ×100" nay nằm ngay trong
  **diện tích 2 chữ số/cột** của cùng cái thang và trong câu Mèo của Cấp 6.
- **Mục 5 cũ**: chuỗi từng bậc với ô rời. Số đo kép chuyển về **chạy trên chính cái thang** + một dòng cộng.
- **Mục 6 cũ**: mặt đồng hồ 60 vạch, nhánh ha · km². Thời gian chỉ còn một hộp nhắc "không thêm 0 được";
  ha · km² rời khỏi bài (không có câu nào trong ngân hàng dùng).
- **Cột "Mỗi bước kề" của bảng chuẩn** (3/11): bảng tra chỉ còn 4 cột. Quy tắc "×10 · ±1 chữ số 0" và
  "×100 · ±2 chữ số 0" đã được **vẽ bằng hình trên chính lược đồ** (chip `1 · ×10` · số 0 thêm màu xanh ·
  số 0 gạch bỏ màu đỏ), để lại thành chữ ở bảng là bắt bé đọc hai lần cùng một luật.

Ba lỗi sư phạm của bản Gemini vẫn giữ nguyên: **kg → g là 3 bậc ×10 chứ không phải ngoại lệ ×1 000**;
lưới 10×10 không tô cờ vua; **ha · km² không nằm trên thang**.

## Kiểm định đã chạy

**Cổng trong trang** — `selfTest()` chạy ngay khi mở: 60 đáp số trong ngân hàng câu hỏi được dò lại bằng
**máy đổi tỷ lệ độc lập** (`quiTo` dựa trên đơn vị gốc mm / g / mm²), cộng thêm 12 cặp bậc ×10, 3 cặp bậc ×100,
**480 ô của phương pháp "thêm chữ số 0"** (mọi cặp cột × mọi chiều × 5 số mẫu, kể cả trường hợp lệch phải bị
bảng tự nhận là "không chẵn"), và **4 đề số đo kép**. Từ 3/11 cổng còn giữ thêm các khối luật:

- **MỘT flow**: đúng **1 lược đồ cung nhảy** (`#flow-stage svg`), đúng **2 nút chiều** (`#flow-dir .demo`),
  số chíp đề trong HTML phải **khớp đúng `EX1`** (chíp sinh từ dữ liệu, không gõ tay), cả bài còn **đúng 2 mục**,
  và bộ đề phải có **cả chiều xuôi lẫn chiều ngược**.
- **LƯỢC ĐỒ PHẢI LÀ ĐỦ CÁI THANG** (khối mới từ 3/11): cả **11 đề** trong `EX1` được dựng lại
  thành SVG tạm (không bấm vào trang thật — tự kiểm phải đo lúc trang còn nguyên sơ) rồi đo từng cái:
  số cột phải **đúng bằng `UFAM[fam].units.length`** và hàng nhãn phải đọc đúng thứ tự `km hm dam m dm cm mm`
  (hệ ×10 mà thiếu cột là đỏ), chuỗi cung **đủ đúng số bậc** `|to − from|`, **nối tiếp nhau**, mỗi cung chỉ đi
  **một cột kề**, cung đầu **cất ở cột của đề**, cung cuối **đáp đúng ở cột đích**, và **đúng MỘT ô tô xanh**
  mang `data-dich` nằm ở cột `to`; cột chưa đi tới **không được có số**; mỗi cột cách cột đề `k` bậc phải in rõ
  `k × slots` chữ số 0 **THÊM** (`tspan[data-them]`) hoặc **BỊ XOÁ** gạch ngang (`tspan[data-xoa]`), chiều xuôi
  cấm có chữ gạch xoá và ngược lại; dòng kể + `aria-label` + chú thích phải nói **đúng số lần gấp của một bậc**
  (`×10` cho độ dài/khối lượng, `×100` cho diện tích) và nói rõ chỗ phải dừng.
- **4 đề kép trên thang**: nhảy phần lớn bằng `fillRow` phải ra số chẵn và **khớp `quiTo`**, phần nhỏ của đề
  phải **đã đứng ở đúng cột đích**, và `phần lớn + phần nhỏ` phải ra đúng tổng mà máy đổi tính.
- Mục 1 dựng **đúng ba bảng**, **không ô nào được điền sẵn** (bảng tự dựng thì bé phải tự ra đáp số,
  không được đọc đáp số có trước), và mỗi bảng đủ bộ điều khiển: thẻ nhảy · bỏ cú vừa nhảy · làm lại ·
  cô làm mẫu · bộ đếm bước · dải cung · bảng chỉ dẫn.
- **KHỐI GIẢI THÍCH của từng câu = 1 hàng ô + 1 dòng luật**: **đủ 60/60 câu** phải dựng được khối
  (`soDoNhay` trả về có `nh-hang`); mỗi câu **chỉ được MỘT hàng ô và ĐÚNG MỘT dòng `<p>`** (nhiều chân
  nhảy phải nằm TRÊN CÙNG một hàng — đó là cách vùng sửa lỗi giữ được hai dòng); hàng ô **không được chứa
  chữ "số 0"** (hàng là HÌNH, luật chỉ nói MỘT lần ở dòng dưới) và **không được chép lại nguyên lời đề**;
  số ô khớp đúng quãng cột (`số ô = den − tu + 1`), `data-nhay` khớp đúng số bậc, ô đích `data-den="1"`
  phải trùng cột mà máy chấm đang chấm; câu ghi nhớ tên đơn vị (`data-ca-thang`) phải đủ đúng
  `units.length` cột; câu ngoài thang phải là **2 ô CẤM nhấp nháy** + lời "Ngoài thang". **Lời giải không
  được chép nguyên chuỗi thang bằng chữ** (≥2 mũi `→` trong `qq.exp` là đỏ — thang đã có hình rồi).
  Cuối cùng, **cộng từng nhánh** theo hàng ô (mỗi nhánh nhân/chia `10^(cột × số ô)`) phải ra **đúng đáp số
  mà máy chấm đang chấm** cho cả 60 câu (41 câu đổi được bằng thang có chuỗi nhảy; phần còn lại là câu ghi
  nhớ tên đơn vị và câu ngoài thang ×60, hai dạng này không có chuỗi nhảy) — sửa đơn vị mà quên sửa hình là đỏ ngay.
- **VÙNG SỬA LỖI PHẢI NHỎ GỌN** (luật mới 5/11): cả 60 khối giải thích được render vào một khung ẩn
  **bề rộng 560px** (đúng cột bài tập) rồi đo thật — không đo `#quiz-container`, vì lúc máy tự kiểm thì bé
  chưa bấm gì, đo ở đó là đo chỗ trống. Khối cao nhất trên cả 60 câu **≤72px** (một hàng ô + một dòng luật);
  phình thành ba bốn dòng là trang đỏ ngay.
- **Câu ghép ngược HAI Ô** (10 câu, `tach`): `quiTo` cộng các phần của đề rồi **tách lại độc lập** — phần nhảy
  được phải **đúng bằng ô đầu** trang chấm, phần đứng lại phải **đúng bằng ô thứ hai**, nằm trong khoảng
  `0 … một đỉnh`, và **đơn vị in cuối lời đề phải đúng bằng cột nguồn** của phần đứng lại. Đề tách trên thang
  (`EX1.giu`, 2 đề) cũng bị soi cả hai chiều: ô đích phải **gần hơn** cột nguồn, `fillRow` ra đúng số máy đổi,
  và `phần chẵn + phần đứng lại` phải ra đúng tổng.
- **Cô giáo đồng bộ bài Tổng–Hiệu** (6 luật): ảnh cô 96px (80px trên điện thoại), pháo bông **đúng MỘT phát**
  khi kín một cấp có chấm kèm cô nhảy mừng `dai-vui` + `#keo-tin` tường thuật, lớp pháo `pointer-events:none`
  và `@media print` không in cô ra giấy, sáu lời khen quay vòng **không lặp câu vừa nói**, và từ 4/11:
  **mọi khoá cô nói phải có clip** — trang dò chính mã nguồn của nó, mỗi `coNoi/coNoiSau/baoTieng('khoá')`
  phải có mặt trong `CO_FILE` (thiếu ⇒ cô im thin thít đúng câu nhắc), `CO_FILE` không được thừa khoá chết,
  và tên file phải trùng tên khoá.
- **KHỐI ĐIỂM ĐÃ LƯU CUỐI BÀI** (luật mới 4/11, đáp đúng lỗi em báo "mở trang lên không thấy điểm"):
  `#diem-luu` nằm **NGOÀI `#practice-wrap`** nên em mở trang lên, chưa vượt cổng tên, vẫn thấy điểm của
  mình; nguồn là kho giữ bài trong máy em (`docBai()`), mỗi cấp đã nộp in `a/b câu đúng · n★ · đã về bảng
  điểm của thầy`, cấp đang làm in `còn k câu chưa bấm Kiểm tra`, cấp chưa làm in `N câu`. `luuBai()` và
  `xoaBai()` **bắt buộc vẽ lại** — cổng trong trang đọc `String(luuBai)`/`String(xoaBai)` để kiểm, nên
  ghi tên bạn khác mà điểm bạn cũ còn nằm ở cuối bài là đỏ ngay.
- **BẢNG ĐIỂM NGAY DƯỚI BÀI · TỰ SANG CẤP · LÀM LẠI ĐƯỢC · HỒ SƠ RIÊNG TỪNG BẠN** (khối mới 5/11,
  chấm ĐÚNG cách bài Tổng–Hiệu): `#diem-cap` phải là `nextElementSibling` của `#quiz-container` — em vừa
  bấm xong câu cuối là thấy điểm của mình ngay dưới bài, không phải cuộn xuống cuối. Mỗi cấp chấm là
  **MỘT dòng** tính thẳng từ `runState.attempts` (đúng bao nhiêu · sai bao nhiêu · còn bao nhiêu), cấp em
  đang đứng in đậm, cuối khối là **SỔ LỖI SAI của đúng cấp đó** (`loiSaiCuaCap(curLevel)`), và `renderLevel`
  bắt buộc gọi `renderDiemCap()` — bấm Kiểm tra mà điểm đứng yên là đỏ. **Đã bỏ chế độ "chỉ làm một lần"**:
  `renderLevel` không được còn chữ `disabled`, câu đã chấm đổi nút thành **"Thử lại"** để bé sửa được.
  Kín một cấp là `checkAnswer` gọi `sangCapKeTiep(li)` — trang **tự nhảy** sang cấp kế tiếp, không còn nút
  "Sang Cấp … làm tiếp" (`btn-tiep`) và thanh trạng thái không được doạ "chỉ được ghi nhận 1 lần". Điểm lưu
  theo TÊN (`luuHoSo()` ghi `ds[runState.key]`), `startPractice` đọc `docHoSo()` nên bạn quay lại không gửi
  trùng cấp và bạn khác không bị ghi đè.
- **VÒNG THU GỌN BỐ CỤC 5/11** (đo bằng `.parts/probe-hep.js` trên viewport THẬT 760/390/320px, không phải
  khung ép 300px): bỏ hẳn dải xám "Cấp 4: còn 0 câu · Cấp 5: …" dưới bài vì từng chữ của nó nằm nguyên
  trong bảng điểm phía trên; bỏ ba mệnh đề không mang tin khỏi dòng cấp ("không sai câu nào", "đang làm" —
  dòng IN ĐẬM đã là cấp em đang đứng — và "còn 0 câu" khi cấp đã kín); rút câu nhắc cam còn MỘT ý và câu
  "đã gửi" còn MỘT đoạn; chữ bảng điểm hạ xuống 12,5px dưới 560px và 11,5px ở 320px để bốn cấp **vẫn là bốn
  dòng**. Hai rule `@media` phải nằm **SAU** các rule `.kq-*` gốc — query theo bề rộng KHÔNG tăng độ đặc
  hiệu, đặt trước là rule gốc đè và dòng cấp gấp đôi.

Lệch bất kỳ đâu → trang tự chặn và in danh sách lỗi lên đầu trang.

Trạng thái hiện tại: `Tự kiểm: 60/60 đáp số khớp · 12 cặp ×10 · 3 cặp ×100 · 480 ô bảng nhảy · 4 đề kép trên thang · 10 câu ghép ngược tách đúng hai ô · 2 đề tách trên thang · 2 luật ghép ngược · 7 luật một flow · 41/60 câu đổi đơn vị có chuỗi nhảy · 60/60 câu có hàng ô tô màu nhấp nháy · 7 luật nộp theo cấp · 6 luật cô giáo · trang chạy ổn`
(đo 5/11 — dòng footer chốt ba nhóm luật đang có: **7 luật một flow** (1 lược đồ · 2 chiều ·
cấm viết tắt "1 số 0" ở cả 7 cấp · SVG đứng yên không `animateMotion` · bấm nút = kéo thẻ cùng một
luật chặn · đủ 60/60 hàng ô tô màu · khối giải thích ≤72px), **7 luật nộp theo cấp** (FORM/ENTRY ·
cấp 4·5·6·7 · payload từng cấp · **bỏ "chỉ làm một lần" + tự sang cấp + `#diem-cap` dưới bài** ·
**hồ sơ riêng từng bạn** · **khối ĐIỂM ĐÃ LƯU cuối bài**) và **6 luật cô giáo**
(ảnh 96px + pháo `pointer-events:none` + `@media print` · **mọi khoá cô nói phải có clip, không có
khoá chết** · `KHEN` không trùng khoá/chữ · `khenNgauNhien` chặn lặp · `banPhaoBong` bắn từ #co-avt ·
`nopCap` ăn mừng một phát mỗi cấp)).

**Cửa `.parts/` — Chrome headless, đo trên ĐÚNG file giao `index.html`** (bản cấy lỗi ghi trong thư mục
tạm của hệ thống qua `QC_SRC`, không bao giờ đụng file giao):

| Lệnh | Luật nó giữ | Số đo chốt vòng này |
|---|---|---|
| `node bai-giang-doi-don-vi/.parts/probe-nhay.js` | **230 lát cắt** tương tác trên thang + hướng dẫn + mạch "làm lại được": **L1** bảng trống khi vừa chọn đề (không in sẵn đáp số, không vẽ sẵn hình) · **L2** mỗi cú nhảy đi đúng MỘT cột kề và đúng chiều (nhảy tắt / nhảy ngược ⇒ cung đỏ + vào sổ sai, ô nguồn còn nguyên chữ số của đề) · **L3** qua một cột viết thêm / xoá đúng `slots` chữ số 0, diện tích 2 số · **L4** cột còn chữ số khác 0 thì xoá không hết · **L5** thả số lệch cột bị từ chối · **L6** xong thì bảng xanh chốt số cú nhảy, có sai thì **đỏ liệt kê từng chỗ** · **L7** hàng dọc bé tự dựng đọc ra đúng số `quiTo` · **L8** 👀 Cô làm mẫu nhảy từng cột, bé bấm vào là giành lại quyền · **L9** dải cung của lược đồ không bao giờ hẹp hơn bảng, cung không vẽ tràn · **L10** kéo–thả = bấm-chạm = bàn phím, `aria-live` đọc từng bước · **L11** KHỐI GIẢI THÍCH của **cả 60 câu**: đúng MỘT hàng ô + MỘT dòng luật; hàng ô là HÌNH (cấm chữ "số 0" trong hàng, cấm chép lại nguyên lời đề), ô nguồn xanh · **đúng MỘT ô đích** nhấp nháy và phải trùng cột máy chấm, số ô khớp quãng cột (`den − tu + 1`), câu ngoài thang là 2 ô CẤM + lời cấm nhảy, câu ghi nhớ tên dựng đủ `units.length` cột; dòng luật phải ngắn (≤ ngưỡng hai dòng) và ghi đủ số chữ số 0 của từng chân nhảy; **cộng các nhánh theo hàng phải ra đúng đáp số máy chấm** · **L12** MỘT flow trên **lược đồ SVG ĐỦ CÁI THANG, đứng yên**: 1 lược đồ · đúng 2 chiều · **đủ mọi cột của hệ** (độ dài/khối lượng 7 cột, diện tích 4 cột) với tâm cột nguyên cách đều · cung **nối tiếp** cất/đáp đúng tâm cột và vồng lên · mũi **đổi hướng theo chiều** · bậc đánh số **theo chiều ĐI** · hàng đơn vị + hàng số đứng nguyên · **đúng MỘT ô tô xanh = cột đích**, cột chưa đi tới mờ và không in số · **mỗi cột đi qua in đúng số 0 thêm (`data-them`) / gạch bỏ (`data-xoa`)** · **L13** số đo kép VÀ đề tách chạy trên chính cái thang: dòng cộng hiện ra và ra đúng tổng, đề thường thì dòng cộng không được giữ từ đề trước, dòng "đứng lại" của đề tách phải nói **đủ hai điều** (phần ĐỨNG LẠI + đáp số là HAI SỐ ở hai cột) và không được có dấu `=` · **L14** khối giải thích **dựng THẬT trên trang**: chưa bấm `Kiểm tra` thì chưa có gì, bấm xong mới hiện, và ép bề rộng 300px hàng ô phải nằm TRỌN trong hộp phản hồi (không rớt dòng, không tràn) · **L15** cô giáo đồng bộ bài Tổng–Hiệu · **L16** cổng trong trang xanh VÀ footer phải tự quảng cáo đủ từng mạch số · **L17** mạch "một lần làm" ĐÃ BỎ: chấm sai rồi nút phải thành **"Thử lại"**, không ô trả lời hay nút nào bị `disabled`, bé sửa đúng thì câu đó được ghi nhận lại (không phạt vĩnh viễn), hàng ô đổi đỏ đúng chỗ sai, **kín cấp là trang tự nhảy sang cấp kế tiếp** (tab sáng theo cấp), `#diem-cap` nằm NGAY DƯỚI bài và vẽ lại theo từng cú bấm, hồ sơ hai bạn không ghi đè nhau | ✓ **0/230 luật vỡ** · **60/60 câu có hàng ô trên trang thật** (120 hàng ô · 183 ô thật) · 51 câu có sơ đồ bước nhảy · khối giải thích cao nhất **61px** (câu 5.9), trung bình **39px** · 60 khối đo ở 300px: **0 tràn / 0 vỡ dòng**, cao nhất 98px · vùng sửa lỗi khi bé sai **38px** · dải cung 603/603 px · `5 km = 5 000 m` · `3 tấn = 3 000 kg` · `4 m² = 400 dm²` · `5000 m = 5 km` · `500 dm² = 5 m²` · 4 đề kép `425 cm · 3 008 kg · 2 312 cm² · 25 hm` · 2 đề tách `6 kg còn 470 g đứng lại` · `3 km còn 250 m đứng lại` · **lược đồ đo trên trang thật**: xuôi `7 cột · 60>180>300→180>300>420 · đích cột 3 · mỗi bước thêm 1 chữ số 0 (×10)` · ngược `7 cột · 420>300>180→300>180>60 · đích cột 0 · mỗi bước bớt 1 chữ số 0 (÷10)` · diện tích `4 cột · 300→60 · đích cột 0 · mỗi bước bớt 2 chữ số 0 (÷100)` · `nutSauKhiSai: "Thử lại"` · `trang tự nhảy tới Cấp 5 · tab sáng: Cấp 5 ★` · `2 bạn: Ban Mai 7/36 câu · 3★ · Gia Linh 8/36 câu · 3★` |
| `node bai-giang-doi-don-vi/.parts/probe-nhay-dot-bien.js` | **63 lỗi cấy vào bản sao** (cho nhảy tắt, cho nhảy ngược, cho xoá số lẻ, diện tích còn 1 chữ số, có chỗ sai vẫn báo xanh, thả lệch cột vẫn nhận, mất `aria-live`, **hàng ô biến mất khỏi phản hồi**, **hàng ô rớt thành hai hàng**, **dòng luật chép lại nguyên lời đề**, **hàng ô ghi luôn chữ "số 0"**, **cài thêm mục giảng thứ hai**, **dòng cộng quên phần nhỏ**, **đề thường còn giữ phần nhỏ của đề kép**, **công tắc chiều không đổi lược đồ**, **lược đồ chỉ vẽ 4 cột đầu — mất nửa cái thang**, **mũi cung luôn bay trái→phải**, **dòng luật quên phần ĐỨNG LẠI của câu hai ô**, **phần đứng lại của đề tách ghi nhầm đơn vị**, 7 lỗi cô giáo, **5 lỗi mạch mới: khoá ô trả lời trở lại · nút vẫn là "Kiểm tra" sau khi chấm · kín cấp mà trang đứng im · bấm Kiểm tra xong khối điểm dưới bài không vẽ lại · nộp cấp rồi mà cờ đã gửi không bật · hồ sơ bạn sau ghi đè bạn trước · footer thôi quảng cáo một mạch số**) — mỗi lỗi PHẢI làm cháy **đúng luật ghi ở cột `luat`**; 1 hàng **âm tinh** (chỉ đổi chữ câu cô khen, không đụng luật) phải còn xanh | ✓ **64/64 hàng đạt** (đo 5/11) · M59 "kín cấp mà trang đứng im" cháy **17 luật** · M60 "khối điểm dưới bài không vẽ lại" **17** · M38/M39 "phần đứng lại của đề tách" **15** · M61 "cờ đã gửi không bật" **5** · M62 "hồ sơ ghi đè" **5** · M41 "hai phần bị cộng làm MỘT tổng" **4** · M40 "footer thôi quảng cáo" **2** · M58 "nút vẫn là Kiểm tra" **1** · hàng **âm tinh** vẫn xanh (probe không phát nông) |
| `node bai-giang-doi-don-vi/.parts/probe-giu-bai.js` | chống "bị văng ra": giữ nháp, mở lại dựng đúng chỗ đang gõ, xoá bài khi đổi bạn, **mỗi cấp một dòng Sheet** (kể cả câu hai ô phải gõ đủ hai ô mới kín cấp), ngày tự ghép, **chụp cả chuỗi tự kiểm của trang**, **khối ĐIỂM ĐÃ LƯU cuối bài** (4 hàng: `draft` mở trang chưa qua cổng tên đã thấy khối · `after` bấm Kiểm tra xong khối đổi theo · `doi-ban` đổi bạn thì khối về "Chưa có kết quả nào lưu" · `sai-ten` cổng tên còn đóng mà khối vẫn HIỆN) và **hai hàng của mạch mới**: `enter-ghi` phải HỎNG khi ai đó cấy lại chế độ "chỉ làm một lần" hoặc khi câu đã chấm mà nút vẫn viết "Kiểm tra" | ✓ **52/52 hàng đạt · đột biến 14/14** (đo 5/11) · 9 phase Chrome thật · 4 POST cho 4 cấp `8+10+8+10 = 36 câu` · ngang 320 px không tràn · M11 "khoá ô sau khi chấm" cháy `[draft · enter-ghi]` · M12 "nút vẫn là Kiểm tra" cháy `[draft · enter-ghi]` · M9 "khối điểm cuối bài không vẽ lại" cháy `[draft · diem-luu]` · M10 "nhét `#diem-luu` vào trong `#practice-wrap`" cháy `[sai-ten · diem-luu]` · **2 hàng ÂM TINH vẫn ĐẠT** (đổi chữ lời khen · đổi MÀU chữ câu nhắc dưới bài — probe không phát nông) · bản sạch đo lại khớp, file giao không bị chạm tới |
| `node bai-giang-doi-don-vi/.parts/probe-hep.js` | **cửa BỐ CỤC duy nhất đo trên VIEWPORT THẬT** — dựng ba iframe cùng gốc 760 / 390 / 320px nạp đúng file giao (các probe ép `#practice-wrap` về 300px KHÔNG bật `@media`, nên mọi rule điện thoại phải đo ở màn thật): **H0** self-test im lặng · **H1** trang không kéo ngang ở cả ba bề rộng · **H2** hàng trả lời nằm TRONG thẻ câu · **H3** hàng trả lời ≤100px (52px một ô) và nút cao 44–52px cho ngón tay trẻ con · **H4** khối giải thích ≤72px ở 760px, ≤104px ở màn hẹp (một hàng ô + một dòng luật) · **H5** hàng ô của cái thang **một dòng duy nhất trong `.nh-mini`** và không tràn khỏi hộp phản hồi · **H6 (mới 5/11)** bảng điểm dưới bài: **mỗi cấp MỘT dòng** (≤24px, riêng 320px cho hai dòng ≤40px vì màn đó chỉ 221px bề rộng khối), khối điểm **không tràn khỏi thẻ bài**, và lời nhắc cam/XANH dưới bài **≤4 DÒNG chữ** (đếm dòng bằng `height / line-height`, KHÔNG đo pixel tuyệt đối — ngưỡng px bắt nhầm ở 320px). Luật đo DOM phải **dựng đúng trạng thái** (`capDaNop`/`baoCaoCap` + `renderLevel`/`renderDiemCap`/`renderSubmitBar`) rồi mới đo: probe làm câm `nopCap` mà đo luôn là đo nhầm nhánh "nút Gửi" mà học sinh thật không bao giờ thấy | ✓ **3/3 bề rộng XANH** · 60 câu × 3 bề rộng, 60 khối giải thích thật được đo mỗi bề rộng · **kéo ngang 0px cả ba màn** · khối giải thích cao nhất `61px @760 · 81px @390 · 79px @320` · hàng trả lời cao nhất `44px @760 · 96px @390/320` · **dòng cấp cao nhất `22px @760 · 20px @390 · 36px @320`** · **lời nhắc `2 dòng @760 · 4 dòng @390 · 4 dòng @320`** · **ĐỘT BIẾN 13/13** (X1 nới cứng ô câu hai ô ⇒ kéo ngang 120px · X2 bỏ layout hai ô trên điện thoại ⇒ 24 luật · X3 hàng ô rớt dòng ⇒ 7 · X4/X9 quên thu ô thang ⇒ tràn 6/30px · X5 dòng luật dài thòng ⇒ 180 · X6 nút 20px ⇒ 180 · X7 bỏ lưới hàng một ô ⇒ 200 · X8 chữ 13.5px/1.9 trên điện thoại ⇒ 40 · X10 ép thân 900px ⇒ kéo ngang 595px · **X11 nhét lại ba mệnh đề thừa vào dòng cấp ⇒ 346 luật** · **X12 quên thu chữ bảng điểm trên điện thoại ⇒ 260 luật**) + 1 hàng **ÂM TINH** vẫn xanh |
| `node bai-giang-doi-don-vi/.parts/doi-chieu-tieng.js` | **cổng giọng cô** (node, không mở Chrome): bảng 27 câu nguyên văn phải khớp từng chữ với lời `coNoi` trong `index.html` · mọi khoá gọi ở trang ⊆ `CO_FILE` và `CO_FILE` ⊆ bảng (không khoá chết) · mỗi file `tro-giang/*.mp3` ≥ 1500 byte · **cấm ghép động** `coNoi('khoá', biến)` · ASR (faster-whisper) đọc lại clip: thiếu ≤ 2 từ và ≥ 60% số từ của câu · F0 từng clip phải vào dải 7 clip gốc bài Tổng–Hiệu (±8 Hz) · nhịp 2,2–4,2 chữ/giây. `--ghi` xuất bằng chứng ra `.parts/heo-tieng-<ngày>.json` | ✓ **27/27 KHOP SAN** (đo lại 5/11 trên file đã thu gọn bố cục) · `CO_FILE` 27 khoá = 27 file đĩa · điểm gọi 21 · F0 trung vị **241,1 Hz** (gốc bài 3 **238,3**) · nhịp 2,3–3,8 chữ/giây · bằng chứng `heo-tieng-2026-11-03.json` |
| `node bai-giang-doi-don-vi/.parts/chup-anh.js` | ảnh trạng thái của thang + ảnh phản hồi đỏ/xanh từng câu để xem bằng mắt, dựng bằng chính lối bấm của bé | ✓ **20 ảnh** (đo 5/11) — **10·11** lược đồ chiều xuôi `5 km ➔ m` và chiều ngược `5 000 m ➔ km` (đủ 7 cột, ô đích tô xanh), **12** đề kép có dòng cộng, **13** hàng ô câu 0 bước của Cấp 1, **14·15** hàng ô hai chân nhảy ở 760px và 390px, **16** câu ngoài thang ×60, **17** khối **ĐIỂM ĐÃ LƯU Ở CUỐI BÀI**, **18** khối **ĐIỂM CỦA EM dưới bài ở 760px** (bốn cấp bốn dòng + sổ lỗi sai của Cấp 5), **19** cùng khối ở 390px (mỗi cấp vẫn MỘT dòng), **20** giây phút trang **tự nhảy sang Cấp 5** khi Cấp 4 vừa kín (tab Cấp 5 sáng + sao). Ảnh nằm trong thư mục tạm, không vào repo |

Luyện tập vẫn chạy đúng: làm sai câu `3 tạ = … kg` hiện bảng chẩn đoán + bẫy Mèo, làm kín **36 câu của bốn cấp chấm**
thì từng cấp tự gửi, mỗi cấp 4·5·6·7 **một dòng Sheet riêng** và báo cáo sao tính trong cấp.

## Chỉnh sửa nhanh

| Muốn đổi | Sửa ở |
|---|---|
| Danh sách học sinh được chấm | `ROSTER` (thêm `{ key, label, alias, anh }`, nhãn bấm tự sinh) |
| Ảnh avatar 3 bạn | PNG trong `anh-avatar/` + trường `anh` ở `ROSTER` (avatar nằm ngay **sau** chữ tên trong nút chọn) |
| Nơi nhận điểm | `FORM_ENDPOINT` + `ENTRY` — xem mục dưới |
| Câu hỏi / đáp số | `LEVELS`, và **cập nhật `PURE`** để `selfTest()` vẫn dò độc lập |
| Bộ đề mẫu trên thang | `EX1` — mỗi đề chỉ ghi `v` (số), `from`/`to` (số thứ tự cột trên thang), và phần nhỏ của đề kép ở `kep: { v, unit }`. **Nhãn chíp do `chipLabel()` tự sinh** từ đúng chữ của `UFAM`, không có field nhãn nào để gõ tay; đổi `from`/`to` là chiều xuôi/ngược và số chữ số 0 đổi theo. |
| Lược đồ cung nhảy đầu trang | `taoFlowSvgTinh(de)` dựng SVG **đủ mọi cột** của hệ `de.fam` (tâm cột nguyên, cách đều `boc = floor((840−120)/(n−1))`) rồi `veFlow()` vẽ đúng **đề** mà `flowDe()` chọn theo `FLOW = {dir, fam, de}` — thêm/xoá đơn vị trong `UFAM` là lược đồ tự đổi, không sửa tọa độ |
| Bảng đơn vị · số chữ số mỗi cột | `UFAM` (nhãn, `units`, `slots` = số ô chữ số mỗi cột, `seed` = đề mở trang) — **lược đồ một flow, ba bảng tự dựng và danh sách chíp cùng đọc một nguồn**, sửa một lần là cả bài đổi |
| Lời cô giáo nói | `coNoi(khoa, câu, 'ok'\|'bad')` ở nơi phát sinh thao tác. **Đã thu 27 clip** (4/11) đặt trong `tro-giang/`, mỗi khoá một `CO_FILE[khoa] = 'khoa.mp3'` — luật trong trang đếm mọi `coNoi/coNoiSau/baoTieng('…')` trong mã nguồn rồi bắt **thiếu clip là đỏ, thừa khoá chết cũng đỏ**. Câu nói phải **cố định, không ghép số**: số và tên đơn vị nhường cho dải `#keo-tin` (`aria-live`), vì clip thu một câu chữ cố định còn trang thì đổi số liên tục — `doi-chieu-tieng.js` so nguyên văn chữ trên trang với bảng câu đã thu. Sửa chữ trên màn hình ⇒ phải thu lại clip, không được để cô nói một đằng trang hiện một nẻo |
| Khối giải thích trong phản hồi | **không có field nào để gõ tay và không có tọa độ nào để vẽ** — `chanNhay(qq)` suy các chân nhảy từ `parts` + `target` (câu tên đơn vị thì tìm đơn vị nguồn ngay trong chữ của đề, không tìm được thì dựng nguyên cái thang `data-ca-thang`), `hangOTo(legs, cotDich)` in MỘT hàng ô `.nh-o` (dán `data-tu`/`data-di`/`data-den` + `animation-delay` = số bậc cách ô nguồn để ô nhấp nháy ĐÚNG THỨ TỰ nhảy), `chuNhay(qq, legs)` in ĐÚNG MỘT dòng luật, `soDoNhay(qq, loai)` gói lại thành `.nh-mini` (thêm lớp `.sai` khi bé trả lời sai). Thêm câu mà thiếu `parts`/`target` thì `NHALOC` không dựng được chân nhảy → cổng L11/L14 + `probe-hep` báo ngay. |
| Nhãn đơn vị | `LEN` / `MASS` / `AREA` ở đầu script |
| Hệ số giữa hai bậc | `BASE` (mm, g, mm²) |

## Nơi nhận kết quả (Google Form) — làm 1 lần

`FORM_ENDPOINT` + 9 khoá `ENTRY` **đã nối** từ 23/10 (một cấp một dòng, có cột "Cấp") — bài này có **form riêng
và Sheet riêng** (điểm nộp bài 2 không nằm lẫn vào bảng của bài khác). Xoá `FORM_ENDPOINT` thì trang vẫn chạy
đủ, chỉ không gửi. Muốn trỏ sang form khác (ví dụ thêm câu hỏi), làm lại 4 bước:

1. Trong Google Drive, **nhân bản** form "Bảng điểm Cộng trừ nhẩm qua 10" (giữ 9 câu hỏi, trong đó có câu "Cấp").
2. Mở `/viewform` của form mới → View source → lấy 9 mã `entry.*` theo tiêu đề câu.
3. Điền `FORM_ENDPOINT` (đổi `/viewform` → `/formResponse`) và 9 khoá `ENTRY`, commit.
4. Giữ nguyên: không thu email · **tắt** giới hạn 1 lần trả lời · không đổi kiểu câu hỏi.

## Mở bằng link cho học sinh

Repo đã bật **GitHub Pages** (Settings → Pages → Deploy from branch → `main` → `/root`):

```
https://hoatran1127.github.io/bai-giang-doi-don-vi/
```

## Hạn chế còn biết

- File tĩnh không xác nhận Google đã nhận điểm, và không khoá được việc làm lần hai.
- Cấp 4·5·6·7 có 36 câu chấm (8 + 10 + 8 + 10); muốn thêm câu phải cập nhật cả `PURE` để tự kiểm không bỏ sót.
- **Giọng cô là giọng máy TTS, không phải cô giáo thật thu âm** — 27 câu sinh bằng `vi-VN-HoaiMyNeural`
  (nhịp +6%) rồi qua `silenceremove` + `loudnorm I=-16:TP=-1.5` để đều với 7 clip gốc bài Tổng–Hiệu
  (đo F0: 7 clip gốc 226,3–259,9 Hz trung vị **238,3**, 27 clip mới trung vị **241,1** — cùng một người
  nói). Muốn thay bằng giọng người thật thì thu đúng 27 câu trong `.parts/doi-chieu-tieng.js`, đổi tên
  file trong `CO_FILE`, rồi chạy lại cổng audio (F0 · nhịp · ASR nguyên văn).
- **Clip không bao giờ đọc số hay tên đơn vị** — câu có chữ số thì máy đổi số liên tục còn clip thì thu
  một câu cố định, nên mọi con số (`5 đứng ở cột km`, `còn 470 g đứng lại`) đi vào dải `#keo-tin`
  (`aria-live`). Bé chỉ nhìn bong bóng mà tắt tiếng thì vẫn nghe cô nhắc bằng lời máy đọc (`onerror`
  rơi về `coDocMay()`), nhưng chi tiết số nằm ở hàng chữ, không nằm trong tiếng cô.
- **Trời chặn autoplay thì câu chào im** — clip chỉ kêu từ sau thao tác bấm đầu tiên của bé; hàng đợi
  cô nói giữ tối đa 5 câu và câu `bad` được nhường quyền cắt, nên bé nhảy liên tiếp hai cột vẫn nghe đủ
  hai lời nhắc (khác với `coNoiSau` — một mình nó chỉ giữ đúng MỘT câu hẹn giờ).
- Bảng 7 cột rộng **603 px** (đo thật): trên điện thoại bảng tự dựng nằm trong khung kéo ngang
  (`.utab-wrap`), không tự nén cột. Dải cung vẽ trên đầu bảng luôn được cấp bề rộng theo bảng, cả khi chưa
  có cú nhảy nào (603/603 px), và vẽ lại khi xoay máy thay cỡ chữ (chống cung lệch hàng). Lược đồ một flow
  ở đầu trang cũng vẽ lại theo chiều đang chọn.
- **Hàng ô giữ MỘT HÀNG (`flex-wrap: nowrap`) và thu ô trên màn hẹp** (`.nh-o` 30px → nhỏ hơn ở `@media`):
  hai cột ở hai hàng là bé phải kéo ngang mới đọc hết cái thang. Ở cả ba bề rộng thật, **cả 60 khối** đều
  nằm TRỌN trong hộp phản hồi — 0 khối tràn, 0 hàng ô rớt dòng (đo bởi `probe-hep.js`, không phải ép
  `#practice-wrap` về 300px). Nếu sau này thêm đơn vị làm thang 8–9 cột, ô sẽ phải nhỏ dưới mức đọc được —
  cân nhắc ngắn nhãn trong `<small>` trước khi thêm cột.
- **Bảng điểm dưới bài chỉ gọn tới mức chữ ≥11,5px**: màn 320px chỉ cho khối 221px bề rộng, nên dòng
  "Cấp 4 · 8/8 câu đúng · đã gửi · 3/3 sao" được phép **HAI dòng** ở riêng màn đó (luật H6); hạ chữ xuống
  dưới 11px để ép một dòng là đánh đổi sai, vì bé lớp 4 đọc chữ quá nhỏ chậm hơn đọc hai dòng.
- **Đổi chữ trong lời nhắc dưới bài ⇒ phải đo lại `probe-hep.js`**: thêm một mệnh đề vào dòng cấp là bảng
  điểm thành đoạn văn (đột biến X11 cháy 346 luật), quên rule `@media` thu chữ là dòng cấp gấp đôi ở
  390/320px (X12 cháy 260 luật). Hai rule `@media (max-width: 560px)` và `(max-width: 340px)` **bắt buộc
  nằm SAU** các rule `.kq-*` gốc — query bề rộng không tăng độ đặc hiệu.
- Thang **chỉ cho đi từng cột một** và chỉ xoá được cột toàn chữ số 0: đổi lên mà không chẵn
  (5 dm → m) trang vẽ cung đỏ, ghi vào sổ sai và nói "cột … còn số nên xoá không hết — bài này lớp 4
  chưa học em ạ", thay vì hiện 0,5. Đúng ý đồ (lớp 4 chưa học thập phân), nhưng giáo viên muốn dạy số thập
  phân thì phải bỏ chặn này.
- **Không còn máy đổi nhanh, không còn hàng ngang kẻ khung, không dạy ngoài hệ 10**: bé muốn kiểm tra một
  cặp đơn vị lạ thì phải dựng nó trên chính cái thang. Câu `2 giờ = … phút` trong Cấp 7 vẫn chấm, nhưng
  chỉ có hộp nhắc "không thêm 0 được" chứ không có sơ đồ nhảy. ha · km² rời khỏi bài hoàn toàn.
- Số đo kép chỉ có **4 đề** trong `EX1` (độ dài · khối lượng · diện tích · hai cột kề). Thêm đề kép mới là
  thêm hàng vào `EX1`, cổng tự kiểm sẽ tự dò thêm.
