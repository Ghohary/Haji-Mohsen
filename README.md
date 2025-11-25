# MAISON LUMIÈRE - Luxury Booking Website

A sophisticated luxury booking website inspired by high-end jewelry brands like Graff and Harry Winston. Features elegant design, smooth animations, and a fully functional appointment booking system.

## Features

- **Luxury Design**: Elegant black, gold, and white color scheme with sophisticated typography
- **Appointment Booking**: Full-featured booking modal with form validation
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Professional scroll animations and transitions
- **Future-Ready**: Structured for easy addition of product catalogs and e-commerce features

## Project Structure

```
├── index.html              # Main HTML file
├── styles.css              # Complete styling and animations
├── script.js               # Interactive functionality and booking system
├── README.md              # Project documentation
└── assets/                # Assets folder for future expansion
    ├── images/            # Product images, hero images, etc.
    ├── css/               # Additional stylesheets (if needed)
    ├── js/                # Additional JavaScript modules
    └── products/          # Product data and images
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Advanced animations, Grid, Flexbox
- **JavaScript (ES6+)**: Modern JavaScript features
- **Google Fonts**: Cormorant Garamond & Montserrat

## Booking System

The website includes a complete booking system with:

- **Form Validation**: Email, phone, and date validation
- **Date Restrictions**: Prevents booking on past dates and Sundays
- **Time Slots**: Predefined appointment times
- **Service Selection**: Multiple service types available
- **Local Storage**: Bookings saved locally (demo purposes)
- **Success Notifications**: Visual feedback on successful booking

### Accessing Booking Data

Open browser console and use:
```javascript
// Get all bookings
luxuryBookingSystem.getAllBookings()

// Clear all bookings
luxuryBookingSystem.clearAllBookings()
```

## Sections

1. **Hero**: Elegant landing section with call-to-action
2. **About/Heritage**: Company history and statistics
3. **Services**: Showcases exclusive services offered
4. **Collections**: Preview section ready for product additions
5. **CTA**: Prominent call-to-action for bookings
6. **Contact**: Location and contact information
7. **Footer**: Navigation and social links

## Adding Products (Future Development)

The website is structured to easily add product functionality:

### Step 1: Add Product Data
Create a products JSON file in `/assets/products/`:

```javascript
// products.json
[
  {
    "id": "prod001",
    "name": "Heritage Diamond Ring",
    "category": "Rings",
    "price": 25000,
    "images": [
      "assets/products/ring-001-1.jpg",
      "assets/products/ring-001-2.jpg"
    ],
    "description": "Exceptional diamond ring from our Heritage collection",
    "details": {
      "metal": "Platinum",
      "gemstone": "Diamond - 2.5 carat",
      "certification": "GIA Certified"
    }
  }
]
```

### Step 2: Create Product Pages
Add product listing and detail pages:

```html
<!-- products.html -->
<section class="products">
  <div id="product-grid"></div>
</section>

<!-- product-detail.html -->
<section class="product-detail">
  <div class="product-images"></div>
  <div class="product-info"></div>
  <button class="add-to-cart">Add to Cart</button>
</section>
```

### Step 3: Add Shopping Cart
Implement cart functionality in JavaScript:

```javascript
// cart.js
const cart = {
  items: [],
  addItem(product) { /* ... */ },
  removeItem(productId) { /* ... */ },
  getTotal() { /* ... */ }
};
```

### Step 4: Update Navigation
Add product links to the navigation:

```html
<li><a href="products.html" class="nav-link">Collections</a></li>
<li><a href="cart.html" class="nav-link">Cart</a></li>
```

## Customization

### Colors
Update CSS variables in `styles.css`:

```css
:root {
    --primary-gold: #D4AF37;
    --black: #000000;
    --white: #ffffff;
    /* Add more custom colors */
}
```

### Fonts
Change fonts in the HTML head or CSS:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font" rel="stylesheet">
```

### Brand Name
Search and replace "MAISON LUMIÈRE" with your brand name throughout the files.

### Contact Information
Update contact details in the Contact section of `index.html`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized CSS with minimal repaints
- Efficient JavaScript with event delegation
- Lazy loading ready for images
- Minimal external dependencies

## Accessibility

- Semantic HTML structure
- Keyboard navigation support
- ARIA labels where needed
- Focus management in modals
- High contrast colors

## Future Enhancements

### Phase 1: Products
- [ ] Product catalog page
- [ ] Product detail pages
- [ ] Product search and filtering
- [ ] Product image galleries

### Phase 2: E-Commerce
- [ ] Shopping cart functionality
- [ ] Checkout process
- [ ] Payment integration (Stripe/PayPal)
- [ ] Order management

### Phase 3: Backend
- [ ] Database integration
- [ ] User authentication
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Email notifications

### Phase 4: Advanced Features
- [ ] Virtual try-on (AR)
- [ ] 3D product views
- [ ] Live chat support
- [ ] Multi-language support
- [ ] Currency conversion

## Backend Integration

To connect with a backend API, update the `submitBooking` function in `script.js`:

```javascript
async function submitBooking(data) {
    try {
        const response = await fetch('/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            const result = await response.json();
            showSuccessMessage();
        }
    } catch (error) {
        console.error('Booking error:', error);
    }
}
```

## License

This project is proprietary and confidential.

## Contact

For questions or support, contact: contact@maisonlumiere.com

---

**Version**: 1.0.0
**Last Updated**: 2024
**Author**: Luxury Web Development Team
