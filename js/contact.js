
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Initialize scroll animations
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }
    
    // Function to handle scroll animation
    function handleScrollAnimation() {
        fadeElements.forEach(element => {
            if (isInViewport(element)) {
                element.classList.add('visible');
            }
        });
    }
    
    // Add scroll event listener for animations
    window.addEventListener('scroll', handleScrollAnimation);
    // Trigger once on page load
    handleScrollAnimation();
    
    // Form validation and animation
    const contactForm = document.querySelector('#contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Reset previous error states
            const errorElements = contactForm.querySelectorAll('.error-message');
            errorElements.forEach(el => el.remove());
            const invalidInputs = contactForm.querySelectorAll('.is-invalid');
            invalidInputs.forEach(input => input.classList.remove('is-invalid'));
            
            let isValid = true;
            
            // Validate name
            const nameInput = contactForm.querySelector('#name');
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Please enter your name');
                isValid = false;
            }
            
            // Validate email
            const emailInput = contactForm.querySelector('#email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate message
            const messageInput = contactForm.querySelector('#message');
            if (!messageInput.value.trim()) {
                showError(messageInput, 'Please enter your message');
                isValid = false;
            }
            
            if (isValid) {
                // Show loading state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
                
                // Submit form to Formspree
                const formData = new FormData(contactForm);
                fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                .then(response => response.json())
                .then(data => {
                    // Reset form
                    contactForm.reset();
                    
                    // Show success message
                    const successAlert = document.createElement('div');
                    successAlert.className = 'alert alert-success mt-3 animate__animated animate__fadeIn';
                    successAlert.role = 'alert';
                    successAlert.innerHTML = 'Thank you! Your message has been sent successfully.';
                    contactForm.appendChild(successAlert);
                    
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    
                    // Remove success message after 5 seconds
                    setTimeout(() => {
                        successAlert.classList.add('animate__fadeOut');
                        setTimeout(() => {
                            successAlert.remove();
                        }, 1000);
                    }, 4000);
                })
                .catch(error => {
                    // Show error message
                    const errorAlert = document.createElement('div');
                    errorAlert.className = 'alert alert-danger mt-3 animate__animated animate__fadeIn';
                    errorAlert.role = 'alert';
                    errorAlert.innerHTML = 'There was a problem sending your message. Please try again later.';
                    contactForm.appendChild(errorAlert);
                    
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    
                    // Remove error message after 5 seconds
                    setTimeout(() => {
                        errorAlert.classList.add('animate__fadeOut');
                        setTimeout(() => {
                            errorAlert.remove();
                        }, 1000);
                    }, 4000);
                });
            }
        });
        
        function showError(input, message) {
            input.classList.add('is-invalid');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'invalid-feedback error-message';
            errorDiv.textContent = message;
            input.parentNode.appendChild(errorDiv);
        }
    }
    
    // Add hover animation to important links
    const actionLinks = document.querySelectorAll('.contact-info a, .social-icons a');
    actionLinks.forEach(link => {
        link.classList.add('hover-grow');
    });
    
    // Mobile nav custom animation
    const navbarToggler = document.querySelector('.navbar-toggler');
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function() {
            setTimeout(() => {
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    // Nav is opening
                    const navItems = document.querySelectorAll('.navbar-nav .nav-item');
                    navItems.forEach((item, index) => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 100 * index);
                    });
                }
            }, 200);
        });
    }
    
    // Logo animation on hover
    const logoImg = document.querySelector('.navbar-brand img');
    if (logoImg) {
        logoImg.addEventListener('mouseenter', function() {
            this.style.animation = 'rotateLogo 2s ease-in-out';
        });
        
        logoImg.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    }
    
    // Map interaction
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
        });
        
        mapContainer.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });
    }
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
