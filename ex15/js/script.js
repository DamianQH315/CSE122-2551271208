const banPhim = document.querySelector('.ban-phim');
const dongPhepTinh = document.querySelector('#phep-tinh');
const dongKetQua = document.querySelector('#ket-qua');
let bieuThuc = '';
let ketQua = null;
let daTinh = false;

function tinhBieuThuc(chuoi) {
  const token = chuoi.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[()+−×÷%]/g) || [];
  let i = 0;
  if (!token.length || token.join('') !== chuoi) throw new Error('Biểu thức không hợp lệ');

  function docSo() {
    const hienTai = token[i++];
    if (hienTai === '−' || hienTai === '+') return (hienTai === '−' ? -1 : 1) * docSo();
    if (hienTai === '(') {
      const giaTri = docTong();
      if (token[i++] !== ')') throw new Error('Thiếu dấu đóng ngoặc');
      return giaTri;
    }
    if (hienTai === undefined || !Number.isFinite(Number(hienTai))) throw new Error('Biểu thức không hợp lệ');
    return Number(hienTai);
  }

  function docTich() {
    let giaTri = docSo();
    while (['×', '÷', '%'].includes(token[i])) {
      const phep = token[i++];
      const so = docSo();
      if ((phep === '÷' || phep === '%') && so === 0) throw new Error('Không thể chia cho 0');
      giaTri = phep === '×' ? giaTri * so : phep === '÷' ? giaTri / so : giaTri % so;
    }
    return giaTri;
  }

  function docTong() {
    let giaTri = docTich();
    while (token[i] === '+' || token[i] === '−') {
      const phep = token[i++];
      const so = docTich();
      giaTri = phep === '+' ? giaTri + so : giaTri - so;
    }
    return giaTri;
  }

  const giaTri = docTong();
  if (i !== token.length) throw new Error('Biểu thức không hợp lệ');
  if (!Number.isFinite(giaTri)) throw new Error('Kết quả vượt giới hạn');
  return String(Number(giaTri.toPrecision(12)));
}

function capNhatBieuThuc() {
  const kyHieu = /(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|./g;
  dongPhepTinh.textContent = (bieuThuc.match(kyHieu) || []).join(' ');
}

function bamPhim(phim) {
  if (phim === 'C') {
    bieuThuc = '';
    ketQua = null;
    daTinh = false;
    dongKetQua.textContent = '0';
    dongKetQua.classList.remove('loi');
  } else if (phim === '=') {
    if (!bieuThuc) return;
    try {
      ketQua = tinhBieuThuc(bieuThuc);
      dongKetQua.textContent = ketQua;
      dongKetQua.classList.remove('loi');
    } catch (loi) {
      ketQua = null;
      dongKetQua.textContent = loi.message;
      dongKetQua.classList.add('loi');
    }
    daTinh = true;
  } else if (phim === 'Backspace') {
    daTinh = false;
    bieuThuc = bieuThuc.slice(0, -1);
    dongKetQua.textContent = '0';
    dongKetQua.classList.remove('loi');
  } else {
    if (daTinh) {
      if (ketQua !== null && ['+', '−', '×', '÷', '%'].includes(phim)) {
        bieuThuc = ketQua.replace(/^-/, '−');
      } else if (ketQua !== null) {
        bieuThuc = '';
      }
      daTinh = false;
    }
    if (bieuThuc.length < 100) bieuThuc += phim;
    dongKetQua.textContent = '0';
    dongKetQua.classList.remove('loi');
  }
  capNhatBieuThuc();
}

banPhim.addEventListener('click', (suKien) => {
  const nut = suKien.target.closest('button[data-key]');
  if (nut) bamPhim(nut.dataset.key);
});

document.addEventListener('keydown', (suKien) => {
  if (suKien.ctrlKey || suKien.altKey || suKien.metaKey || (suKien.key === 'Enter' && suKien.target.matches('button'))) return;
  const doiPhim = { '*': '×', '/': '÷', '-': '−', Enter: '=', Escape: 'C', c: 'C' };
  const phim = doiPhim[suKien.key] || suKien.key;
  if (!/^[0-9.+−×÷%()=C]$/.test(phim) && phim !== 'Backspace') return;
  suKien.preventDefault();
  bamPhim(phim);
});
