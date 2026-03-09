const API_URL = 'http://localhost:3001';
let token = null;


const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const loginView = document.getElementById('loginView');
const adminView = document.getElementById('adminView');
const logoutBtn = document.getElementById('logoutBtn');
const contactosList = document.getElementById('contactosList');

// Cargar token al abrir
window.addEventListener('load', () => {
  // theme initialization
  const themeToggle = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    document.body.classList.toggle('light', theme === 'light');
    if(themeToggle) themeToggle.textContent = theme === 'light' ? '🌙' : '🌗';
  };
  let savedTheme = localStorage.getItem('theme');
  if(savedTheme !== 'light' && savedTheme !== 'dark') savedTheme = 'dark';
  applyTheme(savedTheme);
  if(themeToggle){
    themeToggle.addEventListener('click', () => {
      const next = document.body.classList.contains('light') ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  token = localStorage.getItem('adminToken');
  if (token) {
    showAdminView();
    loadContactos();
  }
});

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = loginForm.username.value;
  const password = loginForm.password.value;
  loginError.textContent = '';

  try {
    const res = await fetch(`${API_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (res.ok) {
      token = data.token;
      localStorage.setItem('adminToken', token);
      showAdminView();
      loadContactos();
    } else {
      loginError.textContent = data.error || 'Error al iniciar sesión';
    }
  } catch (err) {
    loginError.textContent = 'Error de conexión: ' + err.message;
  }
});

logoutBtn.addEventListener('click', () => {
  token = null;
  localStorage.removeItem('adminToken');
  showLoginView();
});

async function loadContactos() {
  try {
    const res = await fetch(`${API_URL}/api/admin/contactos`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (Array.isArray(data)) {
      contactosList.innerHTML = data.length === 0 
        ? '<p>No hay solicitudes aún.</p>'
        : data.map(c => `
          <div class="contacto-card">
            <h3>${c.name}</h3>
            <p><strong>Email:</strong> ${c.email}</p>
            <p><strong>Servicio:</strong> ${c.service}</p>
            <p><strong>Mensaje:</strong> ${c.message}</p>
            <p class="fecha">${new Date(c.fecha).toLocaleString('es-ES')}</p>
          </div>
        `).join('');
    }
  } catch (err) {
    contactosList.innerHTML = '<p>Error al cargar contactos: ' + err.message + '</p>';
  }
}

function showLoginView() {
  loginView.classList.add('active');
  adminView.classList.remove('active');
}

function showAdminView() {
  loginView.classList.remove('active');
  adminView.classList.add('active');
}
