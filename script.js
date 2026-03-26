/* ============================================
   LOADER
============================================ */
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
            triggerReveal();
        }
    }, 1200);
});

document.body.style.overflow = 'hidden';

/* ============================================
   CUSTOM CURSOR
============================================ */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }
});

function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;

    if (cursorFollower) {
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
    }

    requestAnimationFrame(animateFollower);
}
animateFollower();

const hoverTargets = document.querySelectorAll('a, button, .portfolio-card, .service-card, .filter-btn, .tool-item');
hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor && cursor.classList.add('hovering');
        cursorFollower && cursorFollower.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
        cursor && cursor.classList.remove('hovering');
        cursorFollower && cursorFollower.classList.remove('hovering');
    });
});

/* ============================================
   NAVBAR
============================================ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    updateActiveNav();
    handleScrollTop();
});

function updateActiveNav() {
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   HAMBURGER MENU
============================================ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* ============================================
   SMOOTH SCROLL
============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = navbar ? navbar.offsetHeight : 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

/* ============================================
   REVEAL ON SCROLL
============================================ */
function triggerReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    animateSkills(entry.target);
                    animateStats(entry.target);
                }, i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(el => observer.observe(el));
}

/* ============================================
   SKILL BARS
============================================ */
function animateSkills(container) {
    const fills = container.querySelectorAll ? container.querySelectorAll('.skill-fill') : [];
    if (fills.length) {
        fills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            if (width) {
                setTimeout(() => {
                    fill.style.width = width + '%';
                }, 300);
            }
        });
    }

    // Also check parent sections
    if (container.classList && container.classList.contains('visible')) {
        const skillFills = document.querySelectorAll('.skill-fill');
        skillFills.forEach(fill => {
            if (fill.style.width === '') {
                const parent = fill.closest('.reveal');
                if (parent && parent.classList.contains('visible')) {
                    const width = fill.getAttribute('data-width');
                    if (width) fill.style.width = width + '%';
                }
            }
        });
    }
}

/* ============================================
   COUNTER ANIMATION
============================================ */
function animateStats(container) {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        if (stat.dataset.animated) return;
        const rect = stat.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (inView) {
            stat.dataset.animated = 'true';
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 1500;
            const startTime = performance.now();

            function updateCount(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                stat.textContent = Math.round(eased * target);
                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                }
            }
            requestAnimationFrame(updateCount);
        }
    });
}

/* ============================================
   PORTFOLIO FILTER
============================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                item.classList.remove('hidden');
                item.style.animation = 'none';
                item.offsetHeight;
                item.style.animation = 'fadeIn 0.4s ease forwards';
            } else {
                item.classList.add('hidden');
            }
        });

        // Adjust grid after filtering
        const grid = document.getElementById('portfolioGrid');
        if (grid && filter !== 'all') {
            portfolioItems.forEach(item => {
                if (!item.classList.contains('hidden')) {
                    item.classList.remove('large');
                }
            });
        } else if (grid && filter === 'all') {
            // Restore large class
            const largeItems = [1, 4]; // indices of large items (0-based)
            portfolioItems.forEach((item, index) => {
                if (largeItems.includes(index)) {
                    item.classList.add('large');
                }
            });
        }
    });
});

/* ============================================
   CONTACT FORM
============================================ */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalContent = btn.innerHTML;

        btn.innerHTML = '<span>Enviando...</span>';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.disabled = false;
            btn.style.opacity = '';

            if (formSuccess) {
                formSuccess.classList.add('show');
                setTimeout(() => formSuccess.classList.remove('show'), 5000);
            }

            contactForm.reset();
        }, 1800);
    });
}

/* ============================================
   SCROLL TO TOP
============================================ */
const scrollTopBtn = document.getElementById('scrollTop');

function handleScrollTop() {
    if (scrollTopBtn) {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
}

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================
   INIT STATS ON SCROLL
============================================ */
window.addEventListener('scroll', () => {
    animateStats();
});
