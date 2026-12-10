
document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    const loginLink = document.getElementById("login-link");
    const registerLink = document.getElementById("register-link");
    const ordersLink = document.getElementById("orders-link");
    const logoutLink = document.getElementById("logout-link");

    if (token) {
        if (loginLink) loginLink.style.display = "none";
        if (registerLink) registerLink.style.display = "none";
        if (ordersLink) ordersLink.style.display = "inline";
        if (logoutLink) logoutLink.style.display = "inline";
    } else {
        if (loginLink) loginLink.style.display = "inline";
        if (registerLink) registerLink.style.display = "inline";
        if (ordersLink) ordersLink.style.display = "none";
        if (logoutLink) logoutLink.style.display = "none";
    }
});
