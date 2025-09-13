const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    const isOpen = !mobileMenu.classList.contains('-translate-x-full');

    // Toggle menu visibility
    mobileMenu.classList.toggle('-translate-x-full', isOpen);
    mobileMenu.classList.toggle('translate-x-0', !isOpen);

    // Toggle overlay visibility
    overlay.classList.toggle('opacity-0', isOpen);
    overlay.classList.toggle('pointer-events-none', isOpen);
}

menuBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// New Arrivals
function openModal(src) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImage');
    modalImg.src = src;
    modal.classList.remove('opacity-0', 'pointer-events-none');
}
function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.add('opacity-0', 'pointer-events-none');
};

// Set countdown to 24 hours
const countdownDeadline = Date.now() + 24 * 60 * 60 * 10 * 1000;
const daysCount = document.getElementById('days');
const hoursCount = document.getElementById('hours');
const minsCount = document.getElementById('minutes');
const secsCount = document.getElementById('seconds');


function updateCountdown() {
    const now = Date.now();
    const diff = countdownDeadline - now;

    if (diff <= 0) {
        daysCount.textContent = '00';
        hoursCount.textContent = '00';
        minsCount.textContent = '00';
        secsCount.textContent = '00';
        clearInterval(timeInterval);

        return;
    }


    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);


    daysCount.textContent = String(days).padStart(2, '0');
    hoursCount.textContent = String(hours).padStart(2, '0');
    minsCount.textContent = String(minutes).padStart(2, '0');
    secsCount.textContent = String(seconds).padStart(2, '0');


}

const timeInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Javascript Toggle & Smooth Scroll
const btn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    btn.classList.toggle('hidden', window.scrollY < 300);
});
btn.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
);
