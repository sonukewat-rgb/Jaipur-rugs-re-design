document.addEventListener('DOMContentLoaded', () => {

    // ── Reusable slider initialiser ──────────────────────────
    function initSlider(container) {
        if (!container) return;
        const slides  = container.querySelectorAll('.slide, .shop-slide');
        const dots    = container.querySelectorAll('.dot');
        const prevBtn = container.querySelector('.slider-arrow.prev');
        const nextBtn = container.querySelector('.slider-arrow.next');

        if (!slides.length || !prevBtn || !nextBtn) return;

        let current = 0;

        function show(index) {
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            slides[index].classList.add('active');
            if (dots[index]) dots[index].classList.add('active');
        }

        nextBtn.addEventListener('click', () => { current = (current + 1) % slides.length; show(current); });
        prevBtn.addEventListener('click', () => { current = (current - 1 + slides.length) % slides.length; show(current); });
        dots.forEach((dot, i) => dot.addEventListener('click', () => { current = i; show(current); }));

        // Auto-advance every 5 s
        setInterval(() => { current = (current + 1) % slides.length; show(current); }, 5000);
    }

    // Initialise every slider on the page
    document.querySelectorAll('.hero-slider, .shop-hero').forEach(initSlider);

    // ── Shop Category Carousel Logic ────────────────────────
    function initCategoryCarousel() {
        const wrappers = document.querySelectorAll('.category-carousel-wrapper');
        
        wrappers.forEach(wrapper => {
            const grid = wrapper.querySelector('.category-grid');
            const prev = wrapper.querySelector('.carousel-arrow.prev');
            const next = wrapper.querySelector('.carousel-arrow.next');
            
            if (!grid || !prev || !next) return;

            next.addEventListener('click', () => {
                grid.scrollBy({ left: 300, behavior: 'smooth' });
            });

            prev.addEventListener('click', () => {
                grid.scrollBy({ left: -300, behavior: 'smooth' });
            });

            // Hide/show arrows based on scroll position
            grid.addEventListener('scroll', () => {
                const maxScroll = grid.scrollWidth - grid.clientWidth;
                prev.style.opacity = grid.scrollLeft > 10 ? '1' : '0.3';
                next.style.opacity = grid.scrollLeft < maxScroll - 10 ? '1' : '0.3';
            });
        });
    }

    initCategoryCarousel();

    // Reviews Slider Logic
    const revTrack = document.getElementById('revTrack');
    const revPrev = document.getElementById('revPrev');
    const revNext = document.getElementById('revNext');
    let reviewIndex = 0;
    
    if (revTrack && revPrev && revNext) {
        const totalReviews = revTrack.children.length;
        // Since we display 3 items at a time, max scrolls is totalReviews - 3
        const maxIndex = Math.max(0, totalReviews - 3);
        
        function updateReviewSlider() {
            if (totalReviews > 0) {
                const itemWidth = revTrack.children[0].offsetWidth;
                const gap = 30; // Fixed gap matching CSS layout
                revTrack.style.transform = `translateX(-${reviewIndex * (itemWidth + gap)}px)`;
            }
        }
        
        revNext.addEventListener('click', () => {
            if (reviewIndex < maxIndex) {
                reviewIndex++;
                updateReviewSlider();
            }
        });
        
        revPrev.addEventListener('click', () => {
            if (reviewIndex > 0) {
                reviewIndex--;
                updateReviewSlider();
            }
        });
        
        window.addEventListener('resize', updateReviewSlider);
    }
    // Entry Animations using Intersection Observer
    const animatedElements = document.querySelectorAll('.style-card, .section-header, .mood-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const entryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                entryObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        entryObserver.observe(el);
    });

    // Helper for entry animation
    document.addEventListener('animation-in', (e) => {
        // Custom logic if needed
    });

    // Inject class for animation via JS for simplicity or use CSS
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    // Announcement Bar Close
    const closeBtn = document.querySelector('.close-btn');
    const announcementBar = document.querySelector('.announcement-bar');
    const mainHeader = document.querySelector('.main-header');
    
    if (closeBtn && announcementBar) {
        closeBtn.addEventListener('click', () => {
            announcementBar.style.display = 'none';
            if (mainHeader) {
                mainHeader.style.top = '0';
            }
        });
    }
});
