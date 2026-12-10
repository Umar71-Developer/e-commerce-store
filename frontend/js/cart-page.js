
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

async function checkout() {
    // Check whether user is logged in
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please log in before placing an order.");
        window.location.href = "login.html";
        return;
    }

    // Check whether cart is empty
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    // Ask for delivery address
    const address = prompt("Enter your delivery address:");

    if (!address || !address.trim()) {
        alert("Please enter a valid delivery address.");
        return;
    }

    // Prepare order data
    const orderData = {
        products: cart.map(item => ({
            productId: item._id,
            quantity: item.quantity
        })),
        address: address.trim()
    };

    try {
        const response = await fetch(
            "http://localhost:5000/api/orders",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(orderData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Order placement failed.");
        }

        // Clear cart after successful order
        cart = [];
        saveCart();

        alert(
            "Order placed successfully! Total: " +
            data.totalAmount
        );

        // Refresh cart display
        displayCart();

    } catch (error) {
        alert(error.message);
    }
}


// Display cart when page loads
displayCart();
