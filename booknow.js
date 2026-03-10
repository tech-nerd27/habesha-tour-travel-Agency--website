// ===== 1 & 2: Highlight date & disable past dates =====
const dateInputs = document.querySelectorAll('input[type="date"]');
const today = new Date().toISOString().split('T')[0];

dateInputs.forEach(input => {
    input.setAttribute('min', today); // Disable past dates

    input.addEventListener('change', () => {
        input.style.borderColor = '#DAA520'; // Highlight selected date in golden
    });
});

// ===== 3: Toggle Reserved Badge =====
const detailsElements = document.querySelectorAll('details');
detailsElements.forEach(detail => {
    detail.addEventListener('toggle', () => {
        const reserved = detail.querySelector('.reserved');
        if (detail.open && reserved) {
            reserved.style.backgroundColor = '#C0C0C0'; // Silver background
            reserved.style.color = '#4B2E2E';
        }
    });
});

// ===== 4: Confirm Payment Method =====
const buttons = document.querySelectorAll('.booking-actions button');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert(`You selected ${btn.textContent} as payment method`);
    });
});

// ===== 5: Scroll-to-Top Button =====
const scrollBtn = document.createElement('button');
scrollBtn.textContent = '↑ Top';
scrollBtn.classList.add('scroll-top');
document.body.appendChild(scrollBtn);

scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        scrollBtn.style.display = 'block';
    } else {
        scrollBtn.style.display = 'none';
    }
});

// ===== 6: Fade-in Packages on Scroll =====
const packages = document.querySelectorAll('.package-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

packages.forEach(pkg => {
    pkg.style.opacity = 0;
    pkg.style.transform = 'translateY(50px)';
    pkg.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(pkg);
});
