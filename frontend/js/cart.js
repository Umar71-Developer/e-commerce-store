
// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(product) {
    const existingProduct = cart.find(
        item => item._id === product._id
    );

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    alert("Product added to cart successfully!");
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(
        item => item._id !== productId
    );

    saveCart();
}

// Update product quantity
function updateQuantity(productId, quantity) {
    const product = cart.find(
        item => item._id === productId
    );

    if (!product) return;

    quantity = Number(quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        removeFromCart(productId);
        return;
    }

    product.quantity = quantity;

    saveCart();
}

// Calculate total cart price
function calculateCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

// Get total number of items
function getCartCount() {
    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}
