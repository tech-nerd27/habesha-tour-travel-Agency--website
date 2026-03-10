// 1. Feature: Table of Contents Generator
const main = document.querySelector('main');
const tocContainer = document.createElement('div');
tocContainer.id = 'toc';
tocContainer.style.cssText = `
    position: fixed; left: 20px; top: 50%; transform: translateY(-50%);
    width: 200px; padding: 15px; background: white; border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1); border-left: 4px solid #d4af37;
    display: none; z-index: 100;
`;

const headings = document.querySelectorAll('h2');
let tocHtml = '<p style="font-weight:bold; color:#3d2b1f; margin-bottom:10px;">Quick Links</p>';
headings.forEach((h, i) => {
    const id = `section-${i}`;
    h.id = id;
    tocHtml += `<a href="#${id}" style="display:block; font-size:0.8rem; color:#5c4033; text-decoration:none; margin-bottom:8px; transition:0.3s;">${h.innerText}</a>`;
});
tocContainer.innerHTML = tocHtml;
document.body.appendChild(tocContainer);

// Show TOC only on larger screens
if (window.innerWidth > 1200) tocContainer.style.display = 'block';

// 2. Feature: Reading Time Estimator
const text = main.innerText;
const wpm = 200; // Words per minute
const words = text.trim().split(/\s+/).length;
const time = Math.ceil(words / wpm);
const timeBadge = document.createElement('div');
timeBadge.innerHTML = `⏱️ Estimated Reading Time: ${time} min`;
timeBadge.style.cssText = 'color:#d4af37; font-weight:bold; margin-bottom:20px;';
main.prepend(timeBadge);

// 3. Feature: Scroll-to-Top Button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.style.cssText = `
    position: fixed; bottom: 30px; right: 30px; width: 50px; height: 50px;
    background: #3d2b1f; color: #d4af37; border: 2px solid #d4af37;
    border-radius: 50%; cursor: pointer; display: none; font-size: 20px;
    transition: 0.3s; z-index: 1000;
`;
document.body.appendChild(scrollTopBtn);

window.onscroll = () => {
    if (window.scrollY > 400) scrollTopBtn.style.display = 'block';
    else scrollTopBtn.style.display = 'none';
};
scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// 4. Feature: Dark/Light Mode Toggle
const themeBtn = document.createElement('button');
themeBtn.innerHTML = '🌙';
themeBtn.style.cssText = 'position:fixed; top:20px; right:20px; background:none; border:1px solid #d4af37; cursor:pointer; padding:5px; border-radius:5px;';
document.body.appendChild(themeBtn);

themeBtn.onclick = () => {
    const isDark = document.body.style.backgroundColor === 'rgb(61, 43, 31)';
    document.body.style.backgroundColor = isDark ? '#fdfaf5' : '#3d2b1f';
    document.body.style.color = isDark ? '#3d2b1f' : '#fdfaf5';
    main.style.backgroundColor = isDark ? '#ffffff' : '#4d3627';
    themeBtn.innerHTML = isDark ? '🌙' : '☀️';
};

// 5. Feature: Section Entrance Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(20px)';
    s.style.transition = '0.6s all ease-out';
    observer.observe(s);
});

// 6. Feature: Double-Click to Copy Section
document.querySelectorAll('section p').forEach(p => {
    p.title = "Double-click to copy this statement";
    p.addEventListener('dblclick', () => {
        navigator.clipboard.writeText(p.innerText);
        const originalColor = p.style.color;
        p.style.color = '#d4af37';
        setTimeout(() => p.style.color = originalColor, 1000);
        alert("Statement copied to clipboard!");
    });
});

// 7. Feature: Smooth TOC Link Highlighting
document.querySelectorAll('#toc a').forEach(link => {
    link.addEventListener('mouseenter', () => link.style.paddingLeft = '10px');
    link.addEventListener('mouseleave', () => link.style.paddingLeft = '0px');
});

// 8. Feature: Session Time Tracker (Console)
const startTime = Date.now();
window.addEventListener('beforeunload', () => {
    const endTime = Date.now();
    const duration = Math.floor((endTime - startTime) / 1000);
    console.log(`User reviewed Privacy Policy for ${duration} seconds.`);
});