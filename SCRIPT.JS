/* ===== Dark‑mode toggle (opsional) ===== */
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') document.documentElement.classList.add('dark');
document.addEventListener('DOMContentLoaded', () => {
  // Pasang listener pada tombol yang nanti kita sisipkan di <header>
  const toggle = document.getElementById('themeToggle');
  if (toggle){
    toggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme',
        document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
  }

  /* ===== Animasi muncul saat scroll (produk & indeks) ===== */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:.2});

  document.querySelectorAll('.product,.produk-item').forEach(card => {
    card.classList.add('hidden'); // posisi awal
    observer.observe(card);
  });

  /* ===== Alert sederhana form transaksi ===== */
  const form = document.querySelector('form');
  if (form){
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Terima kasih! Pesanan Anda akan diproses 🙂');
      form.reset();
    });
  }
});

/* ===== CSS util saat dark mode ===== */
const css = `
  .dark body{background:#121212;color:#e0e0e0}
  .dark header,.dark footer{background:#000000}
  .dark nav{background:#333}
  .dark .product,.dark .produk-item{background:#1e1e1e}
`;
const style = document.createElement('style');
style.appendChild(document.createTextNode(css));
document.head.appendChild(style);
