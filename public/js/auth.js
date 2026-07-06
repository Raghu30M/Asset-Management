document.addEventListener("DOMContentLoaded", () => {
    const isLogin = localStorage.getItem("isLogin");
    const currentPath = window.location.pathname;

    // Redirect to initial page if already logged in
    if (currentPath === "/") {
        if (isLogin === "true") {
            window.location.replace("/employees");
        }
        return;
    }

    // Redirect to login page for protected routes
    if (isLogin !== "true") {
        window.location.replace("/");
    }
});
