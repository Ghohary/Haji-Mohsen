// ===========================
// Mobile Navigation Toggle
// ===========================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===========================
// Navbar Scroll Effect
// ===========================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===========================
// Smooth Scrolling
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Booking Modal
// ===========================
const bookingModal = document.getElementById('bookingModal');
const successMessage = document.getElementById('successMessage');

function openBookingModal() {
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal || e.target.classList.contains('modal-overlay')) {
        closeBookingModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal.classList.contains('active')) {
        closeBookingModal();
    }
});

// ===========================
// Form Validation & Submission
// ===========================
const bookingForm = document.getElementById('bookingForm');

// Set minimum date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };

    // Validate form
    if (!validateForm(formData)) {
        return;
    }

    // Simulate form submission
    submitBooking(formData);
});

function validateForm(data) {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return false;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(data.phone) || data.phone.length < 10) {
        alert('Please enter a valid phone number.');
        return false;
    }

    // Date validation
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert('Please select a future date.');
        return false;
    }

    // Check if date is not Sunday (closed)
    if (selectedDate.getDay() === 0) {
        alert('We are closed on Sundays. Please select another date or choose "By Appointment Only".');
        return false;
    }

    return true;
}

function submitBooking(data) {
    // In a real application, this would send data to a server
    // For now, we'll simulate a successful submission

    console.log('Booking submitted:', data);

    // Show loading state
    const submitBtn = bookingForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Processing...</span>';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Close booking modal
        closeBookingModal();

        // Reset form
        bookingForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Show success message
        showSuccessMessage();

        // Store booking in localStorage (for demo purposes)
        saveBookingToLocalStorage(data);
    }, 1500);
}

function showSuccessMessage() {
    successMessage.classList.add('active');

    // Hide after 5 seconds
    setTimeout(() => {
        successMessage.classList.remove('active');
    }, 5000);
}

function saveBookingToLocalStorage(data) {
    // Get existing bookings
    let bookings = JSON.parse(localStorage.getItem('luxuryBookings') || '[]');

    // Add new booking with timestamp
    bookings.push({
        ...data,
        timestamp: new Date().toISOString(),
        id: generateBookingId()
    });

    // Save back to localStorage
    localStorage.setItem('luxuryBookings', JSON.stringify(bookings));
}

function generateBookingId() {
    return 'BK' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// ===========================
// Scroll Animations
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.about, .services, .collections, .contact');

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(section);
    });
});

// ===========================
// Service Cards Animation
// ===========================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
});

const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

serviceCards.forEach(card => serviceObserver.observe(card));

// ===========================
// Collection Cards Animation
// ===========================
const collectionCards = document.querySelectorAll('.collection-card');

collectionCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease-out ${index * 0.15}s, transform 0.6s ease-out ${index * 0.15}s`;
});

const collectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

collectionCards.forEach(card => collectionObserver.observe(card));

// ===========================
// Stats Counter Animation
// ===========================
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const isInfinity = target === Infinity;

    const timer = setInterval(() => {
        if (isInfinity) {
            clearInterval(timer);
            return;
        }

        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statItems = entry.target.querySelectorAll('.stat-item h3');
            statItems.forEach(item => {
                const text = item.textContent;
                if (text === '∞') return;
                const number = parseInt(text.replace('+', ''));
                item.textContent = '0';
                animateCounter(item, number);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===========================
// Prevent animations on page load
// ===========================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ===========================
// Form Input Enhancement
// ===========================
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    // Add focus class to parent
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', () => {
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    });

    // Check if input has value on page load
    if (input.value) {
        input.parentElement.classList.add('focused');
    }
});

// ===========================
// Accessibility: Keyboard Navigation
// ===========================
document.addEventListener('keydown', (e) => {
    // Allow Tab key to navigate through modal
    if (e.key === 'Tab' && bookingModal.classList.contains('active')) {
        const focusableElements = bookingModal.querySelectorAll(
            'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

// ===========================
// Console Welcome Message
// ===========================
console.log('%c MAISON LUMIÈRE ', 'background: #000; color: #D4AF37; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Exceptional Luxury Since 1873 ', 'background: #D4AF37; color: #000; font-size: 14px; padding: 5px;');
console.log('%c Website crafted with excellence ', 'color: #666; font-size: 12px;');

// ===========================
// Utility Functions
// ===========================

// Get all bookings from localStorage
function getAllBookings() {
    return JSON.parse(localStorage.getItem('luxuryBookings') || '[]');
}

// Clear all bookings (for testing)
function clearAllBookings() {
    localStorage.removeItem('luxuryBookings');
    console.log('All bookings cleared');
}

// Export functions for potential admin panel
window.luxuryBookingSystem = {
    getAllBookings,
    clearAllBookings
};
