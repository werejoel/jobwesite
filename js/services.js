// JavaScript for Services Page
document.addEventListener('DOMContentLoaded', function() {
// Navbar scroll behavior
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
} else {
    navbar.classList.remove('scrolled');
}
});

// Active link highlighting
const currentLocation = window.location.pathname;
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
const linkPath = link.getAttribute('href');
if (currentLocation.includes(linkPath) && linkPath !== 'index.html') {
    link.classList.add('active');
} else if (currentLocation.endsWith('/') && linkPath === 'index.html') {
    link.classList.add('active');
}

// Add hover animation
link.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
});

link.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
});
});

// Enhanced smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
    if (this.getAttribute('href') !== '#') {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Get the navbar height for offset
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            
            window.scrollTo({
                top: targetElement.offsetTop - navbarHeight - 20,
                behavior: 'smooth'
            });
            
            // Update URL but don't scroll
            history.pushState(null, null, targetId);
        }
    }
});
});

// Service details toggle with enhanced animations
const toggleButtons = document.querySelectorAll('[data-bs-toggle="collapse"]');

toggleButtons.forEach(button => {
const targetId = button.getAttribute('href');
const target = document.querySelector(targetId);

button.addEventListener('click', function() {
    // Add subtle click effect
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 200);
});

// Bootstrap collapse event listeners
if (target) {
    target.addEventListener('show.bs.collapse', function() {
        // Change the icon when expanding
        const icon = button.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        }
        
        // Scroll to the service card with offset for navbar
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const serviceCard = button.closest('.service-card');
        
        if (serviceCard) {
            window.scrollTo({
                top: serviceCard.offsetTop - navbarHeight - 20,
                behavior: 'smooth'
            });
        }
    });
    
    target.addEventListener('hide.bs.collapse', function() {
        // Change the icon when collapsing
        const icon = button.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
}
});

// Enhanced scroll reveal animation for service cards
const revealElements = document.querySelectorAll('.service-card, .reveal');

function checkReveal() {
const windowHeight = window.innerHeight;
const revealPoint = 150;

revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    
    if (elementTop < windowHeight - revealPoint) {
        element.classList.add('animate__fadeInUp');
        
        // Add staggered animation to child elements
        const children = element.querySelectorAll('.animate-stagger');
        if (children.length > 0) {
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.classList.add('animate__fadeInUp');
                }, 100 * index);
            });
        }
    }
});
}

// Check on load
checkReveal();

// Check on scroll
window.addEventListener('scroll', checkReveal);

// Add scroll effect to all elements with scroll-fade-in class
const scrollFadeElements = document.querySelectorAll('.scroll-fade-in');

function checkScrollFade() {
scrollFadeElements.forEach(element => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (elementPosition < screenPosition) {
        element.classList.add('visible');
    }
});
}

// Check on load
checkScrollFade();

// Check on scroll
window.addEventListener('scroll', checkScrollFade);

// Animate numbers (for statistics sections)
const numberElements = document.querySelectorAll('.animate-number');

function animateNumbers() {
numberElements.forEach(element => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (elementPosition < screenPosition && !element.classList.contains('animated')) {
        element.classList.add('animated');
        
        const finalValue = parseInt(element.getAttribute('data-value'));
        const duration = 2000; // 2 seconds
        const startTime = performance.now();
        
        function updateNumber(currentTime) {
            const elapsedTime = currentTime - startTime;
            
            if (elapsedTime < duration) {
                const progress = elapsedTime / duration;
                const currentValue = Math.floor(progress * finalValue);
                element.textContent = currentValue.toLocaleString();
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = finalValue.toLocaleString();
            }
        }
        
        requestAnimationFrame(updateNumber);
    }
});
}

// Check on load
animateNumbers();

// Check on scroll
window.addEventListener('scroll', animateNumbers);

// Add parallax effect to page header
const pageHeader = document.querySelector('.page-header');

if (pageHeader) {
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const headerContent = pageHeader.querySelector('.container');
    
    if (headerContent) {
        headerContent.style.transform = `translateY(${scrollPosition * 0.2}px)`;
        headerContent.style.opacity = 1 - (scrollPosition * 0.003);
    }
});
}

// Add wave animation to the page header (if wave container exists)
if (pageHeader && !document.querySelector('.wave-container')) {
const waveContainer = document.createElement('div');
waveContainer.className = 'wave-container';

const waveElement = document.createElement('div');
waveElement.className = 'wave';

waveContainer.appendChild(waveElement);
pageHeader.appendChild(waveContainer);
}

// Add hover effect for all buttons
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
button.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px)';
    this.style.boxShadow = '0 7px 14px rgba(0, 0, 0, 0.1)';
});

button.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '';
});
});

// Add hover effect for payment options
const paymentOptions = document.querySelectorAll('.payment-option');

paymentOptions.forEach(option => {
option.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
});

option.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
});
});

// Mobile menu enhancements
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

if (navbarToggler && navbarCollapse) {
navbarToggler.addEventListener('click', function() {
    // Add slight pulse animation on click
    this.classList.add('pulse');
    setTimeout(() => {
        this.classList.remove('pulse');
    }, 500);
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    if (
        navbarCollapse.classList.contains('show') && 
        !navbarCollapse.contains(event.target) && 
        !navbarToggler.contains(event.target)
    ) {
        // Bootstrap's way of closing the navbar
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
    }
});

// Close mobile menu when a nav link is clicked
const mobileNavLinks = navbarCollapse.querySelectorAll('.nav-link');

mobileNavLinks.forEach(link => {
    link.addEventListener('click', function() {
        if (navbarCollapse.classList.contains('show')) {
            // Bootstrap's way of closing the navbar
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    });
});
}

// Add keyframe animations dynamically for page elements
// This function allows adding custom animations via JS
function addKeyframeAnimation(name, rules) {
if (document.querySelector(`@keyframes ${name}`)) return;

const style = document.createElement('style');
style.textContent = `@keyframes ${name} { ${rules} }`;
document.head.appendChild(style);
}

// Add custom pulse animation for buttons
addKeyframeAnimation('pulse', `
0% { transform: scale(1); }
50% { transform: scale(1.05); }
100% { transform: scale(1); }
`);

// Add the 'pulse' class dynamically
const styleElement = document.createElement('style');
styleElement.textContent = `
.pulse {
    animation: pulse 0.5s ease forwards;
}
`;
document.head.appendChild(styleElement);
});

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top-btn';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);

    // Show/hide back-to-top button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
