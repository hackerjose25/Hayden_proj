/**
 * Campus 360 — Shared Sample Auth Helper
 * Supports Student, HOD, and Admin sample login with any name/email and password "1234".
 */

function showAuthToast(msg, type = 'default') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = type === 'error' ? 'error' : type === 'success' ? 'success' : '';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

async function submitSampleAuth(event, { role, redirectUrl, defaultLabel, loadingLabel, successMessage }) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const btn = document.getElementById('submitBtn');

  if (!name || !email) {
    showAuthToast('Please enter your name and email.', 'error');
    return;
  }

  if (password !== '1234') {
    showAuthToast('Invalid password. Use 1234.', 'error');
    return;
  }

  btn.disabled = true;
  btn.textContent = loadingLabel;

  try {
    const res = await fetch('/api/auth/sample-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role })
    });
    const data = await res.json();

    if (!res.ok) {
      showAuthToast(data.message || 'Authentication failed', 'error');
      btn.disabled = false;
      btn.textContent = defaultLabel;
      return;
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('name', data.user.name);
    localStorage.setItem('email', data.user.email);
    localStorage.setItem('role', data.user.role);
    showAuthToast(successMessage, 'success');

    setTimeout(() => {
      window.location.href = redirectUrl;
    }, 800);
  } catch (err) {
    showAuthToast('Network error or server down. Please check backend.', 'error');
    btn.disabled = false;
    btn.textContent = defaultLabel;
  }
}
