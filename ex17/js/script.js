const form = document.querySelector('#form-dang-ky');
const hoTen = document.querySelector('#ho-ten');
const email = document.querySelector('#email');
const matKhau = document.querySelector('#mat-khau');
const xacNhan = document.querySelector('#xac-nhan');
const ketQua = document.querySelector('#ket-qua');
const daKiemTra = new Set();
const mauEmail = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

const quyTac = new Map([
  [hoTen, giaTri => giaTri.trim().length < 2 ? 'Họ và tên phải có ít nhất 2 ký tự.' : ''],
  [email, giaTri => !giaTri.trim() ? 'Vui lòng nhập email.' : !mauEmail.test(giaTri.trim()) ? 'Email không hợp lệ (cần có @ và tên miền).' : ''],
  [matKhau, giaTri => giaTri.length < 6 ? 'Mật khẩu phải có ít nhất 6 ký tự.' : ''],
  [xacNhan, giaTri => !giaTri ? 'Vui lòng xác nhận mật khẩu.' : giaTri !== matKhau.value ? 'Mật khẩu xác nhận không khớp.' : '']
]);

function kiemTra(oNhap) {
  daKiemTra.add(oNhap);
  const loi = quyTac.get(oNhap)(oNhap.value);
  const hopLe = !loi;
  const thongBao = document.getElementById(oNhap.getAttribute('aria-describedby'));
  oNhap.classList.toggle('loi', !hopLe);
  oNhap.classList.toggle('ok', hopLe);
  oNhap.setAttribute('aria-invalid', String(!hopLe));
  thongBao.className = `tb ${hopLe ? 'ok' : 'loi'}`;
  thongBao.textContent = hopLe ? '✓ Hợp lệ' : `✗ ${loi}`;
  return hopLe;
}

form.addEventListener('input', (suKien) => {
  const oNhap = suKien.target;
  if (!quyTac.has(oNhap)) return;
  ketQua.textContent = '';
  kiemTra(oNhap);
  if (oNhap === matKhau && (xacNhan.value || daKiemTra.has(xacNhan))) kiemTra(xacNhan);
});

form.addEventListener('submit', (suKien) => {
  suKien.preventDefault();
  ketQua.textContent = '';
  const cacLoi = [...quyTac.keys()].filter(oNhap => !kiemTra(oNhap));
  if (cacLoi.length) {
    cacLoi[0].focus();
    return;
  }
  ketQua.textContent = 'Dữ liệu hợp lệ. Biểu mẫu minh hoạ không gửi dữ liệu lên máy chủ.';
});
