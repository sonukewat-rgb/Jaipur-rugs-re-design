document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion - Updated for .active class
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-toggle').textContent = '+';
            });

            if (!isOpen) {
                item.classList.add('active');
                header.querySelector('.faq-toggle').textContent = '-';
            }
        });
    });

    // Cost Calculator Logic
    const widthInput = document.getElementById('width');
    const heightInput = document.getElementById('height');
    const purchaseToggle = document.getElementById('purchaseToggle');
    const materialSelect = document.getElementById('material');
    const totalPriceDisplay = document.getElementById('totalPrice');
    const priceContainer = document.querySelector('.result-price');

    function calculateCost() {
        const width = parseFloat(widthInput.value) || 0;
        const height = parseFloat(heightInput.value) || 0;
        const isFromJaipur = purchaseToggle.checked;
        const material = materialSelect.value;

        if (width === 0 || height === 0 || !material) {
            totalPriceDisplay.textContent = 'XXXX';
            priceContainer.classList.remove('active');
            return;
        }

        let baseRate = isFromJaipur ? 60 : 100; 
        
        const materialFactors = {
            'wool': 1.0,
            'silk': 1.8,
            'viscose': 1.3,
            'cotton': 1.0
        };

        const factor = materialFactors[material] || 1.0;
        const total = Math.round(width * height * baseRate * factor);

        totalPriceDisplay.textContent = total.toLocaleString();
        priceContainer.classList.add('active');
    }

    [widthInput, heightInput, purchaseToggle, materialSelect].forEach(el => {
        el.addEventListener('input', calculateCost);
    });

    // Before/After Slider Interaction
    const sliderContainer = document.querySelector('.comparison-slider');
    const afterWrap = document.querySelector('.after-img-wrap');
    const handle = document.querySelector('.slider-handle');

    if (sliderContainer && afterWrap && handle) {
        const moveSlider = (e) => {
            let x;
            if (e.type === 'touchstart') {
                x = e.touches[0].clientX - sliderContainer.getBoundingClientRect().left;
            } else {
                x = e.clientX - sliderContainer.getBoundingClientRect().left;
            }
            
            const containerWidth = sliderContainer.offsetWidth;
            let percent = (x / containerWidth) * 100;
            
            // Constrain
            if (percent < 0) percent = 0;
            if (percent > 100) percent = 100;
            
            afterWrap.style.width = percent + '%';
            handle.style.left = percent + '%';
        };

        sliderContainer.addEventListener('mousemove', moveSlider);
        sliderContainer.addEventListener('touchmove', moveSlider);
    }

    // Hero Slider Feedback
    const heroArrows = document.querySelectorAll('.slider-arrow');
    const heroDots = document.querySelectorAll('.dot');
    
    heroArrows.forEach(arrow => {
        arrow.addEventListener('click', () => {
            arrow.style.transform = 'translateY(-50%) scale(0.9)';
            setTimeout(() => arrow.style.transform = 'translateY(-50%) scale(1)', 100);
        });
    });

    heroDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            heroDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
        });
    });
});
