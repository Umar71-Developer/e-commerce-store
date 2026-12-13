
// Get authentication token
const token = localStorage.getItem("token");

// Get logged-in user information
const user = JSON.parse(localStorage.getItem("user"));

// Check whether user is logged in
if (!token || !user) {

    alert("Please login first.");
    window.location.href = "login.html";

}

// Check whether user is an admin
else if (user.role !== "admin") {

    alert("Access denied! Admin only.");
    window.location.href = "index.html";

}

// Admin is authorized
else {

    console.log("Admin authentication successful!");

    // Display admin name
    document.querySelector(".admin-welcome h2").textContent =
        `Welcome, ${user.name}!`;


    // STEP 1: Create function to load dashboard statistics
    const loadDashboardStats = async () => {

        try {

            // Send request to backend API
            const response = await fetch(
                "http://localhost:5000/api/admin/stats",
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            // Convert response into JSON
            const data = await response.json();

            // Check for errors
            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load dashboard statistics."
                );
            }

            // STEP 2: Display database statistics

            document.getElementById("total-products").textContent =
                data.totalProducts;

            document.getElementById("total-orders").textContent =
                data.totalOrders;

            document.getElementById("total-users").textContent =
                data.totalUsers;

        } catch (error) {

            console.error("Dashboard Stats Error:", error.message);

            alert("Unable to load dashboard statistics.");

        }

    };


    // STEP 3: Call the function
    loadDashboardStats();

    // Logout: clear stored session and return to the homepage
    document.getElementById("logout-btn").addEventListener("click", function () {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        alert("You have logged out successfully!");

        window.location.href = "index.html";
    });

}
