// 1 gramm narxi (soʻm) — 2026-yil dekabr holatiga taxminiy
const metals = {
  sariq: { name: 'Sariq oltin 585', gram: 1050000, density: 13.6, colors: ['#f6dc8c', '#d4a537', '#a9791c'] },
  qizil: { name: 'Qizil oltin 585', gram: 1050000, density: 13.5, colors: ['#f4c2a1', '#cf8a62', '#9e5d3e'] },
  oq: { name: 'Oq oltin 585', gram: 1150000, density: 13.0, colors: ['#f4f4f2', '#cfd0cc', '#9c9e99'] },
  kumush: { name: 'Kumush 925', gram: 28000, density: 10.4, colors: ['#f1f3f5', '#c3c8cd', '#8b9096'] }
};
const stones = { yoq: 0, fianit: 180000, brilliant: 6900000 };
const WORK = 650000;
const ENGRAVE = 120000;

const models = [
  { name: 'Klassik', note: 'Sariq oltin, 3 mm, yarim aylana', metal: 'sariq', width: 3, img: 'yogoch.jpg' },
  { name: 'Juftlik', note: 'Ikkita uzuk, 3 va 4 mm', metal: 'sariq', width: 3.5, pair: true, img: 'uzuklar.jpg' },
  { name: 'Bahor', note: 'Qizil oltin, 2 mm, matli yuza', metal: 'qizil', width: 2, img: 'gul.jpg' },
  { name: 'Safir', note: 'Oq oltin, safir va mayda brilliantlar', metal: 'oq', width: 2, extra: 9800000, img: 'safir.jpg' },
  { name: 'Unashtiruv', note: 'Oq oltin, brilliant 0,5 karat', metal: 'oq', width: 2, extra: 24500000, img: 'olmos.jpg' }
];

// Oʻlcham = ichki diametr, mm. Ip uzunligi = π × diametr
const sizes = [15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const som = (n) => (Math.round(n / 1000) * 1000).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' soʻm';
const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
const weekdays = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

// Ogʻirlik: halqa hajmi × zichlik. Qalinligi 1,6 mm deb olamiz
function weightOf(metal, width, size) {
  const thick = 0.16;
  const r = size / 20 + thick / 2;
  const vol = 2 * Math.PI * r * (width / 10) * thick;
  return vol * metals[metal].density;
}

function priceOf(metal, width, size, stone = 'yoq', engrave = false) {
  return weightOf(metal, width, size) * metals[metal].gram + (metal === 'kumush' ? WORK * 0.5 : WORK) + stones[stone] + (engrave ? ENGRAVE : 0);
}

function renderModels() {
  $('#rings').innerHTML = models.map((m) => {
    const p = (m.pair ? priceOf(m.metal, 3, 17) + priceOf(m.metal, 4, 19.5) : priceOf(m.metal, m.width, 17)) + (m.extra || 0);
    return `
      <article class="ring">
        <img src="img/${m.img}" alt="${m.name} uzugi" loading="lazy" width="960" height="640">
        <h3>${m.name}</h3>
        <p class="muted small">${m.note}</p>
        <p class="ring-price">${som(p)}${m.pair ? ' <small>juftligi</small>' : ''}</p>
      </article>`;
  }).join('');
}

let state = {};
function recalc() {
  const f = $('#config');
  const v = (n) => f.querySelector(`input[name="${n}"]:checked`).value;
  const metal = v('metal');
  const width = Number(v('width'));
  const stone = v('stone');
  const size = Number(f.elements.size.value);
  const engrave = f.elements.engrave.value.trim();
  const w = weightOf(metal, width, size);
  const price = priceOf(metal, width, size, stone, Boolean(engrave));
  state = { metal, width, stone, size, engrave, price };

  $('#price').textContent = som(price);
  $('#weight').textContent = `~${w.toFixed(1).replace('.', ',')} g`;
  $('#goldNote').textContent = metal === 'kumush'
    ? 'Kumush uzuk arzon, lekin vaqt oʻtib qorayadi — yilda bir marta tozalab beramiz.'
    : 'Oltin narxi har kuni oʻzgaradi. Yakuniy narx buyurtma kunidagi kurs boʻyicha hisoblanadi.';

  const c = metals[metal].colors;
  ['m1', 'm2', 'm3'].forEach((id, i) => $('#' + id).setAttribute('stop-color', c[i]));
  $('#band').setAttribute('stroke-width', 6 + width * 4);
  $('#stone').style.display = stone === 'yoq' ? 'none' : '';
  $('#engravePreview').textContent = engrave ? `«${engrave}»` : '';
}

function sizeFromCirc() {
  const c = Number($('#circ').value);
  if (!c) { $('#sizeOut').textContent = 'Oʻlcham bu yerda chiqadi'; return; }
  if (c < 45 || c > 72) { $('#sizeOut').textContent = 'Bunday oʻlcham kam uchraydi — ustaxonada oʻlchab koʻraylik.'; return; }
  const d = c / Math.PI;
  const s = sizes.find((x) => x >= d - 0.1) || sizes[sizes.length - 1];
  $('#sizeOut').innerHTML = `Sizning oʻlchamingiz: <strong>${String(s).replace('.', ',')}</strong>`;
  $('#sizeSelect').value = String(s);
  recalc();
}

function openModal(open) {
  $('#modal').classList.toggle('open', open);
  $('#modal').setAttribute('aria-hidden', String(!open));
}

function fillDays() {
  const out = [];
  const d = new Date();
  for (let i = 1; out.length < 6; i++) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    if (x.getDay() === 1) continue; // dushanba — dam olish
    out.push(`<option>${x.getDate()}-${months[x.getMonth()]}, ${weekdays[x.getDay()]}</option>`);
  }
  $('#daySelect').innerHTML = out.join('');
}

document.addEventListener('DOMContentLoaded', () => {
  $('#sizeSelect').innerHTML = sizes.map((s) => `<option value="${s}" ${s === 17 ? 'selected' : ''}>${String(s).replace('.', ',')}</option>`).join('');
  renderModels();
  recalc();
  fillDays();
  $('#config').addEventListener('change', recalc);
  $('#config').addEventListener('input', recalc);
  $('#circ').addEventListener('input', sizeFromCirc);

  $('#orderBtn').addEventListener('click', () => {
    const s = state;
    $('#modalSummary').textContent = `${metals[s.metal].name}, ${s.width} mm, ${String(s.size).replace('.', ',')}-oʻlcham${s.engrave ? `, yozuv «${s.engrave}»` : ''} — taxminan ${som(s.price)}. Ustaxonada metall namunalarini koʻrasiz va oʻlchamni aniqlaymiz.`;
    openModal(true);
  });
  $('#modalClose').addEventListener('click', () => openModal(false));
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') openModal(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openModal(false); });

  $('#leadForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.elements.name.value.trim();
    const digits = f.elements.phone.value.replace(/\D/g, '');
    const err = f.querySelector('.form-error');
    if (name.length < 2) { err.textContent = 'Ismingizni yozing.'; f.elements.name.focus(); return; }
    if (!(digits.length === 9 || (digits.length === 12 && digits.startsWith('998')))) {
      err.textContent = 'Telefon raqam toʻliq emas. Masalan: +998 90 123 45 67';
      f.elements.phone.focus();
      return;
    }
    err.textContent = '';
    const day = f.elements.day.value;
    f.reset();
    openModal(false);
    toast(`Rahmat, ${name}! ${day} kuni kutamiz. Bir kun oldin eslatamiz.`);
  });

  const menuBtn = $('#menuBtn');
  const setMenu = (o) => {
    $('#nav').classList.toggle('open', o);
    menuBtn.setAttribute('aria-expanded', String(o));
    menuBtn.innerHTML = `<i class="fa-solid fa-${o ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  $('#creditsOpen').addEventListener('click', (e) => { e.preventDefault(); $('#credits').hidden = !$('#credits').hidden; });
});
