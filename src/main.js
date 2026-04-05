// Set the date we're counting down to
// Setting it to 30 days from now for demonstration
const countdownDate = new Date();
countdownDate.setDate(countdownDate.getDate() + 30);

function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate.getTime() - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

    if (distance < 0) {
        clearInterval(x);
        document.getElementById('countdown').innerHTML = "WE ARE LIVE!";
    }
}

// Initial call
updateCountdown();

// Update every second
const x = setInterval(updateCountdown, 1000);

// Add some interaction to the glass card
const glassCard = document.querySelector('.glass-card');
document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
    glassCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

document.addEventListener('mouseenter', () => {
    glassCard.style.transition = 'none';
});

document.addEventListener('mouseleave', () => {
    glassCard.style.transition = 'all 0.5s ease';
    glassCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
});

console.log('369AIventures Coming Soon page initialized.');
