// Data produk khas Bima
const products = [
    {
        id: 1,
        name: "Sarung Tenun Bima",
        description: "Sarung tenun tradisional khas Bima dengan motif khas Mbojo. Dibuat dengan tangan oleh pengrajin lokal berpengalaman.",
        price: 350000,
        origin: "Desa Raba, Bima",
        image: "🧶",
        category: "Tekstil"
    },
    {
        id: 2,
        name: "Madu Hutan Bima",
        description: "Madu murni dari hutan Bima, dipanen langsung oleh petani lokal. Kaya akan nutrisi dan rasa autentik.",
        price: 85000,
        origin: "Hutan Lambitu, Bima",
        image: "🍯",
        category: "Makanan"
    },
    {
        id: 3,
        name: "Kopi Bima Robusta",
        description: "Kopi robusta pilihan dari perkebunan di dataran tinggi Bima. Cita rasa kuat dengan aroma khas rempah.",
        price: 45000,
        origin: "Kecamatan Wawo, Bima",
        image: "☕",
        category: "Minuman"
    },
    {
        id: 4,
        name: "Tembe Nggoli Bima",
        description: "Kain tradisional Bima dengan teknik tenun ikat. Motif geometris yang unik dan penuh makna filosofis.",
        price: 250000,
        origin: "Desa Renda, Bima",
        image: "👘",
        category: "Tekstil"
    },
    {
        id: 5,
        name: "Bawang Merah Bima",
        description: "Bawang merah kualitas ekspor dari sentra produksi di Bima. Terkenal dengan aroma tajam dan kualitas terbaik.",
        price: 30000,
        origin: "Kecamatan Woha, Bima",
        image: "🧅",
        category: "Pertanian"
    },
    {
        id: 6,
        name: "Jajan Tradisional Mbiru",
        description: "Kue tradisional Bima yang terbuat dari beras ketan dan gula merah. Camilan khas untuk berbagai acara.",
        price: 25000,
        origin: "Kota Bima",
        image: "🍡",
        category: "Makanan"
    },
    {
        id: 7,
        name: "Kacang Mete Bima",
        description: "Kacang mete organik dari perkebunan di Bima. Diproses secara tradisional tanpa bahan pengawet.",
        price: 55000,
        origin: "Kecamatan Sape, Bima",
        image: "🥜",
        category: "Makanan"
    },
    {
        id: 8,
        name: "Anyaman Rotan Bima",
        description: "Kerajinan anyaman rotan khas Bima. Tersedia berbagai bentuk seperti tas, tikar, dan hiasan dinding.",
        price: 150000,
        origin: "Desa Sambori, Bima",
        image: "🧺",
        category: "Kerajinan"
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('bimaCart')) || [];

function saveCart() {
    localStorage.setItem('bimaCart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    showNotification(`${product.name} ditambahkan ke keranjang!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            displayCart();
        }
    }
}

function getTotalPrice() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Display Functions
function displayProducts() {
    const container = document.getElementById('products-container');
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-origin">📍 ${product.origin}</p>
                <p class="product-price">Rp ${product.price.toLocaleString('id-ID')}</p>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>🛒 Keranjang Kosong</h2>
                <p>Silakan tambahkan produk dari halaman utama</p>
                <a href="index.html" class="btn-checkout" style="display: inline-block; margin-top: 1rem; text-decoration: none;">
                    Lihat Produk
                </a>
            </div>
        `;
        document.querySelector('.cart-summary').style.display = 'none';
        return;
    }

    document.querySelector('.cart-summary').style.display = 'block';

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="btn-quantity" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="btn-quantity" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div>
                <strong>Rp ${(item.price * item.quantity).toLocaleString('id-ID')}</strong>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${item.id})">Hapus</button>
        </div>
    `).join('');

    document.getElementById('cart-total').textContent = `Rp ${getTotalPrice().toLocaleString('id-ID')}`;
}

// Payment Functions
function displayPaymentSummary() {
    const paymentSummary = document.getElementById('payment-summary');
    if (!paymentSummary) return;

    if (cart.length === 0) {
        paymentSummary.innerHTML = `
            <div class="empty-cart">
                <h2>💰 Tidak ada pesanan</h2>
                <p>Silakan tambahkan produk terlebih dahulu</p>
                <a href="index.html" class="btn-checkout" style="display: inline-block; margin-top: 1rem; text-decoration: none;">
                    Belanja Sekarang
                </a>
            </div>
        `;
        document.getElementById('payment-methods').style.display = 'none';
        return;
    }

    document.getElementById('payment-methods').style.display = 'grid';
    document.getElementById('total-payment').textContent = `Rp ${getTotalPrice().toLocaleString('id-ID')}`;
}

function selectPayment(method) {
    // Remove selected class from all cards
    document.querySelectorAll('.payment-method-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked card
    event.currentTarget.classList.add('selected');
    
    const qrSection = document.getElementById('qr-section');
    const bankInfo = document.getElementById('bank-info');
    
    if (method === 'qris' || method === 'ovo' || method === 'gopay' || method === 'dana') {
        // Generate QR Code
        qrSection.style.display = 'block';
        bankInfo.style.display = 'none';
        
        const qrCodeDiv = document.getElementById('qr-code-display');
        const paymentNames = {
            'qris': 'QRIS',
            'ovo': 'OVO',
            'gopay': 'GoPay',
            'dana': 'DANA'
        };
        
        qrCodeDiv.innerHTML = `
            <p style="margin-bottom: 1rem; font-weight: bold;">Scan QR Code ${paymentNames[method]} di bawah:</p>
            <div class="qr-code" style="background: white; padding: 20px; border: 2px solid #4A90E2;">
                <svg width="150" height="150" viewBox="0 0 150 150">
                    <!-- Simple QR Code pattern -->
                    <rect width="150" height="150" fill="white"/>
                    <!-- Position markers -->
                    <rect x="10" y="10" width="40" height="40" fill="black"/>
                    <rect x="15" y="15" width="30" height="30" fill="white"/>
                    <rect x="20" y="20" width="20" height="20" fill="black"/>
                    
                    <rect x="100" y="10" width="40" height="40" fill="black"/>
                    <rect x="105" y="15" width="30" height="30" fill="white"/>
                    <rect x="110" y="20" width="20" height="20" fill="black"/>
                    
                    <rect x="10" y="100" width="40" height="40" fill="black"/>
                    <rect x="15" y="105" width="30" height="30" fill="white"/>
                    <rect x="20" y="110" width="20" height="20" fill="black"/>
                    
                    <!-- Data patterns -->
                    <rect x="60" y="20" width="30" height="10" fill="black"/>
                    <rect x="60" y="40" width="10" height="30" fill="black"/>
                    <rect x="80" y="40" width="10" height="20" fill="black"/>
                    <rect x="60" y="80" width="10" height="30" fill="black"/>
                    <rect x="80" y="70" width="10" height="30" fill="black"/>
                    <rect x="20" y="70" width="30" height="10" fill="black"/>
                    <rect x="100" y="70" width="30" height="10" fill="black"/>
                    <rect x="40" y="100" width="10" height="30" fill="black"/>
                    <rect x="100" y="100" width="10" height="30" fill="black"/>
                    <rect x="70" y="110" width="20" height="20" fill="black"/>
                </svg>
            </div>
            <p style="color: #666; margin-top: 1rem;">Total Pembayaran: <strong>Rp ${getTotalPrice().toLocaleString('id-ID')}</strong></p>
        `;
    } else if (method === 'bca' || method === 'mandiri' || method === 'bri') {
        qrSection.style.display = 'none';
        bankInfo.style.display = 'block';
        
        const bankNames = {
            'bca': 'BCA',
            'mandiri': 'Mandiri',
            'bri': 'BRI'
        };
        
        bankInfo.innerHTML = `
            <h3>Transfer ke Rekening ${bankNames[method]}</h3>
            <div class="bank-detail">
                <span>Bank</span>
                <span><strong>${bankNames[method]}</strong></span>
            </div>
            <div class="bank-detail">
                <span>Nomor Rekening</span>
                <span><strong>1234-5678-9012-3456</strong></span>
            </div>
            <div class="bank-detail">
                <span>Atas Nama</span>
                <span><strong>Bima Local Shop</strong></span>
            </div>
            <div class="bank-detail">
                <span>Total Transfer</span>
                <span><strong>Rp ${getTotalPrice().toLocaleString('id-ID')}</strong></span>
            </div>
            <p style="color: #666; margin-top: 1rem;">* Silakan transfer sesuai jumlah di atas. Pesanan akan diproses setelah pembayaran terkonfirmasi.</p>
        `;
    }
}

function processPayment() {
    const selectedMethod = document.querySelector('.payment-method-card.selected');
    
    if (!selectedMethod) {
        alert('Silakan pilih metode pembayaran terlebih dahulu!');
        return;
    }
    
    if (cart.length === 0) {
        alert('Keranjang belanja kosong!');
        return;
    }
    
    const paymentMethod = selectedMethod.getAttribute('onclick').match(/'([^']+)'/)[1];
    const paymentNames = {
        'qris': 'QRIS',
        'ovo': 'OVO',
        'gopay': 'GoPay',
        'dana': 'DANA',
        'bca': 'Transfer Bank BCA',
        'mandiri': 'Transfer Bank Mandiri',
        'bri': 'Transfer Bank BRI'
    };
    
    alert(`Pembayaran sebesar Rp ${getTotalPrice().toLocaleString('id-ID')} dengan metode ${paymentNames[paymentMethod]} berhasil diproses!\n\nTerima kasih telah berbelanja di Bima Local Shop.`);
    
    // Clear cart after successful payment
    cart = [];
    saveCart();
    
    // Redirect to home
    window.location.href = 'index.html';
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Initialize page based on current page
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Check current page and initialize accordingly
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'index.html' || currentPage === '') {
        displayProducts();
    } else if (currentPage === 'cart.html') {
        displayCart();
    } else if (currentPage === 'payment.html') {
        displayPaymentSummary();
    }
});

// Add CSS animation for notifications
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
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);