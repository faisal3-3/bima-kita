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
        // Generate QR Code yang lebih realistis
        qrSection.style.display = 'block';
        bankInfo.style.display = 'none';
        
        const qrCodeDiv = document.getElementById('qr-code-display');
        const paymentNames = {
            'qris': 'QRIS',
            'ovo': 'OVO',
            'gopay': 'GoPay',
            'dana': 'DANA'
        };
        
        const totalAmount = getTotalPrice();
        
        qrCodeDiv.innerHTML = `
            <div style="background: white; padding: 20px; border-radius: 10px; display: inline-block;">
                <p style="margin-bottom: 1rem; font-weight: bold; color: #333;">Scan QR Code ${paymentNames[method]}</p>
                <canvas id="qrcode-canvas" width="200" height="200"></canvas>
                <p style="color: #666; margin-top: 1rem; font-size: 0.9rem;">
                    Total: <strong style="color: #4A90E2;">Rp ${totalAmount.toLocaleString('id-ID')}</strong>
                </p>
            </div>
        `;
        
        // Generate QR code menggunakan canvas
        generateQRCode(method, totalAmount);
        
    } else if (method === 'bca' || method === 'mandiri' || method === 'bri') {
        qrSection.style.display = 'none';
        bankInfo.style.display = 'block';
        
        const bankNames = {
            'bca': 'BCA',
            'mandiri': 'Mandiri',
            'bri': 'BRI'
        };
        
        const bankAccounts = {
            'bca': '123-456-7890',
            'mandiri': '098-765-4321',
            'bri': '456-789-0123'
        };
        
        bankInfo.innerHTML = `
            <h3 style="color: #4A90E2;">Transfer ke Rekening ${bankNames[method]}</h3>
            <div class="bank-detail">
                <span>Bank</span>
                <span><strong>${bankNames[method]}</strong></span>
            </div>
            <div class="bank-detail">
                <span>Nomor Rekening</span>
                <span><strong>${bankAccounts[method]}</strong></span>
            </div>
            <div class="bank-detail">
                <span>Atas Nama</span>
                <span><strong>Bima Local Shop</strong></span>
            </div>
            <div class="bank-detail">
                <span>Total Transfer</span>
                <span><strong style="color: #4A90E2;">Rp ${getTotalPrice().toLocaleString('id-ID')}</strong></span>
            </div>
            <p style="color: #666; margin-top: 1rem; background: #FFF3CD; padding: 10px; border-radius: 5px;">
                ⚠️ Silakan transfer sesuai jumlah di atas. Pesanan akan diproses setelah pembayaran terkonfirmasi.
            </p>
        `;
    }
}

// Fungsi untuk generate QR Code yang realistis
function generateQRCode(method, amount) {
    const canvas = document.getElementById('qrcode-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const size = 200;
    const moduleCount = 21; // QR Code version 1 (21x21 modules)
    const moduleSize = size / moduleCount;
    
    // Clear canvas
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, size, size);
    
    // Generate pseudo-random pattern based on method and amount
    const seed = method.charCodeAt(0) + amount;
    const pattern = generateQRPattern(seed);
    
    // Draw QR Code
    ctx.fillStyle = 'black';
    
    // Draw finder patterns (3 corners)
    drawFinderPattern(ctx, 0, 0, moduleSize);
    drawFinderPattern(ctx, (moduleCount - 7) * moduleSize, 0, moduleSize);
    drawFinderPattern(ctx, 0, (moduleCount - 7) * moduleSize, moduleSize);
    
    // Draw timing patterns
    for (let i = 8; i < moduleCount - 8; i++) {
        // Horizontal timing
        ctx.fillRect(i * moduleSize, 6 * moduleSize, moduleSize, moduleSize);
        // Vertical timing
        ctx.fillRect(6 * moduleSize, i * moduleSize, moduleSize, moduleSize);
    }
    
    // Draw data modules
    for (let row = 0; row < moduleCount; row++) {
        for (let col = 0; col < moduleCount; col++) {
            // Skip finder pattern areas
            if (isInFinderPattern(row, col, moduleCount)) continue;
            // Skip timing patterns
            if (row === 6 || col === 6) continue;
            
            if (pattern[row][col] === 1) {
                ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
            }
        }
    }
    
    // Add logo in center
    drawLogo(ctx, size, moduleSize * 4);
}

function drawFinderPattern(ctx, x, y, moduleSize) {
    // Outer square
    ctx.fillRect(x, y, moduleSize * 7, moduleSize * 7);
    // Inner white square
    ctx.fillStyle = 'white';
    ctx.fillRect(x + moduleSize, y + moduleSize, moduleSize * 5, moduleSize * 5);
    // Inner black square
    ctx.fillStyle = 'black';
    ctx.fillRect(x + moduleSize * 2, y + moduleSize * 2, moduleSize * 3, moduleSize * 3);
}

function isInFinderPattern(row, col, moduleCount) {
    // Top-left finder
    if (row < 8 && col < 8) return true;
    // Top-right finder
    if (row < 8 && col >= moduleCount - 8) return true;
    // Bottom-left finder
    if (row >= moduleCount - 8 && col < 8) return true;
    return false;
}

function generateQRPattern(seed) {
    const moduleCount = 21;
    const pattern = [];
    
    // Simple pseudo-random generator
    let random = seed;
    function nextRandom() {
        random = (random * 1103515245 + 12345) & 0x7fffffff;
        return random / 0x7fffffff;
    }
    
    for (let i = 0; i < moduleCount; i++) {
        pattern[i] = [];
        for (let j = 0; j < moduleCount; j++) {
            // Skip reserved areas
            if (isInFinderPattern(i, j, moduleCount) || i === 6 || j === 6) {
                pattern[i][j] = 0;
            } else {
                pattern[i][j] = nextRandom() > 0.5 ? 1 : 0;
            }
        }
    }
    
    return pattern;
}

function drawLogo(ctx, size, logoSize) {
    const centerX = size / 2;
    const centerY = size / 2;
    const logoRadius = logoSize / 2;
    
    // Draw white circle
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(centerX, centerY, logoRadius, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw border
    ctx.strokeStyle = '#4A90E2';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw text
    ctx.fillStyle = '#4A90E2';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('BLS', centerX, centerY);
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
    
    // Tampilkan loading
    const loadingMsg = document.createElement('div');
    loadingMsg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 2rem;
        border-radius: 15px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 9999;
        text-align: center;
    `;
    loadingMsg.innerHTML = '<p style="font-size: 1.2rem;">🔄 Memproses pembayaran...</p>';
    document.body.appendChild(loadingMsg);
    
    // Simulasi proses pembayaran
    setTimeout(() => {
        loadingMsg.remove();
        
        alert(`✅ Pembayaran Berhasil!\n\nMetode: ${paymentNames[paymentMethod]}\nTotal: Rp ${getTotalPrice().toLocaleString('id-ID')}\n\nTerima kasih telah berbelanja di Bima Local Shop. Pesanan Anda akan segera diproses.`);
        
        // Clear cart after successful payment
        cart = [];
        saveCart();
        
        // Redirect to home
        window.location.href = 'index.html';
    }, 2000);
}

// Update juga fungsi showNotification untuk tampilan yang lebih baik
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4A90E2, #357ABD);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(74, 144, 226, 0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.innerHTML = `✅ ${message}`;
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
