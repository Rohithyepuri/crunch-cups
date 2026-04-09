// Initialize data
let orders = JSON.parse(localStorage.getItem('adminOrders')) || [];
let products = JSON.parse(localStorage.getItem('adminProducts')) || [
    { id: 1, name: 'Edible Tea Cup', price: 4, stock: 5000 },
    { id: 2, name: 'Bulk Order Pack', price: 3.5, stock: 10000 },
    { id: 3, name: 'Event Special Pack', price: 4, stock: 2500 }
];
let messages = JSON.parse(localStorage.getItem('adminMessages')) || [];

function saveData() {
    localStorage.setItem('adminOrders', JSON.stringify(orders));
    localStorage.setItem('adminProducts', JSON.stringify(products));
    localStorage.setItem('adminMessages', JSON.stringify(messages));
}

function updateStats() {
    document.getElementById('totalOrders').innerText = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    document.getElementById('totalRevenue').innerText = totalRevenue;
    const uniqueCustomers = [...new Set(orders.map(o => o.customerEmail))].length;
    document.getElementById('totalCustomers').innerText = uniqueCustomers;
    const unread = messages.filter(m => m.status === 'unread').length;
    document.getElementById('unreadMessages').innerText = unread;
}

function displayRecentOrders() {
    const tbody = document.querySelector('#recentOrdersTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    orders.slice(0, 5).forEach(order => {
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = order.id;
        row.insertCell(1).innerHTML = order.customerName;
        row.insertCell(2).innerHTML = `₹${order.totalAmount}`;
        row.insertCell(3).innerHTML = `<span class="status-badge status-${order.status}">${order.status}</span>`;
        row.insertCell(4).innerHTML = order.date;
    });
}

function displayAllOrders() {
    const tbody = document.querySelector('#allOrdersTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    orders.forEach(order => {
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = order.id;
        row.insertCell(1).innerHTML = order.customerName;
        row.insertCell(2).innerHTML = order.customerPhone;
        row.insertCell(3).innerHTML = order.product;
        row.insertCell(4).innerHTML = order.quantity;
        row.insertCell(5).innerHTML = `₹${order.totalAmount}`;
        row.insertCell(6).innerHTML = `<div class="address-details">${order.deliveryAddress}</div>`;
        row.insertCell(7).innerHTML = `<span class="status-badge status-${order.status}">${order.status}</span>`;
        row.insertCell(8).innerHTML = order.date;
        row.insertCell(9).innerHTML = `
            <select onchange="updateOrderStatus('${order.id}', this.value)" class="status-select">
                <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
            </select>
            <button class="action-btn btn-delete" onclick="deleteOrder('${order.id}')">Delete</button>
        `;
    });
}

window.updateOrderStatus = function(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        saveData();
        displayAllOrders();
        updateStats();
        displayRecentOrders();
        alert(`Order ${orderId} status updated to ${newStatus}!`);
    }
};

window.deleteOrder = function(orderId) {
    if (confirm('Are you sure you want to delete this order?')) {
        orders = orders.filter(o => o.id !== orderId);
        saveData();
        displayAllOrders();
        updateStats();
        displayRecentOrders();
        alert('Order deleted!');
    }
};

function displayInventory() {
    const tbody = document.querySelector('#inventoryTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    products.forEach(product => {
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = product.id;
        row.insertCell(1).innerHTML = product.name;
        row.insertCell(2).innerHTML = `₹${product.price}`;
        row.insertCell(3).innerHTML = product.stock;
        row.insertCell(4).innerHTML = `
            <button class="action-btn btn-edit" onclick="editProduct(${product.id})">Edit</button>
            <button class="action-btn btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
        `;
    });
}

document.getElementById('addProductForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const newProduct = {
        id: products.length + 1,
        name: document.getElementById('productName').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value)
    };
    products.push(newProduct);
    saveData();
    displayInventory();
    this.reset();
    alert('Product added successfully!');
});

window.editProduct = function(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        const newPrice = prompt('Enter new price:', product.price);
        const newStock = prompt('Enter new stock:', product.stock);
        if (newPrice) product.price = parseFloat(newPrice);
        if (newStock) product.stock = parseInt(newStock);
        saveData();
        displayInventory();
        alert('Product updated!');
    }
};

window.deleteProduct = function(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== id);
        saveData();
        displayInventory();
        alert('Product deleted!');
    }
};

function displayMessages() {
    const tbody = document.querySelector('#messagesTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    messages.forEach((message, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).innerHTML = message.name;
        row.insertCell(1).innerHTML = message.email;
        row.insertCell(2).innerHTML = message.phone || 'N/A';
        row.insertCell(3).innerHTML = message.message;
        row.insertCell(4).innerHTML = message.date;
        row.insertCell(5).innerHTML = `
            <button class="action-btn btn-edit" onclick="markMessageRead(${index})">Mark Read</button>
        `;
    });
}

window.markMessageRead = function(index) {
    messages[index].status = 'read';
    saveData();
    displayMessages();
    updateStats();
    alert('Message marked as read!');
};

document.getElementById('settingsForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    
    if (newPass && newPass === confirmPass) {
        localStorage.setItem('adminPassword', newPass);
        alert('Password changed successfully!');
        this.reset();
    } else if (newPass) {
        alert('Passwords do not match!');
    }
});

document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => {
        const section = item.dataset.section;
        
        document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
        item.classList.add('active');
        
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(`${section}Section`).classList.add('active');
        
        const titles = {
            dashboard: 'Dashboard',
            orders: 'Order Management',
            inventory: 'Inventory Management',
            messages: 'Customer Messages',
            settings: 'Admin Settings'
        };
        document.getElementById('pageTitle').innerText = titles[section];
        
        if (section === 'dashboard') {
            updateStats();
            displayRecentOrders();
        } else if (section === 'orders') {
            displayAllOrders();
        } else if (section === 'inventory') {
            displayInventory();
        } else if (section === 'messages') {
            displayMessages();
        }
    });
});

updateStats();
displayRecentOrders();
displayAllOrders();
displayInventory();
displayMessages();
saveData();
