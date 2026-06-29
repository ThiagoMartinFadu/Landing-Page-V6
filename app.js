document.addEventListener('DOMContentLoaded', () => {

    // ══════════════════════════════════════════
    // 1. SCROLL REVEAL — Intersection Observer
    // ══════════════════════════════════════════
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObserver.observe(el));

    // ══════════════════════════════════════════
    // 2. HEADER — scroll state
    // ══════════════════════════════════════════
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ══════════════════════════════════════════
    // 3. AUTO-PLAY CAROUSEL
    // ══════════════════════════════════════════
    const slides = document.querySelectorAll('.carousel-slide');
    const dots   = document.querySelectorAll('.carousel-dot');
    let current  = 0;
    let timer;

    function goTo(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function startTimer() {
        clearInterval(timer);
        timer = setInterval(() => goTo(current + 1), 5500);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goTo(parseInt(dot.dataset.index));
            startTimer();
        });
    });

    // Arrow buttons
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => { goTo(current - 1); startTimer(); });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => { goTo(current + 1); startTimer(); });
    }

    if (slides.length > 0) {
        goTo(0);
        startTimer();
    }

    // ══════════════════════════════════════════
    // 4. FAQ ACCORDION
    // ══════════════════════════════════════════
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const q = item.querySelector('.faq-q');
        const a = item.querySelector('.faq-a');

        q.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // Close all
            faqItems.forEach(i => {
                i.classList.remove('active');
                const ans = i.querySelector('.faq-a');
                if (ans) ans.style.maxHeight = null;
            });

            // Open clicked if it was closed
            if (!isOpen) {
                item.classList.add('active');
                a.style.maxHeight = a.scrollHeight + 'px';
            }

            if (window.lucide) window.lucide.createIcons();
        });
    });

    // ══════════════════════════════════════════
    // 5. INTERACTIVE RADIAL GLOW (SPOTLIGHT)
    // ══════════════════════════════════════════
    const interactiveCards = document.querySelectorAll('.compromiso-item, .module-row, .accesorio-card, .faq-item');
    interactiveCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ══════════════════════════════════════════
    // 6. INTERACTIVE DIAGRAM LABELS (BUTTONS)
    // ══════════════════════════════════════════
    const labels = document.querySelectorAll('.interactive-label');
    labels.forEach(label => {
        label.addEventListener('click', (e) => {
            const isClickable = e.target.closest('.part-btn-wrap') || e.target.closest('.part-num');
            if (isClickable) {
                const isActive = label.classList.contains('active');
                
                // Close all other labels
                labels.forEach(l => {
                    if (l !== label) l.classList.remove('active');
                });
                
                // Toggle active state
                label.classList.toggle('active', !isActive);
            }
        });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.interactive-label')) {
            labels.forEach(l => l.classList.remove('active'));
        }
    });

    // ══════════════════════════════════════════
    // 7. CARD FLIP — Wacaco Ecosystem Cards
    // ══════════════════════════════════════════
    const accesorioCards = document.querySelectorAll('.accesorio-card');
    accesorioCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

});
