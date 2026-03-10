

document.addEventListener('DOMContentLoaded', () => {

    // 1. DYNAMIC GOLDEN GLOW TRACKER
    // Creates a subtle golden "torch" light that follows the mouse across media cards.
    const mediaCards = document.querySelectorAll('.media-card');
    mediaCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(212, 175, 55, 0.15) 0%, #ffffff 70%)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.background = '#ffffff';
        });
    });

    const certImages = document.querySelectorAll('.image-container img');
    certImages.forEach(img => {
        img.addEventListener('click', () => {
            const overlay = document.createElement('div');
            overlay.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(62,39,35,0.9); display:flex; align-items:center; justify-content:center; z-index:1000; cursor:zoom-out;";
            const fullImg = document.createElement('img');
            fullImg.src = img.src;
            fullImg.style = "max-width:90%; max-height:80%; border: 5px solid #d4af37;";
            overlay.appendChild(fullImg);
            document.body.appendChild(overlay);
            overlay.onclick = () => overlay.remove();
        });
    });

    // 3. READING PROGRESS INDICATOR
    // A thin golden bar at the top showing how much of the recognition page is read.
    const progressBar = document.createElement('div');
    progressBar.style = "position:fixed; top:0; left:0; height:4px; background:#d4af37; width:0%; z-index:1001; transition: width 0.1s;";
    document.body.appendChild(progressBar);
    window.onscroll = () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    };

    // 4. "VIBE" TAG SHUFFLE ANIMATION
    // Slightly jiggles the partnership vibe tags when they enter the viewport.
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = "jiggle 0.5s ease-in-out";
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.vibe-tag').forEach(tag => observer.observe(tag));

    // 5. COPY QUOTE TO CLIPBOARD
    // Clicking a notable quote automatically copies it to the clipboard with a "Copied!" toast.
    document.querySelectorAll('blockquote').forEach(quote => {
        quote.style.cursor = "pointer";
        quote.title = "Click to copy quote";
        quote.onclick = () => {
            navigator.clipboard.writeText(quote.innerText);
            const toast = document.createElement('span');
            toast.innerText = "Quote Copied!";
            toast.style = "position:fixed; bottom:20px; right:20px; background:#2e5a27; color:white; padding:10px; border-radius:5px;";
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2000);
        };
    });

    // 6. SCROLL-REVEAL FOR SECTIONS
    // Sections fade and slide up elegantly as the user scrolls down.
    const sections = document.querySelectorAll('section, .media-card, .partnership-box');
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });
    sections.forEach(s => {
        s.style.opacity = "0";
        s.style.transform = "translateY(30px)";
        s.style.transition = "all 0.8s ease-out";
        revealOnScroll.observe(s);
    });

    // 7. DYNAMIC EST TIME GREETING
    // Adds a custom greeting based on Ethiopian Local Time near the header.
    const addGreeting = () => {
        const etTime = new Date().toLocaleString("en-US", {timeZone: "Africa/Addis_Ababa"});
        const hour = new Date(etTime).getHours();
        const header = document.querySelector('h1');
        const greeting = document.createElement('p');
        greeting.style = "font-size: 0.8rem; color: #c5a028; text-transform: uppercase; margin-top: -10px;";
        greeting.innerText = hour < 12 ? "Good Morning from Ethiopia" : "Greetings from the Heart of Africa";
        header.parentNode.insertBefore(greeting, header.nextSibling);
    };
    addGreeting();

    // 8. IMAGE HOVER HINT
    // When hovering over the minimized images, show a "Click to Expand" tooltip.
    certImages.forEach(img => {
        img.addEventListener('mouseenter', () => {
            const hint = document.createElement('div');
            hint.id = "img-hint";
            hint.innerText = "View Certificate";
            hint.style = "position:absolute; background:#3e2723; color:#e5d39a; padding:5px; font-size:10px; border-radius:3px;";
            document.body.appendChild(hint);
            img.onmousemove = (e) => {
                hint.style.left = e.pageX + 10 + 'px';
                hint.style.top = e.pageY + 10 + 'px';
            };
        });
        img.addEventListener('mouseleave', () => {
            const hint = document.getElementById('img-hint');
            if(hint) hint.remove();
        });
    });

    // 9. LINK "MAGNETIC" EFFECT
    // Links pull slightly toward the mouse when nearby.
    const links = document.querySelectorAll('.feature-link');
    links.forEach(link => {
        link.addEventListener('mousemove', (e) => {
            const pos = link.getBoundingClientRect();
            const x = e.clientX - pos.left - pos.width / 2;
            const y = e.clientY - pos.top - pos.height / 2;
            link.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = `translate(0px, 0px)`;
        });
    });

    // 10. SMOOTH ANCHOR NAVIGATION (Internal)
    // Ensures any internal navigation is silky smooth for the luxury experience.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});