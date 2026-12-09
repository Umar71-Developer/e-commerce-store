
const productsList = document.getElementById("products-list");

// Fetch products from backend
async function fetchProducts() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/products"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products.");
        }

        const data = await response.json();

        displayProducts(data.products);

    } catch (error) {
        console.error("Product Error:", error);

        productsList.textContent =
            "Unable to load products. Please try again later.";
    }
}

// Display products on page
function displayProducts(products) {
    productsList.innerHTML = "";

    if (!products || products.length === 0) {
        productsList.textContent = "No products available.";
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement("div");

        productCard.className = "product-card";

        const image = document.createElement("img");

image.src = product.image;
image.alt = product.name;

image.onerror = function () {
    this.onerror = null;
    this.src = "https://placehold.co/400x300?text=Image+Not+Available";
};

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("p");
        price.textContent = `Price: Rs. ${product.price}`;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product);
        });

       const detailsLink = document.createElement("a");

detailsLink.href =
    `product-details.html?id=${encodeURIComponent(product._id)}`;

detailsLink.textContent = "View Details";

productCard.append(
    image,
    name,
    description,
    price,
    detailsLink,
    button
);

        productsList.appendChild(productCard);
    });
}

// Load products when page opens
fetchProducts();
