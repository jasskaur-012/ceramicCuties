// Product data - 35+ adorable ceramic mugs
const products = [
    // Animal themed mugs
    { id: 1, name: 'Cute Cat Face Mug', description: 'Adorable tabby cat design with whiskers', price: 24.99, category: 'animal', icon: '🐱' },
    { id: 2, name: 'Happy Pug Mug', description: 'Smiling pug with floppy ears', price: 26.99, category: 'animal', icon: '🐶' },
    { id: 3, name: 'Sleepy Fox Mug', description: 'Cozy fox with closed eyes', price: 28.99, category: 'animal', icon: '🦊' },
    { id: 4, name: 'Wise Owl Mug', description: 'Night owl with big round eyes', price: 25.99, category: 'animal', icon: '🦉' },
    { id: 5, name: 'Bunny Ears Mug', description: 'White rabbit with pink inner ears', price: 23.99, category: 'animal', icon: '🐰' },
    { id: 6, name: 'Bear Hug Mug', description: 'Teddy bear with open arms design', price: 29.99, category: 'animal', icon: '🐻' },
    { id: 7, name: 'Penguin Waddle Mug', description: 'Cute penguin with orange beak', price: 27.99, category: 'animal', icon: '🐧' },
    { id: 8, name: 'Elephant Memory Mug', description: 'Baby elephant with trunk up', price: 30.99, category: 'animal', icon: '🐘' },
    { id: 9, name: 'Llama Drama Mug', description: 'Fluffy llama with attitude', price: 26.99, category: 'animal', icon: '🦙' },
    { id: 10, name: 'Hedgehog Spikes Mug', description: 'Adorable hedgehog in a ball', price: 24.99, category: 'animal', icon: '🦔' },

    // Floral themed mugs
    { id: 11, name: 'Cherry Blossom Mug', description: 'Delicate pink sakura petals', price: 32.99, category: 'floral', icon: '🌸' },
    { id: 12, name: 'Sunflower Smile Mug', description: 'Bright yellow sunflower design', price: 28.99, category: 'floral', icon: '🌻' },
    { id: 13, name: 'Rose Garden Mug', description: 'Romantic red roses pattern', price: 31.99, category: 'floral', icon: '🌹' },
    { id: 14, name: 'Daisy Chain Mug', description: 'White daisies in a circle', price: 25.99, category: 'floral', icon: '🌼' },
    { id: 15, name: 'Lavender Dreams Mug', description: 'Purple lavender sprigs', price: 29.99, category: 'floral', icon: '🪻' },
    { id: 16, name: 'Tulip Garden Mug', description: 'Colorful tulip bouquet', price: 27.99, category: 'floral', icon: '🌷' },
    { id: 17, name: 'Hibiscus Sunset Mug', description: 'Tropical hibiscus flowers', price: 30.99, category: 'floral', icon: '🌺' },
    { id: 18, name: 'Wildflower Meadow Mug', description: 'Mixed wildflower pattern', price: 26.99, category: 'floral', icon: '🌾' },

    // Geometric themed mugs
    { id: 19, name: 'Rainbow Stripes Mug', description: 'Colorful horizontal stripes', price: 22.99, category: 'geometric', icon: '🌈' },
    { id: 20, name: 'Polka Dot Party Mug', description: 'Fun polka dot pattern', price: 21.99, category: 'geometric', icon: '⚪' },
    { id: 21, name: 'Diamond Pattern Mug', description: 'Elegant diamond shapes', price: 25.99, category: 'geometric', icon: '💎' },
    { id: 22, name: 'Triangle Mosaic Mug', description: 'Geometric triangle design', price: 24.99, category: 'geometric', icon: '🔺' },
    { id: 23, name: 'Heart Pattern Mug', description: 'Cute scattered hearts', price: 23.99, category: 'geometric', icon: '💕' },
    { id: 24, name: 'Star Sparkle Mug', description: 'Twinkling star pattern', price: 26.99, category: 'geometric', icon: '⭐' },
    { id: 25, name: 'Wave Flow Mug', description: 'Flowing wave design', price: 27.99, category: 'geometric', icon: '🌊' },
    { id: 26, name: 'Spiral Dreams Mug', description: 'Hypnotic spiral pattern', price: 24.99, category: 'geometric', icon: '🌀' },

    // Seasonal themed mugs
    { id: 27, name: 'Snowflake Winter Mug', description: 'Delicate winter snowflakes', price: 28.99, category: 'seasonal', icon: '❄️' },
    { id: 28, name: 'Autumn Leaves Mug', description: 'Fall foliage in warm colors', price: 27.99, category: 'seasonal', icon: '🍂' },
    { id: 29, name: 'Spring Bloom Mug', description: 'Fresh spring flowers', price: 29.99, category: 'seasonal', icon: '🌱' },
    { id: 30, name: 'Summer Sunshine Mug', description: 'Bright summer sun rays', price: 26.99, category: 'seasonal', icon: '☀️' },
    { id: 31, name: 'Halloween Pumpkin Mug', description: 'Cute jack-o-lantern face', price: 25.99, category: 'seasonal', icon: '🎃' },
    { id: 32, name: 'Christmas Tree Mug', description: 'Festive evergreen tree', price: 30.99, category: 'seasonal', icon: '🎄' },
    { id: 33, name: 'Valentine Hearts Mug', description: 'Romantic pink and red hearts', price: 24.99, category: 'seasonal', icon: '💝' },
    { id: 34, name: 'Easter Bunny Mug', description: 'Pastel bunny with eggs', price: 26.99, category: 'seasonal', icon: '🐣' },
    { id: 35, name: 'New Year Fireworks Mug', description: 'Celebratory fireworks display', price: 28.99, category: 'seasonal', icon: '🎆' }
];

// Shopping cart
let cart = [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.querySelector('.cart-count');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const checkoutItems = document.getElementById('checkout-items');
const checkoutTotal = document.getElementById('checkout-total');
const successModal = document.getElementById('success-modal');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    updateCartUI();
    setupEventListeners();
    initScrollHeader();
});

// Display products in the grid
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">$${product.price}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter products by category
function filterProducts(category) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(product => product.category === category);
        displayProducts(filteredProducts);
    }
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            icon: product.icon,
            quantity: 1
        });
    }
    
    updateCartUI();
    animateCartCount();
    showAddedToCartFeedback();
}

// Update cart UI
function updateCartUI() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.icon} ${item.name}</h4>
                <p>$${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span style="margin: 0 10px; font-weight: 600;">${item.quantity}</span>
                <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                <button class="qty-btn" onclick="removeFromCart(${item.id})" style="margin-left: 10px; background: #dc3545;">×</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    
    cartTotal.textContent = total.toFixed(2);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
    }
}

// Change item quantity
function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Toggle cart modal
function toggleCart() {
    cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
}

// Show checkout modal
function showCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    cartModal.style.display = 'none';
    checkoutModal.style.display = 'block';
    
    // Populate checkout items
    checkoutItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const checkoutItem = document.createElement('div');
        checkoutItem.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                <span>${item.icon} ${item.name} x ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
        checkoutItems.appendChild(checkoutItem);
        total += item.price * item.quantity;
    });
    
    checkoutTotal.textContent = total.toFixed(2);
}

// Close checkout modal
function closeCheckout() {
    checkoutModal.style.display = 'none';
}

// Show success modal
function showSuccess() {
    checkoutModal.style.display = 'none';
    successModal.style.display = 'block';
}

// Close success modal and clear cart
function closeSuccess() {
    successModal.style.display = 'none';
    cart = [];
    updateCartUI();
}

// Animate cart count
function animateCartCount() {
    cartCount.classList.add('cart-count-animate');
    setTimeout(() => {
        cartCount.classList.remove('cart-count-animate');
    }, 500);
}

// Show feedback when item added to cart
function showAddedToCartFeedback() {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = 'Added to cart!';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Setup event listeners
function setupEventListeners() {
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (event.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
        if (event.target === successModal) {
            successModal.style.display = 'none';
        }
    });
    
    // Handle checkout form submission
    checkoutForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Validate form (basic validation)
        const inputs = checkoutForm.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#dc3545';
            } else {
                input.style.borderColor = '#f0f0f0';
            }
        });
        
        if (isValid) {
            // Simulate order processing
            setTimeout(() => {
                showSuccess();
            }, 1000);
        } else {
            alert('Please fill in all required fields.');
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Dynamic header on scroll
function initScrollHeader() {
    const header = document.querySelector('.header');
    let lastScrollY = 0;
    let ticking = false;
    
    function updateHeader() {
        const scrollY = window.scrollY;
        const scrollDirection = scrollY > lastScrollY ? 'down' : 'up';
        const scrollDistance = Math.abs(scrollY - lastScrollY);
        
        // Add scrolled class when scrolled past 50px
        if (scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
        
        // Hide/show header based on scroll direction and distance
        if (scrollY > 100) { // Only hide after scrolling past hero section
            if (scrollDirection === 'down' && scrollDistance > 5) {
                header.classList.add('header-hidden');
            } else if (scrollDirection === 'up') {
                header.classList.remove('header-hidden');
            }
        } else {
            header.classList.remove('header-hidden');
        }
        
        lastScrollY = scrollY;
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', requestTick);
    
    // Initial call
    updateHeader();
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);