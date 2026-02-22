// Navigation Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Cart Drawer Logic
const cart = document.getElementById('cart');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

let cartItems = [];

openCartBtn.addEventListener('click', () => cart.classList.add('active'));
closeCartBtn.addEventListener('click', () => cart.classList.remove('active'));

// Menu Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.textContent;

        menuItems.forEach(item => {
            if (category === 'All Items' || item.getAttribute('data-category') === category) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Add to Cart Logic
document.querySelectorAll('.menu-item').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
        const name = item.querySelector('h4').textContent;
        const priceText = item.querySelector('.item-price').textContent;

        if (priceText === 'Market Price') {
            alert('This item has a market price. Please contact us for the current rate.');
            return;
        }

        const price = parseFloat(priceText.replace('$', ''));

        addToCart(name, price);
        cart.classList.add('active');
    });
});

function addToCart(name, price) {
    cartItems.push({ name, price });
    updateCartUI();
}

function updateCartUI() {
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: #888; text-align: center;">Your cart is currently empty.</p>';
        cartTotalElement.textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cartItems.forEach((item, index) => {
        const div = document.createElement('div');
        div.style.display = 'flex';
        div.style.justifyContent = 'space-between';
        div.style.marginBottom = '1rem';
        div.innerHTML = `
            <span>${item.name}</span>
            <span>$${item.price.toFixed(2)}</span>
        `;
        cartItemsContainer.appendChild(div);
        total += item.price;
    });

    cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

// Checkout Logic
checkoutBtn.addEventListener('click', () => {
    if (cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    checkoutBtn.textContent = 'Processing...';
    checkoutBtn.disabled = true;

    // Simulate Payment
    setTimeout(() => {
        alert('Thank you for your order! Your payment has been processed successfully.');
        cartItems = [];
        updateCartUI();
        cart.classList.remove('active');
        checkoutBtn.textContent = 'Proceed to Payment';
        checkoutBtn.disabled = false;
    }, 2000);
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
