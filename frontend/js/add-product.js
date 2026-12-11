
// Get authentication information
const token = localStorage.getItem("token");

const user = JSON.parse(
    localStorage.getItem("user") || "null"
);

// Check login and admin role
if (!token || !user) {

    alert("Please login first.");
    window.location.href = "login.html";

} else if (user.role !== "admin") {

    alert("Access denied! Admin only.");
    window.location.href = "index.html";

} else {

    // Get form elements
    const addProductForm = document.getElementById("add-product-form");

    const productMessage = document.getElementById("product-message");

    const addProductBtn = document.getElementById("add-product-btn");


    // Handle form submission
    addProductForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();

        const description = document.getElementById("description").value.trim();

        const price = Number(document.getElementById("price").value);

        const image = document.getElementById("image").value.trim();

        const category = document.getElementById("category").value.trim();

        const stock = Number(document.getElementById("stock").value);


        // Basic validation
        if (
            !name ||
            !description ||
            !image ||
            !category ||
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            productMessage.textContent = "Please enter valid product details.";
            productMessage.style.color = "red";
            return;
        }


        try {

            // Disable button while submitting
            addProductBtn.disabled = true;
            addProductBtn.textContent = "Adding Product...";

            productMessage.textContent = "";


            // Send product data to backend
            const response = await fetch(
                "http://localhost:5000/api/products",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        name,
                        description,
                        price,
                        image,
                        category,
                        stock
                    })
                }
            );


            // Convert response to JSON
            const data = await response.json();


            // Handle backend errors
            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to add product."
                );
            }


            // Show success message
            productMessage.textContent = "Product added successfully!";

            productMessage.style.color = "green";


            // Clear form
            addProductForm.reset();

            // Restore default stock value
            document.getElementById("stock").value = 0;


        } catch (error) {

            console.error("Add Product Error:", error.message);

            productMessage.textContent = error.message;

            productMessage.style.color = "red";

        } finally {

            // Enable button again
            addProductBtn.disabled = false;

            addProductBtn.textContent = "Add Product";

        }

    });

}
