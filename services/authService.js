const response = require("../utils/response");

// Login
exports.login = async ({ username, password }) => {
    try {
        if (
            username === process.env.LOGIN_USERNAME &&
            password === process.env.LOGIN_PASSWORD
        ) {
            return response.success(200, null, "Login successful");
        }

        return response.error(401, "Invalid username or password");
    } catch (error) {
        return response.error(500, error.message);
    }
};
