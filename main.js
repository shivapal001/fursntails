/* ═══════════════════════════
   FUR N TAILS — SHARED JS
═══════════════════════════ */

// ── PAGE LOADER ──
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hide'), 1600);
  }
  document.body.classList.add('page-enter');
});

// ── NAV SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  const bt = document.getElementById('backTop');
  if (bt) bt.classList.toggle('visible', window.scrollY > 400);
});

// ── HAMBURGER MENU ──
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const ham  = document.getElementById('hamburger');
  if (!menu) return;
  const isOpen = menu.classList.toggle('open');
  if (ham) ham.classList.toggle('open', isOpen);
}

// ── CLOSE MENU ON LINK CLICK ──
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.remove('open');
      document.getElementById('hamburger')?.classList.remove('open');
    });
  });

  // ── SET ACTIVE NAV LINK ──
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // ── SCROLL REVEAL ──
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  // ── DATE INPUT MIN ──
  document.querySelectorAll('input[type="date"]').forEach(el => {
    el.min = new Date().toISOString().split('T')[0];
  });
});

// ── TOAST ──
function showToast(msg, duration = 3500) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ── WHATSAPP BOOKING ──
function sendToWhatsApp() {
  const name    = document.getElementById('waName')?.value.trim();
  const pet     = document.getElementById('waPet')?.value.trim();
  const breed   = document.getElementById('waBreed')?.value.trim();
  const size    = document.getElementById('waSize')?.value;
  const service = document.getElementById('waService')?.value;
  const date    = document.getElementById('waDate')?.value;
  const time    = document.getElementById('waTime')?.value;
  const notes   = document.getElementById('waNotes')?.value.trim();

  if (!name || !pet || !service || !date || !time) {
    showToast('⚠️ Please fill Name, Pet Name, Service, Date & Time');
    return;
  }
  const fd = new Date(date).toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  let msg = `🐾 *Booking Request — Fur N Tails*\n\n`;
  msg += `👤 *Owner:* ${name}\n🐶 *Pet:* ${pet}\n`;
  if (breed) msg += `🦮 *Breed:* ${breed}\n`;
  if (size)  msg += `📏 *Size:* ${size}\n`;
  msg += `✂️ *Service:* ${service}\n📅 *Date:* ${fd}\n🕐 *Time:* ${time}\n`;
  if (notes) msg += `📝 *Notes:* ${notes}\n`;
  msg += `\nPlease confirm my appointment. Thank you! 🙏`;
  window.open(`https://wa.me/917021156081?text=${encodeURIComponent(msg)}`, '_blank');
  showToast('✅ Opening WhatsApp with your booking!');
}

// ── QUICK WA FROM SERVICE ──
function bookServiceWA(service) {
  const msg = `🐾 *Quick Booking — Fur N Tails*\n\n✂️ *Service:* ${service}\n\nHi! I'd like to book a *${service}* appointment. Please let me know availability. 🙏`;
  window.open(`https://wa.me/917021156081?text=${encodeURIComponent(msg)}`, '_blank');
}

// ── NEWSLETTER ──
function handleNewsletter() {
  const el = document.getElementById('emailInput');
  if (!el || !el.value.includes('@')) { showToast('⚠️ Please enter a valid email'); return; }
  showToast('🎁 Your ₹200 discount code has been sent!');
  el.value = '';
}
