// Product Listing Application
class ProductListingApp {
    constructor() {
        this.products = [];
        this.filteredProducts = [];
        this.currentPage = 1;
        this.productsPerPage = 12;
        this.currentView = 'grid';
        this.cartCount = 0;
        this.filters = {
            search: '',
            category: '',
            priceRange: 1000,
            sort: 'name-asc'
        };
        
        this.init();
    }

    init() {
        this.generateSampleProducts();
        this.setupEventListeners();
        this.filterProducts();
        this.renderProducts();
        this.updateUI();
    }

    // Generate sample product data
    generateSampleProducts() {
        const categories = ['Electronics', 'Fashion', 'Home', 'Sports', 'Books', 'Beauty'];
        const owners = ['TechStore Pro', 'Fashion Hub', 'Home Essentials', 'SportZone', 'BookWorld', 'Beauty Plus', 'Gadget Palace', 'Style Central', 'Comfort Living'];
        
        const productNames = {
            'Electronics': ['Wireless Headphones', 'Smart Watch', '4K Monitor', 'Gaming Mouse', 'Bluetooth Speaker', 'Laptop Stand', 'USB-C Hub', 'Webcam HD'],
            'Fashion': ['Cotton T-Shirt', 'Denim Jacket', 'Running Sneakers', 'Casual Pants', 'Summer Dress', 'Leather Wallet', 'Sunglasses', 'Winter Coat'],
            'Home': ['Coffee Maker', 'Plant Pot Set', 'LED Lamp', 'Storage Box', 'Kitchen Scale', 'Throw Pillows', 'Wall Clock', 'Candle Set'],
            'Sports': ['Yoga Mat', 'Dumbbells Set', 'Water Bottle', 'Resistance Bands', 'Tennis Racket', 'Basketball', 'Fitness Tracker', 'Protein Shaker'],
            'Books': ['Programming Guide', 'Design Principles', 'Business Strategy', 'Self-Help Book', 'Science Fiction Novel', 'History Book', 'Art Techniques', 'Cooking Recipes'],
            'Beauty': ['Face Cream', 'Hair Serum', 'Makeup Kit', 'Nail Polish Set', 'Skincare Bundle', 'Perfume', 'Hair Brush', 'Face Mask']
        };

        const descriptions = [
            'Premium quality product with excellent features and modern design.',
            'Highly rated by customers for its durability and performance.',
            'Perfect for everyday use with advanced functionality.',
            'Stylish and practical solution for your needs.',
            'Top-quality materials ensure long-lasting satisfaction.',
            'Innovative design meets exceptional value.',
            'Professional grade quality at an affordable price.',
            'Essential item with outstanding reviews and reliability.'
        ];

        this.products = [];
        let id = 1;

        categories.forEach(category => {
            const categoryProducts = productNames[category];
            categoryProducts.forEach(productName => {
                const price = Math.floor(Math.random() * 800) + 20;
                const owner = owners[Math.floor(Math.random() * owners.length)];
                const description = descriptions[Math.floor(Math.random() * descriptions.length)];
                
                this.products.push({
                    id: id++,
                    title: productName,
                    owner: owner,
                    category: category,
                    price: price,
                    description: description,
                    image: `https://picsum.photos/300/200?random=${id}`,
                    rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
                    reviews: Math.floor(Math.random() * 500) + 10,
                    inStock: Math.random() > 0.1, // 90% chance of being in stock
                    featured: Math.random() > 0.8, // 20% chance of being featured
                    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) // Random date within last 30 days
                });
            });
        });
    }

    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('search');
        if (searchInput) {
            searchInput.addEventListener('input', this.debounce((e) => {
                this.filters.search = e.target.value.toLowerCase();
                this.currentPage = 1;
                this.filterProducts();
                this.renderProducts();
                this.updateUI();
            }, 300));
        }

        // Category filter
        const categorySelect = document.getElementById('category');
        if (categorySelect) {
            categorySelect.addEventListener('change', (e) => {
                this.filters.category = e.target.value;
                this.currentPage = 1;
                this.filterProducts();
                this.renderProducts();
                this.updateUI();
            });
        }

        // Price range filter
        const priceRange = document.getElementById('price-range');
        if (priceRange) {
            priceRange.addEventListener('input', this.debounce((e) => {
                this.filters.priceRange = parseInt(e.target.value);
                document.getElementById('max-price').textContent = 
                    e.target.value >= 1000 ? '$1000+' : `$${e.target.value}`;
                this.currentPage = 1;
                this.filterProducts();
                this.renderProducts();
                this.updateUI();
            }, 100));
        }

        // Sort filter
        const sortSelect = document.getElementById('sort');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.filters.sort = e.target.value;
                this.filterProducts();
                this.renderProducts();
                this.updateUI();
            });
        }

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentView = e.target.dataset.view;
                this.renderProducts();
            });
        });

        // Clear filters
        const clearFiltersBtn = document.querySelector('.clear-filters');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => {
                this.clearAllFilters();
            });
        }
    }

    // Debounce function for search and price range
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    filterProducts() {
        this.filteredProducts = this.products.filter(product => {
            // Search filter
            if (this.filters.search && 
                !product.title.toLowerCase().includes(this.filters.search) &&
                !product.owner.toLowerCase().includes(this.filters.search) &&
                !product.category.toLowerCase().includes(this.filters.search)) {
                return false;
            }

            // Category filter
            if (this.filters.category && product.category !== this.filters.category) {
                return false;
            }

            // Price filter
            if (product.price > this.filters.priceRange) {
                return false;
            }

            return true;
        });

        // Sort products
        this.sortProducts();
    }

    sortProducts() {
        this.filteredProducts.sort((a, b) => {
            switch (this.filters.sort) {
                case 'name-asc':
                    return a.title.localeCompare(b.title);
                case 'name-desc':
                    return b.title.localeCompare(a.title);
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'newest':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                default:
                    return 0;
            }
        });
    }

    renderProducts() {
        const productsGrid = document.getElementById('products-grid');
        const loadingSpinner = document.getElementById('loading-spinner');
        const noResults = document.getElementById('no-results');

        if (!productsGrid) return;

        // Show loading
        loadingSpinner.style.display = 'block';
        productsGrid.style.display = 'none';
        noResults.style.display = 'none';

        // Simulate loading delay
        setTimeout(() => {
            loadingSpinner.style.display = 'none';

            if (this.filteredProducts.length === 0) {
                noResults.style.display = 'block';
                return;
            }

            // Update grid view class
            productsGrid.className = `products-grid ${this.currentView}-view`;
            productsGrid.style.display = 'grid';

            // Calculate pagination
            const startIndex = (this.currentPage - 1) * this.productsPerPage;
            const endIndex = startIndex + this.productsPerPage;
            const currentProducts = this.filteredProducts.slice(startIndex, endIndex);

            // Render products
            productsGrid.innerHTML = currentProducts.map(product => this.renderProductCard(product)).join('');

            // Add event listeners to product cards
            this.addProductCardListeners();
        }, 500);
    }

    renderProductCard(product) {
        const badgeHtml = product.featured ? '<div class="product-badge">Featured</div>' : '';
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    ${badgeHtml}
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                    <div class="product-placeholder" style="display: none;">
                        <i class="fas fa-image"></i>
                    </div>
                </div>
                <div class="product-details">
                    ${this.currentView === 'list' ? '<div class="product-info">' : ''}
                        <div class="product-category">${product.category}</div>
                        <h3 class="product-title">${product.title}</h3>
                        <p class="product-owner">by ${product.owner}</p>
                        <div class="product-price">$${product.price}</div>
                        ${this.currentView === 'list' ? `
                            <div class="product-rating">
                                <span class="stars">${this.renderStars(product.rating)}</span>
                                <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
                            </div>
                        ` : ''}
                    ${this.currentView === 'list' ? '</div>' : ''}
                    <div class="product-actions">
                        <button class="btn-secondary favorite-btn" onclick="toggleFavorite(${product.id})">
                            <i class="far fa-heart"></i>
                        </button>
                        <button class="btn-primary add-to-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let starsHtml = '';

        for (let i = 0; i < fullStars; i++) {
            starsHtml += '<i class="fas fa-star"></i>';
        }

        if (hasHalfStar) {
            starsHtml += '<i class="fas fa-star-half-alt"></i>';
        }

        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            starsHtml += '<i class="far fa-star"></i>';
        }

        return starsHtml;
    }

    addProductCardListeners() {
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.product-actions')) {
                    const productId = parseInt(card.dataset.productId);
                    this.openProductModal(productId);
                }
            });

            // Handle image load errors
            const img = card.querySelector('.product-image img');
            const placeholder = card.querySelector('.product-placeholder');
            
            img.addEventListener('error', () => {
                img.style.display = 'none';
                placeholder.style.display = 'flex';
            });
        });
    }

    openProductModal(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const modal = document.getElementById('product-modal');
        
        // Populate modal content
        document.getElementById('modal-product-image').src = product.image;
        document.getElementById('modal-product-title').textContent = product.title;
        document.getElementById('modal-product-owner').textContent = product.owner;
        document.getElementById('modal-product-category').textContent = product.category;
        document.getElementById('modal-product-price').textContent = `$${product.price}`;
        document.getElementById('modal-product-description').textContent = product.description;

        // Show modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    updateUI() {
        // Update products count
        const productsCount = document.getElementById('products-count');
        if (productsCount) {
            const total = this.filteredProducts.length;
            const showing = Math.min(this.productsPerPage, total - (this.currentPage - 1) * this.productsPerPage);
            productsCount.textContent = `Showing ${showing} of ${total} products`;
        }

        // Update pagination info
        const pageInfo = document.getElementById('page-info');
        if (pageInfo) {
            const totalPages = Math.ceil(this.filteredProducts.length / this.productsPerPage);
            pageInfo.textContent = `Page ${this.currentPage} of ${totalPages}`;
        }

        // Update navigation buttons
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        
        if (prevBtn && nextBtn) {
            const totalPages = Math.ceil(this.filteredProducts.length / this.productsPerPage);
            
            prevBtn.disabled = this.currentPage <= 1;
            nextBtn.disabled = this.currentPage >= totalPages;
        }

        // Update cart count
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = this.cartCount;
            cartCountElement.style.display = this.cartCount > 0 ? 'flex' : 'none';
        }
    }

    clearAllFilters() {
        // Reset all filters
        this.filters = {
            search: '',
            category: '',
            priceRange: 1000,
            sort: 'name-asc'
        };
        this.currentPage = 1;

        // Reset UI elements
        const searchInput = document.getElementById('search');
        const categorySelect = document.getElementById('category');
        const priceRange = document.getElementById('price-range');
        const sortSelect = document.getElementById('sort');
        
        if (searchInput) searchInput.value = '';
        if (categorySelect) categorySelect.value = '';
        if (priceRange) {
            priceRange.value = 1000;
            document.getElementById('max-price').textContent = '$1000+';
        }
        if (sortSelect) sortSelect.value = 'name-asc';

        // Reapply filters and render
        this.filterProducts();
        this.renderProducts();
        this.updateUI();

        // Show success message
        this.showNotification('All filters cleared', 'success');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 16px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 3000;
            display: flex;
            align-items: center;
            gap: 8px;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Global functions for navigation and actions
let app;

function previousProduct() {
    if (app.currentPage > 1) {
        app.currentPage--;
        app.renderProducts();
        app.updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function nextProduct() {
    const totalPages = Math.ceil(app.filteredProducts.length / app.productsPerPage);
    if (app.currentPage < totalPages) {
        app.currentPage++;
        app.renderProducts();
        app.updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function addToCart(productId) {
    const product = app.products.find(p => p.id === productId);
    if (product) {
        app.cartCount++;
        app.updateUI();
        app.showNotification(`${product.title} added to cart!`, 'success');
        
        // Add animation to cart button
        const cartBtn = document.querySelector('.cart-btn');
        if (cartBtn) {
            cartBtn.style.animation = 'pulse 0.3s ease';
            setTimeout(() => {
                cartBtn.style.animation = '';
            }, 300);
        }
    }
}

function toggleFavorite(productId) {
    const product = app.products.find(p => p.id === productId);
    if (product) {
        // Toggle favorite state (you can add this to product data structure)
        app.showNotification(`${product.title} ${Math.random() > 0.5 ? 'added to' : 'removed from'} favorites!`, 'info');
        
        // Find the button and toggle icon
        const favoriteBtn = event.target.closest('.favorite-btn');
        const icon = favoriteBtn.querySelector('i');
        
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            favoriteBtn.style.color = '#ef4444';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            favoriteBtn.style.color = '';
        }
    }
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    }
}

function clearAllFilters() {
    app.clearAllFilters();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    app = new ProductListingApp();
});

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('product-modal');
    if (e.target === modal) {
        closeProductModal();
    }
});

// Handle escape key for modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('product-modal');
        if (modal && modal.classList.contains('active')) {
            closeProductModal();
        }
    }
});

// Smooth scroll for navigation buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-btn') || e.target.closest('.nav-btn')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                observer.unobserve(img);
            }
        });
    });

    // Observe images for lazy loading
    setTimeout(() => {
        document.querySelectorAll('.product-image img').forEach(img => {
            observer.observe(img);
        });
    }, 1000);
});