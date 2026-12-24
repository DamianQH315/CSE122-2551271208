const thanhNut = document.querySelector('.thanh-nut');
const anhMau = document.querySelector('#anh-mau');

thanhNut.addEventListener('click', (suKien) => {
  const nut = suKien.target.closest('button[data-effect]');
  if (!nut) return;

  thanhNut.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  nut.setAttribute('aria-pressed', 'true');
  anhMau.dataset.effect = nut.dataset.effect;
});
