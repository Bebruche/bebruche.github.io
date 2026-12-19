// Бургер-меню
const menuToggle = document.getElementById('menuToggle');
const navMobile = document.getElementById('navMobile');
const navOverlay = document.getElementById('navOverlay');
const scrollTopBtn = document.getElementById('scroll-top');

function setMenu(open) {
    if (!menuToggle || !navMobile || !navOverlay) return;
    menuToggle.classList.toggle('active', open);
    navMobile.classList.toggle('active', open);
    navOverlay.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    navMobile.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
}

if (menuToggle && navMobile && navOverlay) {
    setMenu(false);

    menuToggle.addEventListener('click', () => {
        setMenu(!navMobile.classList.contains('active'));
    });

    // Закрытие меню при клике на ссылку
    navMobile.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    // Закрытие меню при клике на фон
    navOverlay.addEventListener('click', () => setMenu(false));

    // Закрытие меню клавишей Escape
    window.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navMobile.classList.contains('active')) {
            setMenu(false);
            menuToggle.focus();
        }
    });
}

// Smooth scroll для навигационных ссылок
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Подсветка активного пункта меню и кнопка "наверх"
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .nav-mobile a[href^="#"]');
let scrollTicking = false;

function onScroll() {
    let current = '';

    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= 200) {
            current = section.id;
        }
    });

    // Проверка на футер/низ страницы
    if (sections.length && Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50) {
        current = sections[sections.length - 1].id;
    }

    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });

    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('show', window.scrollY > 300);
    }

    scrollTicking = false;
}

window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(onScroll);
        scrollTicking = true;
    }
}, { passive: true });

onScroll();

// Клик на кнопку "вернуться наверх"
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Intersection Observer для анимации появления элементов
const animatedElements = document.querySelectorAll('.card, .portfolio-item');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));
} else {
    animatedElements.forEach(el => el.classList.add('fade-in'));
}

// Актуальный год в футере
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
