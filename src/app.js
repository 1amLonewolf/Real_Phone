// Enhanced cart functionality
function initializeCart() {
    // Initialize cart in localStorage if it doesn't exist
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }

    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    const cartLink = document.querySelector('.cart-icon a');

    // Update cart count display
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        if (cartCount) {
            cartCount.textContent = count;
        }
        return count;
    }

    // Add to cart functionality
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get product information from the parent card
            const productCard = this.closest('.product-card, .accessory-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('$', ''));
            const productImage = productCard.querySelector('img').src;

            // Add product to cart
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const existingItem = cart.find(item => item.name === productName);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: productName,
                    price: productPrice,
                    image: productImage,
                    quantity: 1
                });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();

            // Animation effect
            const originalText = this.textContent;
            this.textContent = 'Added!';
            setTimeout(() => {
                this.textContent = originalText;
            }, 1500);
        });
    });

    // Cart link click functionality
    if (cartLink) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            // Open cart page in a new window/tab
            window.open('cart.html', '_blank');
        });
    }

    // Initialize cart count on page load
    updateCartCount();

    // Return the initial state
    const initialCount = updateCartCount();
    return { addToCartButtons, cartCount, count: initialCount };
}

// Enhanced search functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    
    // Handle search from URL parameters (when coming from other pages)
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        document.getElementById('search-input').value = searchQuery;
        // Perform the search after page has loaded
        setTimeout(() => {
            performSearch();
        }, 500);
    }
    
    // Search when button is clicked
    searchButton.addEventListener('click', performSearch);
    
    // Search when Enter key is pressed
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    
    if (!searchTerm) return;
    
    // Get all product and accessory cards
    const allItems = [
        ...document.querySelectorAll('.product-card'),
        ...document.querySelectorAll('.accessory-card')
    ];
    
    // Filter items based on search term
    let foundItems = [];
    
    allItems.forEach(item => {
        const title = item.querySelector('h3').textContent.toLowerCase();
        const description = item.querySelector('p');
        const descText = description ? description.textContent.toLowerCase() : '';
        
        if (title.includes(searchTerm) || descText.includes(searchTerm)) {
            foundItems.push(item);
        }
    });
    
    // If we found items, scroll to the first one
    if (foundItems.length > 0) {
        foundItems[0].scrollIntoView({ behavior: 'smooth' });
        
        // Highlight found items temporarily
        foundItems.forEach(item => {
            item.style.transition = 'all 0.3s';
            item.style.transform = 'scale(1.05)';
            item.style.boxShadow = '0 10px 25px rgba(255, 204, 0, 0.5)';
            
            setTimeout(() => {
                item.style.transform = '';
                item.style.boxShadow = '';
            }, 2000);
        });
    } else {
        // If no items found, show a message
        alert('No products found matching "' + searchTerm + '". Please try a different search.');
    }
}

// Mobile menu toggle functionality
function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links ul');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Animate hamburger icon
            this.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-links ul li a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navLinks.contains(event.target) && 
                !mobileMenuToggle.contains(event.target)) {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }
}

// Smooth scrolling for navigation links
function initializeSmoothScroll() {
    // Apply smooth scrolling for internal page anchors that exist on the current page
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's an internal anchor that exists on the current page, handle smooth scrolling
            if (href !== '#' && document.querySelector(href) && document.querySelector(href).closest('body')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
            // For links to other pages or non-existent anchors, allow default behavior
        });
    });
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeCart,
        initializeSmoothScroll,
        initializeMobileMenu
    };
}