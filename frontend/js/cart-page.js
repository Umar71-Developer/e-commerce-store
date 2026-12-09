
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");

// Display cart products
function displayCart() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML =
            "<p>Your shopping cart is empty.</p>";

        cartTotalElement.textContent = "0";
        return;
    }

    cart.forEach(product => {
        const productElement = document.createElement("div");

        productElement.className = "cart-item";

        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div>
                <h3>${product.name}</h3>
                <p>Price: Rs. ${product.price}</p>

                <label>
                    Quantity:
                    <input
                        type="number"
                        min="1"
                        value="${product.quantity}"
                        onchange="changeQuantity('${product._id}', this.value)"
                    >
                </label>

                <p>Subtotal: Rs. ${product.price * product.quantity}</p>

                <button onclick="removeProduct('${product._id}')">
                    Remove
                </button>
            </div>
        `;

        cartItemsContainer.appendChild(productElement);
    });

    cartTotalElement.textContent = calculateCartTotal();
}

// Change product quantity
function changeQuantity(productId, quantity) {
    updateQuantity(productId, quantity);
    displayCart();
}

// Remove product
function removeProduct(productId) {
    removeFromCart(productId);
    displayCart();
}

// Checkout placeholder
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Checkout functionality will be added soon!");
}

// Display cart when page loads
displayCart();
