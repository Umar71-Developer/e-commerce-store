// frontend/js/manage-orders.js

// Get authentication information
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

// Get HTML elements
const ordersTableBody = document.getElementById("orders-table-body");
const ordersMessage = document.getElementById("orders-message");

// Check login and admin role
if (!token || !user) {
    alert("Please login first.");
    window.location.href = "login.html";
} else if (user.role !== "admin") {
    alert("Access denied! Admin only.");
    window.location.href = "index.html";
} else {

    // Function to load all orders
    const loadOrders = async () => {
        try {
            ordersMessage.textContent = "Loading orders...";

            const response = await fetch(
                "http://localhost:5000/api/admin/orders",
                {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load orders."
                );
            }

            ordersTableBody.replaceChildren();

            if (!data.orders || data.orders.length === 0) {
                ordersMessage.textContent = "No orders found.";
                return;
            }

            ordersMessage.textContent = `Total Orders: ${data.count}`;

            data.orders.forEach((order) => {

                const row = document.createElement("tr");

                // Order ID
                const idCell = document.createElement("td");
                idCell.textContent = order._id;

                // Customer name and email
                const customerCell = document.createElement("td");
                customerCell.textContent = order.userId
                    ? `${order.userId.name} (${order.userId.email})`
                    : "Unknown";

                // Items: product name x quantity
                const itemsCell = document.createElement("td");
                itemsCell.textContent = order.products
                    .map(item => {
                        const name = item.productId
                            ? item.productId.name
                            : "Deleted product";
                        return `${name} x ${item.quantity}`;
                    })
                    .join(", ");

                // Total
                const totalCell = document.createElement("td");
                totalCell.textContent =
                    `Rs. ${Number(order.totalAmount).toLocaleString()}`;

                // Address
                const addressCell = document.createElement("td");
                addressCell.textContent = order.address;

                // Status
                const statusCell = document.createElement("td");
                statusCell.textContent = order.status;

                // Date
                const dateCell = document.createElement("td");
                dateCell.textContent =
                    new Date(order.createdAt).toLocaleString();

                row.append(
                    idCell,
                    customerCell,
                    itemsCell,
                    totalCell,
                    addressCell,
                    statusCell,
                    dateCell
                );

                ordersTableBody.appendChild(row);
            });

        } catch (error) {
            console.error("Load Orders Error:", error.message);

            ordersMessage.textContent = error.message;
            ordersMessage.style.color = "red";
        }
    };

    loadOrders();
}
