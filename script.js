// Control del menú desplegable móvil
const menu = document.querySelector('.hamb');
const nav = document.querySelector('nav');

menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
    nav.classList.toggle('open', open);
});

nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menu?.setAttribute('aria-expanded', 'false');
        if (menu) menu.textContent = '☰';
    });
});

// Año dinámico en el pie de página
document.getElementById('year').textContent = new Date().getFullYear();

// Envío del formulario de turnos (modo demostración)
document.getElementById('form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.currentTarget.querySelector('output').textContent =
        'Formulario de demostración: conectá un servicio seguro para recibir solicitudes.';
    e.currentTarget.reset();
});