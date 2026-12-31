const ANAHTAR = 'kiralama-listesi';
export const oku = () => { try { const l = JSON.parse(localStorage.getItem(ANAHTAR)); return Array.isArray(l) ? l : []; } catch { return []; } };
export const yaz = (l) => { try { localStorage.setItem(ANAHTAR, JSON.stringify(l)); } catch {} boya(); };

function boya() {
  const l = oku();
  document.querySelectorAll('[data-sayac]').forEach((e) => (e.textContent = l.length));
  document.querySelectorAll('[data-ekle]').forEach((b) => {
    const var_ = l.includes(b.dataset.ekle);
    b.setAttribute('aria-pressed', var_);
    b.textContent = var_ ? 'Listede ✓' : 'Listeye ekle';
  });
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ekle]');
  if (!b) return;
  const l = oku(), s = b.dataset.ekle;
  yaz(l.includes(s) ? l.filter((x) => x !== s) : [...l, s]);
});

const ac = document.querySelector('.menuac'), menu = document.getElementById('menu');
const kapat = (v) => { menu.classList.toggle('acik', v); ac.setAttribute('aria-expanded', v); };
ac.addEventListener('click', () => kapat(!menu.classList.contains('acik')));
document.addEventListener('keydown', (e) => e.key === 'Escape' && kapat(false));
window.addEventListener('pageshow', boya);
window.addEventListener('storage', boya);
boya();
