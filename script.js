// Configura tus enlaces aquí (edítalos con tus URLs)
const SOCIAL_LINKS = {
  github: 'https://github.com/Roberto090809',
  facebook: 'https://www.facebook.com/share/172dy6C3nc/',
  twitter: '',
  instagram: 'https://www.instagram.com/ro___pal?igsh=bXgydjJhczhqOHpt'
};

const API_URL = 'http://localhost:3001';

document.addEventListener('DOMContentLoaded', ()=>{
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // Renderizar enlaces sociales configurables
  const socialContainer = document.getElementById('socialLinks');

  // tema oscuro/claro persistente
  const themeToggle = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    document.body.classList.toggle('light', theme === 'light');
    if(themeToggle) themeToggle.textContent = theme === 'light' ? '🌙' : '🌗';
  };
  let saved = localStorage.getItem('theme');
  if(saved !== 'light' && saved !== 'dark') saved = 'dark';
  applyTheme(saved);
  if(themeToggle){
    themeToggle.addEventListener('click', () => {
      const next = document.body.classList.contains('light') ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  if(socialContainer){
    const icons = { github: '🐱', facebook: '📘', twitter: '🐦', instagram: '📸' };
    Object.entries(SOCIAL_LINKS).forEach(([key, url])=>{
      if(url && url.trim().length){
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.title = key.charAt(0).toUpperCase() + key.slice(1);
        a.innerHTML = `${icons[key] || '🔗'} <span class="sr-only">${key}</span>`;
        socialContainer.appendChild(a);
      }
    });
  }

  // scroll reveal for any element with .reveal
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  },{threshold:0.2});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name')?.toString().trim();
      const email = data.get('email')?.toString().trim();
      const service = data.get('service')?.toString();
      const message = data.get('message')?.toString();
      
      if(!name || !email){
        status.textContent = 'Por favor completa nombre y email.';
        return;
      }
      status.textContent = 'Enviando solicitud...';
      
      try {
        const res = await fetch(`${API_URL}/api/contactos`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, service, message })
        });
        const result = await res.json();
        if(res.ok){
          status.textContent = 'Solicitud enviada. Te contactaremos pronto.';
          form.reset();
        } else {
          status.textContent = 'Error: ' + (result.error || 'desconocido');
        }
      } catch(err){
        status.textContent = 'Error de conexión. Intenta más tarde.';
      }
    });
  }
});
