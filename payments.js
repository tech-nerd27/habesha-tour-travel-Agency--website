// 1. Currency Switcher Feature
const buttons = document.querySelectorAll('#currency-switcher button');
const priceElements = document.querySelectorAll('strong, p, li'); // Targets price-related text

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const isUSD = btn.textContent.includes('USD');
        
        // Logic to simulate price conversion
        document.querySelectorAll('.method p, .policy-box li').forEach(el => {
            if (isUSD) {
                el.innerHTML = el.innerHTML.replace('ETB', 'USD').replace('Birr', 'Dollars');
            } else {
                el.innerHTML = el.innerHTML.replace('USD', 'ETB').replace('Dollars', 'Birr');
            }
        });
        
        // Visual feedback for active button
        buttons.forEach(b => b.style.background = 'transparent');
        btn.style.background = '#d4af37';
        btn.style.color = '#3d2b1f';
    });
});

// 2. Scroll-Reveal Animation (Intersection Observer)
const observerOptions = { threshold: 0.1 };
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "all 0.8s ease-out";
    revealObserver.observe(section);
});

// 3. Click-to-Copy Bank Details
const bankDetails = document.querySelectorAll('.bank-details li');
bankDetails.forEach(item => {
    item.style.cursor = 'pointer';
    item.title = 'Click to copy account number';
    
    item.addEventListener('click', () => {
        const accountNumber = item.innerText.split(': ')[1];
        navigator.clipboard.writeText(accountNumber);
        
        // Temporary feedback
        const originalText = item.innerHTML;
        item.innerHTML = "✅ Copied to clipboard!";
        setTimeout(() => { item.innerHTML = originalText; }, 2000);
    });
});

// 4. Method Selection Highlight
const methods = document.querySelectorAll('.method');
methods.forEach(card => {
    card.addEventListener('click', () => {
        methods.forEach(c => c.style.borderColor = '#e0d5c1');
        card.style.borderColor = '#d4af37';
        card.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.4)';
    });
});

// 5. Active Navigation/Header Shrink on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '20px 10px';
        header.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
    } else {
        header.style.padding = '40px 20px';
        header.style.boxShadow = 'none';
    }
});

// 6. "Secure Processing" Simulation
const paymentImages = document.querySelectorAll('.method img');
paymentImages.forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.style.filter = 'grayscale(0%) brightness(1.1)';
    });
    img.addEventListener('mouseleave', () => {
        img.style.filter = 'grayscale(20%)';
    });
});

console.log("Habesha Tour & Travel Payment Script Loaded Successfully.");