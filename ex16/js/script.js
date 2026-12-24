const formViec = document.querySelector('#form-viec');
const viecMoi = document.querySelector('#viec-moi');
const danhSach = document.querySelector('#danh-sach');
const thongKe = document.querySelector('#thong-ke');
const cacViec = [
  { id: 1, ten: 'Hoàn thành bài tập Lập trình Web', done: true },
  { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
  { id: 3, ten: 'Quay video OBS nộp bài', done: false }
];
let idTiepTheo = 4;

function capNhatDem() {
  const conLai = cacViec.filter(viec => !viec.done).length;
  thongKe.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

function taoDong(viec) {
  const dong = document.createElement('li');
  const nutViec = document.createElement('button');
  nutViec.type = 'button';
  nutViec.className = 'nut-viec';
  const oKiem = document.createElement('span');
  oKiem.className = 'o-kiem';
  oKiem.setAttribute('aria-hidden', 'true');
  const tenViec = document.createElement('span');
  tenViec.className = 'ten-viec';
  tenViec.textContent = viec.ten;
  nutViec.append(oKiem, tenViec);

  const nutXoa = document.createElement('button');
  nutXoa.type = 'button';
  nutXoa.className = 'nut-xoa';
  nutXoa.textContent = 'Xoá';
  nutXoa.setAttribute('aria-label', `Xoá: ${viec.ten}`);
  dong.append(nutViec, nutXoa);

  function hienTrangThai() {
    dong.classList.toggle('done', viec.done);
    nutViec.setAttribute('aria-pressed', String(viec.done));
  }

  dong.addEventListener('click', (suKien) => {
    if (nutXoa.contains(suKien.target)) return;
    viec.done = !viec.done;
    hienTrangThai();
    capNhatDem();
  });

  nutXoa.addEventListener('click', () => {
    const viTri = cacViec.findIndex(muc => muc.id === viec.id);
    cacViec.splice(viTri, 1);
    const dongKe = dong.nextElementSibling || dong.previousElementSibling;
    dong.remove();
    (dongKe ? dongKe.querySelector('.nut-viec') : viecMoi).focus();
    capNhatDem();
  });

  hienTrangThai();
  return dong;
}

viecMoi.addEventListener('keydown', (suKien) => {
  if (suKien.key !== 'Enter' || suKien.isComposing) return;
  suKien.preventDefault();
  formViec.requestSubmit();
});

formViec.addEventListener('submit', (suKien) => {
  suKien.preventDefault();
  const ten = viecMoi.value.trim();
  if (!ten) {
    viecMoi.value = '';
    viecMoi.reportValidity();
    return;
  }
  const viec = { id: idTiepTheo++, ten, done: false };
  cacViec.push(viec);
  danhSach.append(taoDong(viec));
  viecMoi.value = '';
  viecMoi.focus();
  capNhatDem();
});

danhSach.append(...cacViec.map(taoDong));
capNhatDem();
