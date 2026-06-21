/**
 * YASHRAJ HOSPITAL - INTERACTIVE SCRIPT
 * =====================================
 * This script manages the front-end interactivity for the Yashraj Hospital website.
 * It contains:
 * 1. Mobile Menu Toggle - Responsive hamburger navigation.
 * 2. Sticky Header Effects - Changes styling when scrolling.
 * 3. Scroll Reveal Animations - Uses Intersection Observer for clean fade-in and slide-up animations.
 * 4. Stats Counter Animation - Counts numbers up when they are visible on screen.
 * 5. Testimonials Slider - Subtle slider controls and autoplay options.
 * 6. Contact Form Validation - Handles basic verification and user feedback alerts.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. STICKY NAVBAR NAVIGATION ---
    const mainNav = document.getElementById('mainNav');
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('sticky');
        } else {
            mainNav.classList.remove('sticky');
        }
    };
    // Initialize sticky check on load and attach to scroll listener
    handleNavbarScroll();
    window.addEventListener('scroll', handleNavbarScroll);

    // --- 2. MOBILE HAMBURGER MENU TOGGLE ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Toggle hamburger icon animation
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on any navigation link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // --- 3. SCROLL REVEAL (INTERSECTION OBSERVER) ---
    // Target all elements with class 'reveal'
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length > 0) {
        const revealOptions = {
            threshold: 0.15, // Triggers when 15% of the element is visible
            rootMargin: '0px 0px -50px 0px' // Adjusts offset margin bottom
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, revealOptions);

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    // --- 4. STATS COUNTER ANIMATION ---
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const animateCounter = (el) => {
            const target = parseInt(el.getAttribute('data-target'), 10);
            const duration = 2000; // Animation duration in ms (2 seconds)
            const stepTime = Math.max(Math.floor(duration / target), 15);
            let current = 0;
            
            const timer = setInterval(() => {
                current += Math.ceil(target / (duration / stepTime));
                if (current >= target) {
                    el.textContent = target + (el.getAttribute('data-suffix') || '');
                    clearInterval(timer);
                } else {
                    el.textContent = current + (el.getAttribute('data-suffix') || '');
                }
            }, stepTime);
        };

        const counterOptions = {
            threshold: 0.5 // Trigger when half of the stats element is visible
        };

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target); // Run animation only once
                }
            });
        }, counterOptions);

        statNumbers.forEach(num => {
            counterObserver.observe(num);
        });
    }

    // --- 5. TESTIMONIALS SLIDER ---
    const track = document.getElementById('testimonialTrack');
    const dots = document.querySelectorAll('.dot');
    
    if (track && dots.length > 0) {
        let currentSlide = 0;
        const totalSlides = dots.length;
        let autoplayInterval;

        const updateSlider = (slideIndex) => {
            // Remove active status from all dots
            dots.forEach(dot => dot.classList.remove('active'));
            // Highlight current dot
            dots[slideIndex].classList.add('active');
            
            // Slide the track: 33.333% movement for each slide
            track.style.transform = `translateX(-${slideIndex * (100 / totalSlides)}%)`;
            currentSlide = slideIndex;
        };

        // Attach click actions to slider dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                updateSlider(index);
                resetAutoplay();
            });
        });

        // Autoplay logic
        const startAutoplay = () => {
            autoplayInterval = setInterval(() => {
                let nextSlide = (currentSlide + 1) % totalSlides;
                updateSlider(nextSlide);
            }, 6000); // Transitions slide every 6 seconds
        };

        const resetAutoplay = () => {
            clearInterval(autoplayInterval);
            startAutoplay();
        };

        // Initialize autoplay
        startAutoplay();
    }

    // --- 6. CONTACT FORM VALIDATION ---
    const contactForm = document.getElementById('hospitalContactForm');
    const successAlert = document.getElementById('successAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard form submission page refresh
            
            let isValid = true;
            
            // Reset previous errors
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('has-error');
            });

            // Name validation
            const nameInput = document.getElementById('formName');
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'Name is required');
                isValid = false;
            }

            // Email validation
            const emailInput = document.getElementById('formEmail');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                showError(emailInput, 'Email is required');
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }

            // Phone validation
            const phoneInput = document.getElementById('formPhone');
            const phoneRegex = /^[0-9\s\-+\(\)]{10,15}$/;
            if (phoneInput.value.trim() === '') {
                showError(phoneInput, 'Phone number is required');
                isValid = false;
            } else if (!phoneRegex.test(phoneInput.value.trim().replace(/\s+/g, ''))) {
                showError(phoneInput, 'Please enter a valid phone number (10+ digits)');
                isValid = false;
            }

            // Message validation
            const messageInput = document.getElementById('formMessage');
            if (messageInput.value.trim() === '') {
                showError(messageInput, 'Message cannot be empty');
                isValid = false;
            }

            // If all fields are valid, show success message
            if (isValid) {
                if (successAlert) {
                    successAlert.style.display = 'block';
                    successAlert.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been sent successfully. We will get back to you shortly.`;
                    
                    // Scroll to alert
                    successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Reset form fields
                    contactForm.reset();
                    
                    // Hide message after 8 seconds
                    setTimeout(() => {
                        successAlert.style.display = 'none';
                    }, 8000);
                }
            }
        });

        // Display error message helper
        function showError(inputEl, message) {
            const formGroup = inputEl.closest('.form-group');
            if (formGroup) {
                formGroup.classList.add('has-error');
                const feedbackEl = formGroup.querySelector('.form-feedback');
                if (feedbackEl) {
                    feedbackEl.textContent = message;
                }
            }
        }
    }
});
