const congGat = document.querySelector('.cong-gat');
const trangThai = document.querySelector('.trang-thai');

congGat.addEventListener('click', () => {
  const cheDoToi = document.body.classList.toggle('toi');
  congGat.setAttribute('aria-checked', String(cheDoToi));
  trangThai.textContent = `Đây là giao diện chế độ ${cheDoToi ? 'TỐI' : 'SÁNG'} (đang bật).`;
});
