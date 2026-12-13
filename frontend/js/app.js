
const API_URL = "/api";

let products = [];
let cart = JSON.parse(localStorage.getItem("localmart-cart") || "[]");
let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const checkoutModal = document.getElementById("checkoutModal");

// Format price
function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

// Load products from MongoDB
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
            throw new Error("Products could not be loaded");
        }

        products = await response.json();
        renderProducts();

    } catch (error) {
        productGrid.innerHTML =
            "<p>Unable to load products. Check your server.</p>";
    }
}

// Display products
function renderProducts() {
    const search = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const filtered = products.filter(product => {
        const categoryMatch =
            activeCategory === "All" ||
            product.category === activeCategory;

        const searchMatch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    productGrid.innerHTML = filtered.map(product => `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <span class="price">${money(product.price)}</span>

            <button class="add-button"
                data-add="${product._id}">
                + Add to Cart
            </button>

        </div>
    `).join("");
}

// Save cart
function saveCart() {
    localStorage.setItem("localmart-cart", JSON.stringify(cart));
    renderCart();
}

// Add product
function addToCart(productId) {
    const product = products.find(
        item => item._id === productId
    );

    if (!product) return;

    const existing = cart.find(
        item => item.productId === productId
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
}

// Change quantity
function changeQuantity(productId, change) {
    const item = cart.find(
        entry => entry.productId === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(
            entry => entry.productId !== productId
        );
    }

    saveCart();
}

// Remove product
function removeFromCart(productId) {
    cart = cart.filter(
        item => item.productId !== productId
    );

    saveCart();
}

// Display cart
function renderCart() {
    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotal").textContent = money(total);
    document.getElementById("checkoutTotal").textContent = money(total);

    const cartItems = document.getElementById("cartItems");
    const checkoutButton = document.getElementById("checkoutButton");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        checkoutButton.disabled = true;
        return;
    }

    checkoutButton.disabled = false;

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-row">

            <img src="${item.image}" alt="${item.name}">

            <div>
                <h4>${item.name}</h4>

                <p>${money(item.price)}</p>

                <div class="quantity">

                    <button data-minus="${item.productId}">−</button>

                    <span>${item.quantity}</span>

                    <button data-plus="${item.productId}">+</button>

                </div>

                <button class="remove-button"
                    data-remove="${item.productId}">
                    Remove
                </button>
            </div>

            <strong>
                ${money(item.price * item.quantity)}
            </strong>

        </div>
    `).join("");
}

// Open cart
function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("show");
}

// Close cart
function closeCart() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("show");
}

// Event listeners
productGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");

    if (button) {
        addToCart(button.dataset.add);
    }
});

document.getElementById("cartItems").addEventListener("click", event => {
    const minus = event.target.closest("[data-minus]");
    const plus = event.target.closest("[data-plus]");
    const remove = event.target.closest("[data-remove]");

    if (minus) {
        changeQuantity(minus.dataset.minus, -1);
    }

    if (plus) {
        changeQuantity(plus.dataset.plus, 1);
    }

    if (remove) {
        removeFromCart(remove.dataset.remove);
    }
});

document.getElementById("searchInput").addEventListener(
    "input", renderProducts
);

// Category filters
document.getElementById("filters").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll("#filters button").forEach(btn => {
        btn.style.background =
            btn === button ? "#247b55" : "#e5f2e9";

        btn.style.color =
            btn === button ? "white" : "#185c40";
    });

    renderProducts();
});

// Cart controls
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// Checkout
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) return;

    closeCart();
    checkoutModal.classList.add("show");
});

document.getElementById("closeCheckout").addEventListener("click", () => {
    checkoutModal.classList.remove("show");
});

// Place order
document.getElementById("checkoutForm").addEventListener("submit", async event => {
    event.preventDefault();

    if (cart.length === 0) return;

    const form = event.target;
    const formData = new FormData(form);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const orderData = {
        customerName: formData.get("customerName"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        items: cart.map(item => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: total
    };

    const message = document.getElementById("checkoutMessage");
    const submitButton = form.querySelector("button[type='submit']");

    submitButton.disabled = true;
    message.textContent = "Placing your order...";

    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Order failed");
        }

        message.textContent =
            "Order placed successfully! Order ID: " + result.orderId;

        cart = [];
        saveCart();
        form.reset();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";

    } finally {
        submitButton.disabled = false;
    }
});

// Initial setup
renderCart();
loadProducts();
