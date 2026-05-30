/* ═══════════════════════════════════════════════════════
   AI Engineer Career Roadmap — Interactive Logic
   Scroll animations, counters, nav, tabs, progress bars
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initNavigation();
    initCounterAnimation();
    initScrollAnimations();
    initProbabilityBars();
    initWeightBars();
    initMilestoneBars();
    initScheduleTabs();
    initPhaseAnimations();
});

/* ─── Scroll Progress Bar ─── */
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    });
}

/* ─── Navigation ─── */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });

    // Scrolled state
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Active section highlighting
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -70% 0px',
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('data-section') === id);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => navObserver.observe(section));
}

/* ─── Animated Counters ─── */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, target);
                });
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

/* ─── Scroll Animations ─── */
function initScrollAnimations() {
    const animElements = document.querySelectorAll(
        '.card, .priority-card, .project-card, .milestone-card, .tier-card, ' +
        '.ignore-card, .dash-card, .cmd-card, .insight-box, .tool-group, ' +
        '.ap-item, .burnout-rule, .truth-item, .action-step'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animations slightly
                const delay = Math.min(index * 30, 300);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    animElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(16px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

// Add visible class style
const style = document.createElement('style');
style.textContent = `
    .card.visible, .priority-card.visible, .project-card.visible,
    .milestone-card.visible, .tier-card.visible, .ignore-card.visible,
    .dash-card.visible, .cmd-card.visible, .insight-box.visible,
    .tool-group.visible, .ap-item.visible, .burnout-rule.visible,
    .truth-item.visible, .action-step.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

/* ─── Probability Bars ─── */
function initProbabilityBars() {
    const probBars = document.querySelectorAll('.prob-bar');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                setTimeout(() => {
                    entry.target.style.width = `${width}%`;
                }, 200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    probBars.forEach(bar => observer.observe(bar));
}

/* ─── Weight Bars (Recruiter Section) ─── */
function initWeightBars() {
    const weightBars = document.querySelectorAll('.weight-bar');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                // Scale to percentage of max (25%)
                const scaledWidth = (width / 25) * 100;
                setTimeout(() => {
                    entry.target.style.width = `${scaledWidth}%`;
                }, 100 + index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    weightBars.forEach(bar => observer.observe(bar));
}

/* ─── Milestone Bars ─── */
function initMilestoneBars() {
    const mBars = document.querySelectorAll('.m-bar');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                setTimeout(() => {
                    entry.target.style.width = `${width}%`;
                }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    mBars.forEach(bar => observer.observe(bar));
}

/* ─── Schedule Tabs ─── */
function initScheduleTabs() {
    const tabs = document.querySelectorAll('.sched-tab');
    const panels = document.querySelectorAll('.schedule-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update active panel
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `tab-${targetTab}`) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

/* ─── Phase Card Animations ─── */
function initPhaseAnimations() {
    const phaseCards = document.querySelectorAll('.phase-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    phaseCards.forEach(card => observer.observe(card));
}

/* ─── Smooth scroll for anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offset = 70; // navbar height
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
