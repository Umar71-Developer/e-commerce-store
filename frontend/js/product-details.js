
const productDetails = document.getElementById("product-details");

// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// Fetch individual product
async function fetchProductDetails() {
    try {
        if (!productId) {
            throw new Error("Product ID is missing.");
        }

        const response = await fetch(
            `http://localhost:5000/api/products/${encodeURIComponent(productId)}`
        );

        if (!response.ok) {
            throw new Error("Product not found.");
        }

        const product = await response.json();

        displayProductDetails(product);

    } catch (error) {
        console.error("Product Details Error:", error);

        productDetails.textContent =
            "Unable to load product details.";
    }
}

// Display product details
function displayProductDetails(product) {
    productDetails.innerHTML = "";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    image.onerror = function () {
        this.onerror = null;
        this.src = "https://placehold.co/400x300?text=Image+Not+Available";
    };

    const name = document.createElement("h2");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("h3");
    price.textContent = `Price: Rs. ${product.price}`;

    const stock = document.createElement("p");
    stock.textContent = `Available Stock: ${product.stock}`;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.disabled = product.stock < 1;

    button.addEventListener("click", () => {
        addToCart(product);
    });

    productDetails.append(
        image,
        name,
        description,
        price,
        stock,
        button
    );
}

// Load product
fetchProductDetails();
