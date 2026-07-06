const authService = require("../services/authService");

exports.loginPage = (req, res) => {
    return res.render("auth/login", {
        title: "Login",
    });
};

exports.login = async (req, res) => {
    try {
        const response = await authService.login(req.body);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        return res.status(500).json({
            status: false,
            statusCode: 500,
            data: null,
            message: error.message,
        });
    }
};
