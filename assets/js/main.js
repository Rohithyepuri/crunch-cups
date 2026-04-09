// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255,255,255,0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255,255,255,0.98)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
        }
    }
});

// Modal functionality
const modal = document.getElementById('orderModal');
const closeBtn = document.querySelector('.close');

function openOrderModal(productName, price, minQty = 50) {
    if (modal) {
        document.getElementById('modalProductName').value = productName;
        document.getElementById('modalProductPrice').value = `₹${price}`;
        document.getElementById('orderQuantity').min = minQty;
        document.getElementById('orderQuantity').value = minQty;
        calculateTotal();
        modal.style.display = 'block';
    }
}

function calculateTotal() {
    const quantity = parseInt(document.getElementById('orderQuantity').value) || 0;
    const priceText = document.getElementById('modalProductPrice').value;
    const price = parseFloat(priceText.replace('₹', ''));
    const total = quantity * price;
    document.getElementById('totalAmount').value = `₹${total}`;
}

if (closeBtn) {
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Calculate order total for direct order form
function updateOrderPrice() {
    const select = document.getElementById('orderProduct');
    const selectedOption = select.options[select.selectedIndex];
    const price = selectedOption.dataset.price;
    if (price) {
        const qty = document.getElementById('orderQty').value;
        if (qty) {
            const total = qty * price;
            document.getElementById('orderTotal').value = `₹${total}`;
        }
    }
}

function calculateOrderTotal() {
    const select = document.getElementById('orderProduct');
    const selectedOption = select.options[select.selectedIndex];
    const price = selectedOption.dataset.price;
    const qty = document.getElementById('orderQty').value;
    if (price && qty) {
        const total = qty * price;
        document.getElementById('orderTotal').value = `₹${total}`;
    }
}

// Generate unique order ID
function generateOrderId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ORD${timestamp}${random}`;
}

// Save order to localStorage (admin will see this)
function saveOrder(orderData) {
    let orders = JSON.parse(localStorage.getItem('adminOrders')) || [];
    orders.unshift(orderData); // Add to beginning
    localStorage.setItem('adminOrders', JSON.stringify(orders));
    
    // Also save customer orders separately
    let customerOrders = JSON.parse(localStorage.getItem('customerOrders')) || [];
    customerOrders.unshift(orderData);
    localStorage.setItem('customerOrders', JSON.stringify(customerOrders));
}

// Handle modal order submission
const customerOrderForm = document.getElementById('customerOrderForm');
if (customerOrderForm) {
    customerOrderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const orderData = {
            id: generateOrderId(),
            product: document.getElementById('modalProductName').value,
            quantity: parseInt(document.getElementById('orderQuantity').value),
            pricePerUnit: parseFloat(document.getElementById('modalProductPrice').value.replace('₹', '')),
            totalAmount: parseInt(document.getElementById('totalAmount').value.replace('₹', '')),
            customerName: document.getElementById('customerName').value,
            customerEmail: document.getElementById('customerEmail').value,
            customerPhone: document.getElementById('customerPhone').value,
            deliveryAddress: document.getElementById('deliveryAddress').value,
            specialInstructions: document.getElementById('specialInstructions').value || 'None',
            status: 'pending',
            date: new Date().toISOString().split('T')[0],
            timestamp: new Date().toISOString()
        };
        
        saveOrder(orderData);
        
        alert(`✅ Order Placed Successfully!\n\nOrder ID: ${orderData.id}\nTotal Amount: ₹${orderData.totalAmount}\n\nWe will contact you shortly for confirmation.`);
        
        customerOrderForm.reset();
        modal.style.display = 'none';
    });
}

// Handle direct order form submission
const directOrderForm = document.getElementById('directOrderForm');
if (directOrderForm) {
    directOrderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const select = document.getElementById('orderProduct');
        const selectedOption = select.options[select.selectedIndex];
        const productName = selectedOption.value;
        const price = parseFloat(selectedOption.dataset.price);
        const quantity = parseInt(document.getElementById('orderQty').value);
        
        const orderData = {
            id: generateOrderId(),
            product: productName,
            quantity: quantity,
            pricePerUnit: price,
            totalAmount: quantity * price,
            customerName: document.getElementById('fullName').value,
            customerEmail: document.getElementById('emailAddress').value,
            customerPhone: document.getElementById('phoneNumber').value,
            deliveryAddress: document.getElementById('address').value,
            specialInstructions: document.getElementById('notes').value || 'None',
            status: 'pending',
            date: new Date().toISOString().split('T')[0],
            timestamp: new Date().toISOString()
        };
        
        saveOrder(orderData);
        
        alert(`✅ Order Placed Successfully!\n\nOrder ID: ${orderData.id}\nProduct: ${orderData.product}\nQuantity: ${orderData.quantity} cups\nTotal Amount: ₹${orderData.totalAmount}\n\nWe will contact you at ${orderData.customerPhone} for confirmation.`);
        
        directOrderForm.reset();
        document.getElementById('orderTotal').value = '';
    });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[placeholder="Your Name"]').value;
        const email = contactForm.querySelector('input[placeholder="Email Address"]').value;
        const phone = contactForm.querySelector('input[placeholder="Phone Number"]').value;
        const interest = contactForm.querySelector('select').value;
        const message = contactForm.querySelector('textarea').value;
        
        const messages = JSON.parse(localStorage.getItem('adminMessages')) || [];
        messages.push({
            name: name,
            email: email,
            phone: phone,
            message: `${interest}\n${message}`,
            date: new Date().toISOString().split('T')[0],
            timestamp: new Date().toISOString(),
            status: 'unread'
        });
        localStorage.setItem('adminMessages', JSON.stringify(messages));
        
        alert('Thank you for your message! We will get back to you within 24 hours.');
        contactForm.reset();
    });
}

// Animation on scroll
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

document.querySelectorAll('section, .product-card, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Counter animation
const animateNumbers = () => {
    const statNumbers = document.querySelectorAll('.stat-number, .stat-big');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.innerText);
        if (!isNaN(target)) {
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.innerText = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    stat.innerText = Math.floor(current).toLocaleString();
                }
            }, 30);
        }
    });
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.hero-stats, .about-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}
