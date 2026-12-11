
// frontend/js/manage-products.js

// Get authentication information
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

// Get HTML elements
const productsTableBody = document.getElementById("products-table-body");
const productsMessage = document.getElementById("products-message");

// Check login and admin role
if (!token || !user) {
    alert("Please login first.");
    window.location.href = "login.html";
} else if (user.role !== "admin") {
    alert("Access denied! Admin only.");
    window.location.href = "index.html";
} else {

    // Function to load all products
    const loadProducts = async () => {
        try {
            productsMessage.textContent = "Loading products...";

            // Send GET request to backend
            const response = await fetch(
                "http://localhost:5000/api/products"
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load products."
                );
            }

            // Clear existing table rows
            productsTableBody.replaceChildren();

            // Check whether products exist
            if (!data.products || data.products.length === 0) {
                productsMessage.textContent = "No products found.";
                return;
            }

            productsMessage.textContent =
                `Total Products: ${data.count}`;

            // Loop through all products
            data.products.forEach((product) => {

                // Create a table row
                const row = document.createElement("tr");

                // Product image
                const imageCell = document.createElement("td");
                const image = document.createElement("img");

                image.src = product.image;
                image.alt = product.name;
                image.onerror = () => {
                    image.style.display = "none";
                    imageCell.textContent = "No Image";
                };

                imageCell.appendChild(image);

                // Product name
                const nameCell = document.createElement("td");
                nameCell.textContent = product.name;

                // Product price
                const priceCell = document.createElement("td");
                priceCell.textContent =
                    `Rs. ${Number(product.price).toLocaleString()}`;

                // Product category
                const categoryCell = document.createElement("td");
                categoryCell.textContent = product.category;

                // Product stock
                const stockCell = document.createElement("td");
                stockCell.textContent = product.stock;

                // Actions
                const actionsCell = document.createElement("td");
                actionsCell.textContent = "Coming soon";

                // Add all cells to the row
                row.append(
                    imageCell,
                    nameCell,
                    priceCell,
                    categoryCell,
                    stockCell,
                    actionsCell
                );

                // Add row to the table
                productsTableBody.appendChild(row);
            });

        } catch (error) {
            console.error("Load Products Error:", error.message);

            productsMessage.textContent = error.message;
            productsMessage.style.color = "red";
        }
    };

    // Call the function
    loadProducts();
}
