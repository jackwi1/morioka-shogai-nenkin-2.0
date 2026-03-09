// js/menu-toggle.js
document.addEventListener('DOMContentLoaded', () => {
    const btn  = document.querySelector('.nav__toggle');
    const menu = document.querySelector('#main-nav');

    if (!btn || !menu) return;

    const closeMenu = () => {
        menu.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', e => {
        e.stopPropagation();
        menu.classList.toggle('active');
        btn.setAttribute('aria-expanded', menu.classList.contains('active'));
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

    // Close on outside click
    document.addEventListener('click', e => {
        if (!menu.contains(e.target) && !btn.contains(e.target)) {
            closeMenu();
        }
    });
});