// Luxury Fashion Website JavaScript

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navMenu = document.getElementById('navMenu');
            navMenu.classList.remove('active');
        }
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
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

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const cards = document.querySelectorAll('.collection-card, .product-card, .experience-card');

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(section);
    });

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        const scrolled = window.pageYOffset;
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Shopping cart functionality
let cart = [];
let cartCount = 0;

const updateCartCount = () => {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;

        // Add animation
        cartCountElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }
};

// Quick view functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('quick-view-btn')) {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;

        // Show quick view modal (simplified version)
        showQuickView(productName, productPrice);
    }
});

const showQuickView = (name, price) => {
    // Create modal backdrop
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-body">
                <h2>${name}</h2>
                <p class="modal-price">${price}</p>
                <div class="size-selector">
                    <label>Select Size:</label>
                    <div class="size-options">
                        <button class="size-btn">XS</button>
                        <button class="size-btn">S</button>
                        <button class="size-btn">M</button>
                        <button class="size-btn">L</button>
                        <button class="size-btn">XL</button>
                    </div>
                </div>
                <button class="add-to-cart-btn btn-primary">Add to Cart</button>
                <button class="request-consultation-btn btn-primary" style="margin-left: 16px; background: transparent; color: var(--text-primary);">Request Consultation</button>
            </div>
        </div>
    `;

    // Add styles for modal
    const style = document.createElement('style');
    style.textContent = `
        .quick-view-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease-out;
        }

        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(5px);
        }

        .modal-content {
            position: relative;
            background: white;
            padding: 60px;
            max-width: 600px;
            width: 90%;
            border-radius: 0;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: slideUp 0.3s ease-out;
        }

        .modal-close {
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #1a1a1a;
            transition: color 0.3s;
        }

        .modal-close:hover {
            color: #c9a961;
        }

        .modal-body h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 2.5rem;
            margin-bottom: 16px;
        }

        .modal-price {
            font-size: 1.5rem;
            font-weight: 500;
            margin-bottom: 32px;
            color: #1a1a1a;
        }

        .size-selector {
            margin-bottom: 32px;
        }

        .size-selector label {
            display: block;
            font-family: 'Montserrat', sans-serif;
            font-size: 0.875rem;
            font-weight: 500;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            margin-bottom: 16px;
        }

        .size-options {
            display: flex;
            gap: 12px;
        }

        .size-btn {
            padding: 12px 20px;
            border: 1px solid #1a1a1a;
            background: white;
            font-family: 'Montserrat', sans-serif;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s;
        }

        .size-btn:hover,
        .size-btn.selected {
            background: #1a1a1a;
            color: white;
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Size selection
    const sizeButtons = modal.querySelectorAll('.size-btn');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // Add to cart
    modal.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        const selectedSize = modal.querySelector('.size-btn.selected');
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }

        cartCount++;
        updateCartCount();
        closeModal();

        // Show success message
        showNotification(`${name} added to cart`);
    });

    // Close modal
    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    modal.querySelector('.request-consultation-btn').addEventListener('click', () => {
        closeModal();
        showNotification('Our team will contact you shortly');
    });
};

// Notification system
const showNotification = (message) => {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 40px;
            right: 40px;
            background: #1a1a1a;
            color: white;
            padding: 20px 32px;
            font-family: 'Montserrat', sans-serif;
            font-size: 0.875rem;
            font-weight: 500;
            letter-spacing: 0.05em;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
            z-index: 10001;
            animation: slideInRight 0.3s ease-out;
        }

        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;

    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;

        if (email) {
            showNotification('Thank you for subscribing!');
            newsletterForm.reset();
        }
    });
}

// Search functionality
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        showSearchModal();
    });
}

const showSearchModal = () => {
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="search-container">
            <button class="search-close">&times;</button>
            <input type="text" class="search-input" placeholder="Search our collections..." autofocus>
            <div class="search-suggestions">
                <p>Popular searches:</p>
                <div class="suggestion-tags">
                    <button class="suggestion-tag">Evening Gowns</button>
                    <button class="suggestion-tag">Bridal</button>
                    <button class="suggestion-tag">Haute Couture</button>
                    <button class="suggestion-tag">Men's Suits</button>
                    <button class="suggestion-tag">Accessories</button>
                </div>
            </div>
        </div>
    `;

    const style = document.createElement('style');
    style.textContent = `
        .search-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            animation: fadeIn 0.3s ease-out;
        }

        .search-container {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 800px;
            background: white;
            padding: 60px;
            animation: slideUp 0.3s ease-out;
        }

        .search-close {
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #1a1a1a;
            transition: color 0.3s;
        }

        .search-close:hover {
            color: #c9a961;
        }

        .search-input {
            width: 100%;
            padding: 20px 0;
            border: none;
            border-bottom: 2px solid #1a1a1a;
            font-family: 'Cormorant Garamond', serif;
            font-size: 2rem;
            outline: none;
            transition: border-color 0.3s;
        }

        .search-input:focus {
            border-color: #c9a961;
        }

        .search-suggestions {
            margin-top: 40px;
        }

        .search-suggestions p {
            font-family: 'Montserrat', sans-serif;
            font-size: 0.875rem;
            font-weight: 500;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            margin-bottom: 16px;
            color: #666;
        }

        .suggestion-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }

        .suggestion-tag {
            padding: 10px 20px;
            border: 1px solid #1a1a1a;
            background: white;
            font-family: 'Montserrat', sans-serif;
            font-size: 0.875rem;
            cursor: pointer;
            transition: all 0.3s;
        }

        .suggestion-tag:hover {
            background: #1a1a1a;
            color: white;
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    };

    modal.querySelector('.search-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);

    // Search input handling
    const searchInput = modal.querySelector('.search-input');
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value;
            closeModal();
            showNotification(`Searching for "${query}"...`);
        }
    });

    // Suggestion tags
    modal.querySelectorAll('.suggestion-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            closeModal();
            showNotification(`Showing ${tag.textContent}...`);
        });
    });
};

// Smooth reveal on scroll for product cards
const revealOnScroll = () => {
    const cards = document.querySelectorAll('.product-card, .collection-card');

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const cardBottom = card.getBoundingClientRect().bottom;

        if (cardTop < window.innerHeight && cardBottom > 0) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
};

window.addEventListener('scroll', revealOnScroll);

// Add CSS fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// Cursor effect for luxury feel (optional enhancement)
const createCursor = () => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';

    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        .custom-cursor {
            width: 20px;
            height: 20px;
            border: 2px solid #c9a961;
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            transform: translate(-50%, -50%);
            transition: all 0.15s ease-out;
            z-index: 10002;
            mix-blend-mode: difference;
        }

        .custom-cursor.hover {
            width: 40px;
            height: 40px;
            background: rgba(201, 169, 97, 0.2);
        }

        @media (max-width: 768px) {
            .custom-cursor {
                display: none;
            }
        }
    `;

    document.head.appendChild(cursorStyle);
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect
    const hoverElements = document.querySelectorAll('a, button, .product-card, .collection-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
};

// Initialize custom cursor (comment out if not desired)
// createCursor();

// Performance optimization: Lazy loading for images
const lazyLoadImages = () => {
    const images = document.querySelectorAll('.placeholder-image');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
};

// Initialize on page load
window.addEventListener('load', () => {
    lazyLoadImages();
    revealOnScroll();

    // Add loaded class to body
    document.body.classList.add('loaded');
});

console.log('Maison Élégance - Luxury Fashion Experience Initialized');
