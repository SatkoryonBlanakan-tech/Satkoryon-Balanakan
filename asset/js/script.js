// Real-time clock update
function updateDateTime() {
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const dateString = `${dayName}, ${date} ${month} ${year}`;
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    const liveDate = document.getElementById('liveDate');
    const liveTime = document.getElementById('liveTime');
    const footerClock = document.getElementById('footerClock');
    
    if (liveDate) liveDate.textContent = dateString;
    if (liveTime) liveTime.textContent = timeString;
    if (footerClock) footerClock.textContent = `${dayName}, ${date} ${month} ${year} | ${timeString} WIB`;
}

setInterval(updateDateTime, 1000);
updateDateTime();

// Mouse glow effect
const glow = document.querySelector('.cursor-glow');
if (glow) {
    document.addEventListener('mousemove', (e) => {
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
}

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Scroll animation for elements
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elements to animate
const animateElements = [
    '.preview-card', '.value-item', '.visi-card', '.misi-card', 
    '.stat-box', '.leadership-card', '.structure-officer', '.unit-card',
    '.info-card', '.about-preview-grid', '.values-grid'
];

animateElements.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(25px)';
            el.style.transition = '0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
            observer.observe(el);
        }
    });
});

// Active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

