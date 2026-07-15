// SPINNER
window.addEventListener('load', () => {
  document.getElementById('spinner').style.opacity = 0;
  setTimeout(() => document.getElementById('spinner').style.display = 'none', 500);
});

// TEMA CLARO/OSCURO CON LOCALSTORAGE
const btnTema = document.getElementById('btnTema');
const html = document.documentElement;
const temaGuardado = localStorage.getItem('tema') || 'light';
html.setAttribute('data-bs-theme', temaGuardado);

btnTema.addEventListener('click', () => {
  const nuevoTema = html.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-bs-theme', nuevoTema);
  localStorage.setItem('tema', nuevoTema);
  btnTema.innerHTML = nuevoTema === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-fill"></i>';
});

// VALIDACION FORMULARIO
const form = document.getElementById('formContacto');
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
  } else {
    document.getElementById('alerta').innerHTML = '<div class="alert alert-success">Mensaje enviado con éxito!</div>';
    form.reset(); form.classList.remove('was-validated');
  }
});

// BOTON VOLVER ARRIBA
const btnArriba = document.getElementById('btnArriba');
window.onscroll = () => btnArriba.style.display = window.scrollY > 200 ? 'block' : 'none';
btnArriba.onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});