document.addEventListener("DOMContentLoaded", () => {
    const logoutButtons = document.querySelectorAll(
        "#logoutBtn, #logoutBtnSidebar"
    );

    logoutButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            localStorage.removeItem("isLogin");
            window.location.href = "/";
        });
    });
});
