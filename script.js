
    
        // Product Data
        const products = [
            {
                id: 1,
                name: "Classic Espresso",
                description: "Rich and bold single shot of pure coffee excellence",
                price: 3.50,
                category: "espresso",
                milk: "none",
                strength: "strong",
                icon: "img/easter-coffee-decorations-still-life_23-2150244082.jpg",
                badge: "popular"
            },
            {
                id: 2,
                name: "Vanilla Oat Latte",
                description: "Creamy oat milk with smooth vanilla and espresso",
                price: 5.50,
                category: "latte",
                milk: "oat",
                strength: "medium",
                icon: "/img/cup-hot-delicious-coffee-decorated-with-cacao-blue-cloth_114579-85826.jpg",
                badge: "new"
            },
            {
                id: 3,
                name: "Caramel Macchiato",
                description: "Layered espresso with caramel and steamed milk",
                price: 5.00,
                category: "latte",
                milk: "regular",
                strength: "medium",
                icon: "/img/still-life-with-iced-coffee-beverage_23-2149648729.jpg",
                badge: "popular"
            },
            {
                id: 4,
                name: "Cold Brew Classic",
                description: "Smooth 12-hour steeped coffee, perfectly chilled",
                price: 4.50,
                category: "cold",
                milk: "none",
                strength: "strong",
                icon: "/img/cinnamonnd-sultana-with-cup-drink-blue_114579-29118.jpg",
                badge: null
            },
            {
                id: 5,
                name: "Almond Honey Latte",
                description: "Sweet honey meets nutty almond milk and espresso",
                price: 5.75,
                category: "latte",
                milk: "almond",
                strength: "light",
                icon: "/img/delicious-coffee-easter-decorations_23-2150249759.jpg",
                badge: null
            },
            {
                id: 6,
                name: "Double Shot Americano",
                description: "Bold double espresso with hot water for a clean taste",
                price: 4.00,
                category: "espresso",
                milk: "none",
                strength: "strong",
                icon: "/img/coffee-preparation-concept-still-life_23-2150354591.jpg",
                badge: null
            },
            {
                id: 7,
                name: "Lavender Dreams",
                description: "Calming lavender infusion with oat milk latte",
                price: 6.00,
                category: "specialty",
                milk: "oat",
                strength: "light",
                icon: "/img/lavender-latte-with-flowers_23-2152002553.jpg",
                badge: "new"
            },
            {
                id: 8,
                name: "Mocha Bliss",
                description: "Rich chocolate meets espresso with steamed milk",
                price: 5.50,
                category: "specialty",
                milk: "regular",
                strength: "medium",
                icon: "/img/cup-hot-chocolate-with-cream_140725-7257.jpg",
                badge: "popular"
            },
            {
                id: 9,
                name: "Iced Oat Cappuccino",
                description: "Frothy oat milk cappuccino over ice",
                price: 5.25,
                category: "cold",
                milk: "oat",
                strength: "medium",
                icon: "/img/vertical-shot-trendy-delicious-fresh-dalgona-coffee-with-milk-white-wood-table_181624-23944.jpg",
                badge: null
            },
            {
                id: 10,
                name: "Matcha Green Latte",
                description: "Ceremonial grade matcha with your choice of milk",
                price: 5.50,
                category: "specialty",
                milk: "oat",
                strength: "light",
                icon: "/img/refreshing-matcha-latte-with-ice-cubes_23-2152017352.jpg",
                badge: null
            },
            {
                id: 11,
                name: "Flat White",
                description: "Velvety microfoam with double ristretto shots",
                price: 4.75,
                category: "espresso",
                milk: "regular",
                strength: "strong",
                icon: "/img/close-up-latte-art_23-2151942559.jpg",
                badge: null
            },
            {
                id: 12,
                name: "Nitro Cold Brew",
                description: "Nitrogen-infused cold brew with cascading bubbles",
                price: 5.50,
                category: "cold",
                milk: "none",
                strength: "strong",
                icon: "/img/soft-drink-beverage-with-ice-cubes_116380-115.jpg",
                badge: "popular"
            }
        ];

        // Cart State
        let cart = [];

        // DOM Elements
        const productsGrid = document.getElementById('productsGrid');
        const cartBtn = document.getElementById('cartBtn');
        const cartCount = document.getElementById('cartCount');
        const cartOverlay = document.getElementById('cartOverlay');
        const cartSidebar = document.getElementById('cartSidebar');
        const cartClose = document.getElementById('cartClose');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const cartFooter = document.getElementById('cartFooter');
        const searchInput = document.getElementById('searchInput');
        const noResults = document.getElementById('noResults');
        const toast = document.getElementById('toast');

        // Current Filters
        let currentFilters = {
            category: 'all',
            milk: 'all',
            strength: 'all',
            search: ''
        };

        // Render Products
        function renderProducts() {
            const filteredProducts = products.filter(product => {
                const matchCategory = currentFilters.category === 'all' || product.category === currentFilters.category;
                const matchMilk = currentFilters.milk === 'all' || product.milk === currentFilters.milk;
                const matchStrength = currentFilters.strength === 'all' || product.strength === currentFilters.strength;
                const matchSearch = product.name.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
                                   product.description.toLowerCase().includes(currentFilters.search.toLowerCase());
                return matchCategory && matchMilk && matchStrength && matchSearch;
            });

            if (filteredProducts.length === 0) {
                productsGrid.innerHTML = '';
                noResults.classList.add('visible');
            } else {
                noResults.classList.remove('visible');
                productsGrid.innerHTML = filteredProducts.map(product => `
                    <div class="product-card reveal visible" data-id="${product.id}">
                        <div class="product-image">
                            ${product.badge ? `
                                <div class="product-badges">
                                    <span class="product-badge badge-${product.badge}">${product.badge}</span>
                                </div>
                            ` : ''}
                            <img src= ${product.icon} alt="" class="cart-item-image-img">

                           
                        </div>
                        <div class="product-content">
                            <div class="product-category">${product.category}</div>
                            <h3 class="product-name">${product.name}</h3>
                            <p class="product-description">${product.description}</p>
                            <div class="product-meta">
                                <div class="meta-item">
                                    <span>${product.milk === 'none' ? '🚫' : product.milk === 'oat' ? '🌾' : product.milk === 'almond' ? '🥜' : '🥛'}</span>
                                    ${product.milk === 'none' ? 'No milk' : product.milk.charAt(0).toUpperCase() + product.milk.slice(1)}
                                </div>
                                <div class="meta-item">
                                    <span>${product.strength === 'strong' ? '💪' : product.strength === 'medium' ? '⚡' : '🌸'}</span>
                                    ${product.strength.charAt(0).toUpperCase() + product.strength.slice(1)}
                                </div>
                            </div>
                            <div class="product-footer">
                                <div class="product-price">$${product.price.toFixed(2)}</div>
                                <button class="add-to-cart" data-id="${product.id}">+</button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }

            // Add event listeners to add-to-cart buttons
            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.dataset.id);
                    addToCart(productId);
                    e.target.classList.add('added');
                    setTimeout(() => e.target.classList.remove('added'), 400);
                });
            });
        }

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCart();
            showToast(`${product.name} added to cart`);
        }

        // Update Cart
        function updateCart() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            // Update cart count
            cartCount.textContent = totalItems;
            cartCount.classList.toggle('visible', totalItems > 0);

            // Update cart items
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="cart-empty">
                        <div class="cart-empty-icon">🛒</div>
                        <h3>Your cart is empty</h3>
                        <p>Add some delicious drinks!</p>
                    </div>
                `;
                cartFooter.style.display = 'none';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="cart-item-image">
                            <img src=${item.icon} alt="" class="cart-item-image-img">
                        
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="qty-btn qty-decrease" data-id="${item.id}">−</button>
                                <span class="qty-value">${item.quantity}</span>
                                <button class="qty-btn qty-increase" data-id="${item.id}">+</button>
                            </div>
                        </div>
                        <button class="cart-item-remove" data-id="${item.id}">🗑️</button>
                    </div>
                `).join('');
                cartFooter.style.display = 'block';
            }

            // Update total
            cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

            // Add event listeners
            document.querySelectorAll('.qty-decrease').forEach(btn => {
                btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id), -1));
            });

            document.querySelectorAll('.qty-increase').forEach(btn => {
                btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id), 1));
            });

            document.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
            });

            // Save to localStorage
            localStorage.setItem('brewAndBloomCart', JSON.stringify(cart));
        }

        // Update Quantity
        function updateQuantity(productId, change) {
            const item = cart.find(i => i.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCart();
                }
            }
        }

        // Remove from Cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        // Show Toast
        function showToast(message) {
            const toastMessage = toast.querySelector('.toast-message');
            toastMessage.textContent = message;
            toast.classList.add('visible');
            setTimeout(() => toast.classList.remove('visible'), 3000);
        }

        // Filter Functionality
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const filterType = btn.dataset.filter;
                const filterValue = btn.dataset.value;

                // Update active state
                document.querySelectorAll(`.filter-btn[data-filter="${filterType}"]`).forEach(b => {
                    b.classList.remove('active');
                });
                btn.classList.add('active');

                // Update filter
                currentFilters[filterType] = filterValue;
                renderProducts();
            });
        });

        // Search Functionality
        searchInput.addEventListener('input', (e) => {
            currentFilters.search = e.target.value;
            renderProducts();
        });

        // Cart Toggle
        function openCart() {
            cartOverlay.classList.add('active');
            cartSidebar.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeCart() {
            cartOverlay.classList.remove('active');
            cartSidebar.classList.remove('active');
            document.body.style.overflow = '';
        }

        cartBtn.addEventListener('click', openCart);
        cartClose.addEventListener('click', closeCart);
        cartOverlay.addEventListener('click', closeCart);

        // Checkout Button
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            if (cart.length > 0) {
                showToast('Checkout coming soon!');
            }
        });

        // Navigation scroll effect
        const nav = document.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const mobileMenu = document.getElementById('mobileMenu');

        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Scroll reveal animations
        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));

        // Load cart from localStorage
        const savedCart = localStorage.getItem('brewAndBloomCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }

        // Initialize
        renderProducts();
        updateCart();
  