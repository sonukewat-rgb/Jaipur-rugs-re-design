document.addEventListener('DOMContentLoaded', () => {
    const swatches = document.querySelectorAll('.swatch');
    const rugPreview = document.getElementById('rugPreview');

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            const type = swatch.dataset.type;
            const value = swatch.dataset.value;

            // Update active state in group
            const parent = swatch.parentElement;
            parent.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            // Interactive Logic
            if (type === 'color') {
                if (value === 'pink') {
                    rugPreview.src = 'custom-rug-pink.jpg';
                    rugPreview.style.backgroundColor = 'transparent';
                } else {
                    const colorMap = {
                        'light-brown': '#d2b48c',
                        'green': '#98fb98'
                    };
                    rugPreview.src = ''; // Clear image to show background color
                    rugPreview.style.backgroundColor = colorMap[value];
                }
            }

            if (type === 'size') {
                const rugWrap = document.querySelector('.rug-overlay');
                if (value === '8round') {
                    rugWrap.style.borderRadius = '50%';
                    rugWrap.style.width = '50%';
                    rugWrap.style.height = '50%';
                } else if (value === '4x6') {
                    rugWrap.style.borderRadius = '0';
                    rugWrap.style.width = '35%';
                    rugWrap.style.height = '55%';
                } else {
                    rugWrap.style.borderRadius = '0';
                    rugWrap.style.width = '45%';
                    rugWrap.style.height = '65%';
                }
            }

            if (type === 'shape') {
                const rugWrap = document.querySelector('.rug-overlay');
                if (value === 'round') {
                    rugWrap.style.borderRadius = '50%';
                } else if (value === 'irregular') {
                    rugWrap.style.clipPath = 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)';
                } else {
                    rugWrap.style.borderRadius = '0';
                    rugWrap.style.clipPath = 'none';
                }
            }
        });
    });

    const closeBar = document.querySelector('.close-bar');
    if (closeBar) {
        closeBar.addEventListener('click', () => {
            document.querySelector('.top-bar').style.display = 'none';
        });
    }
});
