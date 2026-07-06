const loginForm = document.getElementById("loginForm");
const loginBtn = document.getElementById("loginBtn");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = {
        username: loginForm.username.value.trim(),
        password: loginForm.password.value.trim(),
    };

    const isValid = validateRequired([
        {
            id: "username",
            errorId: "usernameError",
            message: "Username is required.",
        },
        {
            id: "password",
            errorId: "passwordError",
            message: "Password is required.",
        },
    ]);

    if (!isValid) {
        return;
    }

    loginBtn.disabled = true;
    loginBtn.innerText = "Logging In...";

    try {
        const { data } = await axios.post("/login", payload);
        toastr.success(data.message);
        localStorage.setItem("isLogin", "true");

        // Redirect to the employees page
        setTimeout(() => {
            window.location.replace("/employees");
        }, 1000);
    } catch (error) {
        toastr.error(error.response?.data?.message || "Login failed.");
    } finally {
        loginBtn.disabled = false;
        loginBtn.innerText = "Login";
    }
});
