// ==============================
// Flight Page Interactive Features
// ==============================

// 1. Highlight card on hover (add shadow & scale)
const flightCards = document.querySelectorAll('.flight-card');
flightCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform += ' scale(1.03)';
        card.style.filter = 'brightness(1.05) drop-shadow(0 10px 15px rgba(0,0,0,0.3))';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = card.style.transform.replace(' scale(1.03)', '');
        card.style.filter = '';
    });
});

// 2. Toggle cabin info visibility on click
flightCards.forEach(card => {
    const cabin = card.querySelector('.cabin');
    cabin.style.cursor = 'pointer';
    cabin.addEventListener('click', () => {
        cabin.classList.toggle('show-cabin');
        if (cabin.classList.contains('show-cabin')) {
            cabin.style.fontWeight = '700';
            cabin.style.color = '#d4af37'; // golden highlight
        } else {
            cabin.style.fontWeight = '';
            cabin.style.color = '';
        }
    });
});

// 3. Scroll to card on click (simulate smooth scroll)
flightCards.forEach(card => {
    card.addEventListener('dblclick', () => {
        card.scrollIntoView({behavior: "smooth", block: "center"});
    });
});

// 4. Highlight departure and arrival dots on hover
const departures = document.querySelectorAll('.departure');
const arrivals = document.querySelectorAll('.arrival');
departures.forEach(dep => {
    dep.addEventListener('mouseenter', () => dep.style.fontWeight = '700');
    dep.addEventListener('mouseleave', () => dep.style.fontWeight = '');
});
arrivals.forEach(arr => {
    arr.addEventListener('mouseenter', () => arr.style.fontWeight = '700');
    arr.addEventListener('mouseleave', () => arr.style.fontWeight = '');
});

// 5. Animate video iframe on hover
const videoFrame = document.querySelector('.video-container iframe');
if(videoFrame) {
    videoFrame.addEventListener('mouseenter', () => {
        videoFrame.style.transform = 'rotate(0deg) scale(1.02)';
        videoFrame.style.filter = 'brightness(1.1) contrast(1.15)';
    });
    videoFrame.addEventListener('mouseleave', () => {
        videoFrame.style.transform = '';
        videoFrame.style.filter = '';
    });
}

// 6. Price tooltip on hover
const prices = document.querySelectorAll('.price');
prices.forEach(price => {
    price.title = "Click to see more offers!";
    price.addEventListener('click', () => alert(`Current price: ${price.textContent}`));
});

// 7. Filter flights by duration (example: less than 1h40m)
const filterBtn = document.createElement('button');
filterBtn.textContent = 'Show Short Flights (<1h40m)';
filterBtn.style.margin = '20px 0';
filterBtn.onclick = () => {
    flightCards.forEach(card => {
        const durationText = card.querySelector('.duration').textContent;
        const match = durationText.match(/(\d+)h (\d+)m/);
        if(match) {
            const hours = parseInt(match[1]);
            const mins = parseInt(match[2]);
            const totalMins = hours*60 + mins;
            card.style.display = totalMins < 100 ? 'flex' : 'none';
        }
    });
};
document.body.insertBefore(filterBtn, document.querySelector('.flights-list'));

// 8. Reset filter button
const resetBtn = document.createElement('button');
resetBtn.textContent = 'Reset Filter';
resetBtn.style.margin = '0 0 20px 10px';
resetBtn.onclick = () => flightCards.forEach(card => card.style.display = 'flex');
document.body.insertBefore(resetBtn, document.querySelector('.flights-list'));

// 9. Toggle price highlight
prices.forEach(price => {
    price.style.cursor = 'pointer';
    price.addEventListener('mouseenter', () => price.style.color = '#fff');
    price.addEventListener('mouseleave', () => price.style.color = '#d4af37');
});

// 10. Keyboard navigation: arrow keys scroll between cards
let currentIndex = 0;
document.addEventListener('keydown', e => {
    if(e.key === 'ArrowDown') {
        currentIndex = Math.min(currentIndex + 1, flightCards.length-1);
        flightCards[currentIndex].scrollIntoView({behavior:"smooth", block:"center"});
    } else if(e.key === 'ArrowUp') {
        currentIndex = Math.max(currentIndex - 1, 0);
        flightCards[currentIndex].scrollIntoView({behavior:"smooth", block:"center"});
    }
});
