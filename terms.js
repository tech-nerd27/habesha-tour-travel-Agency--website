// 1. Feature: Reading Progress Bar
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 5px; 
    background: #d4af37; width: 0%; z-index: 9999;
    transition: width 0.1s ease-out;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
});

// 2. Feature: Section Auto-Highlight on Scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    sections.forEach(section => {
        section.style.transition = "border-color 0.5s";
        if (section.getAttribute('id') === current) {
            section.style.borderLeft = "5px solid #d4af37";
        } else {
            section.style.borderLeft = "5px solid transparent";
        }
    });
});

// 3. Feature: Print Professional Copy
function addPrintButton() {
    const btn = document.createElement('button');
    btn.innerHTML = "🖨️ Print Terms for Records";
    btn.style.cssText = `
        display: block; margin: 20px auto; padding: 10px 20px;
        background: #3d2b1f; color: #d4af37; border: 1px solid #d4af37;
        border-radius: 5px; cursor: pointer; font-weight: bold;
    `;
    btn.onclick = () => window.print();
    document.querySelector('main').appendChild(btn);
}
addPrintButton();

// 4. Feature: "Scroll to Bottom" Acceptance Logic
const footer = document.querySelector('footer');
const acceptBtn = document.createElement('button');
acceptBtn.innerHTML = "I Have Read & Agree to Terms";
acceptBtn.disabled = true;
acceptBtn.style.cssText = `
    display: block; margin: 20px auto; padding: 15px 30px;
    background: #cccccc; color: #666; border: none;
    border-radius: 30px; cursor: not-allowed; font-size: 1.1rem;
    transition: all 0.5s ease;
`;

document.querySelector('main').appendChild(acceptBtn);

window.addEventListener('scroll', () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        acceptBtn.disabled = false;
        acceptBtn.style.background = "#d4af37";
        acceptBtn.style.color = "#3d2b1f";
        acceptBtn.style.cursor = "pointer";
        acceptBtn.style.boxShadow = "0 5px 15px rgba(212, 175, 55, 0.4)";
    }
});

// 5. Feature: Legal Keyword Highlighting (Auto-Discovery)
const keywords = ["Refund", "Penalty", "USD", "ETB", "Liability", "Visa"];
const mainText = document.querySelector('main');

keywords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    mainText.innerHTML = mainText.innerHTML.replace(regex, `<span class="legal-gold">${word}</span>`);
});

// Apply style to highlighted keywords
const style = document.createElement('style');
style.innerHTML = `
    .legal-gold { 
        color: #3d2b1f; 
        font-weight: bold; 
        border-bottom: 1px dashed #d4af37; 
        cursor: help;
    }
`;
document.head.appendChild(style);

console.log("Habesha Legal Engine Initialized.");