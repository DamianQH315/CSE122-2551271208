const dongHo = document.querySelector('#dong-ho');
const chuSo = document.querySelectorAll('.chu-so');
const gio = document.querySelector('#gio');
const loiChao = document.querySelector('#loi-chao');

function capNhat() {
  const bayGio = new Date();
  const gioHienTai = bayGio.getHours();
  const cacCap = [gioHienTai, bayGio.getMinutes(), bayGio.getSeconds()];
  const thoiGian = cacCap.map(so => String(so).padStart(2, '0')).join(':');
  cacCap.forEach((so, viTri) => {
    const hangChuc = Math.floor(so / 10);
    const hangDonVi = so % 10;
    chuSo[viTri * 2].src = `images/0${hangChuc}.gif`;
    chuSo[viTri * 2 + 1].src = `images/0${hangDonVi}.gif`;
  });
  dongHo.dateTime = thoiGian;
  gio.textContent = thoiGian;
  loiChao.textContent = gioHienTai < 12 ? 'Chào buổi sáng' : gioHienTai < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
}

capNhat();
setInterval(capNhat, 1000);
