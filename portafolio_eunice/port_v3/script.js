document.addEventListener('DOMContentLoaded', () => {

    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon      = themeToggleBtn.querySelector('i');
    const currentTheme   = localStorage.getItem('theme');
    const prefersDark    = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (currentTheme === 'light' || (!currentTheme && !prefersDark)) {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        themeIcon.className = 'fa-solid fa-moon';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    const mobileMenuBtn  = document.getElementById('mobile-menu-btn');
    const mobileMenuIcon = mobileMenuBtn.querySelector('i');
    const navbar         = document.getElementById('navbar');
    const navLinksList   = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navbar.classList.toggle('open');
        mobileMenuIcon.className = navbar.classList.contains('open')
            ? 'fa-solid fa-xmark'
            : 'fa-solid fa-bars';
    });

    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            mobileMenuIcon.className = 'fa-solid fa-bars';
        });
    });

    const header = document.querySelector('.main-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinksList.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { root: null, rootMargin: '-20% 0px -60% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));

    const contactForm = document.getElementById('contact-form');
    const formStatus  = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formStatus.textContent = 'Enviando mensaje...';
        formStatus.className   = 'form-status';

        setTimeout(() => {
            const nameInput    = document.getElementById('name').value.trim();
            const emailInput   = document.getElementById('email').value.trim();
            const messageInput = document.getElementById('message').value.trim();

            if (!nameInput || !emailInput || !messageInput) {
                formStatus.textContent = 'Por favor, completa todos los campos.';
                formStatus.className   = 'form-status error';
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)) {
                formStatus.textContent = 'El correo no es válido.';
                formStatus.className   = 'form-status error';
                return;
            }

            formStatus.textContent = '¡Mensaje enviado con éxito! Te contactaré pronto.';
            formStatus.className   = 'form-status success';
            contactForm.reset();

            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className   = 'form-status';
            }, 5000);

        }, 1500);
    });

    const animatedEls = document.querySelectorAll(
        '.about-card, .exp-card, .project-card, .contact-card, .hero-content, .hero-image-container'
    );

    animatedEls.forEach((el, i) => {
        el.style.opacity   = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.5s ease ${(i % 5) * 0.08}s, transform 0.5s ease ${(i % 5) * 0.08}s`;
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity   = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -8% 0px' });

    animatedEls.forEach(el => revealObserver.observe(el));
});
