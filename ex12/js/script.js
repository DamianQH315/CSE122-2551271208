const formLich = document.querySelector('#form-lich');
const oNgay = document.querySelector('#ngay');
const oThang = document.querySelector('#thang');
const oNam = document.querySelector('#nam');
const loiNhap = document.querySelector('#loi-nhap');
const lichNam = document.querySelector('#lich-nam');
const lichThang = document.querySelector('#lich-thang');
const lichNgay = document.querySelector('#lich-ngay');
const lichThu = document.querySelector('#lich-thu');
const loiChao = document.querySelector('#loi-chao');
const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function chaoTheoGio(gio) {
  if (gio < 12) return 'Chào buổi sáng!';
  if (gio < 18) return 'Chào buổi chiều!';
  return 'Chào buổi tối!';
}

function hienLich(ngayDaChon) {
  lichNam.textContent = ngayDaChon.getFullYear();
  lichThang.textContent = `Tháng ${ngayDaChon.getMonth() + 1}`;
  lichNgay.textContent = ngayDaChon.getDate();
  const thu = dinhDangThu.format(ngayDaChon);
  lichThu.textContent = thu.charAt(0).toUpperCase() + thu.slice(1);
  loiChao.textContent = chaoTheoGio(new Date().getHours());
}

function baoLoi(oNhap, thongBao) {
  oNhap.setAttribute('aria-invalid', 'true');
  loiNhap.textContent = thongBao;
  oNhap.focus();
}

function xoaLoi() {
  for (const oNhap of [oNgay, oThang, oNam]) {
    oNhap.removeAttribute('aria-invalid');
  }
  loiNhap.textContent = '';
}

formLich.addEventListener('input', xoaLoi);
formLich.addEventListener('submit', (suKien) => {
  suKien.preventDefault();
  xoaLoi();

  const ngay = oNgay.valueAsNumber;
  const thang = oThang.valueAsNumber;
  const nam = oNam.valueAsNumber;

  if (!Number.isInteger(ngay) || ngay < 1 || ngay > 31) {
    baoLoi(oNgay, 'Vui lòng nhập ngày là số nguyên từ 1 đến 31.');
    return;
  }
  if (!Number.isInteger(thang) || thang < 1 || thang > 12) {
    baoLoi(oThang, 'Vui lòng nhập tháng là số nguyên từ 1 đến 12.');
    return;
  }
  if (!Number.isInteger(nam) || nam < 1 || nam > 9999) {
    baoLoi(oNam, 'Vui lòng nhập năm là số nguyên từ 1 đến 9999.');
    return;
  }

  const ngayDaChon = new Date(nam, thang - 1, ngay, 12);
  // JavaScript cộng 1900 khi nhận năm từ 0 đến 99 trong hàm khởi tạo.
  if (nam < 100) ngayDaChon.setFullYear(nam, thang - 1, ngay);

  if (ngayDaChon.getDate() !== ngay || ngayDaChon.getMonth() !== thang - 1 || ngayDaChon.getFullYear() !== nam) {
    baoLoi(oNgay, 'Ngày này không tồn tại trong tháng và năm đã nhập.');
    return;
  }

  hienLich(ngayDaChon);
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
hienLich(homNay);
