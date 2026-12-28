/** Contact: one message box, sent through the visitor's own WhatsApp or email app. */
const EMAIL = '2003abdulwaris@gmail.com';
const WHATSAPP = '923263104503';

export function initContact() {
  const form = document.getElementById('contact-form');
  const box = document.getElementById('message');
  const note = document.getElementById('form-note');
  const copy = document.getElementById('copy-email');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = box.value.trim();
    if (!text) {
      note.textContent = 'Write a line or two first, then choose how to send it.';
      box.setAttribute('aria-invalid', 'true');
      box.focus();
      return;
    }
    if (e.submitter?.value === 'email') {
      note.textContent = `Opening your email app. If nothing happens, write to ${EMAIL}.`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('From your portfolio')}&body=${encodeURIComponent(text)}`;
    } else {
      note.textContent = 'Opening WhatsApp in a new tab.';
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
  });

  box.addEventListener('input', () => {
    box.removeAttribute('aria-invalid');
    note.textContent = '';
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Press and hold the address to copy';
    }
    setTimeout(() => (copy.textContent = 'Copy email address'), 2200);
  });
}
