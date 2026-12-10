
const ordersList = document.getElementById("orders-list");

async function loadMyOrders() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:5000/api/orders/my-orders",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load orders.");
        }

        ordersList.innerHTML = "";

        if (data.orders.length === 0) {
            ordersList.textContent = "You have not placed any orders yet.";
            return;
        }

        data.orders.forEach(order => {
            const orderElement = document.createElement("div");
            orderElement.className = "order-card";

            const heading = document.createElement("h3");
            heading.textContent = `Order ID: ${order._id}`;

            const total = document.createElement("p");
            total.textContent = `Total: ${order.totalAmount}`;

            const status = document.createElement("p");
            status.textContent = `Status: ${order.status}`;

            const address = document.createElement("p");
            address.textContent = `Delivery Address: ${order.address}`;

            const date = document.createElement("p");
            date.textContent = `Date: ${new Date(order.createdAt).toLocaleDateString()}`;

            const productsHeading = document.createElement("h4");
            productsHeading.textContent = "Products:";

            const productList = document.createElement("ul");

            
order.products.forEach(item => {
    const productItem = document.createElement("li");
    productItem.className = "order-product-item";

    // Create product image
    const productImage = document.createElement("img");

    productImage.src = item.productId?.image || "";
    productImage.alt = item.productId?.name || "Product";

    productImage.onerror = function () {
        this.style.display = "none";
    };

    // Create product information
    const productInfo = document.createElement("div");

    const productName = document.createElement("h4");
    productName.textContent = item.productId
        ? item.productId.name
        : "Product unavailable";

    const quantity = document.createElement("p");
    quantity.textContent = `Quantity: ${item.quantity}`;

    const price = document.createElement("p");
    price.textContent = `Price: ${item.price}`;

    productInfo.append(
        productName,
        quantity,
        price
    );

    productItem.append(
        productImage,
        productInfo
    );

    productList.appendChild(productItem);
});


            orderElement.append(
                heading,
                total,
                status,
                address,
                date,
                productsHeading,
                productList
            );

            ordersList.appendChild(orderElement);
        });

    } catch (error) {
        ordersList.textContent = error.message;
    }
}

loadMyOrders();
