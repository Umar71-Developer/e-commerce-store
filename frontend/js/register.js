
// Get registration form
const registerForm = document.getElementById("register-form");

// Get message element
const registerMessage = document.getElementById("register-message");

// Handle registration
registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        // Send registration request to backend
        const response = await fetch(
            "http://localhost:5000/api/auth/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed.");
        }

        registerMessage.textContent =
            "Registration successful! You can now log in.";

        registerMessage.style.color = "green";

        registerForm.reset();

    } catch (error) {
        registerMessage.textContent = error.message;
        registerMessage.style.color = "red";
    }
});
