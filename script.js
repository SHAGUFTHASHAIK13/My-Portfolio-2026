/* ==========================================================================
   Shaik Shaguftha — Interactive Portfolio Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initTheme();
    initScrollReveal();
    initStatsCounter();
    initLiveClock();
    initGlassMouseTracking();
    initCVOverlay();
});

// ==========================================================================
// 1. Preloader Logic
// ==========================================================================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloader-bar');
    const pct = document.getElementById('preloader-pct');
    const status = document.getElementById('preloader-status');
    
    if (!preloader) return;
    
    const statuses = [
        'INITIALIZING SYSTEMS',
        'LOADING GRAPHICS ENGINE',
        'COMPILING DESIGN TOKENS',
        'STRUCTURING SCHEMAS',
        'ESTABLISHING CONNECTIONS',
        'READY'
    ];
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 4;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            fill.style.width = '100%';
            pct.textContent = '100%';
            status.textContent = 'SYSTEMS ONLINE';
            
            setTimeout(() => {
                preloader.classList.add('exit');
            }, 500);
        } else {
            fill.style.width = `${progress}%`;
            pct.textContent = `${progress}%`;
            
            // Cycle through statuses based on progress
            const index = Math.min(Math.floor((progress / 100) * statuses.length), statuses.length - 1);
            status.textContent = statuses[index];
        }
    }, 80);
}

// ==========================================================================
// 2. Light / Dark Theme Management
// ==========================================================================
let currentTheme = 'light';
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const sunIcon = document.getElementById('icon-sun');
    const moonIcon = document.getElementById('icon-moon');
    
    // Set default theme to LIGHT as requested by user
    htmlEl.classList.remove('dark');
    currentTheme = 'light';
    
    if (sunIcon && moonIcon) {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (htmlEl.classList.contains('dark')) {
                htmlEl.classList.remove('dark');
                currentTheme = 'light';
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
            } else {
                htmlEl.classList.add('dark');
                currentTheme = 'dark';
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
            }
            
            // Dispatch custom event for ThreeJS background to update colors
            window.dispatchEvent(new CustomEvent('themechanged', { detail: { theme: currentTheme } }));
        });
    }
}



// ==========================================================================
// 5. Scroll-triggered Reveal Animations
// ==========================================================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Add scroll shrink style change to navigation
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// ==========================================================================
// 6. Easing Numeric Statistics Counters
// ==========================================================================
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            const isCGPA = el.getAttribute('data-is-cgpa') === 'true';
            
            let current = 0;
            const duration = 1500; // ms
            const startTime = performance.now();
            
            function tick(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Cubic easing out function
                const easeOut = 1 - Math.pow(1 - progress, 3);
                current = easeOut * target;
                
                const displayNum = isCGPA ? (current / 100).toFixed(2) : Math.floor(current);
                const suffixHTML = suffix ? `<span class="text-xs md:text-sm font-mono font-medium text-slate-400 dark:text-slate-500 ml-0.5">${suffix}</span>` : '';
                
                el.innerHTML = prefix + displayNum + suffixHTML;
                
                if (progress < 1) {
                    requestAnimationFrame(tick);
                }
            }
            
            requestAnimationFrame(tick);
            countObserver.unobserve(el);
        });
    }, {
        threshold: 0.5
    });
    
    statNumbers.forEach(el => countObserver.observe(el));
}

// ==========================================================================
// 7. Ticking Local Clock
// ==========================================================================
function initLiveClock() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;
    
    function update() {
        const now = new Date();
        const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
        const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
        clockEl.textContent = `IST ${timeString}`;
    }
    
    setInterval(update, 1000);
    update();
}

// ==========================================================================
// 8. Glassmorphism Hover Spotlight Coordinates
// ==========================================================================
function initGlassMouseTracking() {
    const panels = document.querySelectorAll('.glass-panel');
    
    panels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            panel.style.setProperty('--mouse-x', `${x}px`);
            panel.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// ==========================================================================
// 9. CV Overlay Toggle System
// ==========================================================================
function initCVOverlay() {
    const overlay = document.getElementById('cv-overlay');
    const openBtn = document.getElementById('cv-open-btn');
    const closeBtn = document.getElementById('cv-close-btn');
    const backdrop = document.getElementById('cv-overlay-backdrop');
    const downloadBtn = document.getElementById('cv-download-btn');
    
    if (!overlay) return;
    
    const openModal = () => {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    };
    
    const closeModal = () => {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    };
    
    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.href = 'Shaik_Shaguftha_CV.pdf';
            link.download = 'Shaik_Shaguftha_CV.pdf';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
    
    // Handle escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            closeModal();
        }
    });
}
