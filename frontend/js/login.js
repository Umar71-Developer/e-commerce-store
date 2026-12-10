
// Get login form
const loginForm = document.getElementById("login-form");

// Get message element
const loginMessage = document.getElementById("login-message");

// Handle login
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    // Get form values
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        // Send login request to backend
        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed.");
        }

        // Save authentication token
        localStorage.setItem("token", data.token);

        // Save user information
        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );

        loginMessage.textContent = "Login successful!";
        loginMessage.style.color = "green";

        // Redirect based on user role
setTimeout(() => {
    if (data.user.role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "index.html";
    }
}, 1000);

    } catch (error) {
        loginMessage.textContent = error.message;
        loginMessage.style.color = "red";
    }
});
