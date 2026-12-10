
const logoutLink = document.getElementById("logout-link");

if (logoutLink) {
    logoutLink.addEventListener("click", function (event) {
        event.preventDefault();

        // Remove login information
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Redirect to homepage
        alert("You have logged out successfully!");

        window.location.href = "index.html";
    });
}
