
        // 1. Data Produk (Katalog)
        const products = [
            { id: 1, name: "iPhone 15 Pro Max 256GB", price: 22999000, category: "smartphone", image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Chip A17 Pro, Titanium design, sistem kamera pro terbaik dari Apple." },
            { id: 2, name: "Samsung Galaxy S24 Ultra", price: 21999000, category: "smartphone", image: "https://images.unsplash.com/photo-1707297883404-3742469d45a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Galaxy AI is here. Kamera 200MP, S-Pen bawaan, dan frame Titanium." },
            { id: 3, name: "MacBook Pro M3 14-inch", price: 27999000, category: "laptop", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Performa luar biasa dengan chip M3, layar Liquid Retina XDR, baterai tahan lama." },
            { id: 4, name: "Asus ROG Zephyrus G14", price: 24500000, category: "laptop", image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Laptop gaming tipis dan ringan dengan prosesor AMD Ryzen 9 dan RTX 4060." },
            { id: 5, name: "Sony WH-1000XM5", price: 5499000, category: "audio", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Headphone wireless dengan Noise Cancelling terbaik di industri." },
            { id: 6, name: "AirPods Pro (Gen 2)", price: 3999000, category: "audio", image: "https://images.unsplash.com/photo-1606220588913-b3eea8951182?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Active Noise Cancellation yang lebih cerdas dan kualitas audio spasial memukau." },
            { id: 7, name: "Samsung Galaxy A55 5G", price: 5999000, category: "smartphone", image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Awesome design, Awesome camera. Smartphone mid-range premium." },
            { id: 8, name: "Jabra Elite 8 Active", price: 3199000, category: "audio", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", desc: "Earbuds paling tangguh di dunia, anti air dan keringat dengan suara powerful." }
        ];

        // 2. State & Formatters
        let cart = JSON.parse(localStorage.getItem('gadgetkita_cart')) || [];
        const formatRupiah = (number) => {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
        };

        // 3. Render DOM Elements
        const productGrid = document.getElementById('productGrid');
        const emptyState = document.getElementById('emptyState');
        const cartBadge = document.getElementById('cartBadge');
        
        function renderProducts(items) {
            productGrid.innerHTML = '';
            if (items.length === 0) {
                emptyState.classList.remove('hidden');
            } else {
                emptyState.classList.add('hidden');
                items.forEach(product => {
                    const card = document.createElement('div');
                    card.className = 'bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 product-card flex flex-col';
                    card.innerHTML = `
                        <div class="relative overflow-hidden group h-48 bg-gray-100 flex items-center justify-center cursor-pointer" onclick="showProductDetail(${product.id})">
                            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                            <div class="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span class="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold text-sm shadow">Lihat Detail</span>
                            </div>
                        </div>
                        <div class="p-5 flex flex-col flex-grow">
                            <span class="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">${product.category}</span>
                            <h3 class="font-bold text-gray-800 text-lg mb-2 line-clamp-2">${product.name}</h3>
                            <p class="text-xl font-extrabold text-gray-900 mb-4 mt-auto">${formatRupiah(product.price)}</p>
                            <button onclick="addToCart(${product.id})" class="w-full bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white font-semibold py-2 rounded-lg transition-colors border border-blue-200 hover:border-blue-600">
                                <i class="fa-solid fa-cart-plus mr-1"></i> Tambah Keranjang
                            </button>
                        </div>
                    `;
                    productGrid.appendChild(card);
                });
            }
        }

        // 4. Filter & Search Logic
        function filterProducts() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const mobileSearchTerm = document.getElementById('mobileSearchInput').value.toLowerCase();
            const activeSearch = searchTerm || mobileSearchTerm;
            
            const selectedCategory = document.querySelector('input[name="category"]:checked').value;
            const maxPrice = document.getElementById('priceRange').value;
            const sortVal = document.getElementById('sortSelect').value;

            let filtered = products.filter(p => {
                const matchSearch = p.name.toLowerCase().includes(activeSearch);
                const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
                const matchPrice = p.price <= maxPrice;
                return matchSearch && matchCat && matchPrice;
            });

            if (sortVal === 'price-asc') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortVal === 'price-desc') {
                filtered.sort((a, b) => b.price - a.price);
            }

            renderProducts(filtered);
        }

        // Event Listeners for Filters
        document.getElementById('searchInput').addEventListener('input', filterProducts);
        document.getElementById('mobileSearchInput').addEventListener('input', filterProducts);
        
        document.querySelectorAll('input[name="category"]').forEach(radio => {
            radio.addEventListener('change', filterProducts);
        });

        const priceRange = document.getElementById('priceRange');
        const priceValue = document.getElementById('priceValue');
        priceRange.addEventListener('input', (e) => {
            priceValue.textContent = formatRupiah(e.target.value);
            filterProducts();
        });

        document.getElementById('sortSelect').addEventListener('change', filterProducts);

        // 5. Product Detail Modal
        function showProductDetail(id) {
            const product = products.find(p => p.id === id);
            const modal = document.getElementById('productModal');
            const content = document.getElementById('modalContent');
            
            content.innerHTML = `
                <div class="md:w-1/2 bg-gray-100 flex items-center justify-center p-8">
                    <img src="${product.image}" alt="${product.name}" class="max-w-full h-auto rounded-lg shadow-md">
                </div>
                <div class="md:w-1/2 p-8 flex flex-col justify-center">
                    <span class="text-sm font-bold text-blue-600 uppercase mb-2">${product.category}</span>
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">${product.name}</h2>
                    <p class="text-3xl font-extrabold text-gray-900 mb-4">${formatRupiah(product.price)}</p>
                    <p class="text-gray-600 mb-6 leading-relaxed">${product.desc}</p>
                    <div class="flex items-center space-x-4 mt-auto">
                        <button onclick="addToCart(${product.id}); closeModal('productModal')" class="flex-1 bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow hover:bg-blue-700 transition">
                            Tambah ke Keranjang
                        </button>
                    </div>
                </div>
            `;
            modal.classList.remove('hidden');
        }

        // 6. Cart Logic (CRUD & LocalStorage)
        function updateCartUI() {
            const cartItemsContainer = document.getElementById('cartItemsContainer');
            cartBadge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
            localStorage.setItem('gadgetkita_cart', JSON.stringify(cart));
            
            cartItemsContainer.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="flex flex-col items-center justify-center h-full text-gray-400 mt-12">
                        <i class="fa-solid fa-cart-arrow-down text-5xl mb-3"></i>
                        <p>Keranjang masih kosong.</p>
                    </div>`;
            } else {
                cart.forEach((item, index) => {
                    const itemTotal = item.price * item.qty;
                    total += itemTotal;
                    
                    const el = document.createElement('div');
                    el.className = 'flex items-center space-x-4 bg-white p-3 rounded-lg border border-gray-100 shadow-sm';
                    el.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md border">
                        <div class="flex-1">
                            <h4 class="font-semibold text-sm text-gray-800 line-clamp-1">${item.name}</h4>
                            <p class="text-blue-600 font-bold text-sm">${formatRupiah(item.price)}</p>
                            <div class="flex items-center mt-2 border rounded w-max">
                                <button onclick="updateQty(${index}, -1)" class="px-2 py-1 text-gray-500 hover:bg-gray-100">-</button>
                                <span class="px-3 py-1 text-sm font-medium border-x">${item.qty}</span>
                                <button onclick="updateQty(${index}, 1)" class="px-2 py-1 text-gray-500 hover:bg-gray-100">+</button>
                            </div>
                        </div>
                        <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700 p-2">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    `;
                    cartItemsContainer.appendChild(el);
                });
            }

            document.getElementById('cartTotalText').textContent = formatRupiah(total);
            document.getElementById('checkoutTotalText').textContent = formatRupiah(total);
        }

        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ ...product, qty: 1 });
            }
            
            updateCartUI();
            
            // Visual feedback
            cartBadge.classList.add('scale-125');
            setTimeout(() => cartBadge.classList.remove('scale-125'), 200);
        }

        function updateQty(index, change) {
            cart[index].qty += change;
            if (cart[index].qty <= 0) {
                cart.splice(index, 1);
            }
            updateCartUI();
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCartUI();
        }

        // 7. Modal Control
        document.getElementById('cartBtn').addEventListener('click', () => {
            document.getElementById('cartModal').classList.remove('hidden');
        });

        function closeModal(modalId) {
            document.getElementById(modalId).classList.add('hidden');
        }

        function openCheckout() {
            if (cart.length === 0) {
                alert("Keranjang kosong! Silakan pilih produk terlebih dahulu.");
                return;
            }
            closeModal('cartModal');
            document.getElementById('checkoutModal').classList.remove('hidden');
        }

        // 8. Checkout Simulation (Payment Gateway Dummy)
        document.getElementById('checkoutForm').addEventListener('submit', function(e) {
            e.preventDefault(); // Mencegah reload halaman
            
            const btnText = document.getElementById('payBtnText');
            const spinner = document.getElementById('payBtnSpinner');
            const btn = document.getElementById('payBtn');
            
            // Validasi Sederhana
            if(!document.getElementById('custName').value || !document.getElementById('custAddress').value){
                alert("Harap lengkapi semua data form.");
                return;
            }

            // State Processing
            btn.disabled = true;
            btnText.textContent = "Memproses...";
            spinner.classList.remove('hidden');
            btn.classList.replace('bg-green-600', 'bg-gray-500');

            // Simulasi API Call Payment Gateway (Delay 2 detik)
            setTimeout(() => {
                closeModal('checkoutModal');
                
                // Show Success Modal dengan Animasi Pop
                const successModal = document.getElementById('successModal');
                const successCard = document.getElementById('successCard');
                successModal.classList.remove('hidden');
                setTimeout(() => successCard.classList.add('scale-100'), 50);

                // Clear Cart
                cart = [];
                updateCartUI();
                
                // Reset Form & Button
                this.reset();
                btn.disabled = false;
                btnText.innerHTML = '<i class="fa-solid fa-lock mr-2"></i> Bayar Sekarang';
                spinner.classList.add('hidden');
                btn.classList.replace('bg-gray-500', 'bg-green-600');
                
                // Pura-puranya catat konversi ke Google Analytics
                if(typeof gtag !== 'undefined') {
                    gtag('event', 'purchase', {
                        'transaction_id': 'TRX-' + Math.floor(Math.random() * 1000000),
                        'value': document.getElementById('cartTotalText').textContent,
                        'currency': 'IDR'
                    });
                }
            }, 2000);
        });

        function finishOrder() {
            document.getElementById('successCard').classList.remove('scale-100');
            setTimeout(() => {
                document.getElementById('successModal').classList.add('hidden');
                window.scrollTo(0, 0);
            }, 300);
        }

        // Init App
        renderProducts(products);
        updateCartUI();

    