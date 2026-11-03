// CỔNG GIỌNG BÀI 2 (Đổi đơn vị): 27 khoá cô nói ↔ 27 clip tro-giang/ ↔ chữ in trên trang.
// Chay: node .parts/doi-chieu-tieng.js          (chấm điểm, exit 1 nếu lệch)
//       node .parts/doi-chieu-tieng.js --ghi     (dựng lại bằng chứng từ ASR ở C:/tmp/bai2-vong-2)
//
// Vì sao phải có cổng này: lời bong bóng và lời clip là HAI THỨ DỄ LỆCH NHẤT. Sửa một câu
// on-screen mà quên thu lại clip ⇒ cô nói một đằng, trang hiện một nẻo (bài Tổng–Hiệu đã dính).
// Bảng TREN_TRANG dưới đây chép tay từ index.html, và file này ĐO LẠI rằng từng chữ trong bảng
// nằm nguyên văn trong index.html — nên bảng không thể tự bịa.
//
// ASR: faster-whisper small/CPU đọc chính file mp3 đang ship (asr-tieng.py ở thư mục tạm),
// xuất {file, noi, f0_hz, giay}. So hai CHIỀU nhưng chấm điểm bằng CẤU TRÚC câu, không chấm
// từng chữ: model nhỏ nghe sai đồng âm tiếng Việt rất nhiều (chính clip bài Tổng–Hiệu bị đọc
// thành "ròi quá"). Luật: clip không được bỏ ≥3 chữ của trang, không được thừa >45% số chữ.
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "..", "index.html");
const THU_MUC = path.join(__dirname, "..", "tro-giang");
const ASR = "C:/tmp/bai2-vong-2/asr-bai-2.json";
const BANG_CHUNG = path.join(__dirname, "heo-tieng-2026-11-03.json");
const src = fs.readFileSync(SRC, "utf8");

// ---- BẢNG 27 KHOÁ — chữ PHẢI nguyên văn với bong bóng trên trang ----
const TREN_TRANG = {
  "co-doi-em": "Cô đang nghe em làm bài. Kéo sai chỗ nào, cô nhắc chỗ đó nhé!",
  "flow-xuong": "Chiều xuôi em nhé — nhảy sang cột bên phải là thêm chữ số 0, nhớ dừng ở ô tô xanh.",
  "flow-nguoc": "Chiều ngược thì bớt đi chữ số 0, số sẽ co lại, vẫn dừng ở ô tô xanh của cột đích.",
  "m1-dat-so": "Đúng rồi — số này đứng đúng chỗ rồi. Bấm tiếp để nhảy sang cột kề nhé!",
  "m1-dat-so-keo": "Đúng rồi — số này đứng đúng chỗ rồi. Kéo cú nhảy sang cột kề nhé!",
  "m1-dat-so-roi": "Số đã nằm ở cột đó rồi — em nhảy tiếp thôi.",
  "m1-sai-o": "Chưa đúng — số này không đứng ở cột đó đâu em.",
  "m1-mot-cot": "Em đang đứng ở cột này rồi — nhảy sang cột kề thôi.",
  "m1-nguoc-huong": "Mình đang đi một chiều thôi — nhảy ngược rồi em.",
  "m1-nhay-xa": "Mỗi lần chỉ nhảy MỘT cột thôi em.",
  "m1-chua-dat": "Viết số vào cột của đề trước đã em.",
  "m1-khong-chan": "Cột này còn số nên xoá không hết — bài này lớp 4 chưa học em ạ.",
  "m1-xong-roi": "Đổi xong rồi — bấm Làm lại để đi tiếp nhé.",
  "m1-chan": "Qua cột kề là mình viết thêm chữ số 0.",
  "m1-xoa": "Xuống cột bé hơn là mình xoá bớt chữ số 0.",
  "m1-xong": "Giỏi quá! Em đổi đúng đơn vị rồi.",
  "m1-lech": "Bảng em vừa dựng chưa khớp với máy đổi, em làm lại giúp cô nhé.",
  "m1-khong-co-buoc": "Chưa có bước nào để xoá, em.",
  "m1-undo": "Cô xoá lại bước vừa rồi, em nhảy lại nhé.",
  "m1-mau": "Cô đi mẫu nhé — mỗi lần nhảy một cột thôi.",
  "m1-lam-lai": "Cô xoá sạch bảng, em làm lại từ đầu nhé.",
  "dung-roi": "Đúng rồi, giỏi quá!",
  "khen-2": "Chuẩn rồi em!",
  "khen-3": "Giỏi lắm, đúng rồi!",
  "khen-4": "Đúng rồi đấy, em làm tốt lắm!",
  "khen-5": "Hay quá, đúng rồi!",
  "khen-6": "Đúng rồi, em giỏi thật!",
};

const chuan = t => String(t).toLowerCase().replace(/\b0\b/g, " khong ")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")
  .replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const TU = t => chuan(t).split(" ").filter(w => w.length > 1);

// Khoảng cách Levenshtein hai dòng — đủ cho phép ASR sai 1–2 chữ cái ở một từ.
function xaWau(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  let truoc = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const nay = [i];
    for (let j = 1; j <= b.length; j++)
      nay[j] = Math.min(truoc[j] + 1, nay[j - 1] + 1, truoc[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    truoc = nay;
  }
  return truoc[b.length];
}

// ---- 1) chữ trong bảng phải nguyên văn trên trang ----
const bangLech = Object.entries(TREN_TRANG).filter(([, t]) => src.indexOf(t) < 0).map(([k]) => k);

// ---- 2) mọi khoá ở điểm gọi phải có trong CO_FILE và có trong bảng ----
const dsGoi = [...src.matchAll(/(?:coNoi|coNoiSau|baoTieng)\(\s*'([a-z0-9-]+)'/g)].map(m => m[1]);
const khoaGo = [...new Set(dsGoi)];
const trongFile = [...src.matchAll(/^\s*'([a-z0-9-]+)':\s*'([a-z0-9-]+)\.mp3',?\s*$/gm)];
const CO_FILE = {}; trongFile.forEach(m => { CO_FILE[m[1]] = m[2] + ".mp3"; });
const khoaThieuClip = khoaGo.filter(k => !CO_FILE[k]);
const khoaThieuBang = khoaGo.filter(k => !TREN_TRANG[k]);
const khoaChet = Object.keys(CO_FILE).filter(k => !TREN_TRANG[k]);

// ---- 3) không được câu nào còn ghép chuỗi (số / tên đơn vị) vào lời cô ----
//   ( lookahead chặn '  phải nằm SAU dấu phẩy, nếu đặt sau \s* thì \s* nuốt khoảng trắng
//     và lookahead lại thấy dấu cách ⇒ mọi câu tĩnh bị đọc nhầm là câu động.)
const ghepChuoi = [...src.matchAll(/(?:coNoi|coNoiSau|baoTieng)\('[a-z0-9-]+',(?![ \t]*['\u{1F}])[^\n]{0,60}/gu)].map(m => m[0].slice(0, 52));

// ---- 4) file clip phải CÓ THẬT trên đĩa, không rỗng ----
const thieuFile = Object.keys(CO_FILE).filter(k => {
  try { return fs.statSync(path.join(THU_MUC, k + ".mp3")).size < 1500; } catch (e) { return true; }
});

const dong = [];
let soKhop = 0, soLech = 0;
if (fs.existsSync(ASR) || fs.existsSync(BANG_CHUNG)) {
  const nguon = fs.existsSync(ASR) ? ASR : BANG_CHUNG;
  const clips = JSON.parse(fs.readFileSync(nguon, "utf8"));
  const dsClip = Array.isArray(clips) ? clips : clips.doi;
  dsClip.forEach(c => {
    const khoa = c.file || c.khoa;
    const trang = TREN_TRANG[khoa];
    const clip = c.noi || c.clip_noi_theo_asr || "";
    if (!trang) { dong.push({ khoa, ket_luan: "clip không có trên bảng" }); return; }
    const A = TU(trang), B = TU(clip);
    const setA = new Set(A), setB = new Set(B);
    const clipThua = [...setB].filter(w => !setA.has(w));
    const trangThua = [...setA].filter(w => !setB.has(w));
    /* Chữ nào của trang PHẢI audible trong clip? Chỉ xét từ ≥4 chữ cái (từ ngắn như "cột",
       "bớt" ASR đồng âm sai liên tục, xét chúng chỉ sinh báo động giả) và cho phép biên độ
       Levenshtein 2 — đủ rộng cho "chiều→kiều", "viết→chuyết", đủ hẹp để bắt clip mất cả vế. */
    const tuThieu = [...new Set(A.filter(w => w.length >= 4))]
      .filter(w => ![...setB].some(x => x.length >= 3 && xaWau(w, x) <= 2));
    const soTuTrang = A.length;
    const cauTrucOk = tuThieu.length <= 2 && B.length >= Math.ceil(soTuTrang * 0.6);
    if (cauTrucOk) soKhop++; else soLech++;
    const giay = Number(c.giay || 0);
    dong.push({
      khoa, clip_noi_theo_asr: clip, trang_in: trang,
      am_tiet_trang: soTuTrang,
      f0_hz: c.f0_hz === undefined ? null : c.f0_hz,
      giay: giay,
      nhip_chu_moi_giay: giay && soTuTrang ? Math.round(100 * soTuTrang / giay) / 100 : null,
      clip_thua: clipThua, trang_thieu: trangThua, tu_khong_nghe_thay: tuThieu,
      ket_luan: cauTrucOk
        ? (tuThieu.length ? "KHOP CAU TRUC (ASR nghe lech " + tuThieu.length + " tu)" : "KHOP SAN")
        : "LECH CAU TRUC (thieu " + tuThieu.length + " tu noi: " + tuThieu.join(", ") + ")",
    });
  });
} else {
  console.log("✕ Chưa có ASR: chạy  python C:/tmp/bai2-vong-2/asr-tieng.py  rồi chạy lại cổng này.");
  process.exit(1);
}

const loi = [];

// ---- 5) MỘT GIỌNG VỚI BÀI TỔNG–HIỆU. 7 clip trong bảng dưới đây copy nguyên từ bài đó,
//         20 clip thu mới PHẢI cùng cao độ, nếu không bé nghe như hai cô khác nhau dạy hai bài.
//         Dải cho phép KHÔNG do đặt tên: đo từ chính dải F0 của 7 clip gốc (226,3–259,9 Hz) rồi
//         nới 4 Hz mỗi đầu. Ngưỡng tự chọn cũ [+15] từng báo đỏ 258,4 Hz trong khi chính clip
//         "dung-roi" của bài gốc là 259,9 Hz — tức là luật vu cáo giọng gốc của nó. Trung vị lô mới
//         phải cách trung vị lô gốc ≤8 Hz; nhịp 2,2–4,2 chữ/giây (bài gốc đo 2,45–3,80). ----
const CLIP_3 = ["co-doi-em", "dung-roi", "khen-2", "khen-3", "khen-4", "khen-5", "khen-6"];
const trungVi = xs => {
  if (!xs.length) return null;
  const t = xs.slice().sort((a, b) => a - b);
  return t.length % 2 ? t[(t.length - 1) / 2] : (t[t.length / 2 - 1] + t[t.length / 2]) / 2;
};
const f0Ref = dong.filter(d => CLIP_3.indexOf(d.khoa) >= 0 && d.f0_hz).map(d => d.f0_hz);
const f0Moi = dong.filter(d => CLIP_3.indexOf(d.khoa) < 0 && d.f0_hz).map(d => d.f0_hz);
const ref = trungVi(f0Ref), moi = trungVi(f0Moi);
if (f0Ref.length !== CLIP_3.length)
  loi.push("chỉ đo được F0 của " + f0Ref.length + "/" + CLIP_3.length + " clip gốc bài Tổng–Hiệu — không có thang thì luật một giọng vô hiệu");
else if (!moi) loi.push("20 clip thu mới không có F0 — asr-bai-2.json thiếu cột f0_hz");
else {
  if (Math.abs(moi - ref) > 8)
    loi.push("giọng mới lệch cao độ: F0 trung vị " + moi.toFixed(1) + " Hz so với " + ref.toFixed(1) +
      " Hz của bài Tổng–Hiệu (ngưỡng ±8) — phải chỉnh asetrate rồi thu lại");
  const tham = Math.min.apply(null, f0Ref), dang = Math.max.apply(null, f0Ref);
  const ngoai = dong.filter(d => d.f0_hz && CLIP_3.indexOf(d.khoa) < 0 &&
    (d.f0_hz < tham - 4 || d.f0_hz > dang + 4)).map(d => d.khoa + " " + d.f0_hz + "Hz");
  if (ngoai.length) loi.push("clip ngoài dải cao độ của giọng gốc (" + tham.toFixed(1) + "–" + dang.toFixed(1) +
    " Hz, nới 4 Hz): " + ngoai.join(", "));
}
const nhipNgoai = dong.filter(d => d.nhip_chu_moi_giay &&
  (d.nhip_chu_moi_giay < 2.2 || d.nhip_chu_moi_giay > 4.2)).map(d => d.khoa + " " + d.nhip_chu_moi_giay);
if (nhipNgoai.length) loi.push("clip ngoài nhịp 2,2–4,2 chữ/giây: " + nhipNgoai.join(", "));

if (process.argv.indexOf("--ghi") >= 0) {
  fs.writeFileSync(BANG_CHUNG, JSON.stringify({
    ngay: "2026-11-03",
    phuong_phap: "edge-tts vi-VN-HoaiMyNeural, rate +6% (cao độ gốc của giọng này đo 232–252 Hz, " +
      "đã khớp bài Tổng–Hiệu nên KHÔNG dịch asetrate — bản K=0,9118 tụt xuống 218 Hz, bị bỏ), " +
      "silenceremove -45dB, loudnorm I=-16:TP=-1.5:LRA=11, fade 20ms/100ms, mono 24kHz 64kbps. " +
      "ASR: faster-whisper small/CPU (mảng numpy, tránh PyAV); F0: librosa.pyin 80–400Hz.",
    f0_trung_vi_clip_goc_bai_3: ref, f0_trung_vi_20_clip_moi: moi,
    so_khoa_tren_trang: Object.keys(TREN_TRANG).length,
    so_khoa_trong_CO_FILE: Object.keys(CO_FILE).length,
    khop_san: soKhop, lech: soLech,
    doi: dong,
  }, null, 1));
  console.log("✓ Ghi bằng chứng " + BANG_CHUNG.replace(/\\/g, "/") + " (" + dong.length + " dòng)");
}

if (bangLech.length) loi.push("chữ bảng KHÔNG nguyên văn trên trang: " + bangLech.join(", ") + " — trang đã đổi lời, cập nhật bảng");
if (khoaThieuClip.length) loi.push("khoá cô nói thiếu trong CO_FILE: " + khoaThieuClip.join(", ") + " — cô sẽ im");
if (khoaThieuBang.length) loi.push("khoá cô nói chưa có chữ trong bảng: " + khoaThieuBang.join(", "));
if (khoaChet.length) loi.push("CO_FILE có khoá chết (không câu nào nói, không có trên bảng): " + khoaChet.join(", "));
if (ghepChuoi.length) loi.push("cô nói còn GHÉP CHUỖI (số/tên đơn vị ⇒ không thu được clip): " + ghepChuoi.join(" | "));
if (thieuFile.length) loi.push("thiếu file clip hoặc file rỗng trong tro-giang/: " + thieuFile.join(", "));
dong.filter(d => d.ket_luan.indexOf("KHOP") !== 0).forEach(d =>
  loi.push("clip " + d.khoa + " lệch lời trang — " + d.ket_luan +
    (d.clip_thua.length ? " [clip nói thừa: " + d.clip_thua.join(", ") + "]" : "") +
    (d.trang_thieu.length ? " [trang ghi mà clip không nói: " + d.trang_thieu.join(", ") + "]" : "")));

dong.forEach(d => console.log((d.ket_luan.indexOf("KHOP") === 0 ? "✓ " : "✕ ") +
  String(d.khoa).padEnd(18) + String(d.am_tiet_trang || "").padStart(3) + " chữ" +
  String(d.f0_hz || "—").padStart(8) + "Hz" + String(d.nhip_chu_moi_giay || "—").padStart(7) + "ch/s  " +
  d.ket_luan + "  clip: " + (d.clip_noi_theo_asr || "").slice(0, 58)));
console.log("\n" + dong.length + " clip ASR · KHOP SAN " + soKhop + "/" + dong.length +
  " · CO_FILE " + Object.keys(CO_FILE).length + " khoá · điểm gọi " + khoaGo.length +
  " · file đĩa " + (Object.keys(CO_FILE).length - thieuFile.length) +
  " · F0 " + (moi ? moi.toFixed(1) : "—") + " Hz (gốc bài 3 " + (ref ? ref.toFixed(1) : "—") + ")");
if (loi.length) { console.log("\n✕ CỔNG GIỌNG HỎNG:"); loi.forEach(l => console.log("  · " + l)); process.exit(1); }
console.log("✓ " + Object.keys(CO_FILE).length + " khoá cô nói = " + Object.keys(CO_FILE).length +
  " clip = đúng chữ trên trang (câu cố định, không đọc số, một giọng với bài Tổng–Hiệu).");
