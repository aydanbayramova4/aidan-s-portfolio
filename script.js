const cursor = document.getElementById('custom-cursor');

// Kursorun hərəkəti
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Hover effekti
const hoverElements = document.querySelectorAll('a, .btn, .stat-box');

hoverElements.forEach(item => {
    item.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
    });
    item.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});
// ⬇️ BU LİNKİ ÖZ FORMSPREE LİNKİNLƏ ƏVƏZLƏ
const FORMSPREE_URL = 'https://formspree.io/f/xrejdlab';
document.getElementById('contact-submit').addEventListener('click', async () => {
  const name    = document.getElementById('contact-name').value.trim();
  const email   = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  const status  = document.getElementById('contact-status');
  const btn     = document.getElementById('contact-submit');

  // Validation
  if (!name || !email || !message) {
    status.textContent = '⚠️ Zəhmət olmasa bütün sahələri doldurun.';
    status.className = 'contact-status error';
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    status.textContent = '⚠️ Email formatı düzgün deyil.';
    status.className = 'contact-status error';
    return;
  }

  // Göndər
  btn.disabled = true;
  btn.querySelector('.btn-text').textContent = 'Göndərilir...';
  status.textContent = '';
  status.className = 'contact-status';

  try {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });

    if (res.ok) {
      status.textContent = '✅ Mesajınız göndərildi! Tezliklə cavab verəcəyəm.';
      status.className = 'contact-status success';
      document.getElementById('contact-name').value = '';
      document.getElementById('contact-email').value = '';
      document.getElementById('contact-message').value = '';
    } else {
      throw new Error('Server error');
    }
  } catch {
    status.textContent = '❌ Xəta baş verdi. Yenidən cəhd edin.';
    status.className = 'contact-status error';
  } finally {
    btn.disabled = false;
    btn.querySelector('.btn-text').textContent = 'Send Message';
  }
});