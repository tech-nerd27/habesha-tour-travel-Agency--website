/* ===== Lightweight 5 Vibrant Features ===== */

/* 1. Scroll-to-top button */
let scrollBtn = document.createElement('button');
scrollBtn.textContent = '↑ Top';
scrollBtn.className = 'scroll-top-btn';
document.body.appendChild(scrollBtn);
scrollBtn.style.cssText = `
    position: fixed; bottom: 30px; right: 30px; padding: 10px 15px;
    background-color: #8b5e3c; color: #f5f1ec; border: none;
    border-radius: 8px; cursor: pointer; display: none; font-weight: bold;
`;
scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
window.addEventListener('scroll', () => {
    scrollBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
});

/* 2. Image hover glow */
document.querySelectorAll('.hotel-img').forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.style.boxShadow = '0 0 25px #d4af37'; /* gold glow */
        img.style.transform = 'scale(1.02)';
        img.style.transition = 'all 0.3s ease';
    });
    img.addEventListener('mouseleave', () => {
        img.style.boxShadow = 'none';
        img.style.transform = 'scale(1)';
    });
});

/* 3. Highlight hotel card on hover */
document.querySelectorAll('.hotel-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.borderColor = '#d4af37'; /* gold border */
        card.style.transition = 'border-color 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.borderColor = '#8b5e3c'; /* original brown */
    });
});

/* 4. Animate horizontal rules on scroll */
const hrs = document.querySelectorAll('hr');
window.addEventListener('scroll', () => {
    hrs.forEach(hr => {
        const rect = hr.getBoundingClientRect();
        if(rect.top < window.innerHeight) {
            hr.style.width = '100%';
            hr.style.transition = 'width 1s ease';
        }
    });
});

/* 5. Footer with dynamic timestamp */
let footer = document.createElement('footer');
footer.textContent = `Last Updated: ${new Date().toLocaleString()}`;
footer.style.cssText = 'text-align:center; margin:40px 0; color:#8b5e3c;';
document.body.appendChild(footer);
